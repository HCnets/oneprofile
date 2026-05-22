# OneProfile

> 一个 config 文件搞定的个人网站。Astro + Tailwind，深色模式开箱即用。

## 安装

```bash
npm install
```

## 使用

1. 编辑 `src/config.ts`，填入你的信息
2. 构建：

```bash
npm run build
```

3. 预览：

```bash
npm run preview
```

## 功能

- **一个配置文件** — 改 `config.ts` 就能定制整个网站
- **深色模式** — 一键切换，自动记住偏好
- **响应式** — 手机、平板、桌面全适配
- **SEO 就绪** — Open Graph、Twitter Card、JSON-LD
- **4 个页面** — 首页、关于、项目、联系

## 技术栈

- [Astro](https://astro.build/) — 静态站点生成
- [Tailwind CSS](https://tailwindcss.com/) — 样式
- TypeScript — 配置类型安全

## 自定义

所有内容都在 `src/config.ts`：

```ts
export const config = {
  name: "你的名字",
  title: "你的职位",
  bio: "一句话介绍",
  avatar: "头像URL",
  social: { github: "...", twitter: "..." },
  skills: [{ name: "TypeScript", proficiency: 90 }],
  projects: [{ name: "项目名", description: "...", tags: [...], url: "..." }],
  experience: [...],
  education: [...],
}
```

## License

MIT
