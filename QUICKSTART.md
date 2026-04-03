# 合同显微镜 - 快速启动指南

## 环境准备

1. 安装依赖
```bash
npm install
```

2. 配置环境变量
```bash
cp .env.example .env.local
# 编辑 .env.local，填入：
# - DATABASE_URL (PostgreSQL)
# - OPENAI_API_KEY
# - NEXTAUTH_SECRET
```

3. 初始化数据库
```bash
npx prisma db push
```

4. 启动开发服务器
```bash
npm run dev
```

访问 http://localhost:3000 即可使用。

## 当前实现的功能

✅ 项目骨架（Next.js 15 + TypeScript + Tailwind）
✅ 数据库设计（Prisma）
✅ 基础页面（首页、合同列表）
✅ AI风险分析（GPT-4o-mini）
✅ 风险报告展示（可视化+白话解释）

## 待完成功能

- [ ] 用户认证（注册/登录）
- [ ] 真实文件上传（PDF/Word/图片解析）
- [ ] 免费额度限制（3次/月）
- [ ] 支付接入（支付宝/微信）
- [ ] 合同类型自动识别
- [ ] 修改建议生成完善
- [ ] 合同模板库
- [ ] API限流和成本监控

## MVP 里程碑

Week 1-2: ✅ 基础框架 + AI分析核心
Week 3-4: 文件解析 + 用户系统
Week 5-6: 支付 + 部署上线

## 注意事项

⚠️ 法律免责：本工具仅供参考，不构成法律建议。
⚠️ AI可能漏检，重要合同需人工审查。
