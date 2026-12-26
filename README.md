# Folio. 新托福写作

[开始仿写](https://jho60375-collab.github.io/toefl-writing/) · [专题训练](https://jho60375-collab.github.io/toefl-writing/#/practice) · [词汇积累](https://jho60375-collab.github.io/toefl-writing/#/words) · [画作索引](https://jho60375-collab.github.io/toefl-writing/#/art)

打开网页就能练习。可以先读一个例句，换到新场景里写一句，再对照参考写法。每个专题配有画作。将鼠标移到黑白画上，画面会恢复原色，移开后回到黑白。在手机上也可以点开画作查看原色、解读和出处。

![Folio 仿写界面](.github/preview.png)

在[画作索引](https://jho60375-collab.github.io/toefl-writing/#/art)里输入「莫奈」或「Monet」都能查找作品。点击画作查看原图和解读，点击画名下方的专题即可进入对应的仿写练习。

## 练习内容

共 400 道原创练习。目录可以按题号、中英文关键词和专题筛选。勾选「只看未练」后可以从未做过的题里随机抽取一道。切换上下题时会沿用筛选条件。

- 120 组句型仿写，涵盖提出观点、让步转折、因果论证、举例展开、邮件表达、比较取舍、回应同学和段落衔接。每题配一幅不同的画。
- 200 道句子重组，分为 10 个语法专题，每个专题 20 题。答完可看语法解释，错题能在学习记录中重做。
- 40 道邮件写作和 40 道学术讨论，各含 8 个专题。可选用 7 分钟或 10 分钟倒计时。每题附写作提示、参考范文和自查项。
- 312 条写作表达，支持中英文搜索、自建词条、收藏和间隔复习。仿写原句和参考写法里的斜体词组都可以点开查看、收藏。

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

120 幅公有领域的图像来自美国国家美术馆和维基共享资源。详见[画作与来源](ART.md)。
