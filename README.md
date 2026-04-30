# 🧠 AlgoMind - 信奥性格测试小程序

> 发现你的信奥性格，优化你的竞赛策略！

[![GitHub stars](https://img.shields.io/github/stars/A2941C/AlgoMind?style=social)](https://github.com/A2941C/AlgoMind/stargazers)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![WeChat Miniprogram](https://img.shields.io/badge/微信小程序-v1.0-green.svg)](https://mp.weixin.qq.com/)

## 📖 项目简介

**AlgoMind 信奥性格测试** 是一款面向中小学生的微信小程序，通过 15 道精心设计的题目，帮助用户发现自己在信息学奥林匹克竞赛（信奥）中的性格类型，从而更好地规划学习路径和优化竞赛策略。

### 🎯 适用人群

- 正在学习编程或准备参加信奥竞赛的学生
- 想了解自己学习风格的新手
- 希望优化竞赛策略的信奥参赛者
- 想了解学生性格特点的教育者（家长/老师）

## ✨ 核心亮点

- **科学分类**：基于学习风格、思维特质、竞赛策略三个维度
- **12种性格类型**：覆盖信奥学习者的各种性格特征
- **精准建议**：为每个性格类型提供个性化的学习建议
- **精美分享**：支持生成个性化结果图片，方便分享传播
- **零门槛**：无需编程基础，中小学生均可参与

## 🎭 12种性格类型

| 代码 | 名称 | 图标 | 标语 |
|------|------|------|------|
| hacker | 破解者 | 🔓 | 逻辑严谨，直击本质 |
| explorer | 探险家 | 🧭 | 直觉敏锐，善于发现 |
| architect | 架构师 | 🏛️ | 全局视野，谋定后动 |
| warrior | 战士 | ⚔️ | 速战速决，稳准狠 |
| wizard | 魔法师 | 🪄 | 灵感迸发，顿悟突破 |
| mechanic | 机械师 | 🔧 | 动手至上，实践出真知 |
| tactician | 战术家 | ♟️ | 策略清晰，步步为营 |
| sentinel | 哨兵 | 🛡️ | 稳扎稳打，边界意识强 |
| brawler | 格斗家 | 🥊 | 实战派，能跑就行 |
| visionary | 远见者 | 🔭 | 视野宽广，预判未来 |
| craftsman | 工匠 | 🦊 | 精雕细琢，追求完美 |
| ranger | 游侠 | 🦔 | 灵活应变，随机应变 |

## 🏗️ 项目结构

```
algomind-miniprogram/
├── app.js                    # 小程序入口文件
├── app.json                  # 全局配置
├── app.wxss                  # 全局样式
├── project.config.json        # 项目配置
├── sitemap.json              # 站点地图
├── README.md                 # 项目说明文档
├── DESIGN_GUIDE.md          # 图片设计规范
├── PRODUCT_DESIGN_DOCUMENT.md # 产品设计文档
├── images/                   # 图片资源目录
│   └── icon.png              # 小程序图标
├── pages/                    # 页面目录
│   ├── index/                # 首页（入口页）
│   ├── test/                 # 测试页（答题页）
│   └── result/               # 结果页（展示页）
└── utils/                    # 工具库
    ├── data.js                # 性格数据和题目数据
    └── calculator.js          # 结果计算逻辑
```

## 🚀 快速开始

### 前置要求

- [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
- 微信小程序账号（可选，仅需要发布时）

### 安装步骤

1. **克隆项目**
   ```bash
   git clone https://github.com/A2941C/AlgoMind.git
   cd AlgoMind
   ```

2. **导入到微信开发者工具**
   - 打开微信开发者工具
   - 选择"导入项目"
   - 项目目录选择 `algomind-miniprogram` 文件夹
   - AppID 可使用测试号或填写你的 AppID
   - 项目名称填写 "AlgoMind"

3. **运行项目**
   - 导入成功后，项目会自动编译
   - 在模拟器中预览效果
   - 可使用真机调试功能在手机上测试

## 🎨 设计规范

### 配色方案

| 用途 | 颜色代码 | 说明 |
|------|---------|------|
| 主色 | #4d6a53 | 深森林绿 |
| 辅色 | #6c8d71 | 草绿色 |
| 强调色 | #97b59c | 浅绿 |
| 背景色 | #f6faf6 | 淡绿白 |

### 设计原则

- 采用绿色主色调，传达科技感和自然感
- 使用圆角卡片设计，适合中小学生审美
- 清晰的视觉层级，引导用户完成测试

## 🔧 技术栈

| 技术 | 说明 |
|------|------|
| 微信小程序原生框架 | 基于 WXML + WXSS + JS |
| Canvas 2D | 用于生成分享图片 |
| wx API | 页面导航、本地存储、图片保存等 |
| CommonJS | 模块化规范（require/module.exports） |

## 📊 功能模块

### 1. 首页模块
- 品牌展示（Logo + Slogan）
- 测试介绍（3个核心价值点）
- 开始测试按钮
- 分享功能（转发给朋友/朋友圈）

### 2. 测试模块
- 进度条展示
- 题目展示（共15题）
- 选项选择（单选A/B/C/D）
- 自动跳转下一题
- 提交查看结果

### 3. 结果模块
- 性格类型展示（图标+名称+标语）
- 性格描述
- 优势领域（标签展示）
- 学习建议
- 鼓励语
- 分享给朋友
- 分享到朋友圈
- 保存结果图片
- 重新测试

## 📝 产品设计文档

详细的产品设计文档请查看：[PRODUCT_DESIGN_DOCUMENT.md](PRODUCT_DESIGN_DOCUMENT.md)

文档包含：
- 项目概述
- 产品定位
- 技术架构
- 功能模块
- 页面详细说明
- 数据模型
- 算法逻辑
- 设计规范
- 问题记录与解决方案

## 🤝 贡献指南

欢迎贡献代码、提出建议或报告问题！

### 如何贡献

1. Fork 本项目
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的改动 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开一个 Pull Request

### 待优化项

- [ ] 补充性格头像图片（12张）
- [ ] 添加动画效果
- [ ] 支持历史记录
- [ ] 适配深色模式
- [ ] 添加音效

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 👨‍💻 作者

**李磊** - *Initial work* - [A2941C](https://github.com/A2941C)

- Email: leon_70s@hotmail.com
- GitHub: [@A2941C](https://github.com/A2941C)

**AI 协作** - 由 AI 辅助开发

## 🙏 致谢

感谢所有为信奥教育事业贡献力量的教育者和开发者们！

## 📱 扫码体验

*（小程序上线后会在此处添加二维码）*

---

⭐️ 如果这个项目对你有帮助，请给它一个星标！