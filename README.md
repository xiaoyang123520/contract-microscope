# 合同显微镜 (ContractScan)

让普通人也能看懂合同 - AI辅助的合同风险识别工具

## ✨ 核心功能

- 📄 **多格式支持**：PDF、Word、图片、文本粘贴
- 🤖 **AI风险扫描**：自动识别霸王条款、模糊表述、权利不对等
- 📊 **可视化报告**：风险评分、条款分类、色彩标记
- 💬 **白话解释**：把法律术语翻译成人话
- ✍️ **修改建议**：提供可直接复制的替代文本

## 🚀 MVP 进度 (Week 1-2)

- [x] 项目骨架 (Next.js 15 + TypeScript + Tailwind)
- [x] 数据库设计 (Prisma + PostgreSQL)
- [x] 基础页面 (首页、合同列表)
- [x] AI分析核心 (GPT-4o-mini integration)
- [x] 风险报告展示
- [ ] 真实文件上传解析
- [ ] 用户系统
- [ ] 支付接入
- [ ] 部署配置

## 🛠️ 技术栈

- **前端**: Next.js 15 (App Router), React 18, Tailwind CSS
- **后端**: Next.js API Routes, Node.js
- **数据库**: PostgreSQL + Prisma ORM
- **AI**: OpenAI GPT-4o-mini
- **文件处理**: pdf-parse, mammoth, tesseract.js
- **UI组件**: 自定义 Shadcn 风格组件
- **状态管理**: React state (未来可引入 Zustand)

## 📦 快速启动

```bash
# 1. 克隆/进入项目目录
cd contract-microscope

# 2. 运行自动安装脚本
chmod +x setup.sh
./setup.sh

# 3. 手动配置（如果脚本未自动完成）
cp .env.example .env.local
# 编辑 .env.local，填入数据库和OpenAI配置

# 4. 初始化数据库
npx prisma db push

# 5. 启动开发服务器
npm run dev

# 6. 访问
open http://localhost:3000
```

## 📁 项目结构

```
contract-microscope/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx           # 首页（上传）
│   │   ├── contracts/page.tsx # 合同列表
│   │   ├── api/
│   │   │   └── analyze/route.ts  # 分析API
│   │   └── globals.css
│   ├── components/            # 可复用组件
│   │   ├── ui/                # 基础UI组件 (button, card, badge...)
│   │   └── ReportViewer.tsx   # 报告查看器
│   ├── lib/                   # 核心逻辑
│   │   ├── analyzer.ts        # AI分析 + Prisma保存
│   │   ├── prisma.ts          # 数据库客户端
│   │   └── utils.ts           # 工具函数
│   └── ...
├── prisma/
│   └── schema.prisma          # 数据库模型
├── public/                    # 静态资源
├── .env.example               # 环境变量模板
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## 🎯 MVP 目标用户

- 个体创业者（租店铺、签合作）
- 打工族（看劳动合同、竞业协议）
- 消费者（装修、买车、培训）
- 老年人（保健品、理财）

## 💰 定价策略

- **免费**：3次/月，基础风险
- **单次**：¥9.9，完整分析+修改建议
- **年费**：¥99，无限次数
- **企业**：¥499/年，团队协作+API

## ⚠️ 重要免责

本工具仅提供合同风险提示和通俗解释，**不构成法律建议**。对于涉及重大权益的合同，请务必咨询执业律师。使用者应对自己的决定负责。

## 📄 开源协议

MIT License (待定)

## 🤝 贡献

欢迎提 Issue 和 PR！

## 📞 联系我们

- 项目主页：https://github.com/yourusername/contract-microscope
- 问题反馈：https://github.com/yourusername/contract-microscope/issues

---

**让法律保护触手可及** 🔍
