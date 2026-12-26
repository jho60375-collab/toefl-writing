# Folio. 新托福写作

[开始仿写](https://jho60375-collab.github.io/toefl-writing/) · [专题训练](https://jho60375-collab.github.io/toefl-writing/#/practice) · [词汇积累](https://jho60375-collab.github.io/toefl-writing/#/words)

打开网页就能练习。可以先读一个例句，换到新场景里写一句，再对照参考写法。每个专题配有画作。将鼠标移到黑白画上，画面会恢复原色，移开后回到黑白。在手机上也可以点开画作查看原色、解读和出处。

![Folio 仿写界面](.github/preview.png)

## 练习内容

- 24 组句型仿写，涵盖提出观点、让步转折、因果论证、举例展开和邮件表达。
- 30 道词块重组。答完可看语法解释，错题能在学习记录中重做。
- 8 道邮件写作和 8 道学术讨论。可选用 7 分钟或 10 分钟倒计时。每题附写作提示、参考范文和自查项。
- 96 条写作表达，支持中英文搜索、自建词条、收藏和间隔复习。

## 数据与使用

练习记录、词汇和草稿只存放于当前浏览器的 localStorage。换设备前可在「学习记录 → 数据备份」下载 JSON，在另一台设备导入。站点不要求登录，不向服务器上传作答。清理浏览器数据会清除本地学习记录。

作文采用范文对照和自查，词组检测仅检查文字是否出现。句子重组按参考语序核对，其他合理的表达可能需要手动确认。本站不提供官方评分。

## 运行

这是一个无构建步骤的静态站点。可直接打开 `index.html`，也可在项目目录启动任意静态文件服务器。GitHub Pages 从 `main` 分支的根目录发布。使用相对路径和哈希路由，支持子目录部署。

| 文件 | 内容 |
| --- | --- |
| `lessons.js` | 仿写课程和词汇 |
| `practice.js` | 句子、邮件和讨论练习 |
| `gallery.js` | 画作、出处和专题对应关系 |
| `app.js` | 导航、作答、复习和本地记录 |
| `style.css` | 桌面和手机排版 |

## 来源

原创练习参考 [ETS 写作题型说明](https://www.ets.org/toefl/test-takers/ibt/about/content/writing.html) 与 [TOEFL iBT Test Overview](https://www.ets.org/pdfs/toefl/toefl-ibt-test-overview.pdf)。Folio 是独立学习项目，与 ETS 无隶属关系。

15 幅公有领域的图像来自美国国家美术馆和维基共享资源。详见[画作与来源](ART.md)。
