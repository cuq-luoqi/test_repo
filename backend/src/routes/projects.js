const express = require('express')
const router = express.Router()

const projects = [
  {
    id: 1,
    year: '2022',
    name: '自动驾驶场景目标检测技术',
    brief: '参与自动驾驶场景下的目标检测项目，使用 YOLO 模型识别车辆行驶环境中的目标对象，并协助构建高质量数据集。该项目提升了数据标注效率，也为后续视觉大语言模型的训练提供了数据基础。',
    link: '#'
  },
  {
    id: 2,
    year: '2023',
    name: '自动驾驶场景语义分割技术',
    brief: '参与自动驾驶场景下的语义分割项目，对道路、车辆、行人、车道线等关键元素进行像素级识别，帮助车辆更准确地理解周围环境。该项目为自动驾驶感知系统提供了更精细的场景理解能力，并为后续模型训练和优化提供了数据支持。',
    link: '#'
  },
  {
    id: 3,
    year: '2024',
    name: '自动驾驶场景激光SLAM项目',
    brief: '参与自动驾驶场景下的激光 SLAM 项目，基于激光雷达、视觉相机、IMU、RTK 等多传感器数据，实现环境地图构建与车辆实时定位。主要负责传感器标定与多传感器融合处理，并针对真实道路场景中的退化问题进行优化，包括高架桥、隧道、高速道路、空旷区域等复杂场景，提升系统在不同环境下的定位稳定性与鲁棒性。',
    link: '#'
  },
  {
    id: 4,
    year: '2025',
    name: '数控机床正向设计智能体开发',
    brief: '参与数控机床正向设计智能体项目，系统整理机床设计流程，并构建包含书籍、论文、公式、图片、3D 模型等多模态数据的机床领域知识库。负责多模态数据融合与数据对齐工作，并基于 Qwen 模型进行领域微调，训练面向机床设计的垂直领域大模型。最终结合大模型、CAD、数据库和工具集，构建机床正向设计智能体，用于辅助完成设计需求理解、知识检索、参数计算、结构方案生成和 CAD 建模流程，提升机床设计效率与智能化水平。',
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
