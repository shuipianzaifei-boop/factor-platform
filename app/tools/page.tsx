'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import toolData from '@/data/tools.json'
import {
  Building2,
  Calculator,
  Receipt,
  FileText,
  BookOpen,
  ClipboardCheck,
  Search,
  AlertTriangle,
  Send,
} from 'lucide-react'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2,
  Calculator,
  Receipt,
  FileText,
  BookOpen,
  ClipboardCheck,
  Search,
  AlertTriangle,
  Send,
}

const ToolIcon = ({ iconName }: { iconName: string }) => {
  const IconComponent = iconMap[iconName]
  if (IconComponent) {
    return <IconComponent className="w-6 h-6 text-blue-700" />
  }
  return <span className="text-2xl">📦</span>
}

const categories = [
  { id: 'all', name: '全部工具', icon: '🛠️' },
  { id: 'calculator', name: '计算工具', icon: '🧮' },
  { id: 'document', name: '文档工具', icon: '📄' },
  { id: 'query', name: '查询工具', icon: '🔍' },
]

export default function ToolsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredTools = toolData.tools.filter((tool) => {
    const matchesCategory = activeCategory === 'all' || tool.category === activeCategory
    const matchesSearch =
      searchQuery === '' ||
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description?.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && tool.status === 'active'
  })

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <main className="flex-1">
        <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              保理业务工具集
            </h1>
            <p className="text-lg text-blue-100">
              专业工具，助力保理业务高效开展
            </p>
          </div>
        </div>

        <div className="bg-white border-b border-gray-200 sticky top-16 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-2 py-4">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                    activeCategory === cat.id
                      ? 'bg-blue-800 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map((tool) => (
              <Link
                key={tool.id}
                href={`/tools/${tool.slug}`}
                className="bg-white rounded-xl border border-gray-200 p-6 
                           transition-all duration-200 hover:shadow-md hover:border-blue-200
                           group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center
                                  flex-shrink-0 group-hover:bg-blue-200 transition-colors">
                    <ToolIcon iconName={tool.icon} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-blue-700">
                      {tool.name}
                    </h3>
                    <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                      {tool.description || '暂无描述'}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {tool.tags?.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}