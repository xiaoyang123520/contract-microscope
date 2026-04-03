import OpenAI from "openai"
import { prisma } from "@/lib/prisma"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

// 合同风险分析 prompt
const ANALYSIS_PROMPT = `你是一个专业的合同风险分析助手。请分析以下合同文本，识别潜在风险条款。

请特别注意以下类型的问题：
1. 霸王条款 - 单方面免除或限制责任、剥夺权利
2. 模糊表述 - "合理期限"、"相关费用"、"另行协商"等不明确表述
3. 权利不对等 - 只有甲方权利，没有乙方对等权利
4. 关键缺失 - 没有违约责任、争议解决、签字盖章位置
5. 自动续约陷阱 - 未明确提醒的自动续约条款
6. 管辖权陷阱 - 指定远方法院管辖

请以JSON格式返回，结构如下：
{
  "riskScore": 0-100整数,
  "contractType": "LEASE|LABOR|SERVICE|SALES|NDA|OTHER",
  "highRisks": [
    {
      "clauseText": "原文摘录",
      "riskLevel": "HIGH",
      "explanation": "白话解释为什么危险",
      "suggestion": "建议的修改文本"
    }
  ],
  "midRisks": [...],
  "lowRisks": [...]
}

只返回JSON，不要其他内容。确保suggestion字段提供可直接复制使用的修改文本。

合同文本：
{contractText}`

export async function analyzeContract(contractText: string): Promise<any> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "你是一个严谨的合同审查专家。" },
        { role: "user", content: ANALYSIS_PROMPT.replace("{contractText}", contractText.slice(0, 15000)) }
      ],
      temperature: 0.3,
      response_format: { type: "json_object" },
    })

    const content = response.choices[0]?.message?.content
    if (!content) {
      throw new Error("Empty response from OpenAI")
    }

    return JSON.parse(content)
  } catch (error) {
    console.error("Analysis failed:", error)
    throw error
  }
}

export async function saveAnalysis(
  contractId: string,
  analysisResult: any
) {
  const { riskScore, contractType, highRisks = [], midRisks = [], lowRisks = [] } = analysisResult

  const allClauses = [
    ...highRisks.map((c: any, idx: number) => ({ ...c, riskLevel: "HIGH", clauseIndex: idx })),
    ...midRisks.map((c: any, idx: number) => ({ ...c, riskLevel: "MEDIUM", clauseIndex: idx + highRisks.length })),
    ...lowRisks.map((c: any, idx: number) => ({ ...c, riskLevel: "LOW", clauseIndex: idx + highRisks.length + midRisks.length })),
  ]

  const analysis = await prisma.analysis.create({
    data: {
      contractId,
      riskScore,
      highRiskCount: highRisks.length,
      midRiskCount: midRisks.length,
      lowRiskCount: lowRisks.length,
      reportJson: analysisResult,
      rawAiResponse: analysisResult,
      clauses: {
        create: allClauses.map((clause: any) => ({
          text: clause.clauseText,
          riskLevel: clause.riskLevel,
          explanation: clause.explanation,
          suggestion: clause.suggestion,
          clauseIndex: clause.clauseIndex,
        }))
      }
    }
  })

  // 更新合同状态和类型
  await prisma.contract.update({
    where: { id: contractId },
    data: {
      status: "COMPLETED",
      type: contractType as any,
    }
  })

  return analysis
}
