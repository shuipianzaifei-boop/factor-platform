import { SearchX } from 'lucide-react'
import { ToolCard } from './ToolCard'

interface Tool {
  id: string
  name: string
  description: string
  icon: string
  status: string
  slug: string
}

interface ToolGridProps {
  tools: Tool[]
  onToolClick: (slug: string) => void
}

export function ToolGrid({ tools, onToolClick }: ToolGridProps) {
  if (tools.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <SearchX className="w-12 h-12 text-gray-300 mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          未找到相关工具
        </h3>
        <p className="text-sm text-gray-500">试试其他关键词或分类</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {tools.map((tool) => (
        <ToolCard
          key={tool.id}
          tool={tool}
          onClick={() => onToolClick(tool.slug)}
        />
      ))}
    </div>
  )
}
