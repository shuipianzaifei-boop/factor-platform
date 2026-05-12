# 保理人工具平台 UI设计系统

> **版本**: v1.0  
> **最后更新**: 2026-05-11  
> **适用范围**: 保理人工具平台所有页面  
> **设计理念**: 专业金融感、信息密度适中、一致性优先

---

## 目录

1. [设计理念](#1-设计理念)
2. [色彩系统](#2-色彩系统)
3. [字体系统](#3-字体系统)
4. [间距系统](#4-间距系统)
5. [圆角系统](#5-圆角系统)
6. [阴影系统](#6-阴影系统)
7. [核心组件样式](#7-核心组件样式)
8. [页面布局规范](#8-页面布局规范)
9. [响应式断点](#9-响应式断点)
10. [动效规范](#10-动效规范)
11. [Tailwind配置扩展](#11-tailwind配置扩展)

---

## 1. 设计理念

### 1.1 核心原则

| 原则 | 说明 |
|------|------|
| **专业金融感** | 深蓝色调为主，金色点缀，传递稳健可信的品牌调性 |
| **信息密度适中** | 不拥挤不空旷，重点信息突出，次要信息辅助 |
| **一致性优先** | 所有页面遵循统一规范，减少认知负担 |
| **年龄友好** | 30-45岁用户为主，字号适中，对比度充足 |

### 1.2 设计参考

- **招商银行** - 专业、稳重、信息层次清晰
- **蚂蚁财富** - 金融科技感、蓝色主调、数据展示清晰
- **Bloomberg Terminal** - 信息密度高、专业感强

### 1.3 不要做什么

- ❌ 过度使用渐变和阴影
- ❌ 花哨的动画效果
- ❌ 过多的颜色和字体变化
- ❌ 过于紧凑的信息布局

---

## 2. 色彩系统

### 2.1 品牌主色 - 深蓝 (#1a365d)

主色用于：品牌标识、重要按钮、标题文字、主链接

```
blue-50:   #eff6ff
blue-100:  #dbeafe
blue-200:  #bfdbfe
blue-300:  #93c5fd
blue-400:  #60a5fa
blue-500:  #3b82f6
blue-600:  #2563eb
blue-700:  #1d4ed8
blue-800:  #1e40af
blue-900:  #1e3a8a
blue-950:  #172554
```

> **使用场景**:
> - 主按钮: `bg-blue-800 hover:bg-blue-900`
> - 标题: `text-blue-900`
> - 链接: `text-blue-700 hover:text-blue-900`

### 2.2 品牌辅色 - 金色 (#c9a227)

辅色用于：强调、高亮数字、重要指标

```
amber-50:  #fffbeb
amber-100: #fef3c7
amber-200: #fde68a
amber-300: #fcd34d
amber-400: #fbbf24
amber-500: #f59e0b
amber-600: #d97706
amber-700: #b45309
amber-800: #92400e
amber-900: #78350f
```

> **使用场景**:
> - 重要数字高亮: `text-amber-600`
> - 装饰线条: `bg-amber-500`
> - 状态强调: `bg-amber-50 text-amber-700`

### 2.3 语义色

#### 2.3.1 Success 成功色 (绿色)

```
bg-success-light:    bg-emerald-50    # text-emerald-700
bg-success:          bg-emerald-600   # 白底绿字
text-success:        text-emerald-700
border-success:      border-emerald-300
```

| 状态 | background | text | border |
|------|------------|------|--------|
| **浅色背景** | `bg-emerald-50` | `text-emerald-700` | `border-emerald-200` |
| **深色背景** | `bg-emerald-600` | `text-white` | - |

```html
<!-- 成功状态 Badge -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
  ✓ 可用
</span>
```

#### 2.3.2 Warning 警告色 (橙色)

```
bg-warning-light:    bg-amber-50
text-warning:        text-amber-700
border-warning:      border-amber-300
```

| 状态 | background | text | border |
|------|------------|------|--------|
| **浅色背景** | `bg-amber-50` | `text-amber-700` | `border-amber-200` |
| **深色背景** | `bg-amber-500` | `text-white` | - |

```html
<!-- 警告状态 Badge -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
  ⚠ 测试中
</span>
```

#### 2.3.3 Error 错误色 (红色)

```
bg-error-light:       bg-red-50
text-error:           text-red-700
border-error:         border-red-300
```

| 状态 | background | text | border |
|------|------------|------|--------|
| **浅色背景** | `bg-red-50` | `text-red-700` | `border-red-200` |
| **深色背景** | `bg-red-600` | `text-white` | - |

```html
<!-- 错误状态 Badge -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200">
  ✗ 异常
</span>
```

#### 2.3.4 Info 信息色 (蓝色)

```
bg-info-light:        bg-blue-50
text-info:            text-blue-700
border-info:          border-blue-300
```

| 状态 | background | text | border |
|------|------------|------|--------|
| **浅色背景** | `bg-blue-50` | `text-blue-700` | `border-blue-200` |
| **深色背景** | `bg-blue-600` | `text-white` | - |

```html
<!-- 信息状态 Badge -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
  ℹ 即将上线
</span>
```

### 2.4 中性色

#### 2.4.1 文字层级

| 层级 | Tailwind Class | 色值 | 使用场景 |
|------|----------------|------|----------|
| **主文字** | `text-gray-900` | #111827 | 标题、重要数据、核心内容 |
| **次文字** | `text-gray-700` | #374151 | 正文、标签名 |
| **辅助文字** | `text-gray-500` | #6b7280 | 副标题、说明文字 |
| **占位文字** | `text-gray-400` | #9ca3af | placeholder、禁用状态 |

```html
<!-- 文字层级示例 -->
<h1 class="text-2xl font-semibold text-gray-900">页面标题</h1>
<p class="text-sm text-gray-700">正文内容说明文字</p>
<p class="text-xs text-gray-500">辅助说明信息</p>
<input type="text" placeholder="请输入..." class="text-gray-400 placeholder-gray-400" />
```

#### 2.4.2 边框与分割

| 类型 | Tailwind Class | 色值 | 使用场景 |
|------|----------------|------|----------|
| **边框** | `border-gray-200` | #e5e7eb | 输入框、卡片边框、分隔线 |
| **分割线** | `border-gray-100` | #f3f4f6 | 表格分隔、表单项分割 |
| **hover边框** | `hover:border-gray-300` | #d1d5db | 输入框hover |

#### 2.4.3 背景色

| 类型 | Tailwind Class | 色值 | 使用场景 |
|------|----------------|------|----------|
| **页面背景** | `bg-gray-50` | #f9fafb | 整个页面背景 |
| **卡片背景** | `bg-white` | #ffffff | 白色卡片 |
| **深色背景** | `bg-gray-100` | #f3f4f6 | 信息卡片背景 |
| **选中背景** | `bg-blue-50` | #eff6ff | 表格选中行 |

### 2.5 渐变色

#### 2.5.1 主渐变 (Header使用)

```html
<!-- Header 渐变背景 -->
<div class="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900">
  <!-- 内容 -->
</div>

<!-- 或者使用 CSS 变量 -->
<!-- tailwind: bg-[linear-gradient(90deg,#1a365d_0%,#1d4ed8_50%,#1a365d_100%)] -->
```

#### 2.5.2 卡片悬浮渐变

```html
<!-- 卡片 hover 效果 -->
<div class="bg-white border border-gray-200 rounded-xl transition-all duration-200 hover:shadow-md hover:border-blue-200">
  <!-- 内容 -->
</div>
```

#### 2.5.3 金色强调渐变

```html
<!-- 重要数字高亮 -->
<div class="bg-gradient-to-r from-amber-500 to-amber-600 bg-clip-text text-transparent font-bold">
  ¥1,234,567.89
</div>
```

---

## 3. 字体系统

### 3.1 字体族定义

```js
// tailwind.config.ts
fontFamily: {
  sans: [
    '"PingFang SC"',      // macOS 中文
    '"Microsoft YaHei"',  // Windows 中文
    '"Hiragino Sans GB"', // 旧版 macOS
    'system-ui',          // 系统默认
    '-apple-system',
    'BlinkMacSystemFont',
    'sans-serif',
  ],
  mono: [
    '"SF Mono"',          // macOS
    '"Monaco"',           // Monaco 编辑器
    '"Consolas"',         // Windows
    '"Liberation Mono"',
    '"Courier New"',
    'monospace',
  ],
}
```

### 3.2 字号层级

| 元素 | Tailwind Class | 字号 | 行高 | 字重 | 使用场景 |
|------|----------------|------|------|------|----------|
| **h1** | `text-3xl` | 30px | 1.2 | 700 | 页面主标题 |
| **h2** | `text-2xl` | 24px | 1.3 | 600 | 区块标题 |
| **h3** | `text-xl` | 20px | 1.4 | 600 | 卡片标题 |
| **h4** | `text-lg` | 18px | 1.4 | 600 | 小标题 |
| **正文** | `text-base` | 16px | 1.6 | 400 | 正文内容 |
| **正文小** | `text-sm` | 14px | 1.5 | 400 | 表格内容、说明 |
| **辅助文字** | `text-xs` | 12px | 1.5 | 400 | 标签、备注 |
| **标签文字** | `text-xs` | 12px | 1.4 | 500 | Badge、Tag |

### 3.3 行高规范

```html
<!-- 紧凑行高 (标题) -->
<h2 class="text-2xl font-semibold leading-tight text-gray-900">标题文字</h2>

<!-- 标准行高 (正文) -->
<p class="text-base leading-relaxed text-gray-700">正文内容</p>

<!-- 宽松行高 (长文本) -->
<p class="text-sm leading-loose text-gray-500">详细说明文字...</p>
```

### 3.4 特殊字体场景

```html
<!-- 金额数字 (使用等宽字体避免跳动) -->
<span class="font-mono text-xl font-semibold text-gray-900">¥12,345.67</span>

<!-- 百分比 -->
<span class="font-mono text-lg text-blue-700">85.5%</span>

<!-- 日期时间 -->
<span class="font-mono text-sm text-gray-500">2026-05-11 14:30:00</span>
```

---

## 4. 间距系统

### 4.1 基于4px网格的间距定义

| 名称 | Tailwind | 像素值 | 使用场景 |
|------|----------|--------|----------|
| **xs** | `space-x-1` / `p-1` | 4px | 图标与文字间距、紧凑列表 |
| **sm** | `space-x-2` / `p-2` | 8px | 按钮内间距、标签间距 |
| **md** | `space-x-4` / `p-4` | 16px | 卡片内边距、表单项间距 |
| **lg** | `space-x-6` / `p-6` | 24px | 区块间距、卡片间距 |
| **xl** | `space-x-8` / `p-8` | 32px | 大区块间距、页面内大留白 |
| **2xl** | `space-x-12` / `p-12` | 48px | 页面顶部间距、底部留白 |

### 4.2 各场景的间距规范

#### 4.2.1 卡片内边距

```html
<!-- 紧凑卡片 (工具卡片) -->
<div class="p-4 space-y-3">
  <!-- 内容 -->
</div>

<!-- 标准卡片 (信息卡片) -->
<div class="p-6 space-y-4">
  <!-- 内容 -->
</div>

<!-- 宽松卡片 (表单卡片) -->
<div class="p-8 space-y-6">
  <!-- 内容 -->
</div>
```

#### 4.2.2 卡片间距

```html
<!-- 卡片网格间距 -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <!-- gap-6 = 24px 间距 -->
</div>

<!-- 列表卡片间距 -->
<div class="space-y-4">
  <!-- 每个卡片间距 16px -->
</div>
```

#### 4.2.3 区块间距

```html
<!-- 页面区块垂直间距 -->
<section class="py-8">
  <!-- 上边距 py-8(32px) + 下边距 py-8(32px) -->
</section>

<!-- 区块内部间距 -->
<div class="space-y-6">
  <!-- 子区块间距 24px -->
</div>
```

#### 4.2.4 页面边距

```html
<!-- 页面容器 (标准) -->
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  <!-- 移动端 16px 边距 -->
  <!-- 平板 24px 边距 -->
  <!-- 桌面 32px 边距 -->
</div>

<!-- 全宽页面 -->
<div class="px-4 sm:px-6 lg:px-8">
  <!-- 保持边距一致性 -->
</div>
```

### 4.3 常用间距组合

```html
<!-- 表单项垂直间距 -->
<div class="space-y-4">
  <div>表单项1</div>
  <div>表单项2</div>
  <div>表单项3</div>
</div>

<!-- 按钮组间距 -->
<div class="flex items-center space-x-3">
  <button>主要操作</button>
  <button>次要操作</button>
</div>

<!-- 标签组间距 -->
<div class="flex flex-wrap gap-2">
  <span>标签1</span>
  <span>标签2</span>
  <span>标签3</span>
</div>
```

---

## 5. 圆角系统

### 5.1 圆角层级

| 层级 | Tailwind Class | 像素值 | 使用场景 |
|------|----------------|--------|----------|
| **无圆角** | `rounded-none` | 0px | 分割线、特殊场景 |
| **小圆角** | `rounded-sm` | 4px | 小型元素、不重要元素 |
| **基础圆角** | `rounded` | 6px | 输入框、按钮、次要卡片 |
| **中等圆角** | `rounded-md` | 8px | 按钮、Badge |
| **卡片圆角** | `rounded-xl` | 12px | 白色背景卡片、面板 |
| **大圆角** | `rounded-2xl` | 16px | 弹窗、模态框 |
| **全圆角** | `rounded-full` | 9999px | 圆形按钮、头像、Tag |

### 5.2 各组件的圆角规范

```html
<!-- 按钮 -->
<button class="px-4 py-2 rounded-md">主要按钮</button>

<!-- 输入框 -->
<input class="px-3 py-2 rounded-md border" />

<!-- Badge -->
<span class="px-2.5 py-0.5 rounded-full">标签</span>

<!-- 卡片 -->
<div class="rounded-xl border">白色卡片</div>

<!-- 弹窗 -->
<div class="rounded-2xl shadow-xl">模态框</div>

<!-- 头像 -->
<div class="w-10 h-10 rounded-full">
  <img src="avatar.jpg" alt="头像" />
</div>

<!-- 头像占位符 -->
<div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
  <span class="text-blue-600 font-medium">张</span>
</div>
```

### 5.3 组合示例

```html
<!-- 输入框组合 -->
<div class="relative">
  <input 
    type="text"
    class="w-full px-3 py-2 pr-10 rounded-md border border-gray-300 
           focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    placeholder="请输入金额"
  />
  <span class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">万元</span>
</div>

<!-- 按钮组 -->
<div class="flex items-center space-x-2">
  <button class="px-4 py-2 rounded-md bg-blue-800 text-white hover:bg-blue-900">
    确定
  </button>
  <button class="px-4 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50">
    取消
  </button>
</div>
```

---

## 6. 阴影系统

### 6.1 阴影层级

| 层级 | Tailwind Class | 使用场景 |
|------|----------------|----------|
| **无阴影** | `shadow-none` | 普通状态、无强调元素 |
| **基础阴影** | `shadow-sm` | 卡片悬浮、列表项hover |
| **标准阴影** | `shadow` | 卡片默认状态、次要弹窗 |
| **中阴影** | `shadow-md` | 弹窗、Dropdown |
| **大阴影** | `shadow-lg` | 模态框、重点弹窗 |
| **特大阴影** | `shadow-xl` | 特殊强调弹窗 |

### 6.2 各场景阴影规范

#### 6.2.1 卡片阴影

```html
<!-- 普通卡片 (无阴影) -->
<div class="bg-white rounded-xl border border-gray-200">
  <!-- 用于信息密度高的页面 -->
</div>

<!-- 可悬浮卡片 (hover时阴影) -->
<div class="bg-white rounded-xl border border-gray-200 transition-shadow duration-200 hover:shadow-sm">
  <!-- 用于列表、网格卡片 -->
</div>

<!-- 悬浮效果卡片 (始终有阴影) -->
<div class="bg-white rounded-xl shadow-sm border border-gray-100">
  <!-- 用于需要强调的卡片 -->
</div>
```

#### 6.2.2 弹窗阴影

```html
<!-- 弹窗 (Dropdown) -->
<div class="shadow-md rounded-lg border border-gray-200 bg-white">
  <!-- 下拉菜单 -->
</div>

<!-- 模态框 -->
<div class="shadow-lg rounded-2xl bg-white">
  <!-- 模态框内容 -->
</div>

<!-- Toast 提示 -->
<div class="shadow-lg rounded-lg bg-gray-900 text-white">
  <!-- 提示内容 -->
</div>
```

### 6.3 阴影与边框组合

```html
<!-- 推荐: 边框+阴影组合 -->
<div class="bg-white rounded-xl border border-gray-200 shadow-sm">
  <!-- 清晰的卡片边界 -->
</div>

<!-- 可选: 仅阴影无边框 -->
<div class="bg-white rounded-xl shadow-md">
  <!-- 柔和的卡片边界 -->
</div>

<!-- 可选: 仅边框无阴影 -->
<div class="bg-white rounded-xl border border-gray-200">
  <!-- 扁平化设计 -->
</div>
```

---

## 7. 核心组件样式

### 7.1 按钮 Button

#### 7.1.1 主按钮 (Primary)

```html
<!-- 主按钮 - 中等尺寸 -->
<button class="inline-flex items-center justify-center px-4 py-2 
               bg-blue-800 text-white font-medium text-sm
               rounded-md shadow-sm
               hover:bg-blue-900 hover:shadow
               active:scale-[0.98] active:shadow-none
               disabled:opacity-50 disabled:cursor-not-allowed
               transition-all duration-200
               focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
  主要操作
</button>

<!-- 主按钮 - 带图标 -->
<button class="inline-flex items-center justify-center px-4 py-2 
               bg-blue-800 text-white font-medium text-sm rounded-md shadow-sm
               hover:bg-blue-900 active:scale-[0.98] disabled:opacity-50
               transition-all duration-200
               focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
  </svg>
  新建
</button>
```

#### 7.1.2 次要按钮 (Secondary)

```html
<!-- 次要按钮 -->
<button class="inline-flex items-center justify-center px-4 py-2 
               bg-white text-gray-700 font-medium text-sm
               border border-gray-300 rounded-md
               hover:bg-gray-50 hover:border-gray-400
               active:scale-[0.98] active:bg-gray-100
               disabled:opacity-50 disabled:cursor-not-allowed
               transition-all duration-200
               focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
  次要操作
</button>

<!-- 次要按钮 - 带图标 -->
<button class="inline-flex items-center justify-center px-4 py-2 
               bg-white text-gray-700 font-medium text-sm rounded-md border border-gray-300
               hover:bg-gray-50 hover:border-gray-400 active:scale-[0.98] disabled:opacity-50
               transition-all duration-200
               focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
  <svg class="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
  </svg>
  查看详情
</button>
```

#### 7.1.3 文字按钮 (Text)

```html
<!-- 文字按钮 -->
<button class="inline-flex items-center justify-center px-3 py-1.5 
               text-blue-700 font-medium text-sm
               rounded-md
               hover:bg-blue-50 hover:text-blue-900
               active:bg-blue-100 active:text-blue-900
               disabled:opacity-50 disabled:cursor-not-allowed
               transition-all duration-200
               focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
  文字链接
</button>

<!-- 文字按钮 - 带图标 -->
<button class="inline-flex items-center justify-center px-3 py-1.5 
               text-blue-700 font-medium text-sm rounded-md
               hover:bg-blue-50 active:bg-blue-100 disabled:opacity-50
               transition-all duration-200
               focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
  <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/>
  </svg>
  导出
</button>
```

#### 7.1.4 危险按钮 (Danger)

```html
<!-- 危险按钮 -->
<button class="inline-flex items-center justify-center px-4 py-2 
               bg-red-600 text-white font-medium text-sm
               rounded-md shadow-sm
               hover:bg-red-700 hover:shadow
               active:scale-[0.98] active:shadow-none
               disabled:opacity-50 disabled:cursor-not-allowed
               transition-all duration-200
               focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2">
  删除
</button>

<!-- 危险按钮 - 次要 -->
<button class="inline-flex items-center justify-center px-4 py-2 
               bg-white text-red-600 font-medium text-sm
               border border-red-300 rounded-md
               hover:bg-red-50 hover:border-red-400
               active:scale-[0.98] active:bg-red-100
               disabled:opacity-50 disabled:cursor-not-allowed
               transition-all duration-200
               focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2">
  取消删除
</button>
```

#### 7.1.5 按钮尺寸

```html
<!-- 小尺寸按钮 (sm) -->
<button class="px-3 py-1.5 text-xs font-medium rounded-md 
               bg-blue-800 text-white hover:bg-blue-900
               transition-all duration-200">
  小按钮
</button>

<!-- 中尺寸按钮 (md) - 默认 -->
<button class="px-4 py-2 text-sm font-medium rounded-md 
               bg-blue-800 text-white hover:bg-blue-900
               transition-all duration-200">
  中按钮
</button>

<!-- 大尺寸按钮 (lg) -->
<button class="px-6 py-3 text-base font-medium rounded-lg 
               bg-blue-800 text-white hover:bg-blue-900
               transition-all duration-200">
  大按钮
</button>
```

#### 7.1.6 按钮状态

```html
<!-- Hover 状态 -->
<!-- 已包含在按钮样式中: hover:bg-blue-900 hover:shadow -->

<!-- Active 状态 -->
<button class="active:scale-[0.98] active:shadow-none">
  点击时缩小
</button>

<!-- Disabled 状态 -->
<button disabled class="opacity-50 cursor-not-allowed">
  禁用按钮
</button>

<!-- Loading 状态 -->
<button disabled class="opacity-70 cursor-wait">
  <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
  处理中...
</button>
```

#### 7.1.7 图标按钮

```html
<!-- 圆形图标按钮 -->
<button class="w-9 h-9 p-0 rounded-full bg-white border border-gray-200 
               text-gray-600 hover:bg-gray-50 hover:text-gray-900 hover:border-gray-300
               active:scale-95
               transition-all duration-200
               focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
               flex items-center justify-center">
  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
  </svg>
</button>

<!-- 方形图标按钮 -->
<button class="w-10 h-10 p-0 rounded-lg bg-blue-800 text-white 
               hover:bg-blue-900 active:scale-95
               transition-all duration-200
               focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
               flex items-center justify-center">
  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/>
  </svg>
</button>
```

---

### 7.2 输入框 Input

#### 7.2.1 默认输入框

```html
<!-- 默认状态 -->
<input type="text" 
       class="w-full px-3 py-2 text-sm text-gray-900 
              bg-white border border-gray-300 rounded-md
              placeholder-gray-400
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
              disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed
              transition-all duration-200"
       placeholder="请输入内容" />

<!-- Focus 状态 -->
<!-- 已包含在 focus:ring-2 focus:ring-blue-500 -->

<!-- Error 状态 -->
<input type="text" 
       class="w-full px-3 py-2 text-sm text-gray-900 
              bg-white border border-red-500 rounded-md
              focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent
              transition-all duration-200" />
<span class="mt-1 text-xs text-red-600">错误提示信息</span>

<!-- Disabled 状态 -->
<input type="text" disabled
       class="w-full px-3 py-2 text-sm text-gray-500 
              bg-gray-100 border border-gray-200 rounded-md
              cursor-not-allowed" />
```

#### 7.2.2 带单位后缀的输入框

```html
<!-- 带单位后缀 -->
<div class="relative">
  <input type="text" 
         class="w-full px-3 py-2 pr-12 text-sm text-gray-900 
                bg-white border border-gray-300 rounded-md
                placeholder-gray-400
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                transition-all duration-200"
         placeholder="0.00" />
  <span class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">
    万元
  </span>
</div>

<!-- 带百分比后缀 -->
<div class="relative">
  <input type="text" 
         class="w-full px-3 py-2 pr-10 text-sm text-gray-900 
                bg-white border border-gray-300 rounded-md
                placeholder-gray-400
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                transition-all duration-200"
         placeholder="0.00" />
  <span class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">
    %
  </span>
</div>

<!-- 带天数后缀 -->
<div class="relative">
  <input type="text" 
         class="w-full px-3 py-2 pr-12 text-sm text-gray-900 
                bg-white border border-gray-300 rounded-md
                placeholder-gray-400
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                transition-all duration-200"
         placeholder="0" />
  <span class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">
    天
  </span>
</div>
```

#### 7.2.3 带图标的输入框

```html
<!-- 带左侧图标 -->
<div class="relative">
  <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
    <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
    </svg>
  </div>
  <input type="text" 
         class="w-full pl-10 pr-3 py-2 text-sm text-gray-900 
                bg-white border border-gray-300 rounded-md
                placeholder-gray-400
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                transition-all duration-200"
         placeholder="搜索..." />
</div>

<!-- 带右侧图标 -->
<div class="relative">
  <input type="text" 
         class="w-full px-3 py-2 pr-10 text-sm text-gray-900 
                bg-white border border-gray-300 rounded-md
                placeholder-gray-400
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                transition-all duration-200"
         placeholder="输入金额" />
  <div class="absolute inset-y-0 right-0 pr-3 flex items-center">
    <svg class="w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
    </svg>
  </div>
</div>
```

#### 7.2.4 带标签的输入框

```html
<!-- Label 在上 -->
<div class="space-y-1.5">
  <label class="block text-sm font-medium text-gray-700">
    企业名称
  </label>
  <input type="text" 
         class="w-full px-3 py-2 text-sm text-gray-900 
                bg-white border border-gray-300 rounded-md
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                transition-all duration-200"
         placeholder="请输入企业名称" />
</div>

<!-- Label 在左 (内联表单) -->
<div class="flex items-center space-x-4">
  <label class="w-24 text-sm font-medium text-gray-700 text-right">
    企业名称
  </label>
  <input type="text" 
         class="flex-1 px-3 py-2 text-sm text-gray-900 
                bg-white border border-gray-300 rounded-md
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                transition-all duration-200"
         placeholder="请输入企业名称" />
</div>
```

#### 7.2.5 下拉选择框

```html
<!-- 默认下拉框 -->
<div class="relative">
  <select class="w-full px-3 py-2 text-sm text-gray-900 
                 bg-white border border-gray-300 rounded-md
                 appearance-none cursor-pointer
                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                 disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed
                 transition-all duration-200">
    <option value="">请选择</option>
    <option value="1">选项一</option>
    <option value="2">选项二</option>
    <option value="3">选项三</option>
  </select>
  <!-- 下拉箭头 -->
  <div class="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
    <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
    </svg>
  </div>
</div>

<!-- 带前缀图标的下拉框 -->
<div class="relative">
  <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
    <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
    </svg>
  </div>
  <select class="w-full pl-10 pr-3 py-2 text-sm text-gray-900 
                 bg-white border border-gray-300 rounded-md appearance-none cursor-pointer
                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
    <option value="">选择企业</option>
    <option value="1">阿里巴巴</option>
    <option value="2">腾讯科技</option>
    <option value="3">字节跳动</option>
  </select>
  <div class="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
    <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
    </svg>
  </div>
</div>
```

---

### 7.3 卡片 Card

#### 7.3.1 基础卡片

```html
<!-- 白色基础卡片 -->
<div class="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
  <h3 class="text-lg font-semibold text-gray-900 mb-4">卡片标题</h3>
  <p class="text-sm text-gray-600 leading-relaxed">
    卡片内容区域，可以包含文本、图片、按钮等任意内容。
  </p>
</div>

<!-- 无边框卡片 -->
<div class="bg-white rounded-xl shadow-sm p-6">
  <h3 class="text-lg font-semibold text-gray-900 mb-4">无边框卡片</h3>
  <p class="text-sm text-gray-600 leading-relaxed">使用阴影作为卡片边界。</p>
</div>
```

#### 7.3.2 悬浮卡片

```html
<!-- 悬浮效果卡片 -->
<div class="bg-white rounded-xl border border-gray-200 
             p-6 transition-all duration-200
             hover:shadow-md hover:border-blue-200 hover:-translate-y-0.5
             cursor-pointer">
  <h3 class="text-lg font-semibold text-gray-900 mb-2">悬浮卡片</h3>
  <p class="text-sm text-gray-500 leading-relaxed">
    鼠标悬浮时阴影加深，边框变蓝，轻微上浮。
  </p>
</div>

<!-- 始终有阴影的悬浮卡片 -->
<div class="bg-white rounded-xl shadow hover:shadow-md 
             p-6 transition-shadow duration-200">
  <h3 class="text-lg font-semibold text-gray-900 mb-2">始终有阴影</h3>
  <p class="text-sm text-gray-500 leading-relaxed">
    默认带有阴影，悬浮时阴影加深。
  </p>
</div>
```

#### 7.3.3 信息卡片

```html
<!-- 蓝色信息卡片 -->
<div class="bg-blue-50 border border-blue-100 rounded-xl p-6">
  <div class="flex items-start space-x-4">
    <div class="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
      <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    </div>
    <div>
      <h4 class="text-sm font-medium text-blue-900">信息提示</h4>
      <p class="mt-1 text-sm text-blue-700">这是一条蓝色的信息提示内容。</p>
    </div>
  </div>
</div>

<!-- 绿色成功卡片 -->
<div class="bg-emerald-50 border border-emerald-100 rounded-xl p-6">
  <div class="flex items-start space-x-4">
    <div class="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
      <svg class="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    </div>
    <div>
      <h4 class="text-sm font-medium text-emerald-900">操作成功</h4>
      <p class="mt-1 text-sm text-emerald-700">数据已成功保存，请继续操作。</p>
    </div>
  </div>
</div>

<!-- 黄色警告卡片 -->
<div class="bg-amber-50 border border-amber-100 rounded-xl p-6">
  <div class="flex items-start space-x-4">
    <div class="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
      <svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
      </svg>
    </div>
    <div>
      <h4 class="text-sm font-medium text-amber-900">注意事项</h4>
      <p class="mt-1 text-sm text-amber-700">请确保填写的信息准确无误。</p>
    </div>
  </div>
</div>

<!-- 红色错误卡片 -->
<div class="bg-red-50 border border-red-100 rounded-xl p-6">
  <div class="flex items-start space-x-4">
    <div class="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
      <svg class="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    </div>
    <div>
      <h4 class="text-sm font-medium text-red-900">操作失败</h4>
      <p class="mt-1 text-sm text-red-700">保存失败，请检查网络连接后重试。</p>
    </div>
  </div>
</div>
```

#### 7.3.4 工具卡片 (首页网格卡片)

```html
<!-- 工具卡片 - 标准布局 -->
<div class="bg-white rounded-xl border border-gray-200 p-6 
             transition-all duration-200
             hover:shadow-md hover:border-blue-200 hover:-translate-y-0.5
             cursor-pointer group">
  <!-- 顶部: 图标 + 状态Badge -->
  <div class="flex items-start justify-between mb-4">
    <div class="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center 
                 group-hover:bg-blue-100 transition-colors duration-200">
      <svg class="w-6 h-6 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
      </svg>
    </div>
    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
      可用
    </span>
  </div>
  
  <!-- 中部: 标题 + 描述 -->
  <h3 class="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-800 transition-colors duration-200">
    发票验真
  </h3>
  <p class="text-sm text-gray-500 leading-relaxed mb-4">
    支持全电发票、数电票、增值税发票的真伪查验
  </p>
  
  <!-- 底部: 使用次数 + 操作按钮 -->
  <div class="flex items-center justify-between pt-4 border-t border-gray-100">
    <span class="text-xs text-gray-400">已使用 12,345 次</span>
    <button class="text-sm font-medium text-blue-700 hover:text-blue-900 transition-colors duration-200">
      立即使用 →
    </button>
  </div>
</div>

<!-- 工具卡片 - 网格布局 -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
  <!-- 多个工具卡片 -->
  <div class="bg-white rounded-xl border border-gray-200 p-6 ...">卡片1</div>
  <div class="bg-white rounded-xl border border-gray-200 p-6 ...">卡片2</div>
  <div class="bg-white rounded-xl border border-gray-200 p-6 ...">卡片3</div>
  <div class="bg-white rounded-xl border border-gray-200 p-6 ...">卡片4</div>
</div>
```

---

### 7.4 表格 Table

#### 7.4.1 标准表格

```html
<!-- 表格容器 -->
<div class="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
  <table class="min-w-full divide-y divide-gray-200">
    <!-- 表头 -->
    <thead class="bg-gray-50">
      <tr>
        <th scope="col" class="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
          企业名称
        </th>
        <th scope="col" class="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
          应收账款
        </th>
        <th scope="col" class="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
          状态
        </th>
        <th scope="col" class="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
          操作
        </th>
      </tr>
    </thead>
    <!-- 表体 -->
    <tbody class="bg-white divide-y divide-gray-100">
      <tr class="hover:bg-gray-50 transition-colors duration-150">
        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
          阿里巴巴集团
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700 text-right font-mono">
          ¥1,234,567.89
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-center">
          <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
            已确权
          </span>
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-right text-sm">
          <button class="text-blue-700 hover:text-blue-900 font-medium">查看</button>
        </td>
      </tr>
      <tr class="hover:bg-gray-50 transition-colors duration-150">
        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
          腾讯科技
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700 text-right font-mono">
          ¥987,654.32
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-center">
          <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
            待确权
          </span>
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-right text-sm">
          <button class="text-blue-700 hover:text-blue-900 font-medium">查看</button>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

#### 7.4.2 斑马纹表格

```html
<!-- 斑马纹表格 -->
<div class="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
  <table class="min-w-full">
    <thead class="bg-gray-50">
      <tr>
        <th class="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">序号</th>
        <th class="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">名称</th>
        <th class="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase">金额</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-gray-100">
      <tr class="bg-white hover:bg-blue-50/50 transition-colors">
        <td class="px-6 py-4 text-sm text-gray-600">1</td>
        <td class="px-6 py-4 text-sm text-gray-900">项目一</td>
        <td class="px-6 py-4 text-sm text-gray-900 text-right font-mono">¥10,000</td>
      </tr>
      <tr class="bg-gray-50/70 hover:bg-blue-50/50 transition-colors">
        <td class="px-6 py-4 text-sm text-gray-600">2</td>
        <td class="px-6 py-4 text-sm text-gray-900">项目二</td>
        <td class="px-6 py-4 text-sm text-gray-900 text-right font-mono">¥20,000</td>
      </tr>
      <tr class="bg-white hover:bg-blue-50/50 transition-colors">
        <td class="px-6 py-4 text-sm text-gray-600">3</td>
        <td class="px-6 py-4 text-sm text-gray-900">项目三</td>
        <td class="px-6 py-4 text-sm text-gray-900 text-right font-mono">¥30,000</td>
      </tr>
    </tbody>
  </table>
</div>
```

#### 7.4.3 带复选框的表格

```html
<div class="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
  <table class="min-w-full divide-y divide-gray-200">
    <thead class="bg-gray-50">
      <tr>
        <th class="px-4 py-3 w-10">
          <input type="checkbox" class="w-4 h-4 text-blue-600 rounded border-gray-300 
                                        focus:ring-blue-500 cursor-pointer" />
        </th>
        <th class="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">企业名称</th>
        <th class="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase">金额</th>
        <th class="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase">状态</th>
      </tr>
    </thead>
    <tbody class="bg-white divide-y divide-gray-100">
      <tr class="hover:bg-gray-50">
        <td class="px-4 py-4">
          <input type="checkbox" class="w-4 h-4 text-blue-600 rounded border-gray-300 
                                        focus:ring-blue-500 cursor-pointer" />
        </td>
        <td class="px-6 py-4 text-sm text-gray-900">阿里巴巴</td>
        <td class="px-6 py-4 text-sm text-gray-900 text-right font-mono">¥1,234,567</td>
        <td class="px-6 py-4 text-center">
          <span class="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
            正常
          </span>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

---

### 7.5 Tab切换

#### 7.5.1 下划线式Tab

```html
<!-- 下划线Tab容器 -->
<div class="border-b border-gray-200">
  <nav class="flex space-x-8" aria-label="Tabs">
    <!-- Tab项 -->
    <a href="#" class="group inline-flex items-center py-4 px-1 border-b-2 
                       border-blue-600 text-blue-600 text-sm font-medium
                       transition-colors duration-200">
      全部工具
      <span class="ml-2 bg-blue-100 text-blue-600 py-0.5 px-2 rounded-full text-xs font-medium">
        12
      </span>
    </a>
    
    <a href="#" class="group inline-flex items-center py-4 px-1 border-b-2 
                       border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300
                       text-sm font-medium
                       transition-colors duration-200">
      应收账款
      <span class="ml-2 bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs font-medium">
        5
      </span>
    </a>
    
    <a href="#" class="group inline-flex items-center py-4 px-1 border-b-2 
                       border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300
                       text-sm font-medium
                       transition-colors duration-200">
      发票管理
      <span class="ml-2 bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs font-medium">
        4
      </span>
    </a>
    
    <a href="#" class="group inline-flex items-center py-4 px-1 border-b-2 
                       border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300
                       text-sm font-medium
                       transition-colors duration-200">
      数据分析
      <span class="ml-2 bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs font-medium">
        3
      </span>
    </a>
  </nav>
</div>

<!-- React/Tailwind 组件版本 -->
<div class="border-b border-gray-200">
  <nav class="-mb-px flex space-x-8">
    {tabs.map((tab) => (
      <button
        key={tab.name}
        onClick={() => setActiveTab(tab.name)}
        class={classNames(
          activeTab === tab.name
            ? 'border-blue-600 text-blue-600'
            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300',
          'group inline-flex items-center py-4 px-1 border-b-2 text-sm font-medium transition-colors duration-200'
        )}
      >
        {tab.name}
        <span class={classNames(
          activeTab === tab.name
            ? 'bg-blue-100 text-blue-600'
            : 'bg-gray-100 text-gray-500',
          'ml-2 py-0.5 px-2 rounded-full text-xs font-medium'
        )}>
          {tab.count}
        </span>
      </button>
    ))}
  </nav>
</div>
```

#### 7.5.2 胶囊Tab

```html
<!-- 胶囊样式Tab -->
<div class="bg-gray-100 p-1 rounded-lg inline-flex space-x-1">
  <button class="px-4 py-2 text-sm font-medium rounded-md 
                 bg-white text-blue-700 shadow-sm
                 transition-all duration-200">
    日
  </button>
  <button class="px-4 py-2 text-sm font-medium rounded-md 
                 text-gray-600 hover:text-gray-900
                 transition-all duration-200">
    周
  </button>
  <button class="px-4 py-2 text-sm font-medium rounded-md 
                 text-gray-600 hover:text-gray-900
                 transition-all duration-200">
    月
  </button>
  <button class="px-4 py-2 text-sm font-medium rounded-md 
                 text-gray-600 hover:text-gray-900
                 transition-all duration-200">
    年
  </button>
</div>
```

---

### 7.6 Badge徽章

#### 7.6.1 状态Badge

```html
<!-- 可用状态 -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
             bg-emerald-50 text-emerald-700 border border-emerald-200">
  <span class="w-1.5 h-1.5 mr-1.5 bg-emerald-500 rounded-full"></span>
  可用
</span>

<!-- 测试中状态 -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
             bg-amber-50 text-amber-700 border border-amber-200">
  <span class="w-1.5 h-1.5 mr-1.5 bg-amber-500 rounded-full animate-pulse"></span>
  测试中
</span>

<!-- 即将上线状态 -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
             bg-blue-50 text-blue-700 border border-blue-200">
  <span class="w-1.5 h-1.5 mr-1.5 bg-blue-500 rounded-full"></span>
  即将上线
</span>

<!-- 维护中状态 -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
             bg-gray-100 text-gray-600 border border-gray-200">
  <span class="w-1.5 h-1.5 mr-1.5 bg-gray-400 rounded-full"></span>
  维护中
</span>
```

#### 7.6.2 语义Badge

```html
<!-- Success -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
             bg-emerald-50 text-emerald-700 border border-emerald-200">
  成功
</span>

<!-- Warning -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
             bg-amber-50 text-amber-700 border border-amber-200">
  警告
</span>

<!-- Error -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
             bg-red-50 text-red-700 border border-red-200">
  错误
</span>

<!-- Info -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
             bg-blue-50 text-blue-700 border border-blue-200">
  信息
</span>
```

#### 7.6.3 数字Badge

```html
<!-- 消息数量 -->
<button class="relative p-2 text-gray-500 hover:text-gray-700">
  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
  </svg>
  <span class="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold 
               rounded-full flex items-center justify-center">
    3
  </span>
</button>
```

---

### 7.7 面包屑导航

```html
<!-- 标准面包屑 -->
<nav class="flex" aria-label="Breadcrumb">
  <ol class="flex items-center space-x-2">
    <li>
      <a href="/" class="text-sm text-gray-500 hover:text-gray-700 transition-colors">
        首页
      </a>
    </li>
    <li class="flex items-center">
      <svg class="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
        <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
      </svg>
    </li>
    <li>
      <a href="/tools" class="text-sm text-gray-500 hover:text-gray-700 transition-colors">
        工具中心
      </a>
    </li>
    <li class="flex items-center">
      <svg class="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
        <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
      </svg>
    </li>
    <li>
      <span class="text-sm font-medium text-gray-900">发票验真</span>
    </li>
  </ol>
</nav>

<!-- 带图标的面包屑 -->
<nav class="flex items-center" aria-label="Breadcrumb">
  <ol class="flex items-center space-x-2">
    <li>
      <a href="/" class="flex items-center text-sm text-gray-500 hover:text-gray-700">
        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
        </svg>
        首页
      </a>
    </li>
    <li class="flex items-center text-gray-400">
      <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
      </svg>
    </li>
    <li class="text-sm font-medium text-gray-900">当前页面</li>
  </ol>
</nav>
```

---

### 7.8 页面标题区

```html
<!-- 标准页面标题 -->
<div class="mb-6">
  <!-- 主标题 + 副标题 -->
  <div class="flex items-center space-x-3 mb-2">
    <div class="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
      <svg class="w-5 h-5 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
      </svg>
    </div>
    <div>
      <h1 class="text-2xl font-bold text-gray-900">发票验真</h1>
      <p class="text-sm text-gray-500 mt-0.5">支持全电发票、数电票、增值税发票的真伪查验</p>
    </div>
  </div>
  
  <!-- 操作按钮组 -->
  <div class="flex items-center space-x-3">
    <button class="inline-flex items-center px-4 py-2 bg-blue-800 text-white text-sm font-medium rounded-md hover:bg-blue-900 transition-colors">
      <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
      </svg>
      新建
    </button>
    <button class="inline-flex items-center px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-md border border-gray-300 hover:bg-gray-50 transition-colors">
      <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/>
      </svg>
      导出
    </button>
  </div>
</div>

<!-- 紧凑型标题 -->
<div class="flex items-center justify-between mb-6">
  <div class="flex items-center space-x-3">
    <div class="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
      <svg class="w-5 h-5 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
      </svg>
    </div>
    <h1 class="text-xl font-bold text-gray-900">当前页面标题</h1>
  </div>
</div>
```

---

### 7.9 结果展示区

#### 7.9.1 大数字展示

```html
<!-- 标准大数字 -->
<div class="bg-white rounded-xl border border-gray-200 p-6">
  <p class="text-sm text-gray-500 mb-2">应收账款总额</p>
  <div class="flex items-baseline space-x-2">
    <span class="text-3xl font-bold text-gray-900">¥12,345,678.90</span>
    <span class="text-sm text-gray-500">元</span>
  </div>
  <p class="mt-2 text-sm text-emerald-600 flex items-center">
    <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/>
    </svg>
    较上月 +12.5%
  </p>
</div>

<!-- 金色高亮数字 -->
<div class="bg-gradient-to-br from-amber-50 to-white rounded-xl border border-amber-200 p-6">
  <p class="text-sm text-amber-700 mb-2">预估融资利率</p>
  <div class="flex items-baseline">
    <span class="text-4xl font-bold bg-gradient-to-r from-amber-500 to-amber-600 bg-clip-text text-transparent">
      6.85%
    </span>
  </div>
  <p class="mt-2 text-xs text-amber-600">基于您的企业评估</p>
</div>

<!-- 多列数字展示 -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
  <!-- 数字卡片1 -->
  <div class="bg-white rounded-xl border border-gray-200 p-4">
    <p class="text-xs text-gray-500 mb-1">应收账款</p>
    <p class="text-xl font-bold text-gray-900 font-mono">¥12,345,678</p>
  </div>
  <!-- 数字卡片2 -->
  <div class="bg-white rounded-xl border border-gray-200 p-4">
    <p class="text-xs text-gray-500 mb-1">已转让</p>
    <p class="text-xl font-bold text-blue-700 font-mono">¥8,765,432</p>
  </div>
  <!-- 数字卡片3 -->
  <div class="bg-white rounded-xl border border-gray-200 p-4">
    <p class="text-xs text-gray-500 mb-1">剩余额度</p>
    <p class="text-xl font-bold text-emerald-600 font-mono">¥3,580,246</p>
  </div>
  <!-- 数字卡片4 -->
  <div class="bg-white rounded-xl border border-gray-200 p-4">
    <p class="text-xs text-gray-500 mb-1">使用率</p>
    <p class="text-xl font-bold text-amber-600 font-mono">71.0%</p>
  </div>
</div>
```

#### 7.9.2 数字+单位排版

```html
<!-- 带单位的金额 -->
<div class="flex items-baseline space-x-1">
  <span class="text-3xl font-bold text-gray-900">¥</span>
  <span class="text-3xl font-bold text-gray-900 font-mono">12,345,678</span>
  <span class="text-base text-gray-500">.90</span>
</div>

<!-- 带单位的百分比 -->
<div class="flex items-baseline space-x-1">
  <span class="text-2xl font-bold text-blue-700">85.5</span>
  <span class="text-lg text-blue-700">%</span>
</div>

<!-- 带单位的日期 -->
<div class="text-sm">
  <span class="text-gray-700">到期日：</span>
  <span class="font-mono text-gray-900">2026-12-31</span>
</div>
```

---

### 7.10 空状态

#### 7.10.1 无数据空状态

```html
<!-- 无数据空状态 -->
<div class="flex flex-col items-center justify-center py-16 px-4">
  <div class="w-24 h-24 mb-6 text-gray-300">
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
    </svg>
  </div>
  <h3 class="text-lg font-medium text-gray-900 mb-2">暂无数据</h3>
  <p class="text-sm text-gray-500 mb-6 text-center max-w-sm">
    当前没有符合条件的数据，您可以尝试其他筛选条件或添加新数据。
  </p>
  <button class="inline-flex items-center px-4 py-2 bg-blue-800 text-white text-sm font-medium rounded-md hover:bg-blue-900 transition-colors">
    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
    </svg>
    添加数据
  </button>
</div>
```

#### 7.10.2 无搜索结果

```html
<!-- 无搜索结果 -->
<div class="flex flex-col items-center justify-center py-16 px-4">
  <div class="w-24 h-24 mb-6 text-gray-300">
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
    </svg>
  </div>
  <h3 class="text-lg font-medium text-gray-900 mb-2">未找到结果</h3>
  <p class="text-sm text-gray-500 mb-6 text-center max-w-sm">
    没有找到与 "<span class="font-medium text-gray-700">关键词</span>" 相关的内容，请尝试其他关键词。
  </p>
  <button class="inline-flex items-center px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-md border border-gray-300 hover:bg-gray-50 transition-colors">
    清除搜索
  </button>
</div>
```

---

## 8. 页面布局规范

### 8.1 页面最大宽度容器

```html
<!-- 标准页面容器 -->
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  <!-- 页面内容 -->
</div>

<!-- 全宽页面容器 -->
<div class="px-4 sm:px-6 lg:px-8">
  <!-- 全宽内容 -->
</div>

<!-- 居中窄容器 (登录页等) -->
<div class="max-w-md mx-auto px-4">
  <!-- 居中内容 -->
</div>
```

### 8.2 工具页面标准布局

```html
<!-- 工具页面结构 -->
<div class="min-h-screen bg-gray-50">
  <!-- 顶部导航 (可选) -->
  <header class="bg-white border-b border-gray-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <!-- Logo & 导航 -->
    </div>
  </header>
  
  <!-- 主内容区 -->
  <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
    
    <!-- 面包屑 -->
    <nav class="mb-6">
      <ol class="flex items-center space-x-2 text-sm">
        <li><a href="/" class="text-gray-500 hover:text-gray-700">首页</a></li>
        <li><span class="text-gray-400">/</span></li>
        <li><a href="/tools" class="text-gray-500 hover:text-gray-700">工具中心</a></li>
        <li><span class="text-gray-400">/</span></li>
        <li><span class="text-gray-900 font-medium">发票验真</span></li>
      </ol>
    </nav>
    
    <!-- 标题区 -->
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-gray-900 mb-2">发票验真</h1>
      <p class="text-sm text-gray-500">支持全电发票、数电票、增值税发票的真伪查验</p>
    </div>
    
    <!-- 内容区 -->
    <div class="space-y-6">
      <!-- 表单区 -->
      <div class="bg-white rounded-xl border border-gray-200 p-6">
        <!-- 表单内容 -->
      </div>
      
      <!-- 结果区 -->
      <div class="bg-blue-50 rounded-xl border border-blue-100 p-6">
        <!-- 结果展示 -->
      </div>
    </div>
    
  </main>
</div>
```

### 8.3 表单页面布局

```html
<!-- 表单页面 -->
<div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  
  <!-- 标题区 -->
  <div class="mb-8">
    <h1 class="text-2xl font-bold text-gray-900">新建应收账款</h1>
    <p class="mt-2 text-sm text-gray-500">填写应收账款相关信息</p>
  </div>
  
  <!-- 输入区 - 白色卡片 -->
  <div class="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
    <h2 class="text-lg font-semibold text-gray-900 mb-6">基本信息</h2>
    
    <div class="space-y-6">
      <!-- 企业名称 -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1.5">
            核心企业 <span class="text-red-500">*</span>
          </label>
          <input type="text" class="w-full px-3 py-2 text-sm border border-gray-300 rounded-md 
                                     focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1.5">
            应收账款金额 <span class="text-red-500">*</span>
          </label>
          <div class="relative">
            <input type="text" class="w-full px-3 py-2 pr-12 text-sm border border-gray-300 rounded-md 
                                       focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
            <span class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">万元</span>
          </div>
        </div>
      </div>
    </div>
  </div>
  
  <!-- 结果区 - 彩色背景卡片 -->
  <div class="bg-blue-50 rounded-xl border border-blue-100 p-6">
    <div class="flex items-start space-x-4">
      <div class="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
        <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      </div>
      <div>
        <h4 class="text-sm font-medium text-blue-900">预估结果</h4>
        <p class="mt-1 text-sm text-blue-700">预估融资利率: <span class="font-bold">6.85%</span></p>
      </div>
    </div>
  </div>
  
  <!-- 操作按钮 -->
  <div class="flex items-center justify-end space-x-3 mt-6">
    <button class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 
                   rounded-md hover:bg-gray-50 transition-colors">
      保存草稿
    </button>
    <button class="px-4 py-2 text-sm font-medium text-white bg-blue-800 
                   rounded-md hover:bg-blue-900 transition-colors">
      提交
    </button>
  </div>
  
</div>
```

### 8.4 首页布局

```html
<!-- 首页结构 -->
<div class="min-h-screen bg-gray-50">
  
  <!-- Header 渐变 -->
  <header class="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="h-16 flex items-center justify-between">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
            <span class="text-white font-bold">B</span>
          </div>
          <span class="text-xl font-bold text-white">保理人工具</span>
        </div>
        <nav class="flex items-center space-x-6">
          <a href="#" class="text-white/80 hover:text-white text-sm">工具中心</a>
          <a href="#" class="text-white/80 hover:text-white text-sm">帮助文档</a>
          <button class="px-4 py-2 bg-white/10 text-white text-sm font-medium rounded-lg hover:bg-white/20 transition-colors">
            登录
          </button>
        </nav>
      </div>
    </div>
  </header>
  
  <!-- Hero 区域 -->
  <section class="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h1 class="text-4xl font-bold text-white mb-4">保理业务数字化工具箱</h1>
      <p class="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
        专注于保理行业的实用工具，帮助从业者提升工作效率，降低业务风险
      </p>
      <div class="max-w-xl mx-auto">
        <div class="relative">
          <input type="text" placeholder="搜索工具..." 
                 class="w-full px-5 py-3 pr-12 rounded-xl text-gray-900 placeholder-gray-500
                        focus:outline-none focus:ring-4 focus:ring-blue-300/50" />
          <button class="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-gray-600">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </section>
  
  <!-- 主内容区 -->
  <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    
    <!-- 分类 Tab -->
    <div class="border-b border-gray-200 mb-8">
      <nav class="flex space-x-8">
        <button class="py-4 px-1 border-b-2 border-blue-600 text-blue-600 text-sm font-medium">
          全部工具
        </button>
        <button class="py-4 px-1 border-b-2 border-transparent text-gray-500 hover:text-gray-700 text-sm font-medium">
          应收账款
        </button>
        <button class="py-4 px-1 border-b-2 border-transparent text-gray-500 hover:text-gray-700 text-sm font-medium">
          发票管理
        </button>
      </nav>
    </div>
    
    <!-- 工具网格 -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <!-- 工具卡片 1 -->
      <div class="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md hover:border-blue-200 transition-all cursor-pointer">
        <div class="flex items-start justify-between mb-4">
          <div class="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
            <svg class="w-6 h-6 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
          </div>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">可用</span>
        </div>
        <h3 class="text-lg font-semibold text-gray-900 mb-2">发票验真</h3>
        <p class="text-sm text-gray-500 mb-4">支持全电发票、数电票查验</p>
        <div class="pt-4 border-t border-gray-100 flex items-center justify-between">
          <span class="text-xs text-gray-400">已使用 12,345 次</span>
          <span class="text-sm text-blue-700 font-medium">立即使用 →</span>
        </div>
      </div>
      
      <!-- 工具卡片 2 -->
      <div class="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md hover:border-blue-200 transition-all cursor-pointer">
        <!-- 类似结构 -->
      </div>
      
      <!-- 更多工具卡片... -->
    </div>
    
  </main>
  
  <!-- Footer -->
  <footer class="bg-white border-t border-gray-200 mt-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="text-center text-sm text-gray-500">
        <p>© 2026 保理人工具平台. All rights reserved.</p>
      </div>
    </div>
  </footer>
  
</div>
```

---

## 9. 响应式断点

### 9.1 断点定义

| 断点 | 宽度 | Tailwind前缀 | 典型设备 |
|------|------|--------------|----------|
| **sm** | 640px | `sm:` | 大手机 |
| **md** | 768px | `md:` | 平板 |
| **lg** | 1024px | `lg:` | 小笔记本 |
| **xl** | 1280px | `xl:` | 桌面 |
| **2xl** | 1536px | `2xl:` | 大桌面 |

### 9.2 栅格布局响应式

```html
<!-- 响应式栅格 -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
  <!-- 手机: 1列 -->
  <!-- sm: 2列 -->
  <!-- lg: 3列 -->
  <!-- xl: 4列 -->
</div>

<!-- 表单响应式 -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
  <!-- 手机: 单列 -->
  <!-- md及以上: 双列 -->
</div>
```

### 9.3 导航响应式

```html
<!-- 响应式导航 -->
<nav class="flex items-center justify-between">
  <!-- 桌面端显示 -->
  <div class="hidden md:flex items-center space-x-6">
    <a href="#" class="text-sm text-gray-600 hover:text-gray-900">首页</a>
    <a href="#" class="text-sm text-gray-600 hover:text-gray-900">工具中心</a>
    <a href="#" class="text-sm text-gray-600 hover:text-gray-900">帮助</a>
  </div>
  
  <!-- 移动端: Logo -->
  <div class="flex items-center">
    <span class="text-lg font-bold text-gray-900">Logo</span>
  </div>
  
  <!-- 移动端菜单按钮 -->
  <button class="md:hidden p-2 text-gray-600">
    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
    </svg>
  </button>
</nav>
```

### 9.4 表格响应式

```html
<!-- 表格横向滚动 -->
<div class="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
  <table class="min-w-full">
    <!-- 表格内容 -->
  </table>
</div>

<!-- 列隐藏 -->
<table class="min-w-full">
  <thead>
    <tr>
      <th class="hidden sm:table-cell px-6 py-3">手机隐藏</th>
      <th class="px-6 py-3">始终显示</th>
    </tr>
  </thead>
</table>
```

### 9.5 字体响应式

```html
<!-- 响应式标题 -->
<h1 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
  响应式标题文字
</h1>

<!-- 响应式正文 -->
<p class="text-sm sm:text-base text-gray-600">
  响应式正文内容
</p>
```

### 9.6 间距响应式

```html
<!-- 响应式内边距 -->
<div class="px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
  <!-- 响应式留白 -->
</div>

<!-- 响应式卡片 -->
<div class="p-4 sm:p-6 lg:p-8">
  <!-- 响应式卡片内边距 -->
</div>
```

---

## 10. 动效规范

### 10.1 基础过渡

```html
<!-- 标准过渡 -->
<div class="transition-all duration-200">
  <!-- 200ms 过渡效果 -->
</div>

<!-- 颜色过渡 -->
<div class="transition-colors duration-150">
  <!-- 仅颜色变化 -->
</div>

<!-- 阴影过渡 -->
<div class="transition-shadow duration-200 hover:shadow-md">
  <!-- 阴影变化 -->
</div>
```

### 10.2 悬浮效果

```html
<!-- 卡片悬浮上浮 -->
<div class="transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-blue-200">
  <!-- 悬浮效果 -->
</div>

<!-- 按钮悬浮 -->
<button class="transition-all duration-200 hover:bg-blue-900 hover:shadow hover:scale-105">
  悬浮按钮
</button>

<!-- 文字链接悬浮 -->
<a class="text-blue-700 hover:text-blue-900 transition-colors duration-150">
  链接文字
</a>
```

### 10.3 点击效果

```html
<!-- 按钮点击缩放 -->
<button class="transition-all duration-150 active:scale-[0.98] active:shadow-none">
  点击缩小
</button>

<!-- 卡片点击 -->
<div class="transition-transform duration-150 active:scale-[0.99] cursor-pointer">
  点击缩小
</div>
```

### 10.4 加载动画

```html
<!-- Spinner -->
<div class="animate-spin">
  <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24">
    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
</div>

<!-- 脉冲 -->
<div class="animate-pulse">
  <div class="h-4 bg-gray-200 rounded w-1/4"></div>
</div>

<!-- 骨架屏 -->
<div class="animate-pulse space-y-4">
  <div class="h-4 bg-gray-200 rounded w-3/4"></div>
  <div class="h-4 bg-gray-200 rounded w-1/2"></div>
  <div class="h-4 bg-gray-200 rounded w-5/6"></div>
</div>
```

### 10.5 淡入效果

```html
<!-- 简单淡入 -->
<div class="animate-fade-in">
  <!-- 需要配合 CSS 或 Tailwind 插件 -->
</div>

<!-- Tailwind CSS 自定义动画 -->
<!-- 在 tailwind.config.js 中添加 -->
<!-- 
module.exports = {
  theme: {
    extend: {
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
      },
    },
  },
}
-->

<!-- 使用 -->
<div class="animate-fade-in">
  淡入内容
</div>

<!-- 滑入效果 -->
<div class="animate-slide-up">
  <!-- 从下往上滑入 -->
</div>
```

### 10.6 禁用动画

```html
<!-- 尊重用户偏好: 减少动画 -->
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 11. Tailwind配置扩展

### 11.1 完整 tailwind.config.ts

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // 扩展颜色
      colors: {
        // 品牌主色 - 深蓝
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1a365d',  // 主色
          900: '#1e3a8a',
          950: '#172554',
        },
        // 品牌辅色 - 金色
        accent: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#c9a227',  // 主色
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
      },
      
      // 扩展字体
      fontFamily: {
        sans: [
          '"PingFang SC"',
          '"Microsoft YaHei"',
          '"Hiragino Sans GB"',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'sans-serif',
        ],
        mono: [
          '"SF Mono"',
          '"Monaco"',
          '"Consolas"',
          '"Liberation Mono"',
          '"Courier New"',
          'monospace',
        ],
      },
      
      // 扩展间距
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      
      // 扩展圆角
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
      
      // 扩展阴影
      boxShadow: {
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
        'card-hover': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
        'modal': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      },
      
      // 扩展动画
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out',
        'fade-in-up': 'fade-in-up 0.3s ease-out',
        'slide-in-right': 'slide-in-right 0.3s ease-out',
      },
      
      // 扩展断点
      screens: {
        'xs': '480px',
      },
      
      // 渐变
      backgroundImage: {
        'gradient-brand': 'linear-gradient(to right, #1a365d, #1d4ed8, #1a365d)',
        'gradient-gold': 'linear-gradient(to right, #c9a227, #f59e0b)',
        'gradient-blue-light': 'linear-gradient(to bottom right, #eff6ff, #dbeafe)',
      },
    },
  },
  plugins: [],
}

export default config
```

### 11.2 全局CSS配置

```css
/* app/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* 基础样式重置 */
@layer base {
  html {
    font-family: 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
  
  body {
    @apply text-gray-900 bg-gray-50;
  }
  
  /* 焦点样式 */
  :focus-visible {
    @apply outline-none ring-2 ring-blue-500 ring-offset-2;
  }
}

/* 组件类 */
@layer components {
  /* 按钮 */
  .btn {
    @apply inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-md transition-all duration-200;
  }
  
  .btn-primary {
    @apply bg-blue-800 text-white hover:bg-blue-900 shadow-sm hover:shadow active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed;
  }
  
  .btn-secondary {
    @apply bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed;
  }
  
  .btn-text {
    @apply text-blue-700 hover:bg-blue-50 active:bg-blue-100 disabled:opacity-50 disabled:cursor-not-allowed;
  }
  
  .btn-danger {
    @apply bg-red-600 text-white hover:bg-red-700 shadow-sm hover:shadow active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed;
  }
  
  /* 卡片 */
  .card {
    @apply bg-white rounded-xl border border-gray-200 shadow-sm;
  }
  
  .card-hover {
    @apply transition-all duration-200 hover:shadow-md hover:border-blue-200 hover:-translate-y-0.5 cursor-pointer;
  }
  
  /* 输入框 */
  .input {
    @apply w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-md 
           placeholder-gray-400
           focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
           disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed
           transition-all duration-200;
  }
  
  /* 标签 */
  .badge {
    @apply inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium;
  }
  
  .badge-success {
    @apply bg-emerald-50 text-emerald-700 border border-emerald-200;
  }
  
  .badge-warning {
    @apply bg-amber-50 text-amber-700 border border-amber-200;
  }
  
  .badge-error {
    @apply bg-red-50 text-red-700 border border-red-200;
  }
  
  .badge-info {
    @apply bg-blue-50 text-blue-700 border border-blue-200;
  }
}

/* 工具类 */
@layer utilities {
  /* 文字省略 */
  .text-truncate {
    @apply overflow-hidden text-ellipsis whitespace-nowrap;
  }
  
  .text-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  
  .text-clamp-3 {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  
  /* 滚动条美化 */
  .scrollbar-thin {
    scrollbar-width: thin;
    scrollbar-color: theme('colors.gray.300') transparent;
  }
  
  .scrollbar-thin::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }
  
  .scrollbar-thin::-webkit-scrollbar-track {
    background: transparent;
  }
  
  .scrollbar-thin::-webkit-scrollbar-thumb {
    background-color: theme('colors.gray.300');
    border-radius: 3px;
  }
  
  .scrollbar-thin::-webkit-scrollbar-thumb:hover {
    background-color: theme('colors.gray.400');
  }
}

/* 减少动画 (用户偏好) */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 附录: 快速参考卡片

### 常用颜色速查

| 用途 | Tailwind Class |
|------|----------------|
| 主按钮背景 | `bg-blue-800` |
| 主按钮悬停 | `hover:bg-blue-900` |
| 标题文字 | `text-gray-900` |
| 正文文字 | `text-gray-700` |
| 辅助文字 | `text-gray-500` |
| 占位文字 | `text-gray-400` |
| 边框色 | `border-gray-200` |
| 页面背景 | `bg-gray-50` |
| 卡片背景 | `bg-white` |
| 成功色 | `text-emerald-600` |
| 警告色 | `text-amber-600` |
| 错误色 | `text-red-600` |
| 金色强调 | `text-amber-600` |

### 常用间距速查

| 场景 | Tailwind Class |
|------|----------------|
| 卡片内边距 | `p-6` |
| 卡片间距 | `gap-6` |
| 表单项间距 | `space-y-4` |
| 按钮间距 | `space-x-3` |
| 页面水平边距 | `px-4 sm:px-6 lg:px-8` |
| 区块垂直间距 | `py-8` |

### 常用圆角速查

| 组件 | Tailwind Class |
|------|----------------|
| 按钮 | `rounded-md` |
| 输入框 | `rounded-md` |
| Badge | `rounded-full` |
| 卡片 | `rounded-xl` |
| 弹窗 | `rounded-2xl` |

### 常用阴影速查

| 场景 | Tailwind Class |
|------|----------------|
| 普通卡片 | `shadow-sm` |
| 悬浮卡片 | `hover:shadow-md` |
| 弹窗 | `shadow-lg` |
| 模态框 | `shadow-xl` |

---

> **文档说明**: 本设计系统是保理人工具平台的样式规范，所有页面开发必须遵循此规范。如需新增组件或修改样式，请先更新本文档并通知团队成员。
