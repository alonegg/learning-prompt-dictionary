# 学习提示词字典

一个专为学生和教育工作者设计的AI提示词资源库，提供各种学习场景下的高质量提示词模板。

## 功能特色

- 📚 **精心分类**: 按学习场景和学科领域科学分类
- 🎯 **实用导向**: 每个提示词都经过实际测试和优化
- 🔍 **智能搜索**: 快速找到所需的提示词模板
- 📱 **响应式设计**: 支持桌面端、平板和手机端访问
- ⚡ **一键复制**: 轻松复制提示词到剪贴板

## 技术栈

- **前端**: React 19 + TypeScript + Tailwind CSS
- **构建工具**: Vite
- **路由**: React Router
- **图标**: Lucide React
- **样式**: Tailwind CSS 3.x

## 快速开始

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
pnpm run dev
```

### 构建生产版本

```bash
pnpm run build
```

### 预览生产版本

```bash
pnpm run preview
```

## 项目结构

```
src/
├── components/          # 可复用组件
│   ├── Navbar.tsx      # 导航栏
│   ├── HeroSection.tsx # 英雄区域
│   ├── PromptCard.tsx  # 提示词卡片
│   ├── CategoryGrid.tsx # 分类网格
│   ├── FeaturedPrompts.tsx # 热门提示词
│   └── Footer.tsx      # 页脚
├── pages/              # 页面组件
│   ├── Home.tsx        # 首页
│   └── About.tsx       # 关于页面
├── data/               # 模拟数据
│   └── mockData.ts     # 提示词和分类数据
├── types/              # TypeScript 类型定义
│   └── index.ts        # 通用类型
└── App.tsx             # 主应用组件
```

## 学习分类

- 📚 **学习方法**: 提升学习效率的方法和技巧
- ✏️ **作业辅导**: 各学科作业问题解答和指导
- 📝 **考试准备**: 考试复习和应试技巧
- 🔬 **研究写作**: 学术写作和研究方法指导
- 🌍 **语言学习**: 外语学习和练习方法
- 💻 **编程学习**: 编程概念和代码调试帮助
- 🧮 **数理科学**: 数学和科学问题解答
- 💡 **创意思维**: 激发创造力和批判性思维

## 贡献指南

欢迎提交 Issue 和 Pull Request 来帮助改进这个项目！

## 许可证

MIT License