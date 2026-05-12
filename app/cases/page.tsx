'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

interface Case {
  id: string
  title: string
  tool: string
  toolId: string
  summary: string
  background: string
  painPoints: string[]
  solution: string
  results: string[]
  keyInsight: string
}

const tools = [
  { id: 'all', name: '全部', count: 10 },
  { id: 'zhongdeng', name: '中登跳转', count: 2 },
  { id: 'interest', name: '利息计算', count: 2 },
  { id: 'discount', name: '贴现计算', count: 1 },
  { id: 'rate', name: '费率计算', count: 1 },
  { id: 'contract', name: '合同模板', count: 2 },
  { id: 'compliance', name: '合规自查', count: 1 },
  { id: 'glossary', name: '术语词典', count: 1 },
]

const cases: Case[] = [
  {
    id: '1',
    title: '防范应收账款重复转让风险',
    tool: '中登跳转',
    toolId: 'zhongdeng',
    summary: '通过中登查询快速发现重复登记，有效防范融资风险',
    background: '张经理是某商业保理公司的风控负责人，审核一笔3000万元保理业务时，需要验证应收账款是否已被其他保理公司登记。',
    painPoints: ['查询效率低，每笔业务需要5-10分钟', '登录繁琐，需要U盾验证', '无法快速判断账款是否已被登记'],
    solution: '使用中登跳转工具，输入企业信息一键跳转到中登系统，直接定位到相关登记记录。',
    results: ['查询时间从10分钟缩短到30秒', '快速发现该笔账款已被登记2000万元', '及时调整融资方案，仅对未登记部分提供融资', '有效防范了重复融资风险'],
    keyInsight: '应收账款重复转让是保理业务的重要风险点，通过中登查询可以有效验证应收账款的法律状态。',
  },
  {
    id: '2',
    title: '快速计算保理融资成本',
    tool: '利息计算',
    toolId: 'interest-calculator',
    summary: '使用利息计算器快速对比不同保理公司报价，选择最优方案',
    background: '王经理是某核心企业的财务总监，需要比较不同保理公司的融资报价，选择成本最低的方案。',
    painPoints: ['不同保理公司的计息方式不一致', '手续费计算方式复杂', '难以横向比较不同报价的真实成本'],
    solution: '使用利息计算工具输入融资金额、期限、利率和手续费，获得详细成本明细和IRR计算结果。',
    results: ['30秒内完成成本测算', '统一使用IRR计算，方便横向比较', '清晰了解各项费用构成', '为商务谈判提供数据支撑'],
    keyInsight: '通过标准化的成本计算工具，可以快速准确地比较不同融资方案的真实成本。',
  },
  {
    id: '3',
    title: '应收账款转让合同快速起草',
    tool: '合同模板',
    toolId: 'contract-template',
    summary: '使用合同模板工具快速生成规范的应收账款转让合同',
    background: '赵总需要为新客户起草应收账款转让合同，用于向核心企业确权。',
    painPoints: ['每次业务需要重新起草合同，耗时2-3小时', '条款细节容易遗漏或写错', '法务审核周期长，影响业务进度'],
    solution: '使用合同模板工具，填写关键信息后自动生成规范的合同文本，一键导出Word格式。',
    results: ['起草时间从3小时缩短到10分钟', '合同条款完整规范，法务审核通过率高', '批量业务可快速生成多份合同', '提升业务效率，加快放款速度'],
    keyInsight: '标准化的合同模板可以显著提高业务效率，降低合规风险。',
  },
  {
    id: '4',
    title: '新业务合规性检查',
    tool: '合规自查',
    toolId: 'compliance-checklist',
    summary: '使用合规自查工具全面检查业务合规性',
    background: '风控部门需要对新业务进行全面的合规性自查，确保符合监管要求。',
    painPoints: ['合规检查项目繁多，容易遗漏', '不同业务类型检查重点不同', '人工检查效率低，耗时1-2天'],
    solution: '使用合规自查工具选择业务类型，系统自动生成检查清单，逐项打分生成合规报告。',
    results: ['检查时间从2天缩短到2小时', '检查项全面覆盖，无遗漏', '发现潜在合规问题，提前规避风险', '生成标准化合规报告，便于存档'],
    keyInsight: '系统化的合规检查工具可以有效降低合规风险，提高检查效率。',
  },
  {
    id: '5',
    title: '批量查询核心企业应付账款情况',
    tool: '中登跳转',
    toolId: 'zhongdeng',
    summary: '使用批量查询功能快速了解核心企业的应收账款分布',
    background: '李总计划开展反向保理业务，需要对某大型连锁超市集团进行尽职调查。',
    painPoints: ['传统方式需要逐笔查询，效率极低', '人工操作容易出错', '难以形成系统性的数据分析报告'],
    solution: '使用中登跳转工具的批量查询功能，导入供应商名单一键生成查询报告。',
    results: ['30分钟内完成50家供应商的批量查询', '发现23家供应商已有应收账款登记记录', '识别出潜在的业务合作机会', '生成可视化分析报告，辅助业务决策'],
    keyInsight: '批量查询功能可以帮助保理商快速了解目标企业的应收账款状况，发现业务机会。',
  },
  {
    id: '6',
    title: '票据贴现决策分析',
    tool: '贴现计算',
    toolId: 'discount-calculator',
    summary: '使用贴现计算器分析票据贴现的成本收益',
    background: '刘经理收到一张500万元的银行承兑汇票，需要决定是贴现还是持有到期。',
    painPoints: ['不清楚当前贴现利率水平', '手动计算贴现利息容易出错', '难以对比机会成本'],
    solution: '使用贴现计算器输入票面金额、到期日和贴现利率，获得详细的贴现成本分析。',
    results: ['快速得出贴现损失金额', '综合决策选择贴现获取流动性', '为资金管理提供数据支撑'],
    keyInsight: '贴现计算器可以帮助企业做出更明智的资金决策。',
  },
  {
    id: '7',
    title: '保理业务IRR精准测算',
    tool: '费率计算',
    toolId: 'factoring-rate',
    summary: '使用费率计算工具精准测算保理业务的内部收益率',
    background: '财务小张需要计算一笔保理业务的真实收益率，支持定价决策。',
    painPoints: ['服务费的收取方式影响实际收益率', '一次性收取与分期收取IRR不同', '需要准确计算业务真实回报'],
    solution: '使用费率计算工具进行现金流建模，自动计算IRR。',
    results: ['精确计算业务IRR，支持定价决策', '对比不同定价策略下的IRR', '为风控评审提供客观数据依据'],
    keyInsight: '准确的IRR计算是保理业务定价和风险管理的基础。',
  },
  {
    id: '8',
    title: '暗保理合同条款定制',
    tool: '合同模板',
    toolId: 'contract-template',
    summary: '使用暗保理合同模板定制特殊条款',
    background: '供应商希望使用暗保理模式，但不希望核心企业知道，需要定制保密条款。',
    painPoints: ['暗保理合同条款设计复杂', '保密义务、通知触发条件等条款容易遗漏', '缺乏暗保理合同经验'],
    solution: '使用暗保理合同模板，自动包含暗保理特殊条款，根据实际情况调整参数。',
    results: ['专业合同条款覆盖暗保理核心风险点', '保护供应商商业秘密，满足业务需求', '法务审核一次通过，业务顺利推进'],
    keyInsight: '标准化的暗保理合同模板可以帮助保理商快速开展暗保理业务。',
  },
  {
    id: '9',
    title: '等额本息 vs 先息后本方案对比',
    tool: '利息计算',
    toolId: 'interest-calculator',
    summary: '使用利息计算器对比不同还款方式的现金流',
    background: '陈总需要在等额本息和先息后本两种还款方式中做出选择。',
    painPoints: ['两种还款方式现金流不同，难以直观比较', '需要考虑公司现金流状况'],
    solution: '使用利息计算器进行对比分析，查看两种方案的月还款额和总利息。',
    results: ['直观对比两种方案的总利息差异', '分析现金流压力，选择合适方案', '平衡资金压力，优化财务安排'],
    keyInsight: '通过工具进行量化分析，可以做出更科学的财务决策。',
  },
  {
    id: '10',
    title: '快速理解反向保理业务',
    tool: '术语词典',
    toolId: 'glossary',
    summary: '使用术语词典快速学习保理专业术语',
    background: '小林是银行客户经理，需要快速理解反向保理业务的核心概念。',
    painPoints: ['对保理术语不太熟悉', '需要快速掌握核心概念'],
    solution: '使用术语词典查询反向保理等术语，获得详细解释和相关术语关联。',
    results: ['5分钟内理解反向保理核心概念', '术语关联学习，形成知识体系', '快速具备与客户沟通的专业能力'],
    keyInsight: '术语词典是保理从业者学习和复习专业知识的重要工具。',
  },
]

