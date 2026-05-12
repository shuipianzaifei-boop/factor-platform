import { cn } from '@/lib/utils'

interface Category {
  id: string
  name: string
  icon: string
}

interface CategoryTabsProps {
  categories: Category[]
  selectedCategory: string
  onCategoryChange: (categoryId: string) => void
}

export function CategoryTabs({ categories, selectedCategory, onCategoryChange }: CategoryTabsProps) {
  return (
    <div className="border-b border-gray-200 mb-8">
      <nav className="flex space-x-8 overflow-x-auto">
        <button
          onClick={() => onCategoryChange('all')}
          className={cn(
            'py-4 px-1 text-sm font-medium whitespace-nowrap transition-colors border-b-2',
            selectedCategory === 'all'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
          )}
        >
          全部
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={cn(
              'py-4 px-1 text-sm font-medium whitespace-nowrap transition-colors border-b-2',
              selectedCategory === category.id
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            )}
          >
            <span>{category.icon}</span>
            <span className="ml-1">{category.name}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
