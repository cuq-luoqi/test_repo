#!/bin/bash

set -e

echo "=============================="
echo "  开始部署"
echo "=============================="

# 颜色定义
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m'

# 项目路径
PROJECT_DIR=~/project/my_site

# 1. 拉取最新代码
echo ""
echo -e "${GREEN}[1/4] 拉取最新代码...${NC}"
cd $PROJECT_DIR
git pull origin master

# 2. 安装前端依赖
echo ""
echo -e "${GREEN}[2/4] 安装前端依赖...${NC}"
cd $PROJECT_DIR/frontend
npm install

# 3. 构建前端
echo ""
echo -e "${GREEN}[3/4] 构建前端...${NC}"
npm run build

# 4. 重启后端
echo ""
echo -e "${GREEN}[4/4] 重启后端服务...${NC}"
cd $PROJECT_DIR/backend
pm2 restart personal-site

echo ""
echo "=============================="
echo -e "  ${GREEN}部署完成！${NC}"
echo "=============================="
