'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import {
  Home, ChevronRight, ClipboardCheck, CheckCircle2, AlertTriangle,
  XCircle, Info, RotateCcw, Download, ChevronDown, ChevronUp, Search
} from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

interface CheckItem {
  id: string
  text: string
  tip?: string
}

interface Section {
  id: string
  title: string
  icon: string
  items: CheckItem[]
}

const checklistData: Section[] = [
  {
    id: 'qualification',
    title: '主体资质与准入合规',
    icon: '🏢',
    items: [
      { id: 'q1', text: '保理公司已完成工商登记并持有效营业执照', tip: '营业执照经营范围应明确包含"保理"字样' },
      { id: 'q2', text: '已完成地方金融监管部门备案登记', tip: '各地金融局/金融办备案，如深圳前海、天津滨海等' },
      { id: 'q3', text: '实缴注册资本符合监管要求（不低于5000万元人民币）', tip: '205号文要求商业保理企业注册资本为实缴货币资本' },
      { id: 'q4', text: '高管团队具备金融从业经验（至少2名高管具有3年以上金融从业经验）', tip: '监管对高管任职资格有明确要求' },
      { id: 'q5', text: '未从事吸收存款、发放贷款等非法金融活动', tip: '商业保理企业不得混业经营' },
      { id: 'q6', text: '风险资产总额未超过净资产的10倍', tip: '杠杆率限制，205号文核心监管指标' },
      { id: 'q7', text: '已建立关联交易管理制度并有效执行', tip: '关联交易须符合公允原则，防止利益输送' },
    ],
  },
  {
    id: 'kyc',
    title: '客户尽职调查（KYC）合规',
    icon: '🔍',
    items: [
      { id: 'k1', text: '已完整收集卖方（融资方）基础信息：营业执照、章程、股东名册、法定代表人身份证明', tip: '建立完整的客户档案' },
      { id: 'k2', text: '已核查卖方实际控制人及受益所有人信息', tip: '穿透至自然人，满足反洗钱要求' },
      { id: 'k3', text: '已确认卖方不属于失信被执行人名单', tip: '通过中国执行信息公开网核查' },
      { id: 'k4', text: '已核查卖方经营异常情况（工商异常、税务异常等）', tip: '国家企业信用信息公示系统、天眼查等' },
      { id: 'k5', text: '已对买方（债务人）进行基本情况核实', tip: '买方资信直接影响应收账款质量' },
      { id: 'k6', text: '已核查买卖双方是否存在关联关系', tip: '关联交易需特别关注交易真实性及定价公允性' },
      { id: 'k7', text: '卖方近一年无重大违法违规记录', tip: '包括但不限于环保、税务、劳动用工等领域' },
    ],
  },
  {
    id: 'receivables',
    title: '应收账款基础资产合规',
    icon: '📋',
    items: [
      { id: 'r1', text: '应收账款真实、合法、有效，不存在虚构或虚增', tip: '核心合规要求，须核查合同、发票、发运单等底层文件' },
      { id: 'r2', text: '应收账款权属清晰，不存在权利瑕疵或争议', tip: '未被质押、冻结、扣押，无其他权利负担' },
      { id: 'r3', text: '应收账款具有可转让性，无禁止或限制转让约定', tip: '核查基础商务合同中是否有禁止转让条款' },
      { id: 'r4', text: '已核查应收账款对应的基础交易合同、发票、发运单据等', tip: '"三单"齐全：合同+发票+发运/验收单据' },
      { id: 'r5', text: '应收账款未超过诉讼时效', tip: '一般诉讼时效为3年' },
      { id: 'r6', text: '已在中登网完成应收账款转让登记', tip: '转让登记具有对抗第三人的公示效力' },
      { id: 'r7', text: '单一债务人的应收账款集中度未超过净资产的50%', tip: '风险集中度控制要求' },
      { id: 'r8', text: '应收账款不存在商业纠纷（质量纠纷、退货纠纷等）', tip: '商业纠纷可能导致付款义务被抵销或拒绝履行' },
      { id: 'r9', text: '不涉及特许经营、行政事业收费等不可转让债权', tip: '《民法典》第五百四十五条规定不可转让的情形' },
    ],
  },
  {
    id: 'contract',
    title: '合同与法律文件合规',
    icon: '📝',
    items: [
      { id: 'c1', text: '保理合同采用书面形式，合同要素完整', tip: '包括融资金额、费率、期限、追索权安排、违约责任等' },
      { id: 'c2', text: '保理合同明确约定保理类型（有追索/无追索）', tip: '有追索权与无追索权的法律后果不同' },
      { id: 'c3', text: '应收账款转让通知书已送达买方（债务人）并取得回执', tip: '转让通知是债权转让对债务人发生效力的前提' },
      { id: 'c4', text: '保理合同利率/费率未超过民间借贷司法保护上限（LPR×4）', tip: '当前上限13.8%，超过部分可能不被法院支持' },
      { id: 'c5', text: '合同签署人具有合法授权（法定代表人签字或授权代表签署+公章）', tip: '核查委托授权书的有效性和权限范围' },
      { id: 'c6', text: '卖方出具的应收账款转让申请/确认函内容完整', tip: '明确转让标的、转让金额、转让日期等' },
      { id: 'c7', text: '暗保理已关注通知时机及买方抗辩风险', tip: '暗保理中转让通知延迟行使可能导致抗辩权' },
      { id: 'c8', text: '合同争议解决条款明确（诉讼/仲裁、管辖地）', tip: '推荐约定保理商所在地有管辖权法院' },
    ],
  },
  {
    id: 'aml',
    title: '反洗钱合规（AML）',
    icon: '🛡️',
    items: [
      { id: 'a1', text: '已建立反洗钱内控制度并有效执行', tip: '包括客户身份识别、大额交易和可疑交易报告等制度' },
      { id: 'a2', text: '已完成客户身份识别（CDD），留存客户身份资料', tip: '身份资料自业务关系结束后至少保存5年' },
      { id: 'a3', text: '已对客户进行洗钱风险评估并划分风险等级', tip: '高风险客户须采取强化尽职调查措施（EDD）' },
      { id: 'a4', text: '大额交易已按规定履行报告义务', tip: '单笔或当日累计5万元以上现金交易须报告' },
      { id: 'a5', text: '未发现与制裁名单主体（联合国、OFAC等）有业务往来', tip: '须定期筛查制裁名单' },
      { id: 'a6', text: '不存在帮助客户规避外汇管制或跨境转移资金的行为', tip: '保理业务须严格遵守外汇管理相关规定' },
      { id: 'a7', text: '已对交易背景进行穿透式审查，确认存在真实贸易背景', tip: '防止虚假贸易背景下的洗钱行为' },
    ],
  },
  {
    id: 'data',
    title: '数据合规与信息安全',
    icon: '🔐',
    items: [
      { id: 'd1', text: '已取得客户个人信息收集、使用的合法授权', tip: '《个人信息保护法》要求"告知-同意"机制' },
      { id: 'd2', text: '客户数据存储及传输已采取必要的技术保护措施', tip: '加密传输、访问权限控制、日志审计等' },
      { id: 'd3', text: '未将客户信息非法出售或提供给第三方', tip: '违反《个人信息保护法》可能面临高额罚款' },
      { id: 'd4', text: '已制定数据安全事件应急预案', tip: '发生数据泄露时应在72小时内向监管部门报告' },
      { id: 'd5', text: '征信查询已取得客户书面授权', tip: '未经授权查询征信报告属违规行为' },
      { id: 'd6', text: '业务系统和数据存储符合等保要求（至少二级）', tip: '信息系统安全等级保护是强制性要求' },
    ],
  },
  {
    id: 'tax',
    title: '税务合规',
    icon: '💰',
    items: [
      { id: 't1', text: '保理利息收入已按规定开具增值税发票', tip: '保理业务属于金融服务，适用增值税税率6%（一般纳税人）' },
      { id: 't2', text: '已按照权责发生制确认利息收入并申报纳税', tip: '分期收息的保理业务须按合同约定收款日确认收入' },
      { id: 't3', text: '应收账款转让是否涉及印花税已按规定处理', tip: '债权转让合同不属于印花税征税范围' },
      { id: 't4', text: '坏账损失的税前扣除已符合税法规定条件', tip: '须有法院判决、清算文件等法定证据' },
      { id: 't5', text: '跨境保理业务涉及的非居民企业所得税已依法扣缴', tip: '对外付汇时须关注税务扣缴义务' },
    ],
  },
  {
    id: 'regulatory',
    title: '监管报备与持续合规',
    icon: '📊',
    items: [
      { id: 'g1', text: '已按时向金融监管部门报送月度/季度经营数据', tip: '包括业务量、风险指标、关联交易等' },
      { id: 'g2', text: '已按要求接入地方金融监管信息系统（如有）', tip: '多地在推进监管信息系统的接入工作' },
      { id: 'g3', text: '重大事项（股权变更、高管变更、重大诉讼等）已及时报告', tip: '重大事项发生之日起5个工作日内报告' },
      { id: 'g4', text: '年度审计报告按时完成并报送', tip: '须委托具有证券期货业务资格的会计师事务所' },
      { id: 'g5', text: '已建立合规管理体系并设置合规岗位/部门', tip: '合规部门独立于业务部门，直接向管理层报告' },
      { id: 'g6', text: '员工不存在利用职务便利谋取不正当利益的情况', tip: '建立员工行为规范及利益冲突管理制度' },
    ],
  },
]

