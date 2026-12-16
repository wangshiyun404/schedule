# 王世赟 · 日程与课程

个人公开日程页，数据来自 Mac「日历」中设为公共的 iCloud 日历（webcal 链接），由 GitHub Actions 定时拉取并发布到 GitHub Pages。计划是大约每 15 分钟一次；GitHub 可能推迟或丢弃整点附近的定时任务，合并后的时刻是每小时的第 7、22、37、52 分（UTC）。

- `scripts/build.js`：读取 ICS → 展开重复事件 → 分类（上课 / 出差 / 事项）→ 生成 `public/data/schedule.json`。任一来源抓取失败，或上次有事项的来源突然变成空日历时，不会覆盖已发布的数据。真正读到空日历且没有上次有效数据时，会标明为空结果。
- `public/`：静态页面；状态卡与空闲时段在浏览器端计算
- `config.json`：显示设置（姓名、简介、可预约时间等）；日历地址通过仓库 Secret `CALENDARS_JSON` 注入，不入库
- 本地预览：`cp config.local.example.json config.local.json` 填入链接后 `npm install && npm start`

## 站点结构（2026-10 起为多页个人主页）

| 页面 | 文件 | 内容来源 |
| --- | --- | --- |
| 首页 | `public/index.html` | `public/content.js`（简介、研究方向）+ `data/schedule.json`（今日概览、本学期课程） |
| 研究与项目 | `public/research.html` | `public/content.js` 的 `researchAreas` / `projects` / `publications` |
| 教学 | `public/teaching.html` | `content.js` 的 `courses`（课程简介）+ 日历里的上课时间 |
| AI 资源 | `public/builders.html` | 首页与资源页按顺序显示 AI Analysis、AI Courses |
| 斯坦福智能体工程 | `public/ai-courses/cs329z/` | 19 讲中文网页、按原页搜索、阅读导读和课内 PDF。大文件通过 `cs329z-2026-zh` Release 下载 |
| 日程 | `public/schedule.html` | 完全由日历自动同步（原来的日程页） |

网站简介和本学期课程信息在 `public/content.js` 中维护。智能体工程译文页面中的原页编号与 `search-index.json` 中的编号对应。提交后 GitHub Actions 会自动重新发布。

## 课表与行程展示

- `public/calendar-model.js`：北京时间、全天／跨日事项、分类、去重和冲突判断。
- `public/calendar-view.js` / `calendar-view.css`：紧凑月历、周课表、完整清单、类别／地点筛选与事项详情。电脑与手机默认显示收起空闲时段的本周课表，按每天实际时间排列完整事项卡片，并可切回时间轴；展开后按实际起止时间定位，短事项按文字高度局部扩高，共用同一时间轴，重叠事项分栏显示；日期栏和时间刻度支持滚动定位，手机可左右滑动。课表、近期全部日程、找我聊聊依次占一屏，可滚动翻页或点击部分导航；近期日程逐日列出未来30天的全部公开事项及星期，保留空日期，跨日行程逐日展示；密集内容在该部分内滚动。完整清单显示从所选日期起28天，月历直接列出各项安排；源数据仍使用原有公开日历快照。
- “找我聊聊”按日期分组显示未来一周全部可约时段，不截取前8项；电脑上与联系卡片并列，手机纵向排列，并提供顶部邮件入口。每个时段的邮件主题保留日期、星期和起止时间。
- 首页今日／明日概览包含全部已公开事项，支持全天与跨日显示。
- `npm test`：验证日期边界、重复、重叠及调课分类；GitHub Actions 构建前运行。
