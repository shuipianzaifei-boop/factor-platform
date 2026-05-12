'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Home, ChevronRight, Receipt, Info } from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Input } from '@/components/ui/input'

type DiscType = 'bank' | 'commercial'

const RATING_OPTIONS: { value: string; label: string; defaultPremium: number }[] = [
  { value: 'AAA', label: 'AAA', defaultPremium: 0 },
  { value: 'AA+', label: 'AA+', defaultPremium: 0.5 },
  { value: 'AA', label: 'AA', defaultPremium: 1.0 },
  { value: 'AA-', label: 'AA-', defaultPremium: 2.0 },
  { value: 'other', label: '其他', defaultPremium: 3.0 },
]

interface DiscResult {
  faceAmount: number
  discountInterest: number
  netAmount: number
  costPerWan: number
  effectiveRate: number
  riskPremium: number
  riskAdjInterest: number
  days: number
}

function fmtNum(n: number): string {
  return n.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function todayStr(): string {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function daysBetween(d1: string, d2: string): number {
  const ms = new Date(d2).getTime() - new Date(d1).getTime()
  return Math.max(0, Math.ceil(ms / (1000 * 60 * 60 * 24)))
}

export default function DiscountCalculatorPage() {
  const [discType, setDiscType] = useState<DiscType>('bank')

  // 银行承兑
  const [faceAmount, setFaceAmount] = useState('')
  const [discRate, setDiscRate] = useState('3.5')
  const [discDays, setDiscDays] = useState('')
  const [dueDate, setDueDate] = useState('')

  // 商业承兑
  const [commFaceAmount, setCommFaceAmount] = useState('')
  const [commDiscRate, setCommDiscRate] = useState('6')
  const [commDiscDays, setCommDiscDays] = useState('')
  const [commDueDate, setCommDueDate] = useState('')
  const [creditRating, setCreditRating] = useState('AA')
  const [defaultPremium, setDefaultPremium] = useState('')

  const [result, setResult] = useState<DiscResult | null>(null)

  const resolveDays = (daysStr: string, dateStr: string): number | null => {
    if (dateStr) return daysBetween(todayStr(), dateStr)
    const d = parseFloat(daysStr)
    return isNaN(d) ? null : d
  }

  const handleCalculate = () => {
    if (discType === 'bank') {
      const amount = parseFloat(faceAmount)
      const rate = parseFloat(discRate)
      const d = resolveDays(discDays, dueDate)
      if (isNaN(amount) || isNaN(rate) || d === null) { alert('请输入有效数字'); return }
      computeResult(amount, rate, d, 0)
    } else {
      const amount = parseFloat(commFaceAmount)
      const rate = parseFloat(commDiscRate)
      const d = resolveDays(commDiscDays, commDueDate)
      if (isNaN(amount) || isNaN(rate) || d === null) { alert('请输入有效数字'); return }
      const premium = defaultPremium ? parseFloat(defaultPremium) : 0
      computeResult(amount, rate, d, premium)
    }
  }

  const computeResult = (amountWan: number, ratePct: number, days: number, premium: number) => {
    const faceAmount = amountWan * 10000
    const discountInterest = faceAmount * ratePct / 100 / 360 * days
    const riskPremium = faceAmount * premium / 100 / 360 * days
    const riskAdjInterest = discountInterest + riskPremium
    const netAmount = faceAmount - discountInterest
    const costPerWan = discountInterest / faceAmount * 10000
    const effectiveRate = (discountInterest / faceAmount) / (days / 360) * 100

    setResult({
      faceAmount,
      discountInterest,
      netAmount,
      costPerWan,
      effectiveRate,
      riskPremium,
      riskAdjInterest,
      days,
    })
  }

  const switchType = (t: DiscType) => {
    setDiscType(t)
    setResult(null)
  }

  const handleRatingChange = (rating: string) => {
    setCreditRating(rating)
    const opt = RATING_OPTIONS.find(o => o.value === rating)
    if (opt) setDefaultPremium(opt.defaultPremium.toString())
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
            <span className="text-gray-900 font-medium">贴现计算器</span>
          </nav>

          {/* Title */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <Receipt className="w-7 h-7 text-blue-700" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">贴现计算器</h1>
                <p className="text-sm text-gray-500 mt-1">票据贴现利息及实付金额计算</p>
              </div>
            </div>
          </div>

          {/* Mode Tabs */}
          <div className="border-b border-gray-200 mb-6">
            <nav className="flex space-x-8">
              <button
                onClick={() => switchType('bank')}
                className={`py-3 px-1 text-sm font-medium transition-colors border-b-2 ${
                  discType === 'bank' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                银行承兑汇票贴现
              </button>
              <button
                onClick={() => switchType('commercial')}
                className={`py-3 px-1 text-sm font-medium transition-colors border-b-2 ${
                  discType === 'commercial' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                商业承兑汇票贴现
              </button>
            </nav>
          </div>

          {/* Input Form */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
            {discType === 'bank' ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">票面金额（万元）</label>
                    <div className="relative">
                      <Input type="number" placeholder="请输入票面金额" value={faceAmount} onChange={e => setFaceAmount(e.target.value)} className="pr-16" />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">万元</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">贴现年利率（%）</label>
                    <div className="relative">
                      <Input type="number" placeholder="默认3.5" value={discRate} onChange={e => setDiscRate(e.target.value)} className="pr-10" />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">%</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">贴现期限（天）</label>
                    <div className="relative">
                      <Input type="number" placeholder="请输入贴现期限" value={discDays} onChange={e => { setDiscDays(e.target.value); setDueDate('') }} className="pr-12" />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">天</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">票据到期日</label>
                    <Input type="date" value={dueDate} onChange={e => { setDueDate(e.target.value); if (e.target.value) setDiscDays('') }} />
                    <p className="text-xs text-gray-400 mt-1">填到期日自动算贴现期限</p>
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
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">票面金额（万元）</label>
                    <div className="relative">
                      <Input type="number" placeholder="请输入票面金额" value={commFaceAmount} onChange={e => setCommFaceAmount(e.target.value)} className="pr-16" />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">万元</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">贴现年利率（%）</label>
                    <div className="relative">
                      <Input type="number" placeholder="默认6" value={commDiscRate} onChange={e => setCommDiscRate(e.target.value)} className="pr-10" />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">%</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">贴现期限（天）</label>
                    <div className="relative">
                      <Input type="number" placeholder="请输入贴现期限" value={commDiscDays} onChange={e => { setCommDiscDays(e.target.value); setCommDueDate('') }} className="pr-12" />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">天</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">票据到期日</label>
                    <Input type="date" value={commDueDate} onChange={e => { setCommDueDate(e.target.value); if (e.target.value) setCommDiscDays('') }} />
                    <p className="text-xs text-gray-400 mt-1">填到期日自动算贴现期限</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">承兑人信用评级</label>
                    <div className="relative">
                      <select
                        value={creditRating}
                        onChange={e => handleRatingChange(e.target.value)}
                        className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      >
                        {RATING_OPTIONS.map(o => (
                          <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                        <ChevronRight className="w-4 h-4 text-gray-400 rotate-90" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">违约概率调整（%）</label>
                    <div className="relative">
                      <Input type="number" placeholder="根据评级自动填入" value={defaultPremium} onChange={e => setDefaultPremium(e.target.value)} className="pr-10" />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">%</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">基于评级风险溢价，可手动调整</p>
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
          {result && (
            <div className="animate-fade-in-up space-y-6">
              {/* Overview Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {([
                  ['贴现利息', result.discountInterest],
                  ['实付贴现金额', result.netAmount],
                  ['每万元贴现成本', result.costPerWan],
                  ['实际年化成本', result.effectiveRate, '%'],
                ] as const).map(([label, value, suffix]) => (
                  <div key={label} className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
                    <p className="text-xs text-gray-500 mb-1">{label}</p>
                    <p className={`font-mono text-xl font-bold ${label === '实际年化成本' ? 'text-blue-700' : 'text-accent-600'}`}>
                      {suffix === '%' ? `${value.toFixed(2)}%` : `¥${fmtNum(value)}`}
                    </p>
                  </div>
                ))}
              </div>

              {/* Detail Table */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-600" />
                    贴现明细
                  </h2>
                </div>
                <table className="min-w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left font-medium text-gray-600">项目</th>
                      <th className="px-6 py-3 text-right font-medium text-gray-600">金额（元）</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr>
                      <td className="px-6 py-3 text-gray-700">票面金额</td>
                      <td className="px-6 py-3 text-right font-mono text-gray-900">¥{fmtNum(result.faceAmount)}</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-3 text-gray-700">贴现利息</td>
                      <td className="px-6 py-3 text-right font-mono text-red-600">-¥{fmtNum(result.discountInterest)}</td>
                    </tr>
                    {discType === 'commercial' && result.riskPremium > 0 && (
                      <>
                        <tr>
                          <td className="px-6 py-3 text-gray-700">
                            信用风险溢价
                            <span className="text-xs text-gray-400 ml-1">({creditRating}级，+{defaultPremium || '0'}%)</span>
                          </td>
                          <td className="px-6 py-3 text-right font-mono text-amber-600">+¥{fmtNum(result.riskPremium)}</td>
                        </tr>
                        <tr>
                          <td className="px-6 py-3 text-gray-700 font-medium">风险调整后贴现利息</td>
                          <td className="px-6 py-3 text-right font-mono text-red-600 font-medium">-¥{fmtNum(result.riskAdjInterest)}</td>
                        </tr>
                      </>
                    )}
                    <tr className="bg-gray-50 font-semibold">
                      <td className="px-6 py-3 text-gray-900">实付金额</td>
                      <td className="px-6 py-3 text-right font-mono text-accent-600 text-base">¥{fmtNum(result.netAmount)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
