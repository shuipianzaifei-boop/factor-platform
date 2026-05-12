import { Wrench } from 'lucide-react'

export function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Wrench className="h-8 w-8 text-white" />
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            保理人的瑞士军刀
          </h1>
        </div>
        <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
          专注保理行业，提升效率
        </p>
        <div className="max-w-lg mx-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="搜索工具..."
              className="w-full px-5 py-3 pr-12 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-300/50"
              disabled
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
