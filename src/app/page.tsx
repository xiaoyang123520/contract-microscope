"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, FileText, Shield, Zap } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold">合同显微镜</h1>
          </div>
          <nav className="flex items-center space-x-4">
            <Link href="/contracts" className="text-sm font-medium hover:text-blue-600">
              我的合同
            </Link>
            <Button>登录 / 注册</Button>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">让普通人也能看懂合同</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            上传合同，AI自动识别风险条款，白话解释，提供修改建议。
            无需律师，30秒完成初筛。
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Upload className="h-5 w-5 text-blue-600" />
                <span>快速上传</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">支持PDF、Word、图片、文本，拖拽即可上传</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-red-600" />
                <span>风险识别</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">自动检测霸王条款、模糊表述、权利不对等</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="h-5 w-5 text-green-600" />
                <span>即刻修改</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">提供可直接复制的修改建议，小白也能改合同</p>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-md mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>开始分析</CardTitle>
              <CardDescription>注册免费获得3次分析机会</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">合同文件</label>
                  <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer">
                    <FileText className="h-12 w-12 mx-auto mb-4 text-slate-400" />
                    <p className="text-sm text-slate-600">点击或拖拽文件到此处</p>
                    <p className="text-xs text-slate-500 mt-1">支持 PDF, DOC, DOCX, JPG, PNG</p>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">合同标题（可选）</label>
                  <input
                    type="text"
                    placeholder="为这份合同起个名字"
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" size="lg">
                免费分析（3次/月）
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="mt-16 border-t pt-8">
          <h3 className="text-lg font-semibold mb-4">常见合同类型</h3>
          <div className="flex flex-wrap gap-2">
            {['房屋租赁合同', '劳动合同', '服务合同', '买卖合同', '保密协议', '借款合同'].map((type) => (
              <span key={type} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm">
                {type}
              </span>
            ))}
          </div>
        </div>
      </main>

      <footer className="border-t mt-16 py-8 bg-white">
        <div className="container mx-auto px-4 text-center text-slate-600 text-sm">
          <p>⚠️ 免责声明：本工具仅提供风险提示，不构成法律建议。重要合同请咨询执业律师。</p>
          <p className="mt-2">© 2025 合同显微镜</p>
        </div>
      </footer>
    </div>
  )
}
