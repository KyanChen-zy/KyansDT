# Kyan's Digital Avatar

一个基于 AI 的数字人展示与对话网页应用。

## 功能特性

- **数字人展示**：圆形视频头像，支持动态边框律动效果（AI 说话时）
- **简历展示**：左侧展示个人简介、技能、项目经验
- **字幕式对话**：AI 回复以字幕形式展示，支持滚动
- **科技风格**：蓝白配色，毛玻璃效果，未来科技感

## 技术栈（Created by Vibe Coding）

- React 18 + TypeScript
- Vite
- Tailwind CSS

## 项目结构

```
src/
├── components/
│   ├── Avatar/        # 数字人视频组件
│   ├── Chat/         # 对话组件
│   └── Resume/       # 简历展示组件
├── hooks/
│   └── useChat.ts    # 聊天逻辑 Hook
├── services/
│   └── dify.ts       # Dify API 集成
├── data/
│   └── resume.ts     # 简历数据
├── types/
│   └── index.ts      # TypeScript 类型
└── styles/
    └── globals.css   # 全局样式
```

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 配置 Dify API（可选）

在 `.env` 文件中添加：

```env
VITE_DIFY_BASE_URL=https://api.dify.ai/v1
VITE_DIFY_API_KEY=your_api_key
VITE_DIFY_APP_ID=your_app_id
```

## 页面预览

- 左侧：个人简历信息（头像、姓名、职业、技能、项目、联系方式）
- 右侧：数字人视频 + 字幕式对话 + 输入框

