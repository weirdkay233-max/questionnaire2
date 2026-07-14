# 问卷网站

## Vercel 部署

1. 在 Supabase 创建项目，在 SQL Editor 执行 `supabase-schema.sql`。
2. 在 Vercel 项目设置的 Environment Variables 添加：`ADMIN_PASSWORD`、`SESSION_SECRET`、`SUPABASE_URL`、`SUPABASE_SERVICE_ROLE_KEY`。
3. 将整个项目上传到 GitHub；不要上传 `.env` 和 `data/`。若仓库外层还有其他文件，在 Vercel 的 Root Directory 选择 `questionnaire-web`。
4. 重新部署。答题页为 `/`，后台为 `/admin`。

`SUPABASE_SERVICE_ROLE_KEY` 只能放在 Vercel 环境变量中，不能写入浏览器端文件或提交到 GitHub。

## 本地运行

本地版本仍可使用 `server.js` 与 `data/responses.json`。复制 `.env.example` 为 `.env`，填写 `ADMIN_PASSWORD`、`SESSION_SECRET`，然后运行 `node server.js`。
