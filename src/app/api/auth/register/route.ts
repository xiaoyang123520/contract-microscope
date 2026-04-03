import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, password } = body

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "请提供姓名、邮箱和密码" },
        { status: 400 }
      )
    }

    // 检查邮箱是否已存在
    const existing = await prisma.user.findFirst({
      where: { email }
    })

    if (existing) {
      return NextResponse.json(
        { error: "该邮箱已注册" },
        { status: 400 }
      )
    }

    // 密码加密
    const passwordHash = await bcrypt.hash(password, 10)

    const user = await prisma.user.create({
      data: {
        email,
        name,
        passwordHash,
        plan: "FREE",
        contractCount: 0,
      }
    })

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        plan: user.plan,
      }
    })

  } catch (error) {
    console.error("Registration failed:", error)
    return NextResponse.json(
      { error: "注册失败，请重试" },
      { status: 500 }
    )
  }
}
