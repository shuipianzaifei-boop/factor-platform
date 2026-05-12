'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Home, ChevronRight, Calculator, Info, TrendingUp, AlertTriangle } from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Input } from '@/components/ui/input'

const LPR = 3.45

interface FeeItem {
  name: string
  annualRate: number | null
  periodFee: number
  pct: number
}

interface CalcResult {
  amountYuan: number
  deposit: number
  depositCost: number
  oneTimeFee: number
  totalFee: number
  netReceived: number
  annualCost: number
  annualCostWithDeposit: number
  items: FeeItem[]
  exceedsLimit: boolean
}

function fmtNum(n: number): string {
  return n.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export default function FactoringRatePage() {
  const [amount, setAmount] = useState('')
  const [term, setTerm] = useState('')
  const [interestRate, setInterestRate] = useState('8')
  const [mgmtRate, setMgmtRate] = useState('1')
  const [serviceRate, setServiceRate] = useState('0.5')
  const [depositPct, setDepositPct] = useState('0')
  const [oneTimeFee, setOneTimeFee] = useState('0')

  const [result, setResult] = useState<CalcResult | null>(null)

  const handleCalculate = () => {
    const a = parseFloat(amount)
    const t = parseFloat(term)
    const ir = parseFloat(interestRate)
    const mr = parseFloat(mgmtRate)
    const sr = parseFloat(serviceRate)
    const dp = parseFloat(depositPct)
    const ot = parseFloat(oneTimeFee)

    if (isNaN(a) || isNaN(t)) { alert('请输入有效的融资金额和期限'); return }
    if (isNaN(ir)) { alert('请输入有效的利息费率'); return }

    const amountYuan = a * 10000
    const deposit = amountYuan * dp / 100
    const oneTime = isNaN(ot) ? 0 : ot
    const netReceived = amountYuan - deposit - oneTime

    const dayFactor = t / 365

    const interestFee = amountYuan * (ir / 100) * dayFactor
    const mgmtFee = amountYuan * (isNaN(mr) ? 0 : mr / 100) * dayFactor
    const serviceFee = amountYuan * (isNaN(sr) ? 0 : sr / 100) * dayFactor
    const depositCost = deposit * (LPR / 100) * dayFactor

    const totalFee = interestFee + mgmtFee + serviceFee + depositCost + oneTime

    const annualCost = netReceived > 0 && t > 0
      ? (totalFee / netReceived) / dayFactor * 100
      : 0

    const annualCostWithDeposit = netReceived > 0 && t > 0
      ? ((totalFee + depositCost) / (amountYuan - oneTime)) / dayFactor * 100
      : annualCost

    const total = interestFee + mgmtFee + serviceFee + depositCost + oneTime

    const items: FeeItem[] = [
      { name: '利息费用', annualRate: ir, periodFee: interestFee, pct: total > 0 ? interestFee / total * 100 : 0 },
      { name: '管理费', annualRate: isNaN(mr) ? 0 : mr, periodFee: mgmtFee, pct: total > 0 ? mgmtFee / total * 100 : 0 },
      { name: '服务费', annualRate: isNaN(sr) ? 0 : sr, periodFee: serviceFee, pct: total > 0 ? serviceFee / total * 100 : 0 },
      { name: '保证金占用成本', annualRate: LPR, periodFee: depositCost, pct: total > 0 ? depositCost / total * 100 : 0 },
      { name: '其他一次性费用', annualRate: null, periodFee: oneTime, pct: total > 0 ? oneTime / total * 100 : 0 },
    ]

    setResult({
      amountYuan,
      deposit,
      depositCost,
      oneTimeFee: oneTime,
      totalFee,
      netReceived,
      annualCost,
      annualCostWithDeposit,
      items,
      exceedsLimit: annualCost > 13.8,
    })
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
            <span className="text-gray-900 font-medium">保理费率计算</span>
          </nav>

          {/* Title */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <TrendingUp className="w-7 h-7 text-blue-700" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">保理费率计算</h1>
                <p className="text-sm text-gray-500 mt-1">综合费率拆解与年化成本计算</p>
              </div>
            </div>
          </div>

          {/* Input Form */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">融资金额（万元）</label>
                  <div className="relative">
                    <Input type="number" placeholder="请输入融资金额" value={amount} onChange={e => setAmount(e.target.value)} className="pr-16" />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">万元</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">融资期限（天）</label>
                  <div className="relative">
                    <Input type="number" placeholder="请输入融资期限" value={term} onChange={e => setTerm(e.target.value)} className="pr-12" />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">天</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">利息费率（%/年）</label>
                  <div className="relative">
                    <Input type="number" placeholder="默认8" value={interestRate} onChange={e => setInterestRate(e.target.value)} className="pr-10" />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">%</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">管理费率（%/年）</label>
                  <div className="relative">
                    <Input type="number" placeholder="默认1" value={mgmtRate} onChange={e => setMgmtRate(e.target.value)} className="pr-10" />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">%</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">服务费率（%/年）</label>
                  <div className="relative">
                    <Input type="number" placeholder="默认0.5" value={serviceRate} onChange={e => setServiceRate(e.target.value)} className="pr-10" />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">%</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">保证金比例（%）</label>
                  <div className="relative">
                    <Input type="number" placeholder="默认0" value={depositPct} onChange={e => setDepositPct(e.target.value)} className="pr-10" />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">%</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">保证金到期后退还，但占用资金成本</p>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">其他一次性费用（元）</label>
                  <div className="relative md:max-w-sm">
                    <Input type="number" placeholder="如登记费、评估费、公证费" value={oneTimeFee} onChange={e => setOneTimeFee(e.target.value)} className="pr-10" />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">元</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">登记费、评估费、公证费等一次性支出</p>
                </div>
              </div>

              <button
                onClick={handleCalculate}
                className="w-full h-12 inline-flex items-center justify-center px-6 text-base font-medium rounded-md bg-blue-800 text-white shadow-sm hover:bg-blue-900 hover:shadow active:scale-[0.98] active:shadow-none transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                计算
              </button>
            </div>
          </div>

          {/* Results */}
          {result && (
            <div className="animate-fade-in-up space-y-6">
              {/* Compliance Warning */}
              {result.exceedsLimit && (
                <div className="bg-amber-50 rounded-xl border border-amber-200 p-4 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-amber-800">⚠️ 综合费率超过民间借贷利率上限</p>
                    <p className="text-xs text-amber-700 mt-1">
                      综合年化成本 {result.annualCost.toFixed(2)}% 超过当前民间借贷司法保护上限 13.8%（LPR×4），请注意合规风险
                    </p>
                  </div>
                </div>
              )}

              {/* Overview Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {([
                  ['综合年化成本', result.annualCost, '%'],
                  ['综合年化（含保证金占用）', result.annualCostWithDeposit, '%'],
                  ['总费用合计', result.totalFee],
                  ['实际到手金额', result.netReceived],
                ] as const).map(([label, value, suffix]) => (
                  <div key={label} className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
                    <p className="text-xs text-gray-500 mb-1">{label}</p>
                    <p className={`font-mono text-xl font-bold ${
                      suffix === '%' ? 'text-blue-700' : 'text-accent-600'
                    }`}>
                      {suffix === '%' ? `${value.toFixed(2)}%` : `¥${fmtNum(value)}`}
                    </p>
                  </div>
                ))}
              </div>

              {/* Rate Breakdown Table */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-600" />
                    费率拆解表
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">各项费用明细及占总费用比例</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead className="bg-blue-800 text-white">
                      <tr>
                        <th className="px-4 py-3 text-left font-medium">费用项</th>
                        <th className="px-4 py-3 text-right font-medium">年化费率</th>
                        <th className="px-4 py-3 text-right font-medium">期限费用（元）</th>
                        <th className="px-4 py-3 text-left font-medium w-48">占比</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {result.items.map((item, idx) => (
                        <tr key={item.name} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <td className="px-4 py-3 text-gray-900 font-medium">{item.name}</td>
                          <td className="px-4 py-3 text-right text-gray-700 font-mono">
                            {item.annualRate !== null ? `${item.annualRate.toFixed(2)}%` : '—'}
                          </td>
                          <td className="px-4 py-3 text-right text-gray-700 font-mono">¥{fmtNum(item.periodFee)}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-blue-500 transition-all duration-500"
                                  style={{ width: `${Math.min(item.pct, 100)}%` }}
                                />
                              </div>
                              <span className="text-xs text-gray-500 font-mono w-12 text-right">{item.pct.toFixed(1)}%</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="border-t-2 border-gray-300 bg-gray-100 font-semibold">
                        <td className="px-4 py-3">合计</td>
                        <td className="px-4 py-3 text-right font-mono">{result.annualCost.toFixed(2)}%</td>
                        <td className="px-4 py-3 text-right font-mono text-accent-600">¥{fmtNum(result.totalFee)}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className="h-full rounded-full bg-blue-800 w-full" />
                            </div>
                            <span className="text-xs text-gray-500 font-mono w-12 text-right">100%</span>
                          </div>
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              {/* Reference Comparison */}
              <div className="bg-blue-50 rounded-xl border border-blue-100 p-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Info className="w-4 h-4 text-blue-600" />
                  对比参考
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="bg-white rounded-lg p-3 border border-blue-100">
                    <p className="text-xs text-gray-500">银行贷款基准利率</p>
                    <p className="font-mono font-semibold text-blue-700">{LPR}%（1年期LPR）</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 border border-blue-100">
                    <p className="text-xs text-gray-500">民间借贷司法保护上限</p>
                    <p className="font-mono font-semibold text-blue-700">LPR×4 = {(LPR * 4).toFixed(1)}%</p>
                  </div>
                </div>
                <p className="text-xs text-blue-600 mt-3">
                  综合年化成本为 {result.annualCost.toFixed(2)}%，{result.annualCost > LPR * 4 ? '已超过' : '未超过'}民间借贷司法保护上限
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
