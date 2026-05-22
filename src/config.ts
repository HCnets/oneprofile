// ============================================
// OneProfile - 唯一需要编辑的配置文件
// 填完这里，你就有了一个完整的个人网站
// ============================================

export const config = {
  // 基本信息
  name: "张三",
  title: "全栈工程师",
  bio: "热爱开源，专注于 Web 开发和 AI 应用。用代码解决真实问题。",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan",
  location: "北京, 中国",
  email: "zhangsan@example.com",

  // 社交链接
  social: {
    github: "https://github.com/zhangsan",
    twitter: "https://twitter.com/zhangsan",
    linkedin: "https://linkedin.com/in/zhangsan",
  },

  // 技能（name + proficiency 0-100）
  skills: [
    { name: "TypeScript", proficiency: 90 },
    { name: "React", proficiency: 85 },
    { name: "Node.js", proficiency: 80 },
    { name: "Python", proficiency: 75 },
    { name: "Astro", proficiency: 70 },
    { name: "Tailwind CSS", proficiency: 85 },
    { name: "PostgreSQL", proficiency: 65 },
    { name: "Docker", proficiency: 60 },
  ],

  // 导航
  nav: [
    { label: "首页", href: "/" },
    { label: "关于", href: "/about" },
    { label: "项目", href: "/projects" },
    { label: "联系", href: "/contact" },
  ],

  // 工作经历
  experience: [
    {
      company: "某科技公司",
      role: "高级前端工程师",
      period: "2023 - 至今",
      description: "负责核心产品前端架构，主导组件库建设，性能优化 40%。",
    },
    {
      company: "另一家公司",
      role: "全栈开发工程师",
      period: "2021 - 2023",
      description: "从零搭建内部管理系统，日活 500+。",
    },
    {
      company: "创业公司",
      role: "前端开发",
      period: "2019 - 2021",
      description: "参与产品从 0 到 1，负责 H5 和小程序开发。",
    },
  ],

  // 教育背景
  education: [
    {
      school: "某大学",
      degree: "计算机科学与技术 · 学士",
      period: "2015 - 2019",
    },
  ],

  // 项目作品
  projects: [
    {
      name: "OneProfile",
      description: "一个配置文件搞定的个人网站主题",
      tags: ["Astro", "Tailwind", "开源"],
      url: "https://github.com/zhangsan/oneprofile",
      stars: 128,
    },
    {
      name: "AgentHub",
      description: "本地 LLM API 代理，实时追踪 Token 和费用",
      tags: ["Python", "AI", "代理"],
      url: "https://github.com/zhangsan/agenthub",
      stars: 56,
    },
    {
      name: "QuickNote",
      description: "极简笔记应用，支持 Markdown 和标签",
      tags: ["React", "IndexedDB", "PWA"],
      url: "https://github.com/zhangsan/quicknote",
      stars: 34,
    },
    {
      name: "DevMetrics",
      description: "开发者生产力仪表盘，接入 GitHub/VS Code 数据",
      tags: ["Vue", "D3.js", "API"],
      url: "https://github.com/zhangsan/devmetrics",
      stars: 21,
    },
  ],
}
