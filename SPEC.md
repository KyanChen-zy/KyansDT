# 个人数字分身 - 技术规范文档

## 1. 项目概述

### 项目名称
GeekAvatar - 极客风个人数字分身

### 项目类型
Web 端交互式个人简历应用

### 核心功能
一个可交互的"活简历"，用户通过文字对话框与 AI 对话，数字人实现口型同步播报

### 目标用户
- 求职者展示个人简历
- 技术博客/个人网站展示
- 面试者展示项目经验

---

## 2. UI/UX 规范

### 2.1 布局结构

**整体布局**
- 采用三栏式布局（桌面端）
- 左侧：个人简介模块（固定宽度 320px）
- 中间：对话历史区域（flex: 1）
- 右侧：数字人展示区域（宽度 400px）

**响应式断点**
- 桌面端：≥1200px（完整三栏）
- 平板端：768px-1199px（左右布局，数字人可折叠）
- 移动端：<768px（单栏堆叠，Tab 切换）

### 2.2 视觉设计

**色彩系统**
```css
--color-bg-primary: #0a0e17;        /* 深空黑主背景 */
--color-bg-secondary: #111827;       /* 卡片背景 */
--color-bg-tertiary: #1e293b;        /* 输入框背景 */
--color-accent-primary: #00ff88;    /* 极客绿主色调 */
--color-accent-secondary: #00d4ff;   /* 科技蓝辅助色 */
--color-accent-warning: #ff6b35;     /* 橙红强调色 */
--color-text-primary: #f0f4f8;       /* 主文字 */
--color-text-secondary: #94a3b8;    /* 次要文字 */
--color-text-muted: #64748b;         /* 弱化文字 */
--color-border: #2d3748;             /* 边框色 */
--color-glow: rgba(0, 255, 136, 0.15); /* 发光效果 */
```

**字体系统**
- 主标题：JetBrains Mono, 32px, font-weight: 700
- 副标题：JetBrains Mono, 20px, font-weight: 600
- 正文：Inter, 16px, font-weight: 400
- 代码：Fira Code, 14px

**间距系统**
- 基础单位：8px
- 组件内边距：16px / 24px
- 模块间距：24px / 32px
- 页面边距：24px（移动端） / 40px（桌面端）

**视觉效果**
- 卡片阴影：`0 4px 24px rgba(0, 0, 0, 0.4)`
- 发光边框：1px solid var(--color-accent-primary) with box-shadow
- 扫描线动画效果（科技感）
- 渐变叠加：linear-gradient(135deg, rgba(0,255,136,0.05), rgba(0,212,255,0.05))

### 2.3 组件规范

**个人简介卡片**
- 头像：120px 圆形，带发光边框
- 姓名：主标题样式
- 职业标签：胶囊样式，带背景色
- 技能标签：带图标的标签样式
- 项目经验：卡片列表形式

**对话气泡**
- 用户消息：右对齐，绿色主题
- AI 消息：左对齐，深色背景
- 时间戳：弱化显示
- 流式输出时：逐字高亮效果

**输入框**
- 高度：56px
- 圆角：12px
- 发送按钮：渐变背景，hover 放大效果

**数字人容器**
- 背景：动态粒子/网格效果
- 状态指示器：idle/speaking/end
- 加载状态：脉冲动画

---

## 3. 功能规范

### 3.1 个人简介模块

**数据内容**
```typescript
interface ResumeData {
  avatar: string;
  name: string;
  title: string;
  location: string;
  email: string;
  github: string;
  bio: string;
  skills: Skill[];
  projects: Project[];
  education: Education[];
}

interface Skill {
  name: string;
  level: number; // 1-100
  category: 'frontend' | 'backend' | 'tools' | 'other';
}

interface Project {
  name: string;
  description: string;
  techStack: string[];
  link?: string;
}

interface Education {
  school: string;
  degree: string;
  period: string;
}
```

**功能**
- 静态展示个人简历信息
- 技能进度条可视化
- 项目卡片悬停效果
- 响应式布局适配

### 3.2 对话交互模块

**消息格式**
```typescript
interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  isStreaming?: boolean;
}
```

**功能**
- 发送文本消息（Enter 快捷键）
- 消息历史滚动展示
- AI 回复流式输出
- 清空对话功能
- 输入框自动聚焦

**Dify 集成**
- API 端点：可配置
- 请求格式：POST /v1/chat-messages
- 流式响应：SSE 格式
- 会话管理：session_id 保持上下文

### 3.3 数字人展示模块

**状态机**
```typescript
type AvatarState = 'idle' | 'speaking' | 'listening' | 'loading';

interface AvatarConfig {
  modelId: string;
  background: 'transparent' | 'gradient' | 'custom';
  backgroundColor?: string;
}
```

**功能**
- 2D 数字人形象渲染（使用 Live2D 或第三方 API）
- 文本驱动口型同步
- Idle 状态自然动画
- Speaking 状态动态口型
- 状态切换平滑过渡

**口型同步逻辑**
1. 接收流式文本片段
2. 计算语速（字符/秒）
3. 根据文本生成口型帧序列
4. 与文本展示时间对齐

### 3.4 数据流设计

```
用户输入 → Dify API → 流式文本片段
                ↓
         前端渲染对话
                ↓
         同时发送给数字人 API
                ↓
         数字人执行口型动画
                ↓
         文本输出完毕 → 数字人恢复 idle
```

---

## 4. 技术架构

### 4.1 项目结构
```
src/
├── components/
│   ├── Avatar/           # 数字人组件
│   ├── Chat/             # 对话组件
│   ├── Resume/           # 简历组件
│   └── common/           # 通用组件
├── hooks/                # 自定义 Hooks
├── services/             # API 服务
├── types/                # TypeScript 类型
├── utils/                # 工具函数
├── styles/               # 全局样式
└── App.tsx
```

### 4.2 核心依赖
- React 18+
- TypeScript
- Vite（构建工具）
- Tailwind CSS（样式）
- @microsoft/fetch-event-source（SSE）
- 数字人 SDK（可配置）

### 4.3 API 配置

**Dify API**
```typescript
interface DifyConfig {
  baseUrl: string;
  apiKey: string;
  appId: string;
}
```

**数字人 API**
```typescript
interface DigitalHumanConfig {
  apiEndpoint: string;
  modelId: string;
  audioEnabled: boolean;
}
```

---

## 5. 验收标准

### 功能验收
- [ ] 左侧简历模块正确展示所有信息
- [ ] 对话消息可正常发送和接收
- [ ] Dify 流式响应正常工作
- [ ] 数字人口型与文本同步
- [ ] 数字人状态切换正确（idle → speaking → idle）
- [ ] 响应式布局在各尺寸正常

### 视觉验收
- [ ] 极客风格主题一致
- [ ] 色彩系统正确应用
- [ ] 动画流畅无卡顿
- [ ] 发光/阴影效果正确

### 性能验收
- [ ] 首次加载 < 3s
- [ ] 对话响应延迟 < 1s
- [ ] 口型同步延迟 < 200ms

---

## 6. 配置说明

### 环境变量
```env
VITE_DIFY_BASE_URL=your_dify_base_url
VITE_DIFY_API_KEY=your_api_key
VITE_DIFY_APP_ID=your_app_id
VITE_DH_API_ENDPOINT=your_digital_human_api
VITE_DH_MODEL_ID=your_model_id
```

### 可配置项
- 数字人模型选择
- 背景风格
- 主题色调整
- 简历数据
- Dify 工作流参数
