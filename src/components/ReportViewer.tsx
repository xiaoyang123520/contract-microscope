'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { AlertTriangle, CheckCircle, FileText, Lightbulb, Download } from 'lucide-react'
import type { Analysis, Clause } from '@prisma/client'

interface ReportViewerProps {
  analysis: Analysis & {
    clauses: Clause[]
    contract: {
      title: string
      type: string
    }
  }
}

export function ReportViewer({ analysis }: ReportViewerProps) {
  const [selectedClause, setSelectedClause] = useState<Clause | null>(null)

  const totalClauses = analysis.clauses.length
  const highRisk = analysis.clauses.filter(c => c.riskLevel === 'HIGH').length
  const midRisk = analysis.clauses.filter(c => c.riskLevel === 'MEDIUM').length

  const getRiskBadgeVariant = (level: string) => {
    switch (level) {
      case 'HIGH':
        return 'destructive'
      case 'MEDIUM':
        return 'warning'
      default:
        return 'default'
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>分析报告</CardTitle>
              <p className="text-sm text-slate-600 mt-1">{analysis.contract.title}</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-red-600">{analysis.riskScore}</div>
              <div className="text-sm text-slate-600">风险评分 (0-100)</div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-2xl font-bold text-red-600">{highRisk}</div>
              <div className="text-sm text-red-700">高风险</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">{midRisk}</div>
              <div className="text-sm text-yellow-700">中风险</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{totalClauses - highRisk - midRisk}</div>
              <div className="text-sm text-green-700">正常</div>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <div className="flex items-start">
              <AlertTriangle className="h-5 w-5 text-blue-500 mr-3 mt-0.5" />
              <div className="text-sm text-blue-800">
                <p className="font-medium">重要提示</p>
                <p className="mt-1">本报告仅供参考，不构成法律建议。对于涉及重大权益的合同，建议咨询执业律师。</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xl font-semibold">条款详情</h3>
          {analysis.clauses.map((clause, index) => (
            <Card
              key={clause.id}
              className={`cursor-pointer transition-all ${selectedClause?.id === clause.id ? 'ring-2 ring-blue-500' : ''}`}
              onClick={() => setSelectedClause(clause)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    <Badge variant={getRiskBadgeVariant(clause.riskLevel)}>
                      {clause.riskLevel === 'HIGH' ? '高风险' : clause.riskLevel === 'MEDIUM' ? '中风险' : '低风险'}
                    </Badge>
                    <span className="text-sm text-slate-500">条款 {clause.clauseIndex + 1}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-800 mb-3 line-clamp-3">{clause.text}</p>
                {clause.explanation && (
                  <div className="bg-yellow-50 border-l-4 border-yellow-500 p-3 rounded text-sm">
                    <span className="font-medium text-yellow-800">解释：</span>
                    <span className="text-yellow-700 ml-2">{clause.explanation}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Lightbulb className="h-5 w-5 text-yellow-500" />
                <span>修改建议</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedClause ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-slate-700 mb-2">原文</p>
                    <div className="bg-slate-50 p-3 rounded text-sm text-slate-800">
                      {selectedClause.text}
                    </div>
                  </div>

                  {selectedClause.suggestion && (
                    <div>
                      <p className="text-sm font-medium text-green-700 mb-2">建议修改</p>
                      <div className="bg-green-50 border border-green-200 p-3 rounded text-sm text-green-800">
                        {selectedClause.suggestion}
                      </div>
                      <Button variant="outline" size="sm" className="w-full mt-2">
                        <Download className="h-4 w-4 mr-2" />
                        复制建议
                      </Button>
                    </div>
                  )}

                  {!selectedClause.suggestion && (
                    <p className="text-sm text-slate-500">该条款暂无修改建议</p>
                  )}
                </div>
              ) : (
                <div className="text-center py-8 text-slate-500">
                  <FileText className="h-12 w-12 mx-auto mb-3 text-slate-300" />
                  <p>点击左侧条款查看详细解释和修改建议</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
