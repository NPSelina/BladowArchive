import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "Bladow Archive",
  description: "OC世界观，作品归档",
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: 'OC画廊', link: '/oc/' },
      { text: '作品展', link: '/portfolio/' },
      { text: '文学集', link: '/literature/' },
      { text: '更新日志', link: '/changelog/' },
      { text: '关于网站', link: '/about/' }
    ],
    sidebar: {},
    socialLinks: [
      { icon: 'github', link: 'https://github.com/NPSelina' }
    ]
  }
})
