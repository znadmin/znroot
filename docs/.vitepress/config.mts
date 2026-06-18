import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'znroot',
  description: '只年 ZhiNian 的第一张线上名片。',
  head: [
    ['meta', { name: 'theme-color', content: '#13362f' }]
  ],
  themeConfig: {
    siteTitle: 'znroot',
    nav: [
      { text: '首页', link: '/' },
      { text: '关于', link: '/about' },
      { text: '片段', link: '/notes' },
      { text: '联系', link: '/links' }
    ],
    outline: {
      label: '本页导航'
    },
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },
    footer: {
      message: '只年 · ZhiNian · znroot',
      copyright: 'Copyright © 2026 znroot'
    }
  }
})
