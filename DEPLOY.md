# 🚀 部署到 Vercel

## 前置条件

1. 拥有 [Vercel](https://vercel.com) 账号
2. 已安装 [Vercel CLI](https://vercel.com/cli) (可选，推荐)
3. 本项目代码在本地或Git仓库

---

## 方法一：通过 Vercel CLI (推荐)

### 1. 登录 Vercel
```bash
npm i -g vercel
vercel login
```

### 2. 部署项目
```bash
cd contract-microscope
vercel --prod
```

Vercel会自动：
- 检测项目类型（Next.js）
- 安装依赖
- 运行构建
- 部署到生产环境

### 3. 配置环境变量

在Vercel Dashboard中设置：
1. 进入项目 Settings → Environment Variables
2. 添加：
   - `OPENAI_API_KEY` = your-key-here
   - `NEXTAUTH_SECRET` = random-secret
   - `NEXTAUTH_URL` = https://your-project.vercel.app
3. 重新部署

---

## 方法二：通过 GitHub 集成

### 1. 推送代码到 GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/contract-microscope.git
git push -u origin main
```

### 2. 导入项目到 Vercel
1. 登录 Vercel Dashboard
2. 点击 "Add New" → "Project"
3. 选择 "Import Git Repository"
4. 选择你的仓库
5. 配置：
   - Framework: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install --legacy-peer-deps`
6. 添加环境变量（同上）
7. 点击 "Deploy"

---

## 配置说明

### vercel.json
项目已包含 `vercel.json` 配置：
```json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install --legacy-peer-deps",
  "framework": "nextjs"
}
```

### 数据库
- 开发：SQLite (文件 `dev.db`)
- **生产环境建议：使用 PostgreSQL (更稳定)**

**切换PostgreSQL：**
1. 在Vercel项目中添加 `POSTGRES_URL` 环境变量
2. 修改 `prisma/schema.prisma` 的provider为 `postgresql`
3. 重新部署

---

## 环境变量清单

| 变量名 | 必需 | 说明 |
|--------|------|------|
| `OPENAI_API_KEY` | ✅ | OpenAI API密钥 (用于合同分析) |
| `NEXTAUTH_SECRET` | ✅ | NextAuth密钥 (随机字符串) |
| `NEXTAUTH_URL` | ✅ | 网站URL (https://xxx.vercel.app) |
| `DATABASE_URL` | ❌ | 数据库连接 (默认SQLite，生产建议PostgreSQL) |

---

## 测试部署

部署成功后：
1. 访问你的Vercel域名
2. 测试首页加载
3. 注册账号
4. 上传一份合同（测试AI分析）

---

## 常见问题

### Q1: 构建失败，提示缺少依赖
**A:** Vercel会自动运行 `npm install`，但如果遇到peer dependency问题，确保 `package.json` 中没有冲突的版本要求。

### Q2: 数据库文件丢失
**A:** SQLite文件在Vercel Serverless环境中不持久。需要：
- 使用外部数据库（Vercel Postgres/ Supabase/ Neon）
- 或使用文件存储服务

### Q3: OpenAI API调用失败
**A:** 检查环境变量 `OPENAI_API_KEY` 是否正确设置，且有足够额度。

---

## 下一步

部署成功后，你可以：
1. 配置自定义域名
2. 添加支付系统（Stripe/ 支付宝）
3. 接入监控（Sentry/ LogRocket）
4. 设置CI/CD (GitHub Actions)

---

**祝部署顺利！** 🎉
