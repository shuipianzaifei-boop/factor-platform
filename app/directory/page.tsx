'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

interface Company {
  id: string
  name: string
  province: string
  city: string
  registeredCapital: number
  establishedDate: string
  businessScope: string[]
  status: 'normal' | 'revoked' | 'suspended'
  legalRepresentative: string
}

const hotProvinces = [
  '北京', '上海', '广东', '天津', '重庆', '浙江', 
  '江苏', '四川', '湖北', '山东', '福建', '河南'
]

const mockCompanies: Company[] = [
  {
    id: 'qc_001',
    name: '中诺商业保理有限公司',
    province: '广东省',
    city: '深圳市',
    registeredCapital: 50000,
    establishedDate: '2019-03-15',
    status: 'normal',
    businessScope: ['商业保理', '应收账款融资', '信用风险管理'],
    legalRepresentative: '李明',
  },
  {
    id: 'qc_002',
    name: '北京华信商业保理有限公司',
    province: '北京市',
    city: '北京市',
    registeredCapital: 80000,
    establishedDate: '2018-06-20',
    status: 'normal',
    businessScope: ['商业保理', '供应链金融', '贸易融资'],
    legalRepresentative: '王强',
  },
  {
    id: 'qc_003',
    name: '上海盛达商业保理有限公司',
    province: '上海市',
    city: '上海市',
    registeredCapital: 60000,
    establishedDate: '2020-01-10',
    status: 'normal',
    businessScope: ['商业保理', '应收账款管理', '融资咨询'],
    legalRepresentative: '张伟',
  },
  {
    id: 'qc_004',
    name: '天津泰达商业保理有限公司',
    province: '天津市',
    city: '天津市',
    registeredCapital: 45000,
    establishedDate: '2017-09-15',
    status: 'normal',
    businessScope: ['商业保理', '票据服务', '资产证券化'],
    legalRepresentative: '刘洋',
  },
  {
    id: 'qc_005',
    name: '重庆两江商业保理有限公司',
    province: '重庆市',
    city: '重庆市',
    registeredCapital: 35000,
    establishedDate: '2021-05-20',
    status: 'normal',
    businessScope: ['商业保理', '反向保理', '信用评估'],
    legalRepresentative: '陈静',
  },
  {
    id: 'qc_006',
    name: '浙江浙商商业保理有限公司',
    province: '浙江省',
    city: '杭州市',
    registeredCapital: 55000,
    establishedDate: '2019-11-08',
    status: 'normal',
    businessScope: ['商业保理', '供应链融资', '风险管理'],
    legalRepresentative: '赵磊',
  },
  {
    id: 'qc_007',
    name: '江苏苏商商业保理有限公司',
    province: '江苏省',
    city: '南京市',
    registeredCapital: 40000,
    establishedDate: '2020-07-12',
    status: 'normal',
    businessScope: ['商业保理', '应收账款融资', '保理咨询'],
    legalRepresentative: '孙伟',
  },
  {
    id: 'qc_008',
    name: '四川川商商业保理有限公司',
    province: '四川省',
    city: '成都市',
    registeredCapital: 30000,
    establishedDate: '2021-03-25',
    status: 'normal',
    businessScope: ['商业保理', '存货融资', '订单融资'],
    legalRepresentative: '周婷',
  },
  {
    id: 'qc_009',
    name: '湖北楚商商业保理有限公司',
    province: '湖北省',
    city: '武汉市',
    registeredCapital: 38000,
    establishedDate: '2020-09-18',
    status: 'normal',
    businessScope: ['商业保理', '应收账款管理', '融资服务'],
    legalRepresentative: '吴刚',
  },
  {
    id: 'qc_010',
    name: '山东鲁商商业保理有限公司',
    province: '山东省',
    city: '济南市',
    registeredCapital: 42000,
    establishedDate: '2019-06-30',
    status: 'normal',
    businessScope: ['商业保理', '票据贴现', '资产处置'],
    legalRepresentative: '郑涛',
  },
  {
    id: 'qc_011',
    name: '福建海西商业保理有限公司',
    province: '福建省',
    city: '厦门市',
    registeredCapital: 36000,
    establishedDate: '2021-01-15',
    status: 'normal',
    businessScope: ['商业保理', '国际保理', '贸易融资'],
    legalRepresentative: '黄丽',
  },
  {
    id: 'qc_012',
    name: '河南豫商商业保理有限公司',
    province: '河南省',
    city: '郑州市',
    registeredCapital: 28000,
    establishedDate: '2022-02-20',
    status: 'normal',
    businessScope: ['商业保理', '应收账款融资', '信用担保'],
    legalRepresentative: '马超',
  },
]

const groupedCompanies = mockCompanies.reduce((acc, company) => {
  const province = company.province
  if (!acc[province]) {
    acc[province] = []
  }
  acc[province].push(company)
  return acc
}, {} as Record<string, Company[]>)

