'use client'

import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const kpiCards = [
  {
    title: '全国保理公司数量',
    value: '12,500',
    unit: '家',
    change: '+8.5%',
    trend: 'up' as const,
    icon: '🏢',
    description: '含商业保理公司',
  },
  {
    title: '行业注册资本总额',
    value: '1.8',
    unit: '万亿',
    change: '+12.3%',
    trend: 'up' as const,
    icon: '💰',
    description: '实缴资本合计',
  },
  {
    title: '年度业务规模',
    value: '2.5',
    unit: '万亿',
    change: '+15.8%',
    trend: 'up' as const,
    icon: '📈',
    description: '保理业务量估算',
  },
  {
    title: '平均单笔融资',
    value: '800',
    unit: '万元',
    change: '-5.2%',
    trend: 'down' as const,
    icon: '💳',
    description: '件均融资金额',
  },
]

const companyTrendData = [
  { year: '2015', total: 2800, newAdded: 1200 },
  { year: '2016', total: 5500, newAdded: 2700 },
  { year: '2017', total: 8200, newAdded: 2700 },
  { year: '2018', total: 10780, newAdded: 2580 },
  { year: '2019', total: 12000, newAdded: 1220 },
  { year: '2020', total: 13000, newAdded: 1000 },
  { year: '2021', total: 13500, newAdded: 500 },
  { year: '2022', total: 13500, newAdded: 0 },
  { year: '2023', total: 13000, newAdded: 0 },
  { year: '2024', total: 12500, newAdded: 0 },
]

const capitalDistributionData = [
  { name: '5000万以下', value: 35, color: '#93c5fd' },
  { name: '5000万-1亿', value: 28, color: '#60a5fa' },
  { name: '1亿-3亿', value: 22, color: '#3b82f6' },
  { name: '3亿-5亿', value: 10, color: '#2563eb' },
  { name: '5亿以上', value: 5, color: '#1d4ed8' },
]

const businessTypeData = [
  { name: '正向保理', domestic: 45, international: 15 },
  { name: '反向保理', domestic: 35, international: 10 },
  { name: '国际保理', domestic: 5, international: 20 },
  { name: '再保理', domestic: 15, international: 5 },
]

const businessScaleData = [
  { year: '2020', scale: 1.3, growth: 15 },
  { year: '2021', scale: 1.6, growth: 23 },
  { year: '2022', scale: 1.9, growth: 18 },
  { year: '2023', scale: 2.2, growth: 16 },
  { year: '2024', scale: 2.5, growth: 14 },
]

export default function DataPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header searchQuery="" onSearchChange={() => {}} />
      <main className="flex-1">
        <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              行业数据看板
            </h1>
            <p className="text-lg text-blue-100 mb-2">
              洞察行业趋势，数据驱动决策
            </p>
            <p className="text-blue-200">
              数据来源：国家金融监督管理总局、商业保理企业信息系统、行业协会报告
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {kpiCards.map((kpi) => (
              <div
                key={kpi.title}
                className="bg-white rounded-xl border border-gray-200 p-6 
                           transition-all duration-200 hover:shadow-md hover:border-blue-200"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl">{kpi.icon}</span>
                  <span className={`text-sm font-medium px-2 py-0.5 rounded-full
                    ${kpi.trend === 'up' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                    {kpi.change}
                  </span>
                </div>

                <div className="mb-2">
                  <span className="text-3xl font-bold text-gray-900">{kpi.value}</span>
                  <span className="text-lg text-gray-500 ml-1">{kpi.unit}</span>
                </div>

                <p className="text-sm text-gray-600 mb-1">{kpi.title}</p>
                <p className="text-xs text-gray-400">{kpi.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              全国商业保理公司数量趋势
            </h3>
            <p className="text-sm text-gray-500 mb-6">2015-2024年数据（单位：家）</p>

            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={companyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="year" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="total"
                    name="累计数量"
                    stroke="#1d4ed8"
                    strokeWidth={2}
                    dot={{ fill: '#1d4ed8', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="newAdded"
                    name="当年新增"
                    stroke="#c9a227"
                    strokeWidth={2}
                    dot={{ fill: '#c9a227', r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                注册资本分布
              </h3>
              <p className="text-sm text-gray-500 mb-6">各类注册资本区间公司占比</p>

              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={capitalDistributionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                    >
                      {capitalDistributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                业务类型分布
              </h3>
              <p className="text-sm text-gray-500 mb-6">国内与国际保理业务占比（单位：%）</p>

              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={businessTypeData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis type="number" stroke="#6b7280" />
                    <YAxis dataKey="name" type="category" width={80} stroke="#6b7280" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                      }}
                    />
                    <Legend />
                    <Bar dataKey="domestic" name="国内保理" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                    <Bar dataKey="international" name="国际保理" fill="#c9a227" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              业务规模增长趋势
            </h3>
            <p className="text-sm text-gray-500 mb-6">年度保理业务量（单位：万亿元）</p>

            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={businessScaleData}>
                  <defs>
                    <linearGradient id="colorScale" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="year" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="scale"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorScale)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-amber-800 mb-4 flex items-center gap-2">
              <span>📊</span> 数据说明
            </h3>

            <div className="space-y-4 text-sm text-amber-900">
              <div>
                <h4 className="font-medium mb-1">数据来源</h4>
                <ul className="list-disc list-inside space-y-1 text-amber-800">
                  <li>公司数量：国家金融监督管理总局、商业保理企业信息系统</li>
                  <li>注册资本：国家企业信用信息公示系统</li>
                  <li>区域分布：各省（自治区、直辖市）地方金融监督管理局</li>
                  <li>业务规模：中国服务贸易协会商业保理专业委员会行业报告</li>
                </ul>
              </div>

              <div>
                <h4 className="font-medium mb-1">数据说明</h4>
                <ul className="list-disc list-inside space-y-1 text-amber-800">
                  <li>本页面数据为公开信息整理，仅供参考</li>
                  <li>部分历史数据为估算值，可能与实际存在偏差</li>
                  <li>业务规模数据包含商业保理公司开展的各类保理业务</li>
                  <li>数据更新时间：2024年12月</li>
                </ul>
              </div>

              <div className="pt-4 border-t border-amber-200">
                <p className="text-amber-700 italic">
                  ⚠️ 本页面数据不构成投资建议，实际数据请以监管部门官方发布为准。如需准确数据，建议查阅官方统计报告或联系相关监管机构。
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}