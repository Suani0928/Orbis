# Orbis

**Unity in complexity.** 在复杂之中寻找统一。

Orbis 是一个连接基础理论与工程问题的中文研究论坛原型。可以从学科图谱进入讨论，按学科代码筛选条目，用 Markdown 撰写帖子和回复。

## 数据范围

当前版本是静态网站。图谱和示例帖随网站分发。新增的帖子、回复、收藏和草稿只保存在当前浏览器当前站点的 localStorage 中。访客之间不会共享这些内容。清除站点数据会移除本地内容。

## 本地运行

在仓库根目录执行以下命令，再打开 [本地预览](http://127.0.0.1:8080/)。

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

无需安装前端依赖或运行构建。GitHub Pages 可直接发布 main 分支根目录。

## 项目文件

- `index.html` 包含首页、图谱和论坛的页面结构。
- `assets/app.js` 包含示例数据、学科分类、图谱交互与本地存储逻辑。
- `assets/style.css` 管理字体、配色与响应式布局。
- `assets/` 中的 PNG 和 SVG 为主视觉与标志。
- `vendor/` 包含 [markdown-it](https://github.com/markdown-it/markdown-it) 15.1.0 及其许可证。

学科代码选自 [arXiv 分类目录](https://arxiv.org/category_taxonomy)。
