'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Home, ChevronRight, Calculator, Info } from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Input } from '@/components/ui/input'

type CalcMode = 'factoring' | 'overdue'

type InterestMethod = 'headNoTail' | 'headAndTail' | 'actual360'

type RepayMethod = 'once' | 'monthly' | 'quarterly' | 'equalInstallment' | 'equalPrincipal'

interface ScheduleRow {
  period: number
  date: string
  beginPrincipal: number
  interest: number
  principal: number
  endPrincipal: number
  total: number
}

interface FactoringResult {
  totalInterest: number
  totalPayable: number
  dailyAvgInterest: number
  effectiveRate: number
  schedule: ScheduleRow[]
  scheduleTotal: { interest: number; principal: number; total: number }
}

interface OverdueResult {
  totalInterest: number
  dailyInterest: number
  totalPayable: number
  compoundExtra: number
  compoundRate: number
  isCompound: boolean
}

type CalcResult = { mode: 'factoring'; data: FactoringResult } | { mode: 'overdue'; data: OverdueResult }

const PERIOD_DAYS: Record<string, number> = { monthly: 30, quarterly: 90 }

const REPAY_LABELS: Record<RepayMethod, string> = {
  once: '到期一次还本付息',
  monthly: '按月付息到期还本',
  quarterly: '按季付息到期还本',
  equalInstallment: '等额本息',
  equalPrincipal: '等额本金',
}

