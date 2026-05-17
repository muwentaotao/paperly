# Paperly

Paperly 是一个历史题库与智能组卷系统。目标流程是上传历史试卷和答案 Word 文档，提取文本、图片和表格，将资源上传到 Cloudflare R2，再由 AI 解析为标准题目 JSON。所有题目必须经过人工审核后才能进入正式题库，正式题库用于筛选、编辑、手动组卷，并导出试卷 Word 和简单答案 Word。

当前项目处于基础骨架阶段，只包含 Next.js 应用结构、基础 UI 配置和环境变量示例。

## 技术栈

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- Prisma
- Zod
- Cloudflare R2
- Vercel AI SDK / Gateway

## 本地启动

1. 安装依赖：

   ```bash
   npm install
   ```

2. 复制环境变量示例：

   ```bash
   copy .env.example .env
   ```

3. 按本地环境填写 `.env`。

4. 启动开发服务器：

   ```bash
   npm run dev
   ```

5. 构建生产版本：

   ```bash
   npm run build
   ```

## 环境变量

`.env.example` 列出了项目需要的变量名，但不包含真实密钥。

- `DATABASE_URL`: PostgreSQL pooled 连接串，通常用于应用运行时连接数据库。
- `DIRECT_URL`: PostgreSQL direct 连接串，通常用于 Prisma migrate、Prisma Studio、数据库管理工具等需要直连的场景。
- `CLOUDFLARE_R2_ACCOUNT_ID`: Cloudflare R2 账号 ID。
- `CLOUDFLARE_R2_ACCESS_KEY_ID`: Cloudflare R2 Access Key ID。
- `CLOUDFLARE_R2_SECRET_ACCESS_KEY`: Cloudflare R2 Secret Access Key。
- `CLOUDFLARE_R2_BUCKET_NAME`: Cloudflare R2 bucket 名称。
- `CLOUDFLARE_R2_PUBLIC_BASE_URL`: R2 公开访问基础 URL。
- `AI_GATEWAY_API_KEY`: AI Gateway API key。
- `AI_GATEWAY_MODEL`: AI Gateway 默认模型名。
- `NEXT_PUBLIC_APP_NAME`: 客户端可见的应用名称，当前为 `Paperly`。

## DATABASE_URL 与 DIRECT_URL

`DATABASE_URL` 和 `DIRECT_URL` 都是数据库连接串，但用途不同。

`DATABASE_URL` 通常用于应用运行时，适合使用 pooled 连接。运行中的 Web 应用会频繁创建请求，pooled 连接可以更稳定地复用数据库连接资源。

`DIRECT_URL` 通常用于 Prisma migrate、Prisma Studio 和数据库管理工具直连。迁移、管理、检查数据库结构时，direct 连接更适合这些需要直接访问数据库的任务。

## 安全规则

真实 `.env` 不得提交 Git。

不要把数据库连接串、Cloudflare R2 secret、AI key 或任何其他密钥暴露到客户端。只有以 `NEXT_PUBLIC_` 开头并确认不是密钥的变量才可以进入客户端代码。

`NEXT_PUBLIC_APP_NAME` 可以暴露，因为它只是应用名称，不是密钥。
