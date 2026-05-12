'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

interface Article {
  id: string
  slug: string
  title: string
  category: string
  categoryId: string
  wordCount: number
  readTime: string
  excerpt: string
  publishDate: string
  tags: string[]
}

const categories = [
  { id: 'all', name: '全部', count: 8 },
  { id: 'basic', name: '基础概念', count: 3 },
  { id: 'type', name: '业务类型', count: 1 },
  { id: 'process', name: '实操流程', count: 2 },
  { id: 'risk', name: '风险合规', count: 2 },
]

const articles: Article[] = [
  {
    id: '1',
    slug: 'what-is-factoring',
    title: '什么是保理？—— 一文读懂保理的定义与本质',
    category: '基础概念',
    categoryId: 'basic',
    wordCount: 1200,
    readTime: '5分钟',
    excerpt: '从应收账款转让切入，解析保理的法律关系和商业逻辑，了解保理的核心定义、法律基础和本质特征。',
    publishDate: '2024-01-15',
    tags: ['保理定义', '应收账款', '法律关系'],
  },
  {
    id: '2',
    slug: 'types-of-factoring',
    title: '保理的四大类型——明保理与暗保理、上游与下游',
    category: '业务类型',
    categoryId: 'type',
    wordCount: 1100,
    readTime: '4分钟',
    excerpt: '区分明暗保理、国内与国际保理的应用场景，理解四种保理模式的适用条件和选择建议。',
    publishDate: '2024-01-22',
    tags: ['明保理', '暗保理', '反向保理'],
  },
  {
    id: '3',
    slug: 'factoring-process',
    title: '保理业务全流程——从确权到回款的完整链路',
    category: '实操流程',
    categoryId: 'process',
    wordCount: 1300,
    readTime: '5分钟',
    excerpt: '详解保理业务7个关键节点的操作要点，掌握从业务对接、买方确权到到期回款的完整流程。',
    publishDate: '2024-01-29',
    tags: ['业务流程', '确权', '回款'],
  },
  {
    id: '4',
    slug: 'receivable-transfer',
    title: '应收账款转让的那些事儿——确权、通知与登记',
    category: '实操流程',
    categoryId: 'process',
    wordCount: 1200,
    readTime: '5分钟',
    excerpt: '中登登记、债权转让通知的正确操作方式，了解确权文书的关键要素和法律效力。',
    publishDate: '2024-02-05',
    tags: ['中登登记', '债权转让', '确权'],
  },
  {
    id: '5',
    slug: 'risk-control',
    title: '保理的风控逻辑——如何识别虚假的应收账款',
    category: '风险合规',
    categoryId: 'risk',
    wordCount: 1100,
    readTime: '4分钟',
    excerpt: '虚假贸易、虚增应收、资金回流等风险识别方法，掌握交叉验证和风险防控要点。',
    publishDate: '2024-02-12',
    tags: ['风险防控', '虚假贸易', '合规'],
  },
  {
    id: '6',
    slug: 'regulation-framework',
    title: '监管框架一览——商业保理合规经营的红线',
    category: '风险合规',
    categoryId: 'risk',
    wordCount: 1000,
    readTime: '4分钟',
    excerpt: '《商业保理公司监督管理暂行办法》核心要点解读，了解监管主体和合规红线。',
    publishDate: '2024-02-19',
    tags: ['监管', '合规', '政策'],
  },
  {
    id: '7',
    slug: 'business-model',
    title: '保理公司的商业模式——如何靠保理赚钱',
    category: '基础概念',
    categoryId: 'basic',
    wordCount: 900,
    readTime: '3分钟',
    excerpt: '保理公司的收入来源、成本结构与盈利逻辑，理解保理业务的商业本质。',
    publishDate: '2024-02-26',
    tags: ['商业模式', '收入来源', '盈利'],
  },
  {
    id: '8',
    slug: 'career-guide',
    title: '新人入行指南——保理行业职业发展路径',
    category: '基础概念',
    categoryId: 'basic',
    wordCount: 1000,
    readTime: '4分钟',
    excerpt: '产品经理、风控、法务、业务等岗位介绍，了解保理行业的能力要求和发展路径。',
    publishDate: '2024-03-04',
    tags: ['职业发展', '岗位', '能力要求'],
  },
]

export default function GuidePage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredArticles = articles.filter((article) => {
    const matchesCategory = activeCategory === 'all' || article.categoryId === activeCategory
    const matchesSearch =
      searchQuery === '' ||
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <main className="flex-1">
        <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              保理入门指南
            </h1>
            <p className="text-lg text-blue-100 mb-2">
              从零开始，系统学习保理业务
            </p>
            <p className="text-blue-200 max-w-2xl mx-auto">
              8篇系列文章，涵盖保理核心概念、业务流程与实操要点，助您快速入门保理行业
            </p>
          </div>
        </div>

        <div className="border-b border-gray-200 bg-white sticky top-16 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex space-x-1 overflow-x-auto py-4 scrollbar-hide">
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
                  {cat.name} ({cat.count})
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-xl border border-gray-200 p-6 transition-all duration-200 hover:shadow-md hover:border-blue-200 cursor-pointer"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                    {article.category}
                  </span>
                  <span className="text-xs text-gray-400">{article.readTime}</span>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-3 hover:text-blue-700">
                  {article.title}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  {article.excerpt}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-3">
                    {article.tags.map((tag) => (
                      <span key={tag} className="text-xs text-gray-500">#{tag}</span>
                    ))}
                  </div>
                  <span className="text-xs text-gray-400">{article.publishDate}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="bg-blue-50 rounded-xl p-6 mx-4 mb-8">
          <div className="max-w-7xl mx-auto">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">相关工具推荐</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                href="/tools/glossary"
                className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
              >
                <span className="text-2xl">📖</span>
                <div>
                  <p className="font-medium text-gray-900">术语词典</p>
                  <p className="text-sm text-gray-500">查询保理专业术语</p>
                </div>
              </Link>

              <Link
                href="/tools/compliance-checklist"
                className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
              >
                <span className="text-2xl">✅</span>
                <div>
                  <p className="font-medium text-gray-900">合规自查</p>
                  <p className="text-sm text-gray-500">检查业务合规性</p>
                </div>
              </Link>

              <Link
                href="/tools/interest-calculator"
                className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
              >
                <span className="text-2xl">🧮</span>
                <div>
                  <p className="font-medium text-gray-900">利息计算</p>
                  <p className="text-sm text-gray-500">计算融资成本</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
