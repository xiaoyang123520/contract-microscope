import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { analyzeContract, saveAnalysis } from "@/lib/analyzer"
import { extractText } from "@/lib/extractors"

export async function POST(request: NextRequest) {
  try {
    // TODO: 实现用户认证
    // const session = await getServerSession(authOptions)
    // if (!session) {
    //   return NextResponse.json({ error: "请先登录" }, { status: 401 })
    // }
    // const user = await prisma.user.findUnique({ where: { id: session.user.id } })
    // if (!user) return NextResponse.json({ error: "用户不存在" }, { status: 404 })

    // 临时：创建一个演示用户
    let user = await prisma.user.findFirst()
    if (!user) {
      user = await prisma.user.create({
        data: {
          email: "demo@example.com",
          name: "演示用户",
          plan: "FREE",
          contractCount: 0,
        }
      })
    }

    // 检查免费额度
    if (user.plan === "FREE" && user.contractCount >= 3) {
      return NextResponse.json(
        { error: "免费额度已用完，请升级会员" },
        { status: 403 }
      )
    }

    const formData = await request.formData()
    const file = formData.get("file") as File
    const title = formData.get("title") as string || file.name || "未命名合同"

    if (!file) {
      return NextResponse.json({ error: "请选择文件" }, { status: 400 })
    }

    // 文件大小限制 (10MB)
    const maxSize = 10 * 1024 * 1024
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: "文件过大，最大支持10MB" },
        { status: 400 }
      )
    }

    // 提取文本
    let contractText: string
    try {
      contractText = await extractText(file)
    } catch (error: any) {
      return NextResponse.json(
        { error: error.message || "文件解析失败" },
        { status: 400 }
      )
    }

    if (contractText.trim().length < 50) {
      return NextResponse.json(
        { error: "无法提取足够文本，请确保文件包含可识别文字" },
        { status: 400 }
      )
    }

    // 创建合同记录
    const contract = await prisma.contract.create({
      data: {
        userId: user.id,
        title: title.substring(0, 100), // 限制长度
        fileName: file.name,
        fileSize: file.size,
        mimeType: file.type,
        status: "PROCESSING",
        originalContent: contractText,
      }
    })

    // 更新用户合同计数
    await prisma.user.update({
      where: { id: user.id },
      data: { contractCount: { increment: 1 } }
    })

    // 执行AI分析（异步，避免超时）
    analyzeContract(contractText)
      .then(result => saveAnalysis(contract.id, result))
      .catch(error => {
        console.error("Analysis failed:", error)
        // 标记为失败
        prisma.contract.update({
          where: { id: contract.id },
          data: { status: "FAILED" }
        })
      })

    // 立即返回，分析在后台进行
    return NextResponse.json({
      success: true,
      contract: {
        id: contract.id,
        title: contract.title,
        status: contract.status,
        message: "合同已上传，正在分析中..."
      }
    })

  } catch (error) {
    console.error("Upload failed:", error)
    return NextResponse.json(
      { error: "上传失败，请重试" },
      { status: 500 }
    )
  }
}