export default function CasesPage() {
  const [activeTool, setActiveTool] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCase, setSelectedCase] = useState<Case | null>(null)

  const filteredCases = cases.filter((caseItem) => {
    const matchesTool = activeTool === 'all' || caseItem.toolId === activeTool
    const matchesSearch =
      searchQuery === '' ||
      caseItem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      caseItem.summary.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesTool && matchesSearch
  })

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <main className="flex-1">
        <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              工具使用案例
            </h1>
            <p className="text-lg text-blue-100">
              真实业务场景，工具赋能实践
            </p>
          </div>
        </div>

        <div className="border-b border-gray-200 bg-white sticky top-16 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-2 py-4">
              {tools.map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => setActiveTool(tool.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                    activeTool === tool.id
                      ? 'bg-blue-800 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {tool.name} ({tool.count})
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {filteredCases.map((caseItem) => (
              <article
                key={caseItem.id}
                onClick={() => setSelectedCase(caseItem)}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden transition-all duration-200 hover:shadow-md hover:border-blue-200 cursor-pointer"
              >
                <div className="px-6 pt-6">
                  <span className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                    🔧 {caseItem.tool}
                  </span>
                </div>

                <div className="px-6 py-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {caseItem.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {caseItem.summary}
                  </p>
                </div>

                <div className="px-6 pb-4">
                  <div className="flex flex-wrap gap-2">
                    {caseItem.results.slice(0, 3).map((result, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 text-xs text-emerald-700 bg-emerald-50 px-2 py-1 rounded"
                      >
                        ✓ {result.split('：')[0]}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs text-gray-500">查看详情 →</span>
                  <Link
                    href={`/tools/${caseItem.toolId}`}
                    className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                  >
                    使用该工具
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />

      {selectedCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSelectedCase(null)} />
          <div className="relative bg-white rounded-2xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-2xl">
              <div>
                <span className="inline-flex items-center px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-xs font-medium mb-2">
                  {selectedCase.tool}
                </span>
                <h2 className="text-xl font-bold text-gray-900">{selectedCase.title}</h2>
              </div>
              <button
                onClick={() => setSelectedCase(null)}
                className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
              >
                ×
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                  📋 业务背景
                </h3>
                <p className="text-gray-700">{selectedCase.background}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                  😤 业务痛点
                </h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  {selectedCase.painPoints.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                  🔧 工具应用
                </h3>
                <p className="text-gray-700">{selectedCase.solution}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                  ✨ 应用效果
                </h3>
                <ul className="space-y-2">
                  {selectedCase.results.map((result, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-500 mt-0.5">✓</span>
                      <span className="text-gray-700">{result}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                <p className="text-blue-800 font-medium mb-1">💡 关键启示</p>
                <p className="text-blue-700 text-sm">{selectedCase.keyInsight}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