function fmtNum(n: number): string {
  return n.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function addDays(date: Date, days: number): Date {
  const d = new Date(date)
  d.setDate(d.getDate() + days)
  return d
}

function addMonths(date: Date, months: number): Date {
  const d = new Date(date)
  const targetMonth = d.getMonth() + months
  d.setMonth(targetMonth)
  if (d.getMonth() !== targetMonth % 12) {
    d.setDate(0)
  }
  return d
}

function calcFactoring(
  amountStr: string,
  rateStr: string,
  daysStr: string,
  interestMethod: InterestMethod,
  repayMethod: RepayMethod,
  disburseDateStr: string
): FactoringResult {
  const principalWan = parseFloat(amountStr)
  const ratePct = parseFloat(rateStr)
  const inputDays = parseFloat(daysStr)

  let effectiveDays: number
  let denominator: number

  if (interestMethod === 'headNoTail') {
    effectiveDays = inputDays
    denominator = 365
  } else if (interestMethod === 'headAndTail') {
    effectiveDays = inputDays + 1
    denominator = 365
  } else {
    effectiveDays = inputDays
    denominator = 360
  }

  const principal = principalWan * 10000
  const dailyRate = ratePct / 100 / denominator
  const totalInterest = principal * dailyRate * effectiveDays
  const totalPayable = principal + totalInterest
  const dailyAvgInterest = totalInterest / effectiveDays
  const effectiveRate = (totalInterest / principal) / (effectiveDays / 365) * 100

  const disburseDate = new Date(disburseDateStr)
  const schedule = generateSchedule(principal, dailyRate, effectiveDays, repayMethod, disburseDate)

  const scheduleTotal = schedule.reduce(
    (acc, row) => ({
      interest: acc.interest + row.interest,
      principal: acc.principal + row.principal,
      total: acc.total + row.total,
    }),
    { interest: 0, principal: 0, total: 0 }
  )

  return { totalInterest, totalPayable, dailyAvgInterest, effectiveRate, schedule, scheduleTotal }
}

function generateSchedule(
  principal: number,
  dailyRate: number,
  totalDays: number,
  repayMethod: RepayMethod,
  disburseDate: Date
): ScheduleRow[] {
  if (repayMethod === 'once') {
    const row: ScheduleRow = {
      period: 1,
      date: fmtDate(addDays(disburseDate, totalDays)),
      beginPrincipal: principal,
      interest: principal * dailyRate * totalDays,
      principal,
      endPrincipal: 0,
      total: principal + principal * dailyRate * totalDays,
    }
    return [row]
  }

  const periodDays = PERIOD_DAYS[repayMethod]
  if (!periodDays) {
    // equalInstallment or equalPrincipal
    return generateAmortizationSchedule(principal, dailyRate, totalDays, repayMethod, disburseDate)
  }

  // monthly or quarterly: interest-only periods + final principal period
  const fullPeriods = Math.floor(totalDays / periodDays)
  const remainingDays = totalDays % periodDays
  const rows: ScheduleRow[] = []
  let currentDate = new Date(disburseDate)
  let remaining = principal

  for (let i = 0; i < fullPeriods; i++) {
    currentDate = addMonths(currentDate, repayMethod === 'monthly' ? 1 : 3)
    const interest = principal * dailyRate * periodDays
    rows.push({
      period: i + 1,
      date: fmtDate(currentDate),
      beginPrincipal: remaining,
      interest,
      principal: 0,
      endPrincipal: remaining,
      total: interest,
    })
  }

  if (remainingDays > 0) {
    currentDate = addDays(currentDate, remainingDays)
    const interest = principal * dailyRate * remainingDays
    rows.push({
      period: rows.length + 1,
      date: fmtDate(currentDate),
      beginPrincipal: remaining,
      interest,
      principal,
      endPrincipal: 0,
      total: interest + principal,
    })
  } else {
    rows[rows.length - 1].principal = principal
    rows[rows.length - 1].endPrincipal = 0
    rows[rows.length - 1].total = rows[rows.length - 1].interest + principal
  }

  return rows
}

function generateAmortizationSchedule(
  principal: number,
  dailyRate: number,
  totalDays: number,
  repayMethod: RepayMethod,
  disburseDate: Date
): ScheduleRow[] {
  const periodDays = 30
  const n = Math.ceil(totalDays / periodDays)
  const monthlyRate = dailyRate * periodDays

  const rows: ScheduleRow[] = []
  let remaining = principal
  let currentDate = new Date(disburseDate)

  if (repayMethod === 'equalInstallment') {
    const pmt = n > 0 && monthlyRate > 0
      ? (principal * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1)
      : principal / n

    for (let i = 0; i < n; i++) {
      currentDate = addMonths(currentDate, 1)
      const interest = remaining * monthlyRate
      const principalPart = pmt - interest
      remaining -= principalPart
      rows.push({
        period: i + 1,
        date: fmtDate(currentDate),
        beginPrincipal: remaining + principalPart,
        interest,
        principal: principalPart,
        endPrincipal: Math.max(0, remaining),
        total: pmt,
      })
    }
  } else {
    const principalPerPeriod = principal / n
    for (let i = 0; i < n; i++) {
      currentDate = addMonths(currentDate, 1)
      const interest = remaining * monthlyRate
      remaining -= principalPerPeriod
      rows.push({
        period: i + 1,
        date: fmtDate(currentDate),
        beginPrincipal: remaining + principalPerPeriod,
        interest,
        principal: principalPerPeriod,
        endPrincipal: Math.max(0, remaining),
        total: principalPerPeriod + interest,
      })
    }
  }

  return rows
}

function calcOverdue(
  principalStr: string,
  rateStr: string,
  daysStr: string,
  isCompound: boolean
): OverdueResult {
  const principalWan = parseFloat(principalStr)
  const ratePct = parseFloat(rateStr)
  const totalDays = parseFloat(daysStr)

  const principal = principalWan * 10000
  const dailyRate = ratePct / 100 / 365

  let totalInterest: number
  let compoundExtra = 0
  let compoundRate = 0

  if (!isCompound) {
    totalInterest = principal * dailyRate * totalDays
  } else {
    const monthlyRate = ratePct / 100 / 12
    const fullMonths = Math.floor(totalDays / 30)
    const remainingDays = totalDays % 30

    let compoundPrincipal = principal
    let compoundInterest = 0
    for (let i = 0; i < fullMonths; i++) {
      const monthInterest = compoundPrincipal * monthlyRate
      compoundInterest += monthInterest
      compoundPrincipal += monthInterest
    }
    if (remainingDays > 0) {
      compoundInterest += compoundPrincipal * monthlyRate * (remainingDays / 30)
    }

    const simpleInterest = principal * dailyRate * totalDays
    totalInterest = compoundInterest
    compoundExtra = compoundInterest - simpleInterest
    compoundRate = compoundExtra / simpleInterest * 100
  }

  const dailyInterest = totalInterest / totalDays
  const totalPayable = principal + totalInterest

  return { totalInterest, dailyInterest, totalPayable, compoundExtra, compoundRate, isCompound }
}

function fmtDate(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function todayStr(): string {
  return fmtDate(new Date())
}

export default function InterestCalculatorPage() {
  const [mode, setMode] = useState<CalcMode>('factoring')

  // 保理
  const [amount, setAmount] = useState('')
  const [rate, setRate] = useState('8')
  const [days, setDays] = useState('')
  const [interestMethod, setInterestMethod] = useState<InterestMethod>('headNoTail')
  const [repayMethod, setRepayMethod] = useState<RepayMethod>('once')
  const [disburseDate, setDisburseDate] = useState(todayStr())

  // 逾期
  const [overduePrincipal, setOverduePrincipal] = useState('')
  const [overdueRate, setOverdueRate] = useState('18')
  const [overdueDays, setOverdueDays] = useState('')
  const [isCompound, setIsCompound] = useState(false)

  const [result, setResult] = useState<CalcResult | null>(null)

  const handleCalculate = () => {
    if (mode === 'factoring') {
      const a = parseFloat(amount)
      const r = parseFloat(rate)
      const d = parseFloat(days)
      if (isNaN(a) || isNaN(r) || isNaN(d)) { alert('请输入有效数字'); return }
      const data = calcFactoring(amount, rate, days, interestMethod, repayMethod, disburseDate)
      setResult({ mode: 'factoring', data })
    } else {
      const p = parseFloat(overduePrincipal)
      const r = parseFloat(overdueRate)
      const d = parseFloat(overdueDays)
      if (isNaN(p) || isNaN(r) || isNaN(d)) { alert('请输入有效数字'); return }
      const data = calcOverdue(overduePrincipal, overdueRate, overdueDays, isCompound)
      setResult({ mode: 'overdue', data })
    }
  }

  const switchMode = (m: CalcMode) => {
    setMode(m)
    setResult(null)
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
            <Link href="/" className="hover:text-blue-700 transition-colors">计算工具</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">利息计算器</span>
          </nav>

          {/* Title */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <Calculator className="w-7 h-7 text-blue-700" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">利息计算器</h1>
                <p className="text-sm text-gray-500 mt-1">保理业务利息、逾期利息计算</p>
              </div>
            </div>
          </div>

          {/* Mode Tabs */}
          <div className="border-b border-gray-200 mb-6">
            <nav className="flex space-x-8">
              <button
                onClick={() => switchMode('factoring')}
                className={`py-3 px-1 text-sm font-medium transition-colors border-b-2 ${
                  mode === 'factoring' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                保理利息计算
              </button>
              <button
                onClick={() => switchMode('overdue')}
                className={`py-3 px-1 text-sm font-medium transition-colors border-b-2 ${
                  mode === 'overdue' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                逾期利息计算
              </button>
            </nav>
          </div>

          {/* Input Form */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
            {mode === 'factoring' ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* 融资金额 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">融资金额（万元）</label>
                    <div className="relative">
                      <Input type="number" placeholder="请输入融资金额" value={amount} onChange={e => setAmount(e.target.value)} className="pr-16" />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">万元</span>
                    </div>
                  </div>

                  {/* 年化费率 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">年化费率（%）</label>
                    <div className="relative">
                      <Input type="number" placeholder="请输入年化费率" value={rate} onChange={e => setRate(e.target.value)} className="pr-10" />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">%</span>
                    </div>
                  </div>

                  {/* 融资期限 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">融资期限（天）</label>
                    <div className="relative">
                      <Input type="number" placeholder="请输入融资期限" value={days} onChange={e => setDays(e.target.value)} className="pr-12" />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">天</span>
                    </div>
                  </div>

                  {/* 放款日期 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">放款日期</label>
                    <Input type="date" value={disburseDate} onChange={e => setDisburseDate(e.target.value)} />
                  </div>
                </div>

                {/* 计息方式 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">计息方式</label>
                  <div className="flex flex-wrap gap-2">
                    {([
                      ['headNoTail', '算头不算尾'],
                      ['headAndTail', '算头又算尾'],
                      ['actual360', '实际天数/360'],
                    ] as const).map(([val, label]) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setInterestMethod(val)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-all duration-200 ${
                          interestMethod === val
                            ? 'bg-blue-800 text-white border-blue-800'
                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <p className="mt-1 text-xs text-gray-500">
                    {interestMethod === 'headNoTail' && '起息日计入，到期日不计，年基准365天'}
                    {interestMethod === 'headAndTail' && '起息日和到期日均计入，年基准365天'}
                    {interestMethod === 'actual360' && '按实际天数计算，年基准360天（利息略高）'}
                  </p>
                </div>

                {/* 还款方式 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">还款方式</label>
                  <div className="relative">
                    <select
                      value={repayMethod}
                      onChange={e => setRepayMethod(e.target.value as RepayMethod)}
                      className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    >
                      {(Object.entries(REPAY_LABELS) as [RepayMethod, string][]).map(([val, label]) => (
                        <option key={val} value={val}>{label}</option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                      <ChevronRight className="w-4 h-4 text-gray-400 rotate-90" />
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleCalculate}
                  className="w-full h-12 inline-flex items-center justify-center px-6 text-base font-medium rounded-md bg-blue-800 text-white shadow-sm hover:bg-blue-900 hover:shadow active:scale-[0.98] active:shadow-none transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  计算
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* 逾期本金 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">逾期本金（万元）</label>
                    <div className="relative">
                      <Input type="number" placeholder="请输入逾期本金" value={overduePrincipal} onChange={e => setOverduePrincipal(e.target.value)} className="pr-16" />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">万元</span>
                    </div>
                  </div>

                  {/* 逾期年化利率 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">逾期年化利率（%）</label>
                    <div className="relative">
                      <Input type="number" placeholder="请输入逾期年化利率" value={overdueRate} onChange={e => setOverdueRate(e.target.value)} className="pr-10" />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">%</span>
                    </div>
                  </div>

                  {/* 逾期天数 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">逾期天数</label>
                    <div className="relative">
                      <Input type="number" placeholder="请输入逾期天数" value={overdueDays} onChange={e => setOverdueDays(e.target.value)} className="pr-12" />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">天</span>
                    </div>
                  </div>

                  {/* 复利开关 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">是否含复利</label>
                    <button
                      type="button"
                      onClick={() => setIsCompound(!isCompound)}
                      className={`relative inline-flex h-10 w-16 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                        isCompound ? 'bg-blue-800' : 'bg-gray-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-6 w-6 transform rounded-full bg-white shadow transition-transform duration-200 ${
                          isCompound ? 'translate-x-9' : 'translate-x-1'
                        }`}
                      />
                    </button>
                    <span className="ml-3 text-sm text-gray-600">{isCompound ? '按月复利' : '单利计算'}</span>
                  </div>
                </div>

                <button
                  onClick={handleCalculate}
                  className="w-full h-12 inline-flex items-center justify-center px-6 text-base font-medium rounded-md bg-blue-800 text-white shadow-sm hover:bg-blue-900 hover:shadow active:scale-[0.98] active:shadow-none transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  计算
                </button>
              </div>
            )}
          </div>

          {/* Results */}
          {result && result.mode === 'factoring' && (
            <div className="animate-fade-in-up space-y-6">
              {/* Overview Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {([
                  ['利息总额', result.data.totalInterest],
                  ['到期应付总额', result.data.totalPayable],
                  ['日均利息', result.data.dailyAvgInterest],
                  ['实际年化成本', result.data.effectiveRate, '%'],
                ] as const).map(([label, value, suffix]) => (
                  <div key={label} className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
                    <p className="text-xs text-gray-500 mb-1">{label}</p>
                    <p className={`font-mono text-xl font-bold ${label === '实际年化成本' ? 'text-blue-700' : 'text-accent-600'}`}>
                      {suffix === '%' ? `${value.toFixed(2)}%` : `¥${fmtNum(value)}`}
                    </p>
                  </div>
                ))}
              </div>

              {/* Repayment Schedule */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-600" />
                    还款计划表
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    {REPAY_LABELS[repayMethod]} · 共 {result.data.schedule.length} 期
                    {interestMethod === 'headNoTail' && ' · 算头不算尾'}
                    {interestMethod === 'headAndTail' && ' · 算头又算尾'}
                    {interestMethod === 'actual360' && ' · 实际天数/360'}
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead className="bg-blue-800 text-white">
                      <tr>
                        <th className="px-4 py-3 text-left font-medium">期数</th>
                        <th className="px-4 py-3 text-left font-medium">还款日期</th>
                        <th className="px-4 py-3 text-right font-medium">期初本金</th>
                        <th className="px-4 py-3 text-right font-medium">当期利息</th>
                        <th className="px-4 py-3 text-right font-medium">当期本金</th>
                        <th className="px-4 py-3 text-right font-medium">期末剩余本金</th>
                        <th className="px-4 py-3 text-right font-medium">还款总额</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {result.data.schedule.map((row, idx) => (
                        <tr key={row.period} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <td className="px-4 py-3 text-gray-900">{row.period}</td>
                          <td className="px-4 py-3 text-gray-700">{row.date}</td>
                          <td className="px-4 py-3 text-right text-gray-700 font-mono">¥{fmtNum(row.beginPrincipal)}</td>
                          <td className="px-4 py-3 text-right text-gray-700 font-mono">¥{fmtNum(row.interest)}</td>
                          <td className="px-4 py-3 text-right text-gray-700 font-mono">¥{fmtNum(row.principal)}</td>
                          <td className="px-4 py-3 text-right text-gray-700 font-mono">¥{fmtNum(row.endPrincipal)}</td>
                          <td className="px-4 py-3 text-right font-semibold text-gray-900 font-mono">¥{fmtNum(row.total)}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="border-t-2 border-gray-300 bg-gray-100 font-semibold">
                        <td className="px-4 py-3" colSpan={2}>合计</td>
                        <td className="px-4 py-3 text-right font-mono">—</td>
                        <td className="px-4 py-3 text-right font-mono text-accent-600">¥{fmtNum(result.data.scheduleTotal.interest)}</td>
                        <td className="px-4 py-3 text-right font-mono">¥{fmtNum(result.data.scheduleTotal.principal)}</td>
                        <td className="px-4 py-3 text-right font-mono">—</td>
                        <td className="px-4 py-3 text-right font-mono text-accent-600">¥{fmtNum(result.data.scheduleTotal.total)}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            </div>
          )}

          {result && result.mode === 'overdue' && (
            <div className="animate-fade-in-up">
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Info className="w-5 h-5 text-blue-600" />
                  计算结果
                </h2>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {([
                    ['逾期利息总额', result.data.totalInterest],
                    ['每日逾期利息', result.data.dailyInterest],
                    ['逾期应付总额', result.data.totalPayable],
                  ] as const).map(([label, value]) => (
                    <div key={label} className="bg-gray-100 rounded-lg p-4">
                      <p className="text-xs text-gray-500 mb-1">{label}</p>
                      <p className="font-mono text-xl font-bold text-accent-600">¥{fmtNum(value)}</p>
                    </div>
                  ))}
                </div>

                {result.data.isCompound && (
                  <div className="border-t border-gray-200 pt-4 grid grid-cols-2 gap-4">
                    <div className="bg-amber-50 rounded-lg p-4">
                      <p className="text-xs text-gray-500 mb-1">复利增加金额</p>
                      <p className="font-mono text-xl font-bold text-amber-700">¥{fmtNum(result.data.compoundExtra)}</p>
                      <p className="text-xs text-amber-600 mt-1">相比单利多付的利息</p>
                    </div>
                    <div className="bg-amber-50 rounded-lg p-4">
                      <p className="text-xs text-gray-500 mb-1">复利年化成本</p>
                      <p className="font-mono text-xl font-bold text-amber-700">{result.data.compoundRate.toFixed(2)}%</p>
                      <p className="text-xs text-amber-600 mt-1">按月复利的额外成本</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
