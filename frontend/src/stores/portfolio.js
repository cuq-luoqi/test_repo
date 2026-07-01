import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

export const usePortfolioStore = defineStore('portfolio', () => {
  const profile = ref({
    name: 'Your Name',
    title: '全栈开发者 / 设计爱好者',
    description: '专注于构建优雅的数字体验，用代码与设计讲述有意义的故事。',
    eyebrow: 'Welcome to my space'
  })

  const about = ref({
    text1: '你好，我是 <strong>Your Name</strong>，一名热爱创造的开发者。我相信好的技术产品应该像好的设计一样——<strong>无形却有温度</strong>。',
    text2: '日常工作中，我专注于 <strong>Web 前端与后端开发</strong>，喜欢探索新技术，也热衷于将复杂的问题简化为优雅的解决方案。工作之外，摄影与阅读是我灵感的源泉。',
    stats: [
      { number: '3+', label: '年经验' },
      { number: '20+', label: '个项目' },
      { number: '10+', label: '位客户' }
    ]
  })

  const skills = ref([
    {
      icon: '⌨',
      name: '前端开发',
      desc: '构建响应式、高性能的用户界面，注重细节与交互体验。',
      tags: ['Vue.js', 'React', 'CSS', 'TypeScript']
    },
    {
      icon: '⚙',
      name: '后端开发',
      desc: '设计可靠的 API 与服务架构，保障系统稳定与安全。',
      tags: ['Node.js', 'Python', 'MySQL', 'Redis']
    },
    {
      icon: '☆',
      name: 'UI / UX 设计',
      desc: '以用户为中心的设计思维，创造直观且美观的产品体验。',
      tags: ['Figma', 'Sketch', '原型设计']
    },
    {
      icon: '☁',
      name: '云服务部署',
      desc: '从开发到上线的一站式部署，确保服务高可用。',
      tags: ['Linux', 'Nginx', 'Docker', '阿里云']
    }
  ])

  const projects = ref([])
  const contactInfo = ref({
    email: 'your@email.com',
    github: 'https://github.com/',
    wechat: 'your_wechat_id'
  })

  async function fetchProjects() {
    try {
      const { data } = await axios.get('/api/projects')
      projects.value = data
    } catch {
      projects.value = [
        { year: '2025', name: '智能数据仪表盘', brief: '面向企业的实时数据分析平台，支持多维度数据可视化与智能预警.' },
        { year: '2024', name: '电商小程序', brief: '从零搭建的社交电商平台，日活跃用户超过 5000+。' },
        { year: '2024', name: '开源组件库', brief: '轻量级 Vue 3 组件库，GitHub 300+ Stars，持续维护中。' },
        { year: '2023', name: '品牌官网设计', brief: '为多个品牌打造的创意官网，注重动效与视觉叙事。' }
      ]
    }
  }

  async function submitContact(form) {
    const { data } = await axios.post('/api/contact', form)
    return data
  }

  return { profile, about, skills, projects, contactInfo, fetchProjects, submitContact }
})