const StatusBadge = ({ status }: { status: Company['status'] }) => {
  const config = {
    normal: { label: '存续', class: 'bg-emerald-100 text-emerald-700' },
    revoked: { label: '已注销', class: 'bg-red-100 text-red-700' },
    suspended: { label: '暂停经营', class: 'bg-amber-100 text-amber-700' },
  }
  return (
    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${config[status].class}`}>
      {config[status].label}
    </span>
  )
}

const InfoItem = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div>
    <p className="text-xs text-gray-500 mb-1">{label}</p>
    <p className="text-sm text-gray-900">{value}</p>
  </div>
)

export default function DirectoryPage() {
  const [searchKeyword, setSearchKeyword] = useState('')
  const [selectedProvince, setSelectedProvince] = useState('')
  const [capitalRange, setCapitalRange] = useState('')
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null)

  const filteredCompanies = mockCompanies.filter((company) => {
    const matchesKeyword = 
      searchKeyword === '' || 
      company.name.toLowerCase().includes(searchKeyword.toLowerCase())
    const matchesProvince = 
      selectedProvince === '' || 
      company.province.includes(selectedProvince)
    const matchesCapital = (() => {
      if (capitalRange === '') return true
      const cap = company.registeredCapital
      switch (capitalRange) {
        case '0-10000': return cap < 10000
        case '10000-30000': return cap >= 10000 && cap < 30000
        case '30000-50000': return cap >= 30000 && cap < 50000
        case '50000+': return cap >= 50000
        default: return true
      }
    })()
    return matchesKeyword && matchesProvince && matchesCapital
  })

  const filteredGrouped = filteredCompanies.reduce((acc, company) => {
    const province = company.province
    if (!acc[province]) {
      acc[province] = []
    }
    acc[province].push(company)
    return acc
  }, {} as Record<string, Company[]>)

  const totalCompanies = filteredCompanies.length

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header searchQuery={searchKeyword} onSearchChange={setSearchKeyword} />
      <main className="flex-1">
        <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              保理公司名录
            </h1>
            <p className="text-lg text-blue-100 mb-2">
              全国商业保理公司一站式查询
            </p>
            <p className="text-blue-200">
              共收录 <span className="font-bold">{totalCompanies}</span> 家商业保理公司
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 mx-4 mt-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                公司名称
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="输入公司名称关键词..."
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 
                             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  🔍
                </span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                省份
              </label>
              <select
                className="w-full px-4 py-2 rounded-lg border border-gray-300 
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={selectedProvince}
                onChange={(e) => setSelectedProvince(e.target.value)}
              >
                <option value="">全部省份</option>
                {hotProvinces.map((province) => (
                  <option key={province} value={province}>{province}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                注册资本
              </label>
              <select
                className="w-full px-4 py-2 rounded-lg border border-gray-300 
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={capitalRange}
                onChange={(e) => setCapitalRange(e.target.value)}
              >
                <option value="">全部</option>
                <option value="0-10000">1亿以下</option>
                <option value="10000-30000">1亿-3亿</option>
                <option value="30000-50000">3亿-5亿</option>
                <option value="50000+">5亿以上</option>
              </select>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setSelectedProvince('')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors
                         ${selectedProvince === '' 
                           ? 'bg-blue-800 text-white' 
                           : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                         }`}
            >
              全部
            </button>

            {hotProvinces.map((province) => (
              <button
                key={province}
                onClick={() => setSelectedProvince(province)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors
                           ${selectedProvince === province 
                             ? 'bg-blue-800 text-white' 
                             : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                           }`}
              >
                {province}
              </button>
            ))}
          </div>

          {Object.entries(filteredGrouped).map(([province, companies]) => (
            <div key={province} className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">📍</span>
                <h2 className="text-lg font-semibold text-gray-900">
                  {province}
                  <span className="text-gray-500 font-normal ml-2">（{companies.length} 家）</span>
                </h2>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        公司名称
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        城市
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        注册资本
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        成立日期
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        状态
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        操作
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {companies.map((company) => (
                      <tr key={company.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <span className="font-medium text-gray-900">{company.name}</span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {company.city}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900 font-mono">
                          {company.registeredCapital.toLocaleString()}万元
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {company.establishedDate}
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge status={company.status} />
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => setSelectedCompany(company)}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                          >
                            查看详情
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />

      {selectedCompany && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSelectedCompany(null)} />

          <div className="relative bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 
                            flex items-center justify-between rounded-t-2xl">
              <h2 className="text-xl font-bold text-gray-900">{selectedCompany.name}</h2>
              <button
                onClick={() => setSelectedCompany(null)}
                className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
              >
                ×
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                  基本信息
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <InfoItem label="统一社会信用代码" value="91110000XXXXXXXX" />
                  <InfoItem label="法定代表人" value={selectedCompany.legalRepresentative} />
                  <InfoItem label="注册资本" value={`${selectedCompany.registeredCapital.toLocaleString()}万元`} />
                  <InfoItem label="成立日期" value={selectedCompany.establishedDate} />
                  <InfoItem label="注册地址" value={`${selectedCompany.province}${selectedCompany.city}XXXX路XX号`} />
                  <InfoItem label="经营状态" value={<StatusBadge status={selectedCompany.status} />} />
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                  经营范围
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedCompany.businessScope.map((scope) => (
                    <span key={scope} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                      {scope}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <a
                  href={`https://www.qcc.com/firm/${selectedCompany.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-4 py-2 bg-blue-800 text-white rounded-lg font-medium text-center
                             hover:bg-blue-900 transition-colors"
                >
                  在企查查看详情
                </a>
                <button
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium
                             hover:bg-gray-50 transition-colors"
                >
                  收藏
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}