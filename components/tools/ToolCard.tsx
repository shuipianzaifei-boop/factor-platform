import {
  Building2,
  Calculator,
  Receipt,
  FileText,
  Send,
  ClipboardCheck,
  Search,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  TrendingUp,
  LucideIcon,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const iconMap: Record<string, LucideIcon> = {
  Building2,
  Calculator,
  Receipt,
  FileText,
  Send,
  ClipboardCheck,
  Search,
  AlertTriangle,
  BookOpen,
  TrendingUp,
}

interface Tool {
  id: string
  name: string
  description: string
  icon: string
  status: string
  slug: string
}

interface ToolCardProps {
  tool: Tool
  onClick: () => void
}

export function ToolCard({ tool, onClick }: ToolCardProps) {
  const IconComponent = iconMap[tool.icon] || Building2

  const statusConfig: Record<string, { variant: 'active' | 'beta' | 'coming'; text: string }> = {
    active: { variant: 'active', text: '✓ 可用' },
    beta: { variant: 'beta', text: '⚡ 测试中' },
    coming: { variant: 'coming', text: 'ℹ 即将上线' },
  }

  const status = statusConfig[tool.status] || statusConfig.coming

  return (
    <div
      onClick={tool.status === 'active' ? onClick : undefined}
      className={cn(
        'bg-white rounded-xl border border-gray-200 p-6 transition-all duration-200',
        tool.status === 'active'
          ? 'cursor-pointer hover:shadow-md hover:border-blue-200 hover:-translate-y-0.5 group'
          : 'opacity-70 cursor-not-allowed'
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors duration-200">
          <IconComponent className="w-6 h-6 text-blue-700" />
        </div>
        <Badge variant={status.variant}>
          {status.text}
        </Badge>
      </div>

      <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-800 transition-colors duration-200">
        {tool.name}
      </h3>
      <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">
        {tool.description}
      </p>

      {tool.status === 'active' && (
        <button className="flex items-center gap-1 text-blue-700 font-medium text-sm hover:text-blue-900 transition-colors duration-200">
          <span>立即使用</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}
