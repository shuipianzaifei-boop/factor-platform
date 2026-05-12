'use client'

import { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

interface Policy {
  id: string
  title: string
  source: string
  publishDate: string
  category: 'central' | 'local' | 'supervision' | 'draft'
  isPinned: boolean
  summary: string
  url: string
  tags: string[]
}

const categoryLabels: Record<string, string> = {
  central: '中央政策',
  local: '地方政策',
  supervision: '监管动态',
  draft: '征求意见稿',
}

const policies: Policy[] = [
  {
    id: '1',
    title: '商业保理公司监督管理暂行办法',
    source: '中国银保监会',
    publishDate: '2020-09-01',
    category: 'central',
    isPinned: true,
    summary: '《办法》明确了商业保理公司的定义，指出商业保理业务是供应商将其与买方订立的货物或服务贸易合同所产生的应收账款转让给商业保理公司，由商业保理公司为其提供应收账款融资、应收账款管理及催收、信用风险管理等综合性服务。',
    url: 'https://www.cbirc.gov.cn/cn/view/pages/ItemDetail.html?docId=934508',
    tags: ['监管', '合规', '保理公司'],
  },
  {
    id: '2',
    title: '关于促进商业保理行业健康发展的指导意见',
    source: '商务部',
    publishDate: '2024-03-15',
    category: 'central',
    isPinned: false,
    summary: '指导意见提出了促进商业保理行业健康发展的总体要求、主要任务和保障措施，旨在推动商业保理行业规范化、专业化发展。',
    url: '#',
    tags: ['政策', '发展', '指导'],
  },
  {
    id: '3',
    title: '商业保理企业风险资产有关指标计算要求',
    source: '银保监会',
    publishDate: '2023-11-20',
    category: 'central',
    isPinned: false,
    summary: '明确了商业保理企业风险资产的计算标准和监管要求，加强风险防控能力。',
    url: '#',
    tags: ['风险', '监管', '指标'],
  },
  {
    id: '4',
    title: '关于加强商业保理企业信息报送管理的通知',
    source: '地方金融监管局',
    publishDate: '2023-08-10',
    category: 'supervision',
    isPinned: false,
    summary: '要求商业保理企业按时、准确报送业务信息，加强行业统计监测。',
    url: '#',
    tags: ['信息报送', '监管', '统计'],
  },
  {
    id: '5',
    title: '关于公开征求《商业保理公司监管条例》意见的公告',
    source: '司法部、央行、银保监会',
    publishDate: '2024-01-05',
    category: 'draft',
    isPinned: false,
    summary: '公开征求《商业保理公司监管条例》意见，进一步完善商业保理行业监管框架。',
    url: '#',
    tags: ['征求意见', '监管条例', '立法'],
  },
  {
    id: '6',
    title: '上海市商业保理公司监督管理指引',
    source: '上海市地方金融监督管理局',
    publishDate: '2024-02-28',
    category: 'local',
    isPinned: false,
    summary: '上海市出台商业保理公司监督管理指引，规范本市商业保理公司经营行为。',
    url: '#',
    tags: ['上海', '地方政策', '监管'],
  },
  {
    id: '7',
    title: '广东省商业保理行业高质量发展实施方案',
    source: '广东省地方金融监督管理局',
    publishDate: '2023-12-15',
    category: 'local',
    isPinned: false,
    summary: '广东省制定商业保理行业高质量发展实施方案，推动行业创新发展。',
    url: '#',
    tags: ['广东', '地方政策', '发展'],
  },
  {
    id: '8',
    title: '深圳市商业保理行业统计监测工作方案',
    source: '深圳市地方金融监督管理局',
    publishDate: '2023-09-20',
    category: 'local',
    isPinned: false,
    summary: '深圳市建立商业保理行业统计监测体系，加强风险预警能力。',
    url: '#',
    tags: ['深圳', '统计监测', '风险预警'],
  },
  {
    id: '9',
    title: '关于对部分商业保理公司开展现场检查的通知',
    source: '北京市地方金融监督管理局',
    publishDate: '2024-04-10',
    category: 'supervision',
    isPinned: false,
    summary: '北京市地方金融监管局决定对部分商业保理公司开展现场检查，强化合规监管。',
    url: '#',
    tags: ['现场检查', '北京', '合规'],
  },
]

const categories = [
  { id: 'all', name: '全部', count: policies.length },
  { id: 'central', name: '中央政策', count: policies.filter(p => p.category === 'central').length },
  { id: 'local', name: '地方政策', count: policies.filter(p => p.category === 'local').length },
  { id: 'supervision', name: '监管动态', count: policies.filter(p => p.category === 'supervision').length },
  { id: 'draft', name: '征求意见稿', count: policies.filter(p => p.category === 'draft').length },
]

export default function PolicyPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredPolicies = policies.filter((policy) => {
    const matchesCategory = activeCategory === 'all' || policy.category === activeCategory
    const matchesSearch =
      searchQuery === '' ||
      policy.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      policy.summary.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const pinnedPolicies = filteredPolicies.filter(p => p.isPinned)
  const normalPolicies = filteredPolicies.filter(p => !p.isPinned)

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <main className="flex-1">
        <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              行业政策速递
            </h1>
            <p className="text-lg text-blue-100">
              聚焦监管动态，助力合规经营
            </p>
          </div>
        </div>

        <div className="bg-gray-50 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: '中国人民银行', icon: '🏦', url: 'https://www.pbc.gov.cn', desc: '央行官网' },
                { name: '国家金融监督管理总局', icon: '📋', url: 'https://www.cbirc.gov.cn', desc: '银保监会官网' },
                { name: '地方金融监管局', icon: '🏛️', url: '#', desc: '各省金融局' },
                { name: '商业保理专委会', icon: '🤝', url: 'http://www.cfie.org.cn', desc: '行业协会' },
              ].map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center p-4 bg-white rounded-xl border border-gray-200 
                             hover:border-blue-300 hover:shadow-md transition-all duration-200"
                >
                  <span className="text-3xl mb-2">{item.icon}</span>
                  <span className="text-sm font-medium text-gray-900">{item.name}</span>
                  <span className="text-xs text-gray-500 mt-1">{item.desc}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-b border-gray-200 bg-white sticky top-16 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex space-x-1 overflow-x-auto py-4">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap
                             transition-colors duration-200
                             ${activeCategory === cat.id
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
          {pinnedPolicies.length > 0 && (
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">
                📌 重要政策
              </h3>
              <div className="space-y-4">
                {pinnedPolicies.map((policy) => (
                  <article key={policy.id} className="bg-gradient-to-r from-amber-50 to-white rounded-xl border border-amber-200 p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded text-xs font-medium">
                          置顶
                        </span>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium
                          ${policy.category === 'central' ? 'bg-blue-100 text-blue-700' : ''}
                          ${policy.category === 'local' ? 'bg-green-100 text-green-700' : ''}
                          ${policy.category === 'supervision' ? 'bg-amber-100 text-amber-700' : ''}
                          ${policy.category === 'draft' ? 'bg-purple-100 text-purple-700' : ''}
                        `}>
                          {categoryLabels[policy.category]}
                        </span>
                      </div>
                      <span className="text-sm text-gray-500">{policy.publishDate}</span>
                    </div>

                    <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-blue-700">
                      <a href={policy.url} target="_blank" rel="noopener noreferrer">
                        {policy.title}
                      </a>
                    </h3>

                    <p className="text-sm text-gray-500 mb-3">
                      来源：{policy.source}
                    </p>

                    <p className="text-sm text-gray-600 leading-relaxed mb-4">
                      {policy.summary}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-amber-100">
                      <div className="flex flex-wrap gap-2">
                        {policy.tags.map((tag) => (
                          <span key={tag} className="px-2 py-0.5 bg-amber-100 text-amber-700 rounded text-xs">
                            #{tag}
                          </span>
                        ))}
                      </div>
                      <a
                        href={policy.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                      >
                        查看原文 →
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-4">
            {normalPolicies.map((policy) => (
              <article key={policy.id} className="bg-white rounded-xl border border-gray-200 p-6 
                                                  transition-all duration-200 hover:shadow-md hover:border-blue-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium
                      ${policy.category === 'central' ? 'bg-blue-100 text-blue-700' : ''}
                      ${policy.category === 'local' ? 'bg-green-100 text-green-700' : ''}
                      ${policy.category === 'supervision' ? 'bg-amber-100 text-amber-700' : ''}
                      ${policy.category === 'draft' ? 'bg-purple-100 text-purple-700' : ''}
                    `}>
                      {categoryLabels[policy.category]}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">{policy.publishDate}</span>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-blue-700">
                  <a href={policy.url} target="_blank" rel="noopener noreferrer">
                    {policy.title}
                  </a>
                </h3>

                <p className="text-sm text-gray-500 mb-3">
                  来源：{policy.source}
                </p>

                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  {policy.summary}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex flex-wrap gap-2">
                    {policy.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={policy.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                  >
                    查看原文 →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}