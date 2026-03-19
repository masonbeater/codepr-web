# CodePR Web

CodePR 官方静态网站仓库。

## 项目说明

本仓库包含 CodePR 网站的静态页面文件：

- `index.html`
- `styles.css`
- `script.js`

## 本地预览

可直接双击 `index.html` 在浏览器打开，或使用任意静态服务器。

Python 示例：

```bash
python3 -m http.server 8080
```

访问：

```text
http://localhost:8080
```

## 部署

该项目可直接部署到 Vercel、Netlify、GitHub Pages 等静态托管平台。

Vercel 推荐配置：

- Framework Preset：`Other`
- Build Command：留空
- Output Directory：留空（根目录）

## 相关仓库

- CLI 仓库：https://github.com/masonbeater/codepr-cli
- English README：[README.md](README.md)
