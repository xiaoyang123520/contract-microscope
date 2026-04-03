import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Upload, Plus, Trash2 } from "lucide-react"
import Link from "next/link"

// 临时模拟数据
const mockContracts = [
  {
    id: "1",
    title: "房屋租赁合同",
    type: "LEASE",
    status: "COMPLETED",
    riskScore: 72,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: "2",
    title: "劳动合同",
    type: "LABOR",
    status: "COMPLETED",
    riskScore: 35,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    id: "3",
    title: "服务合同",
    type: "SERVICE",
    status: "PENDING",
    riskScore: null,
    createdAt: new Date(),
  },
]

export default function ContractsPage() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">已完成</span>
      case "PENDING":
        return <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs">分析中</span>
      case "PROCESSING":
        return <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">处理中</span>
      case "FAILED":
        return <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs">失败</span>
      default:
        return null
    }
  }

  const getTypeLabel = (type: string) => {
    const typeMap: Record<string, string> = {
      LEASE: "房屋租赁",
      LABOR: "劳动合同",
      SERVICE: "服务合同",
      SALES: "买卖合同",
      NDA: "保密协议",
      OTHER: "其他",
    }
    return typeMap[type] || type
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold">合同显微镜</h1>
          </div>
          <nav className="flex items-center space-x-4">
            <Link href="/" className="text-sm font-medium hover:text-blue-600">首页</Link>
            <Button>升级会员</Button>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">我的合同</h2>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            上传新合同
          </Button>
        </div>

        <div className="grid gap-4">
          {mockContracts.map((contract) => (
            <Card key={contract.id}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">{contract.title}</CardTitle>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-slate-600">
                      <span>{getTypeLabel(contract.type)}</span>
                      <span>•</span>
                      <span>{contract.createdAt.toLocaleDateString('zh-CN')}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    {getStatusBadge(contract.status)}
                    {contract.riskScore && (
                      <div className="text-right">
                        <div className={`text-2xl font-bold ${contract.riskScore >= 60 ? 'text-red-600' : contract.riskScore >= 40 ? 'text-yellow-600' : 'text-green-600'}`}>
                          {contract.riskScore}
                        </div>
                        <div className="text-xs text-slate-500">风险评分</div>
                      </div>
                    )}
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        查看报告
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>

        {mockContracts.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <FileText className="h-12 w-12 mx-auto mb-4 text-slate-300" />
              <p className="text-slate-600 mb-4">还没有上传合同</p>
              <Button>
                <Upload className="h-4 w-4 mr-2" />
                上传第一份合同
              </Button>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
