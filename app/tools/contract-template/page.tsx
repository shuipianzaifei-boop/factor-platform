'use client'

import Link from 'next/link'
import { Home, ChevronRight, FileText, Download } from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

const templates = [
  {
    id: 'with-recourse',
    name: '国内有追索权保理合同',
    description: '适用于有追索权（回购型）国内保理业务',
    features: ['融资条款', '追索权条款', '回购条款', '违约条款'],
    file: '/templates/国内有追索权保理合同.docx',
  },
  {
    id: 'without-recourse',
    name: '国内无追索权保理合同',
    description: '适用于无追索权（买断型）国内保理业务',
    features: ['融资条款', '买断条款', '坏账承担条款'],
    file: '/templates/国内无追索权保理合同.docx',
  },
  {
    id: 'transfer-agreement',
    name: '应收账款转让协议',
    description: '保理商与卖方之间的应收账款转让协议',
    features: ['转让标的', '转让价格', '陈述与保证'],
    file: '/templates/应收账款转让协议.docx',
  },
  {
    id: 'transfer-notice',
    name: '应收账款转让通知书',
    description: '向债务人发送的转让通知',
    features: ['转让信息', '付款指令'],
    file: '/templates/应收账款转让通知书.docx',
  },
  {
    id: 'max-amount',
    name: '最高额保理融资合同',
    description: '适用于循环额度保理业务',
    features: ['额度条款', '循环融资条款'],
    file: '/templates/最高额保理融资合同.docx',
  },
  {
    id: 'pool-factoring',
    name: '池保理融资合同',
    description: '适用于应收账款池融资业务',
    features: ['池管理条款', '额度动态调整'],
    file: '/templates/池保理融资合同.docx',
  },
]

export default function ContractTemplatePage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header searchQuery="" onSearchChange={() => {}} />
      <main className="flex-1">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="flex items-center gap-1 hover:text-blue-700 transition-colors">
              <Home className="w-4 h-4" /><span>首页</span>
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/" className="hover:text-blue-700 transition-colors">文档工具</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">合同模板</span>
          </nav>

          {/* Title */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <FileText className="w-7 h-7 text-blue-700" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">合同模板</h1>
                <p className="text-sm text-gray-500 mt-1">保理业务标准合同模板下载</p>
              </div>
            </div>
          </div>

          {/* Template List */}
          <div className="space-y-4">
            {templates.map((tpl) => (
              <div
                key={tpl.id}
                className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 transition-all duration-200 hover:shadow-md hover:border-blue-200"
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center hidden sm:flex">
                    <FileText className="w-7 h-7 text-blue-700" />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-semibold text-gray-900 mb-1">
                      {tpl.name}
                    </h3>
                    <p className="text-sm text-gray-500 mb-3">
                      {tpl.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {tpl.features.map((f) => (
                        <span
                          key={f}
                          className="inline-flex items-center px-2 py-0.5 rounded-md bg-gray-100 text-xs text-gray-600"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Download Button */}
                  <div className="flex-shrink-0">
                    <a
                      href={tpl.file}
                      download
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-md bg-blue-800 text-white shadow-sm hover:bg-blue-900 hover:shadow active:scale-[0.98] active:shadow-none transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                      <Download className="w-4 h-4" />
                      <span>下载Word</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
