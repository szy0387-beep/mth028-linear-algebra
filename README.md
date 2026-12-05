# MTH028 Linear Algebra I · 学习资料库

西交利物浦大学 **MTH028 Linear Algebra I** 课程的个人学习笔记与复习工具。
讲义均为个人整理的中文批注版本，按课堂课件的页序组织，配合练习册与作业复习使用。

## 内容

### 公开复习站

| 页面 | 说明 |
|---|---|
| [index.html](index.html) | 复习总览：考试结构、倒计时、9 天计划 |
| [learn.html](learn.html) | 17 个考点章节（Ch1–3、5.1–5.3），考点 / 公式 / 例题 / 易错 |
| [formulas.html](formulas.html) | 考前必背 12 条 + 分章公式速查 |

### 完整题库（需专属密钥）

| 页面 | 说明 |
|---|---|
| [在线刷题](https://mth028-field-notes.pages.dev/practice.html) | 120 道原创选择题，按章节与知识点筛选，错题本 + 收藏 |
| [模拟考试](https://mth028-field-notes.pages.dev/exam.html) | 28 题原创模拟卷：12 判断 + 8 选择 + 5 填空 + 3 综合，120 分钟计时 |

题库与模拟卷部署在 Cloudflare，需要向站长购买专属密钥后解锁；解锁后 30 天内免登录。
密钥与本站公开页面无关，公开页面无需登录即可阅读。

### 旧版批注讲义

| 文件 | 主题 | 说明 |
|---|---|---|
| [notes/mth028-2.9-dimension-and-rank.html](notes/mth028-2.9-dimension-and-rank.html) | §2.9 Dimension and Rank | 子空间的维数、秩与基 |
| [notes/mth028-3.1-introduction-to-determinants.html](notes/mth028-3.1-introduction-to-determinants.html) | §3.1 Introduction to Determinants | 行列式的定义与余子式展开 |
| [notes/mth028-3.2-properties-of-determinants.html](notes/mth028-3.2-properties-of-determinants.html) | §3.2 Properties of Determinants | 行列式的性质、可逆判据与计算技巧 |
| [practice/mth028-practice-room.html](practice/mth028-practice-room.html) | 交互式练习室 | 旧版练习室，使用独立兑换码 |

## 在线阅读

GitHub Pages 公开站：<https://szy0387-beep.github.io/mth028-linear-algebra/>

| 页面 | 链接 |
|---|---|
| 复习站首页 | <https://szy0387-beep.github.io/mth028-linear-algebra/> |
| 知识点 | <https://szy0387-beep.github.io/mth028-linear-algebra/learn.html> |
| 公式表 | <https://szy0387-beep.github.io/mth028-linear-algebra/formulas.html> |
| 刷题（需密钥） | <https://mth028-field-notes.pages.dev/practice.html> |
| 模拟考试（需密钥） | <https://mth028-field-notes.pages.dev/exam.html> |
| 旧版首页 | <https://szy0387-beep.github.io/mth028-linear-algebra/archive.html> |

> 在 GitHub 仓库页面直接点击 `.html` 文件只会显示源代码，请使用上面的 Pages 链接在线阅读。

## 使用方式

- 公开页面可直接在线打开，或下载 / 克隆本仓库后双击 HTML 文件本地阅读；无需安装依赖。
- 完整题库在 Cloudflare 站点使用：打开刷题或模拟考试，会跳转到密钥登录页；输入密钥后 30 天内有效。
- 练习进度保存在浏览器 localStorage 中；公开站与题库站是两个域名，进度互不相通。

## 仓库结构

```
mth028-linear-algebra/
├── index.html          # 复习站首页（公开）
├── learn.html          # 知识点（公开）
├── formulas.html       # 公式表（公开）
├── archive.html        # 旧版资料首页
├── assets/             # 公开页样式与逻辑
├── data/knowledge.js   # 公开知识库
├── notes/              # 旧版批注讲义
└── practice/           # 旧版交互式练习室
```

题库文件、模拟卷与密钥系统不在本仓库中，部署在 Cloudflare Pages 的私有站点。

## 版权与声明

- 本仓库内容为个人学习整理，**不包含**任何课程官方课件、练习册、作业或考试材料；讲义中标注的页码仅用于对照个人持有的课件。
- 公开页面的知识点笔记与完整题库中的 120 道选择题、28 题模拟卷均为个人原创编写。
- 题库与模拟卷仅向购买密钥的使用者开放，请勿转载、批量复制或转售密钥。
- 课程名称、教材与课件的版权归西交利物浦大学及原作者所有。

## 更新记录

- 2026-12-03 创建仓库，发布首批讲义与练习室。
- 2026-12-06 上线期末复习站：17 个考点、120 题题库、28 题模拟卷、公式表。
- 2026-12-06 公开站仅保留首页 / 知识点 / 公式表；题库与模拟卷迁移至带密钥验证的 Cloudflare 站点。