function getScoreLevel(rate: number): { label: string; color: string; bg: string; icon: JSX.Element } {
  if (rate >= 90) return { label: '优秀', color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-200', icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" /> }
  if (rate >= 75) return { label: '良好', color: 'text-blue-700', bg: 'bg-blue-50 border-blue-200', icon: <CheckCircle2 className="w-5 h-5 text-blue-600" /> }
  if (rate >= 60) return { label: '需关注', color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200', icon: <AlertTriangle className="w-5 h-5 text-amber-600" /> }
  return { label: '高风险', color: 'text-red-700', bg: 'bg-red-50 border-red-200', icon: <XCircle className="w-5 h-5 text-red-600" /> }
}

export default function ComplianceChecklistPage() {
  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {}
    checklistData.forEach(s => { init[s.id] = true })
    return init
  })
  const [showTip, setShowTip] = useState<string | null>(null)
  const [lastSaved, setLastSaved] = useState<string | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('compliance-checklist')
      if (saved) {
        const data = JSON.parse(saved)
        setChecked(data.checked || {})
        setLastSaved(data.time || null)
      }
    } catch { /* ignore */ }
  }, [])

  useEffect(() => {
    try {
      const data = { checked, time: new Date().toLocaleString('zh-CN') }
      localStorage.setItem('compliance-checklist', JSON.stringify(data))
    } catch { /* ignore */ }
  }, [checked])

  const toggleCheck = (id: string) => {
    setChecked(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => ({ ...prev, [sectionId]: !prev[sectionId] }))
  }

  const resetAll = () => {
    if (confirm('确定要清除所有自查记录吗？此操作不可恢复。')) {
      setChecked({})
    }
  }

  const allItems = useMemo(() => checklistData.flatMap(s => s.items), [])
  const checkedCount = allItems.filter(item => checked[item.id]).length
  const totalCount = allItems.length
  const passRate = totalCount > 0 ? (checkedCount / totalCount * 100) : 0

  const sectionStats = useMemo(() => {
    return checklistData.map(section => {
      const items = section.items
      const done = items.filter(i => checked[i.id]).length
      return { ...section, done, total: items.length, rate: items.length > 0 ? done / items.length * 100 : 0 }
    })
  }, [checked])

  const undoneItems = useMemo(() => {
    return allItems.filter(item => !checked[item.id])
  }, [checked])

  const scoreLevel = getScoreLevel(passRate)

  const handleExport = () => {
    const lines: string[] = []
    lines.push('保理业务合规自查报告')
    lines.push(`生成时间：${new Date().toLocaleString('zh-CN')}`)
    lines.push(`整体完成率：${passRate.toFixed(1)}%  |  达标项：${checkedCount}/${totalCount}  |  评级：${scoreLevel.label}`)
    lines.push('')
    sectionStats.forEach(s => {
      lines.push(`【${s.title}】完成率：${s.rate.toFixed(0)}% (${s.done}/${s.total})`)
      s.items.forEach(item => {
        const mark = checked[item.id] ? '☑' : '☐'
        lines.push(`  ${mark} ${item.text}`)
        if (!checked[item.id] && item.tip) {
          lines.push(`     ⚠ ${item.tip}`)
        }
      })
      lines.push('')
    })
    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `保理业务合规自查报告_${new Date().toISOString().slice(0, 10)}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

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
            <Link href="/" className="hover:text-blue-700 transition-colors">合规工具</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">合规自查清单</span>
          </nav>

          {/* Title */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <ClipboardCheck className="w-7 h-7 text-blue-700" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">合规自查清单</h1>
                <p className="text-sm text-gray-500 mt-1">保理业务合规性自查清单 · 共 {totalCount} 项</p>
              </div>
            </div>
          </div>

          {/* Score Overview */}
          <div className={`rounded-xl border p-6 mb-6 ${scoreLevel.bg}`}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {scoreLevel.icon}
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className={`text-3xl font-bold ${scoreLevel.color}`}>{passRate.toFixed(0)}%</span>
                    <span className={`text-sm font-medium ${scoreLevel.color}`}>{scoreLevel.label}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">
                    已达标 {checkedCount}/{totalCount} 项
                    {lastSaved && <span className="ml-2">· 自动保存于 {lastSaved}</span>}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={resetAll}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-white border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  重置
                </button>
                <button
                  onClick={handleExport}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-blue-800 text-white hover:bg-blue-900 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  导出报告
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${passRate}%`,
                  background: passRate >= 90 ? '#059669' : passRate >= 75 ? '#2563eb' : passRate >= 60 ? '#d97706' : '#dc2626',
                }}
              />
            </div>

            {/* Section Mini Stats */}
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {sectionStats.map(s => (
                <div key={s.id} className="text-center">
                  <div className="text-xs text-gray-500">{s.title.slice(0, 6)}</div>
                  <div className={`text-sm font-semibold ${s.rate === 100 ? 'text-emerald-600' : s.rate >= 50 ? 'text-blue-600' : 'text-amber-600'}`}>
                    {s.done}/{s.total}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Undone Alert */}
          {undoneItems.length > 0 && undoneItems.length <= totalCount && (
            <div className="bg-amber-50 rounded-xl border border-amber-200 p-4 mb-6">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-amber-800">尚有 {undoneItems.length} 项未完成，请逐项核查</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {undoneItems.slice(0, 8).map(item => (
                      <button
                        key={item.id}
                        onClick={() => {
                          const section = checklistData.find(s => s.items.some(i => i.id === item.id))
                          if (section) setExpandedSections(prev => ({ ...prev, [section.id]: true }))
                          setTimeout(() => {
                            document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                          }, 200)
                        }}
                        className="text-xs px-2 py-0.5 rounded bg-white border border-amber-200 text-amber-700 hover:bg-amber-100 transition-colors cursor-pointer"
                      >
                        {item.text.length > 20 ? item.text.slice(0, 20) + '...' : item.text}
                      </button>
                    ))}
                    {undoneItems.length > 8 && (
                      <span className="text-xs text-amber-500 py-1">...还有 {undoneItems.length - 8} 项</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Checklist Sections */}
          <div className="space-y-4">
            {sectionStats.map(section => (
              <div key={section.id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                {/* Section Header */}
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{section.icon}</span>
                    <div className="text-left">
                      <h2 className="text-base font-semibold text-gray-900">{section.title}</h2>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {section.done}/{section.total} 项已完成
                        {section.rate === 100 && <span className="text-emerald-600 ml-1">✓ 全部达标</span>}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {/* Section Mini Progress */}
                    <div className="hidden sm:block w-20 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${section.rate}%`,
                          background: section.rate === 100 ? '#059669' : section.rate >= 50 ? '#2563eb' : '#d97706',
                        }}
                      />
                    </div>
                    {expandedSections[section.id] ? (
                      <ChevronUp className="w-4 h-4 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                </button>

                {/* Section Items */}
                {expandedSections[section.id] && (
                  <div className="border-t border-gray-100 divide-y divide-gray-100">
                    {section.items.map((item) => {
                      const isChecked = checked[item.id]
                      return (
                        <div
                          key={item.id}
                          id={item.id}
                          className={`px-6 py-3.5 flex items-start gap-3 cursor-pointer transition-colors hover:bg-gray-50 ${
                            isChecked ? 'bg-emerald-50/30' : ''
                          }`}
                          onClick={() => toggleCheck(item.id)}
                        >
                          <div className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center mt-0.5 transition-colors ${
                            isChecked
                              ? 'bg-emerald-600 border-emerald-600'
                              : 'border-gray-300 hover:border-blue-400'
                          }`}>
                            {isChecked && <CheckCircle2 className="w-4 h-4 text-white" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <span className={`text-sm ${isChecked ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                                {item.text}
                              </span>
                              {item.tip && (
                                <button
                                  onClick={e => { e.stopPropagation(); setShowTip(showTip === item.id ? null : item.id) }}
                                  className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs transition-colors ${
                                    showTip === item.id
                                      ? 'bg-blue-100 text-blue-600'
                                      : 'bg-gray-100 text-gray-400 hover:bg-blue-50 hover:text-blue-500'
                                  }`}
                                >
                                  <Info className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                            {showTip === item.id && item.tip && (
                              <div className="mt-2 p-3 bg-blue-50 rounded-lg border border-blue-100">
                                <p className="text-xs text-blue-700">{item.tip}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
