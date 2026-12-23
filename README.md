# Liu Jingyang (劉 警陽) — Personal Portfolio 2026

Trilingual (`JP` / `ZH` / `EN`) dual-mode personal portfolio:
- **WORK Mode**: Minimalist Japanese editorial (*Ma* / 間) showcasing 5 selected creative planning case studies, other work, career timeline & education, Self PR, skills, awards & contact.
- **PERSONAL Mode**: 3-spread Japanese indie Zine collage (`ABOUT ME` · `JAPAN MOMENTS` · `CHEERS!`) with 48 curated WebP photos, subsetted `851MkPOP` WOFF2 typography, white paper-cut stickers, and hand-torn deckled prints.

## 在家里电脑查看和修改（跨设备同步指南）

### 方式一：本地克隆修改（推荐，适合改图 / 改排版 / 配合 Antigravity）
```bash
# 1. 首次在家里电脑拉取代码（把链接换成你的 GitHub 仓库地址）
git clone https://github.com/<你的用户名>/<仓库名>.git
cd <仓库名>

# 2. 本地启动预览服务器
python3 -m http.server 8765
# 浏览器打开 http://127.0.0.1:8765/?lang=jp&mode=work 或 ?lang=jp&mode=personal

# 3. 每次修改完成后推送到 GitHub（约 30 秒自动更新线上网址）
git add .
git commit -m "Update portfolio content"
git push
```

### 方式二：在 GitHub 网页直接改文案（零配置）
直接在 GitHub 仓库里打开并编辑以下文件，保存 Commit 后约 30 秒线上自动生效：
- 个人页三语文案与贴纸位置：`js/data/personal.js`
- 工作页案例介绍：`js/data/cases.js`
- 工作页履历与自我 PR：`js/data/career.js`
- 页面三语界面文字：`js/data/i18n.js`
