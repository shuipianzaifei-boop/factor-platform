export const navigation = {
  main: [
    {
      name: '工具',
      path: '/tools',
      description: '保理业务工具集',
      children: [
        { name: '中登跳转', path: '/tools/zhongdeng', description: '应收账款登记查询' },
        { name: '利息计算', path: '/tools/interest-calculator', description: '融资利息计算' },
        { name: '贴现计算', path: '/tools/discount-calculator', description: '票据贴现计算' },
        { name: '费率计算', path: '/tools/factoring-rate', description: 'IRR费率计算' },
        { name: '合同模板', path: '/tools/contract-template', description: '保理合同模板' },
        { name: '合规自查', path: '/tools/compliance-checklist', description: '业务合规检查' },
        { name: '术语词典', path: '/tools/glossary', description: '保理专业术语' },
      ],
    },
    {
      name: '案例',
      path: '/cases',
      description: '工具使用案例',
      children: null,
    },
    {
      name: '指南',
      path: '/guide',
      description: '保理入门指南',
      children: [
        { name: '保理入门', path: '/guide', description: '系统学习保理' },
        { name: '政策速递', path: '/policy', description: '行业政策动态' },
        { name: '公司名录', path: '/directory', description: '保理公司查询' },
        { name: '数据看板', path: '/data', description: '行业数据统计' },
      ],
    },
    {
      name: '关于',
      path: '/about',
      description: '关于我们',
      children: null,
    },
  ],

  user: [
    { name: '登录', path: '/login', isButton: false },
    { name: '注册', path: '/register', isButton: true },
  ],

  authenticated: [
    { name: '个人中心', path: '/dashboard' },
    { name: '退出', path: '/logout' },
  ],
}

export const footerLinks = {
  products: [
    { name: '中登跳转', path: '/tools/zhongdeng' },
    { name: '利息计算', path: '/tools/interest-calculator' },
    { name: '贴现计算', path: '/tools/discount-calculator' },
    { name: '费率计算', path: '/tools/factoring-rate' },
    { name: '合同模板', path: '/tools/contract-template' },
    { name: '合规自查', path: '/tools/compliance-checklist' },
    { name: '术语词典', path: '/tools/glossary' },
  ],
  resources: [
    { name: '保理入门', path: '/guide' },
    { name: '政策速递', path: '/policy' },
    { name: '公司名录', path: '/directory' },
    { name: '数据看板', path: '/data' },
    { name: '使用案例', path: '/cases' },
  ],
  about: [
    { name: '关于我们', path: '/about' },
    { name: '联系我们', path: '/about#contact' },
    { name: '加入我们', path: '/about#join' },
    { name: '隐私政策', path: '/privacy' },
    { name: '服务条款', path: '/terms' },
  ],
}
