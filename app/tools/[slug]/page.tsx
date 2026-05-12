'use client'

import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Home, ChevronRight, ArrowLeft, Building2 } from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import toolsData from '@/data/tools.json'

export default function ToolPage({ params }: { params: { slug: string } }) {
  const tool = toolsData.tools.find((t) => t.slug === params.slug)

  if (!tool) {
    return notFound()
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header searchQuery="" onSearchChange={() => {}} />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* 面包屑导航 */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="flex items-center gap-1 hover:text-blue-700 transition-colors">
              <Home className="w-4 h-4" />
              <span>首页</span>
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/" className="hover:text-blue-700 transition-colors">
              {tool.categoryName}
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">{tool.name}</span>
          </nav>

          {/* 工具标题区 */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <Building2 className="w-7 h-7 text-blue-700" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">
                {tool.name}
              </h1>
            </div>
            <p className="text-sm text-gray-500">{tool.description}</p>
            {tool.meta && (
              <div className="mt-4 flex flex-wrap gap-4 text-xs text-gray-500">
                <span>数据来源: {tool.meta.dataSource}</span>
                <span>提供方: {tool.meta.provider}</span>
              </div>
            )}
          </div>

          {/* 工具内容区 */}
          {tool.mode === 'embedded' && tool.entry ? (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <iframe
                src={tool.entry}
                title={tool.name}
                className="w-full min-h-[600px]"
                style={{ border: 'none' }}
              />
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-12 text-center">
              <div className="text-6xl mb-4">🔄</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                工具开发中
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                该工具即将上线，敬请期待
              </p>
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-blue-700 font-medium text-sm hover:text-blue-900 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>返回工具列表</span>
              </Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
