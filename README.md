# Bruce Chen | Software Engineer

这个网站只保留个人介绍主页。首页入口是 [src/app/page.tsx](src/app/page.tsx)，各板块位于 [src/components/home](src/components/home)。

| 文件 | 内容 |
| --- | --- |
| Hero.tsx | 个人介绍与专业方向 |
| TechStack.tsx | 技术栈 |
| Projects.tsx | 项目介绍和源码链接 |
| Experience.tsx | 教育与实习经历 |
| Footer.tsx | 邮箱、LinkedIn 和 GitHub |

## 本地开发

使用 pnpm 安装依赖并启动 Next.js，无需数据库或环境变量。

```sh
pnpm install
pnpm dev
```

打开 [localhost:3000](http://localhost:3000) 预览。运行 `pnpm lint`、`pnpm typecheck` 和 `pnpm build` 检查代码并生成生产版本。
