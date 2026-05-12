'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Home, ChevronRight, BookOpen, Search as SearchIcon, X } from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import glossaryData from '@/data/glossary.json'

interface Term {
  term: string
  pinyin: string
  letter: string
  category: string
  definition: string
  example: string
  related: string[]
}

const CATEGORIES: Record<string, string> = {
  all: '全部',
  basic: '基础概念',
  business: '业务类型',
  legal: '法律术语',
  finance: '财务术语',
  regulation: '监管术语',
}

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

const terms = glossaryData as Term[]

type CategoryKey = keyof typeof CATEGORIES

export default function GlossaryPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<CategoryKey>('all')
  const [activeLetter, setActiveLetter] = useState<string | null>(null)

  const filtered = useMemo(() => {
    let result = terms

    if (activeLetter) {
      result = result.filter(t => t.letter === activeLetter)
    }

    if (category !== 'all') {
      result = result.filter(t => t.category === category)
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase()
      result = result.filter(t =>
        t.term.toLowerCase().includes(q) ||
        t.pinyin.toLowerCase().includes(q) ||
        t.definition.toLowerCase().includes(q)
      )
    }

    return result
  }, [search, category, activeLetter])

  const handleLetterClick = (letter: string) => {
    setActiveLetter(prev => prev === letter ? null : letter)
  }

  const handleCategoryClick = (cat: CategoryKey) => {
    setCategory(cat)
  }

  const handleRelatedClick = (relatedTerm: string) => {
    setSearch(relatedTerm)
    setCategory('all')
    setActiveLetter(null)
  }

  const clearFilters = () => {
    setSearch('')
    setCategory('all')
    setActiveLetter(null)
  }

  const hasFilters = search.trim() !== '' || category !== 'all' || activeLetter !== null

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header searchQuery="" onSearchChange={() => {}} />
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="flex items-center gap-1 hover:text-blue-700 transition-colors">
              <Home className="w-4 h-4" /><span>首页</span>
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/" className="hover:text-blue-700 transition-colors">文档工具</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">保理术语词典</span>
          </nav>

          {/* Title */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <BookOpen className="w-7 h-7 text-blue-700" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">保理术语词典</h1>
                <p className="text-sm text-gray-500 mt-1">保理行业专业术语速查 · 共 {terms.length} 个术语</p>
              </div>
            </div>
          </div>

          {/* Search Box */}
          <div className="relative mb-4">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="搜索术语名称、拼音或释义..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-10 h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Letter Index */}
          <div className="mb-4 -mx-1">
            <div className="flex items-center gap-1 overflow-x-auto pb-1 px-1">
              {LETTERS.map(letter => {
                const hasTerms = terms.some(t => t.letter === letter)
                const isActive = activeLetter === letter
                return (
                  <button
                    key={letter}
                    onClick={() => hasTerms && handleLetterClick(letter)}
                    disabled={!hasTerms}
                    className={`flex-shrink-0 w-8 h-8 rounded-md flex items-center justify-center text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-800 text-white'
                        : hasTerms
                          ? 'bg-white border border-gray-200 text-gray-700 hover:bg-blue-50 hover:border-blue-300'
                          : 'bg-gray-100 text-gray-300 cursor-not-allowed'
                    }`}
                  >
                    {letter}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Category Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {(Object.entries(CATEGORIES) as [CategoryKey, string][]).map(([key, label]) => (
              <button
                key={key}
                onClick={() => handleCategoryClick(key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all duration-200 ${
                  category === key
                    ? 'bg-blue-800 text-white border-blue-800'
                    : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Filters Status */}
          {hasFilters && (
            <div className="flex items-center gap-2 mb-4 text-sm text-gray-500">
              <span>找到 {filtered.length} 个术语</span>
              <button
                onClick={clearFilters}
                className="text-blue-700 hover:text-blue-900 text-xs font-medium"
              >
                清除筛选
              </button>
            </div>
          )}

          {/* Term Cards */}
          {filtered.length > 0 ? (
            <div className="space-y-3">
              {filtered.map(term => (
                <article
                  key={term.term}
                  id={`term-${term.term}`}
                  className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 transition-all duration-200 hover:shadow-md hover:border-blue-200"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-base font-semibold text-blue-800">
                      {term.term}
                      <span className="ml-2 text-xs font-normal text-gray-400">
                        ({term.pinyin})
                      </span>
                    </h3>
                    <span className="flex-shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                      {CATEGORIES[term.category] || term.category}
                    </span>
                  </div>

                  <p className="text-sm text-gray-700 leading-relaxed mb-3">
                    {term.definition}
                  </p>

                  <div className="bg-blue-50 rounded-lg p-3 mb-3 border border-blue-100">
                    <p className="text-xs font-medium text-blue-600 mb-1">💡 举例</p>
                    <p className="text-xs text-blue-700 leading-relaxed">{term.example}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs text-gray-400">相关术语：</span>
                    {term.related.map(r => (
                      <button
                        key={r}
                        onClick={() => handleRelatedClick(r)}
                        className="px-2 py-0.5 rounded bg-gray-100 text-xs text-gray-600 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <SearchIcon className="w-12 h-12 text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">未找到相关术语</h3>
              <p className="text-sm text-gray-500 mb-4">试试其他关键词或筛选条件</p>
              <button
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-md bg-blue-800 text-white hover:bg-blue-900 transition-colors"
              >
                清除所有筛选
              </button>
            </div>
          )}

          {/* SEO Footer */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="text-center">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">保理术语词典</h2>
              <p className="text-sm text-gray-500 leading-relaxed max-w-2xl mx-auto">
                保理行业最全的专业术语词典，收录{terms.length}个保理业务核心术语，涵盖基础概念、业务类型、法律术语、财务术语及监管术语五大类别。
                每个术语附有专业定义和实务举例，帮助保理从业者快速理解行业概念。保理人工具平台——保理人的瑞士军刀。
              </p>
              <p className="text-xs text-gray-400 mt-3">
                © 2026 保理人工具 · 术语内容仅供参考
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
