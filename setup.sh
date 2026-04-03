#!/bin/bash

echo "🚀 合同显微镜 - MVP 启动脚本"
echo ""

# 检查 Node.js
if ! command -v node &> /dev/null; then
  echo "❌ 未检测到 Node.js，请先安装 Node.js 18+"
  exit 1
fi

echo "✅ Node.js 版本: $(node --version)"

# 检查 PostgreSQL
if ! command -v psql &> /dev/null; then
  echo "⚠️  未检测到 PostgreSQL，请确保数据库已安装并运行"
  echo "   快速安装 (Ubuntu): sudo apt-get install postgresql postgresql-contrib"
  echo "   启动: sudo systemctl start postgresql"
else
  echo "✅ PostgreSQL 已安装"
fi

# 安装依赖
echo ""
echo "📦 安装依赖中..."
npm install

# 检查环境变量
if [ ! -f .env.local ]; then
  echo ""
  echo "⚠️  未找到 .env.local，正在从模板创建..."
  cp .env.example .env.local
  echo "   请编辑 .env.local 填入以下配置："
  echo "   - DATABASE_URL (PostgreSQL连接字符串)"
  echo "   - OPENAI_API_KEY (OpenAI API密钥)"
  echo "   - NEXTAUTH_SECRET (随机字符串)"
fi

# 初始化数据库
echo ""
echo "🗄️  初始化数据库..."
npx prisma db push

echo ""
echo "✅ 准备完成！"
echo ""
echo "📝 下一步："
echo "1. 编辑 .env.local 填入真实的配置"
echo "2. 运行: npm run dev"
echo "3. 访问: http://localhost:3000"
echo ""
echo "💡 默认已经内置了演示数据，可以直接查看效果"
echo ""
