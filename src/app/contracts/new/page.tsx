import { UploadForm } from "@/components/UploadForm"

export default function NewContractPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold">合同显微镜</h1>
          </div>
          <nav className="flex items-center space-x-4">
            <Link href="/contracts" className="text-sm font-medium hover:text-blue-600">
              我的合同
            </Link>
            <Button variant="ghost" size="sm">
              登录
            </Button>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-2">上传新合同</h2>
          <p className="text-slate-600 mb-6">AI将自动分析风险条款，30秒生成报告</p>
          <UploadForm />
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
