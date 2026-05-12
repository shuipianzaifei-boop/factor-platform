'use client'

import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

const features = [
  {
    icon: '🔧',
    title: '专业工具',
    description: '集成中登查询、利息计算、合同模板等实用工具，覆盖保理业务全流程',
  },
  {
    icon: '📚',
    title: '知识赋能',
    description: '提供保理入门指南、行业政策速递等专业内容，助您快速入行',
  },
  {
    icon: '🤝',
    title: '社区交流',
    description: '汇聚保理从业者，分享实战经验，对接业务资源',
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header searchQuery="" onSearchChange={() => {}} />
      <main className="flex-1">
        <div className="h-[280px] bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 
                        flex flex-col items-center justify-center text-white">
          <h1 className="text-4xl font-bold mb-4">关于保理人工具</h1>
          <p className="text-xl text-blue-100">专注保理行业，用专业工具为从业者赋能</p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-xl border border-gray-200 p-6 text-center
                           transition-all duration-200 hover:shadow-md hover:border-blue-200"
              >
                <div className="w-12 h-12 mx-auto mb-4 bg-blue-100 rounded-full 
                                flex items-center justify-center text-2xl">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-8 mx-4 mb-8 max-w-4xl">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-shrink-0">
              <div className="w-40 h-40 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 
                              flex items-center justify-center mx-auto md:mx-0">
                <span className="text-5xl font-bold text-blue-700">Z</span>
              </div>
            </div>

            <div className="flex-1 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-1">张琦 (Zachi)</h2>
                <p className="text-gray-500">保理人工具创始人 · 中诺保理 产品经理</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                  行业背景
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>保理行业资深产品经理，深耕商业保理领域多年</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>负责500亿规模保理平台的产品架构与设计</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>专注于AI技术与保理业务的融合创新</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                  教育背景
                </h3>
                <p className="text-gray-600">MBA在读</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                  个人标签
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['保理产品', '平台架构', 'AI+金融', '三个孩子的父亲'].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-8 mx-4 mb-8 max-w-4xl">
          <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">联系我们</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-200">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-lg">📧</span>
                </div>
                <div>
                  <p className="text-sm text-gray-500">联系邮箱</p>
                  <p className="text-gray-900">contact@baoliren.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-200">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-lg">💬</span>
                </div>
                <div>
                  <p className="text-sm text-gray-500">微信</p>
                  <p className="text-gray-900">添加好友，请备注"保理工具"</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-200">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-lg">📢</span>
                </div>
                <div>
                  <p className="text-sm text-gray-500">公众号</p>
                  <p className="text-gray-900">保理人工具</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center">
              <div className="bg-white p-4 rounded-xl border border-gray-200">
                <div className="w-32 h-32 bg-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-gray-400 text-sm">公众号二维码</span>
                </div>
                <p className="text-center text-sm text-gray-500 mt-2">扫码关注公众号</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}