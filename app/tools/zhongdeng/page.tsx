'use client'

import Link from 'next/link'
import { Home, ChevronRight, Building2, ArrowUpRight, ExternalLink, Info } from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

const ZHONGDENG_URL = 'https://www.zhongdengwang.org.cn/'

export default function ZhongdengPage() {
  const handleJump = () => {
    window.open(ZHONGDENG_URL, '_blank')
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header searchQuery="" onSearchChange={() => {}} />
      <main className="flex-1">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* 面包屑导航 */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="flex items-center gap-1 hover:text-blue-700 transition-colors">
              <Home className="w-4 h-4" />
              <span>首页</span>
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/" className="hover:text-blue-700 transition-colors">
              查询工具
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">中登快速跳转</span>
          </nav>

          {/* 标题区 */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <Building2 className="w-7 h-7 text-blue-700" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                  中登快速跳转
                </h1>
                <p className="text-sm text-gray-500 mt-1">一键直达中登网查询页面</p>
              </div>
            </div>
          </div>

          {/* 跳转按钮区 */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 mb-6">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-800 rounded-full mb-4 shadow-sm">
                <ExternalLink className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-1">中国人民银行征信中心</h2>
              <p className="text-sm text-gray-500">动产融资统一登记公示系统</p>
            </div>

            <button
              onClick={handleJump}
              className="w-full h-14 inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-medium rounded-lg bg-blue-800 text-white shadow-sm hover:bg-blue-900 hover:shadow active:scale-[0.98] active:shadow-none transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <span>立即跳转至中登网</span>
              <ArrowUpRight className="w-5 h-5" />
            </button>

            <p className="mt-4 text-xs text-gray-500 text-center">
              点击按钮将在新窗口打开中登网官方网站
            </p>
          </div>

          {/* 操作指引区 */}
          <div className="bg-blue-50 rounded-xl border border-blue-100 p-6 mb-6">
            <div className="flex items-center space-x-2 mb-5">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                <span className="text-blue-600 font-bold text-sm">📋</span>
              </div>
              <h2 className="text-lg font-semibold text-gray-900">查询步骤</h2>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">1</span>
                <div className="pt-1">
                  <p className="text-sm font-medium text-gray-900">点击上方按钮跳转至中登网</p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">2</span>
                <div className="pt-1">
                  <p className="text-sm font-medium text-gray-900">登录您的中登网账号</p>
                  <p className="text-xs text-gray-500 mt-0.5">普通用户即可，仅查询权限</p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">3</span>
                <div className="pt-1">
                  <p className="text-sm font-medium text-gray-900">选择查询方式</p>
                  <p className="text-xs text-gray-500 mt-0.5">按主体查询 → 按担保人名称查询</p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">4</span>
                <div className="pt-1">
                  <p className="text-sm font-medium text-gray-900">输入企业名称</p>
                  <p className="text-xs text-gray-500 mt-0.5">需输入完整的企业法定注册名称</p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">5</span>
                <div className="pt-1">
                  <p className="text-sm font-medium text-gray-900">查看并下载结果</p>
                  <p className="text-xs text-gray-500 mt-0.5">可下载查询证明PDF文件</p>
                </div>
              </div>
            </div>
          </div>

          {/* 注意事项区 */}
          <div className="bg-amber-50 rounded-xl border border-amber-100 p-6">
            <div className="flex items-center space-x-2 mb-5">
              <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
                <Info className="w-4 h-4 text-amber-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">查询注意事项</h2>
            </div>

            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-5 h-5 bg-amber-200 text-amber-800 rounded-full flex items-center justify-center text-xs font-medium mt-0.5">!</span>
                <span className="text-sm text-gray-700">必须输入企业法定注册名称，简称可能查不到</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-5 h-5 bg-amber-200 text-amber-800 rounded-full flex items-center justify-center text-xs font-medium mt-0.5">!</span>
                <span className="text-sm text-gray-700">个人担保查询需使用身份证号</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-5 h-5 bg-amber-200 text-amber-800 rounded-full flex items-center justify-center text-xs font-medium mt-0.5">!</span>
                <span className="text-sm text-gray-700">查询结果仅展示公示期内的登记信息</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-5 h-5 bg-amber-200 text-amber-800 rounded-full flex items-center justify-center text-xs font-medium mt-0.5">!</span>
                <span className="text-sm text-gray-700">已注销的登记不再对外提供在线查询</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-5 h-5 bg-amber-200 text-amber-800 rounded-full flex items-center justify-center text-xs font-medium mt-0.5">!</span>
                <span className="text-sm text-gray-700">普通用户仅可查询，常用户可查询+生成查询证明</span>
              </li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
