const express = require('express')
const router = express.Router()

const projects = [
  {
    id: 1,
    year: '2025',
    name: '智能数据仪表盘',
    brief: '面向企业的实时数据分析平台，支持多维度数据可视化与智能预警。',
    link: '#'
  },
  {
    id: 2,
    year: '2024',
    name: '电商小程序',
    brief: '从零搭建的社交电商平台，日活跃用户超过 5000+。',
    link: '#'
  },
  {
    id: 3,
    year: '2024',
    name: '开源组件库',
    brief: '轻量级 Vue 3 组件库，GitHub 300+ Stars，持续维护中。',
    link: '#'
  },
  {
    id: 4,
    year: '2023',
    name: '品牌官网设计',
    brief: '为多个品牌打造的创意官网，注重动效与视觉叙事。',
    link: '#'
  }
]

router.get('/', (req, res) => {
  res.json(projects)
})

router.get('/:id', (req, res) => {
  const project = projects.find(p => p.id === parseInt(req.params.id))
  if (!project) return res.status(404).json({ error: 'Project not found' })
  res.json(project)
})

module.exports = router