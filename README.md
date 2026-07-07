# 如何学习这个项目
## 推荐阅读顺序

按**浏览器打开网页时的加载顺序**来读，每一步都理解了再看下一步。

---

### 第一阶段：启动链路（4 个文件）

```
index.html → main.js → App.vue → router/index.js
```

| 顺序 | 文件 | 看什么 |
|---|---|---|
| 1 | `frontend/index.html` | 浏览器读取的第一个文件，只看前 5 行就够，知道它是空壳 |
| 2 | `frontend/src/main.js` | Vue 怎么启动的，用了哪些插件 |
| 3 | `frontend/src/App.vue` | 所有页面的容器，NavBar + router-view |
| 4 | `frontend/src/router/index.js` | 路由配置，URL 和页面的对应关系 |

**理解目标：** 用户打开网页 → 浏览器加载了什么 → Vue 怎么接管页面的

---

### 第二阶段：数据层（2 个文件）

```
stores/portfolio.js → axios → 后端 routes
```

| 顺序 | 文件 | 看什么 |
|---|---|---|
| 5 | `frontend/src/stores/portfolio.js` | 网站所有内容数据都在这里（名字、技能、项目、联系方式） |
| 6 | `backend/src/app.js` | 后端怎么启动的，注册了哪些路由，怎么托管前端文件 |

**理解目标：** 网站的文字/数据从哪来 → 后端怎么接住前端的请求

---

### 第三阶段：页面组件（按页面从上到下的顺序）

```
用户滚动页面看到的顺序
```

| 顺序 | 文件 | 看什么 |
|---|---|---|
| 7 | `frontend/src/views/Home.vue` | 很短，就是把下面 6 个组件按顺序拼起来 |
| 8 | `components/HeroSection.vue` | 首屏大标题，看动画怎么写的 |
| 9 | `components/AboutSection.vue` | 个人介绍，看 v-html 怎么渲染的 |
| 10 | `components/SkillsSection.vue` | 技能卡片，看 v-for 循环怎么工作的 |
| 11 | `components/ProjectsSection.vue` | 项目展示，看 onMounted 怎么从后端拿数据 |
| 12 | `components/ContactSection.vue` | 联系表单，看 v-model 双向绑定和表单提交 |
| 13 | `components/FooterSection.vue` | 页脚，最简单的一个 |
| 14 | `components/NavBar.vue` | 导航栏，最后看因为它引用了 store 的数据 |

**理解目标：** 每个板块怎么从 store 取数据 → 怎么渲染到页面上 → 用户交互怎么触发

---

### 第四阶段：后端接口（2 个文件）

| 顺序 | 文件 | 看什么 |
|---|---|---|
| 15 | `backend/src/routes/projects.js` | 前端项目数据是怎么返回的 |
| 16 | `backend/src/routes/contact.js` | 表单提交后数据去了哪里 |

**理解目标：** 前端请求 `/api/xxx` → 后端怎么处理 → 返回什么

---

### 第五阶段：样式和配置

| 顺序 | 文件 | 看什么 |
|---|---|---|
| 17 | `frontend/src/assets/main.css` | 全局颜色变量、字体、动画怎么定义的 |
| 18 | `frontend/vite.config.js` | 构建配置和代理转发 |
| 19 | `backend/package.json` 和 `frontend/package.json` | 用了哪些依赖 |

---

### 快速记忆口诀

```
骨架（html + main.js + App + router）
  ↓
数据（store + 后端 app.js）
  ↓
页面（Home → Hero → About → Skills → Projects → Contact → Footer → NavBar）
  ↓
接口（routes）
  ↓
样式和配置
```

```markdown
# 个人主页

基于 Vue 3 + Express 的前后端分离个人主页项目。

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端框架 | Vue 3 + Composition API |
| 状态管理 | Pinia |
| 路由 | Vue Router 4 |
| 构建工具 | Vite 5 |
| HTTP 请求 | Axios |
| 后端框架 | Express 4 |
| 进程管理 | PM2 |

## 项目结构

```
my_site/
├── frontend/                # 前端
│   ├── src/
│   │   ├── assets/          # 全局样式
│   │   ├── components/      # 页面组件
│   │   ├── views/           # 页面视图
│   │   ├── router/          # 路由配置
│   │   ├── stores/          # Pinia 数据仓库
│   │   ├── App.vue          # 根组件
│   │   └── main.js          # 入口文件
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── backend/                 # 后端
│   ├── src/
│   │   ├── routes/          # API 路由
│   │   └── app.js           # 入口文件
│   ├── .env
│   └── package.json
└── README.md
```

## 快速启动

### 环境要求

- Node.js >= 18
- npm >= 9

### 1. 安装依赖

```bash
# 前端
cd frontend
npm install

# 后端
cd ../backend
npm install
```

### 2. 开发模式

前后端需要分别启动，开两个终端窗口。

**终端 1 — 启动后端：**

```bash
cd backend
npm run dev
```

后端运行在 `http://localhost:3000`

**终端 2 — 启动前端：**

```bash
cd frontend
npm run dev
```

前端运行在 `http://localhost:5173`，开发时 `/api` 请求会自动代理到后端。

### 3. 生产部署

```bash
# 构建前端
cd frontend
npm run build

# 启动后端（会自动托管前端静态文件）
cd ../backend
npm start
```

访问 `http://服务器IP:3000` 即可。

## 使用 PM2 保持进程常驻

```bash
# 安装 PM2
npm install -g pm2

# 启动
cd backend
pm2 start src/app.js --name personal-site

# 查看状态
pm2 list

# 查看日志
pm2 logs personal-site

# 设置开机自启
pm2 save
pm2 startup
```

## 修改网站内容

所有展示内容集中在 `frontend/src/stores/portfolio.js` 中：

```js
// 修改名字、标题、描述
const profile = ref({
  name: 'Your Name',
  title: '全栈开发者 / 设计爱好者',
  description: '...'
})

// 修改个人介绍
const about = ref({ ... })

// 修改技能卡片
const skills = ref([ ... ])

// 修改联系方式
const contactInfo = ref({
  email: 'your@email.com',
  github: 'https://github.com/',
  wechat: 'your_wechat_id'
})
```

项目数据（`projects`）在 `backend/src/routes/projects.js` 中修改。

## 头像替换

将 `frontend/src/components/AboutSection.vue` 中的 SVG 占位符替换为图片：

```vue
<!-- 替换前 -->
<div class="about-image-placeholder">
  <svg>...</svg>
</div>

<!-- 替换后 -->
<img src="/avatar.jpg" alt="头像" style="width:100%;height:100%;object-fit:cover;" />
```

将图片放到 `frontend/public/` 目录下即可。

## 服务器防火墙

如果外部无法访问，需要放行 3000 端口：

```bash
# Ubuntu
sudo ufw allow 3000
sudo ufw reload

# CentOS
sudo firewall-cmd --add-port=3000/tcp --permanent
sudo firewall-cmd --reload
```

同时在阿里云控制台 → 安全组 → 入方向规则中放行 3000 端口。

## 后续优化方向

- [ ] 购买域名并完成 ICP 备案
- [ ] 配置 Nginx 反向代理到 80 端口
- [ ] 申请 SSL 证书启用 HTTPS
- [ ] 接入数据库替代硬编码数据
- [ ] 联系表单接入邮件通知
```

把这段内容保存为项目根目录的 `README.md`：

```bash
cat > ~/project/my_site/README.md << 'EOF'
（粘贴上面的内容）
EOF
```
