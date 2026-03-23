# 个人作品集网站 - 产品需求文档

## Overview
- **Summary**: 构建一个科技感强、响应式、高性能的个人作品集网站，用于展示项目经验、技术能力与个人简介。
- **Purpose**: 为个人提供一个专业的在线展示平台，展示技术能力和项目经验，吸引潜在雇主或客户。
- **Target Users**: 潜在雇主、客户、同行开发者。

## Goals
- 构建具有未来科技风格的响应式网站
- 展示个人项目、技能和经历
- 提供良好的用户体验和视觉效果
- 确保网站性能优秀，加载速度快

## Non-Goals (Out of Scope)
- 后端功能开发
- 内容管理系统集成
- 多语言支持
- 复杂的用户交互功能

## Background & Context
- 现代前端技术栈：Vue 3 + Vite + TypeScript
- 设计风格：未来科技风（Cyberpunk / Minimal Tech）
- 目标：创建一个专业、美观、高性能的个人品牌网站

## Functional Requirements
- **FR-1**: 首页展示
  - 简洁 Hero Section：姓名、头衔、简短标语
  - 快速导航按钮（作品 / 关于 / 联系）

- **FR-2**: 作品集页面
  - 卡片式布局展示 4–8 个项目
  - 每个项目包含：封面图、标题、技术栈标签、简短描述、GitHub / Live Demo 链接
  - 支持按技术标签筛选（可选）

- **FR-3**: 关于我页面
  - 个人简介
  - 技能雷达图或进度条（如 Vue, TypeScript, Node.js 等）
  - 教育/工作经历时间轴

- **FR-4**: 联系页面
  - 邮箱、社交媒体链接（GitHub, LinkedIn, Twitter 等）

## Non-Functional Requirements
- **NFR-1**: 响应式设计
  - 适配手机、平板、桌面设备

- **NFR-2**: 性能要求
  - 首屏加载快
  - Lighthouse 性能评分 >90

- **NFR-3**: 视觉效果
  - 未来科技风格
  - 微交互动画（hover、scroll 触发动画）
  - 深色模式（默认）

- **NFR-4**: 代码质量
  - 使用 TypeScript
  - 遵循 ESLint 和 Prettier 规范

## Constraints
- **Technical**: 
  - 构建工具：Vite
  - 前端框架：Vue 3（Composition API + <script setup>）
  - 状态管理：Pinia
  - 路由：Vue Router
  - UI 组件库：Ant Design Vue（v4+）
  - HTTP 客户端：Axios

- **Business**: 无特定业务约束
- **Dependencies**: 外部字体和可能的图标库

## Assumptions
- 网站内容为静态内容，无需后端支持
- 项目数据将直接硬编码在前端代码中
- 部署将通过静态部署方式（如 GitHub Pages）

## Acceptance Criteria

### AC-1: 首页展示
- **Given**: 用户访问网站根路径
- **When**: 页面加载完成
- **Then**: 显示 Hero Section，包含姓名、头衔和简短标语，以及快速导航按钮
- **Verification**: `human-judgment`

### AC-2: 作品集页面
- **Given**: 用户访问 /projects 路径
- **When**: 页面加载完成
- **Then**: 显示卡片式布局的项目列表，每个项目包含封面图、标题、技术栈标签、描述和链接
- **Verification**: `human-judgment`

### AC-3: 关于我页面
- **Given**: 用户访问 /about 路径
- **When**: 页面加载完成
- **Then**: 显示个人简介、技能展示和经历时间轴
- **Verification**: `human-judgment`

### AC-4: 联系页面
- **Given**: 用户访问 /contact 路径
- **When**: 页面加载完成
- **Then**: 显示联系信息和社交媒体链接
- **Verification**: `human-judgment`

### AC-5: 响应式设计
- **Given**: 用户在不同设备上访问网站
- **When**: 调整浏览器窗口大小或在移动设备上打开
- **Then**: 网站布局自适应，保持良好的用户体验
- **Verification**: `human-judgment`

### AC-6: 性能要求
- **Given**: 用户访问网站
- **When**: 页面加载完成
- **Then**: 首屏加载时间短，Lighthouse 性能评分 >90
- **Verification**: `programmatic`

### AC-7: 视觉效果
- **Given**: 用户浏览网站
- **When**: 与页面元素交互或滚动页面
- **Then**: 显示流畅的微交互动画，保持科技感风格
- **Verification**: `human-judgment`

## Open Questions
- [ ] 是否需要添加博客功能？
- [ ] 项目数据是否需要从外部 API 获取？
- [ ] 是否需要添加深色/浅色模式切换功能？