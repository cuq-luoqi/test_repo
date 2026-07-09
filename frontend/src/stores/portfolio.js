import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

export const usePortfolioStore = defineStore('portfolio', () => {
  const profile = ref({
    name: '罗 骑',
    title: 'WEB/C#开发技术人员 / 人工智能研发工程师',
    description: '专注于人工智能与工程应用开发，拥有自动驾驶感知、激光 SLAM、文生 CAD、知识图谱和垂直领域大模型项目经验，致力于用技术解决真实场景中的复杂问题。',
    eyebrow: 'Welcome to my space'
  })

  const about = ref({
    text1: '你好，我是 <strong>罗 骑</strong>，一名热爱创造的开发者,和算法钻研者。我相信好的技术产品应该像好的设计一样——<strong>无形却有温度</strong>。',
    text2: '日常工作中，我专注于 <strong>Web 前端与后端开发与AI算法的研发</strong>，喜欢探索新技术，也热衷于将复杂的问题简化为优雅的解决方案。',
    stats: [
      { number: '4+', label: '年经验' },
      { number: '4+', label: '个项目' },
      { number: '2+', label: '位客户' }
    ]
  })

  const skills = ref([
    {
      icon: '◎',
      name: '自动驾驶感知算法',
      desc: '参与目标检测与语义分割项目，围绕道路、车辆、行人、车道线等关键对象构建自动驾驶场景理解能力。',
      tags: ['YOLO', '语义分割', '数据标注', '模型训练']
    },
    {
      icon: '⌖',
      name: '激光 SLAM 与多传感器融合',
      desc: '参与激光 SLAM 项目，处理激光雷达、视觉相机、IMU、RTK 等多源数据，提升复杂道路场景下的定位稳定性。',
      tags: ['LiDAR', 'SLAM', 'IMU', 'RTK', '传感器标定']
    },
    {
      icon: '▣',
      name: '垂直领域大模型研发',
      desc: '参与机床设计领域智能体开发，构建多模态知识库并基于 Qwen 进行领域微调，支持知识检索与设计推理。',
      tags: ['Qwen', '大模型微调', '知识库', '多模态数据']
    },
    {
      icon: '⌨',
      name: '工程应用与 Web 开发',
      desc: '具备 Web 与工程应用开发经验，能够将算法、数据库、CAD 与工具集整合为面向真实业务流程的应用系统。',
      tags: ['Vue.js', 'Node.js', 'C#', 'CAD', '数据库']
    }
  ])

  const projects = ref([])
  const contactInfo = ref({
    email: '865062619@qq.com',
    github: 'https://github.com/',
    wechat: '17628029362'
  })

  async function fetchProjects() {
    try {
      const { data } = await axios.get('/api/projects')
      projects.value = data
    } catch {
      projects.value = [
        { year: '2022', name: '自动驾驶场景目标检测技术', brief: '参与自动驾驶场景下的目标检测项目，使用 YOLO 模型识别车辆行驶环境中的目标对象，并协助构建高质量数据集。该项目提升了数据标注效率，也为后续视觉大语言模型的训练提供了数据基础。' },
        { year: '2023', name: '自动驾驶场景语义分割技术', brief: '参与自动驾驶场景下的语义分割项目，对道路、车辆、行人、车道线等关键元素进行像素级识别，帮助车辆更准确地理解周围环境。该项目为自动驾驶感知系统提供了更精细的场景理解能力，并为后续模型训练和优化提供了数据支持。' },
        { year: '2024', name: '自动驾驶场景激光SLAM项目', brief: '参与自动驾驶场景下的激光 SLAM 项目，基于激光雷达、视觉相机、IMU、RTK 等多传感器数据，实现环境地图构建与车辆实时定位。主要负责传感器标定与多传感器融合处理，并针对真实道路场景中的退化问题进行优化，包括高架桥、隧道、高速道路、空旷区域等复杂场景，提升系统在不同环境下的定位稳定性与鲁棒性。' },
        { year: '2025', name: '数控机床正向设计智能体开发', brief: '参与数控机床正向设计智能体项目，系统整理机床设计流程，并构建包含书籍、论文、公式、图片、3D 模型等多模态数据的机床领域知识库。负责多模态数据融合与数据对齐工作，并基于 Qwen 模型进行领域微调，训练面向机床设计的垂直领域大模型。最终结合大模型、CAD、数据库和工具集，构建机床正向设计智能体，用于辅助完成设计需求理解、知识检索、参数计算、结构方案生成和 CAD 建模流程，提升机床设计效率与智能化水平。' }
      ]
    }
  }

  async function submitContact(form) {
    const { data } = await axios.post('/api/contact', form)
    return data
  }

  return { profile, about, skills, projects, contactInfo, fetchProjects, submitContact }
})
