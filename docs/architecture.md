# 技术架构说明

## 项目结构

```
dish-inventor-platform/
├── index.html          # 主入口 HTML
├── css/
│   └── style.css       # 全部样式（字体、变量、组件、响应式）
├── js/
│   ├── data.js         # 食材数据库（60 种食材，7 大分类）
│   ├── state.js        # 全局状态管理 + Tab 切换 + 偏好设置
│   ├── combo.js        # 快速组合模块（蛋白/纤维/碳水）
│   ├── pantry.js       # 食材库模块（筛选、选择、冰箱、详情弹窗）
│   ├── invent.js       # AI 发明引擎（菜名生成、步骤生成、营养计算）
│   ├── render.js       # 渲染模块（流式输出、桥接可视化、雷达图、反馈）
│   ├── saved.js        # 菜谱本模块（收藏、查看、删除）
│   └── app.js          # 入口初始化（按钮事件绑定 + 启动）
├── assets/
│   ├── fonts/          # 字体文件（Outfit、Lora、DMMono）
│   └── lib/
│       └── echarts.min.js  # ECharts 库
├── docs/               # 项目文档
├── .gitignore
└── README.md
```

## 模块职责

### data.js — 食材数据库
- `ING_DB` 对象包含分类定义和 60 种食材的完整数据
- 每种食材包含：id、name、category、flavor[]、methods[]、pairing、nutri{kcal,p,f,c,fb}

### state.js — 全局状态
- `selectedIds`: 当前选中的食材 ID 集合
- `savedRecipes`: 已收藏的菜谱数组
- `currentResult`: 当前发明结果
- `activeCat`: 当前分类筛选
- `prefs`: 用户偏好 {mode, flavors, goal}
- `feedbackMap`: 菜品评价映射
- Tab 切换和偏好设置事件绑定

### combo.js — 快速组合
- `COMBO_RULES`: 三种组合模式的选取规则和营养目标映射
- `applyCombo()`: 按规则随机选取食材并设置营养目标

### pantry.js — 食材库
- 分类筛选渲染、食材网格渲染、选择/取消、冰箱区更新
- 随机挑选 N 种、跳转发明页、食材详情弹窗

### invent.js — AI 发明引擎
- `inventDish()`: 核心发明算法，基于食材组合生成菜品对象
- `generateStepsV2()`: 根据做法模式生成不同数量的烹饪步骤
- `calcNutri()`: 营养计算，支持目标模式调整

### render.js — 渲染
- `renderResultStreaming()`: 流式渲染菜品结果
- `streamText()` / `streamSteps()`: 打字机和步骤淡入效果
- `renderBridgeVis()`: 风味桥接可视化
- `renderNutriChart()`: ECharts 营养雷达图
- `renderFeedback()`: 用户反馈按钮

### saved.js — 菜谱本
- `saveRecipe()`: 收藏当前菜品
- `renderSaved()`: 渲染菜谱本列表

### app.js — 入口
- AI 发明、冰箱救星、清空冰箱按钮事件
- 初始化调用

## 设计理念

### 风味桥接理论
核心算法基于"风味桥接"概念：当两种风味差异较大的食材（如肉类和蔬菜）需要组合时，通过一种调味食材（如柠檬、大蒜、迷迭香）作为桥梁，将两种风味自然连接，创造出和谐的味觉体验。

### 流式输出
模拟 AI 生成过程，菜名和故事使用打字机效果逐字显示，烹饪步骤逐条淡入，增强用户参与感和期待感。

## 技术选型

| 技术 | 选型 | 理由 |
|------|------|------|
| 框架 | 无（原生 JS） | 竞赛 Demo 追求零依赖、可直接打开 |
| 样式 | 原生 CSS + CSS 变量 | 暖色调设计系统，无需预处理器 |
| 图表 | ECharts | 成熟的雷达图支持，SVG 渲染 |
| 字体 | Outfit + Lora + DMMono | 标题/正文/代码三字体搭配 |
| 部署 | 静态文件 | 任意 HTTP 服务器或 GitHub Pages |
