import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const contractId = searchParams.get("id")

  if (!contractId) {
    return NextResponse.json({ error: "缺少合同ID" }, { status: 400 })
  }

  try {
    const contract = await prisma.contract.findUnique({
      where: { id: contractId },
      include: {
        analyses: {
          orderBy: { createdAt: "desc" },
          take: 1,
          include: {
            clauses: {
              orderBy: { clauseIndex: "asc" }
            }
          }
        }
      }
    })

    if (!contract) {
      return NextResponse.json({ error: "合同不存在" }, { status: 404 })
    }

    const latestAnalysis = contract.analyses[0]

    if (!latestAnalysis) {
      return NextResponse.json(
        { error: "尚未完成分析" },
        { status: 202 }
      )
    }

    return NextResponse.json({
      success: true,
      contract: {
        id: contract.id,
        title: contract.title,
        type: contract.type,
        status: contract.status,
        createdAt: contract.createdAt,
      },
      analysis: {
        id: latestAnalysis.id,
        riskScore: latestAnalysis.riskScore,
        highRiskCount: latestAnalysis.highRiskCount,
        midRiskCount: latestAnalysis.midRiskCount,
        lowRiskCount: latestAnalysis.lowRiskCount,
        clauses: latestAnalysis.clauses,
        createdAt: latestAnalysis.createdAt,
      }
    })

  } catch (error) {
    console.error("Fetch analysis failed:", error)
    return NextResponse.json(
      { error: "获取报告失败" },
      { status: 500 }
    )
  }
}
