/* =====================================================================
   个人网站内容（研究 / 教学 / 简介）—— 直接编辑这个文件即可更新网站文字。
   日程数据不在这里，它由 data/schedule.json 自动同步。
   ===================================================================== */
window.SITE = {
  // ---------- 基本信息 ----------
  owner: {
    name: '王世赟',
    nameEn: 'Wáng Shìyūn',
    title: '汕头大学 · 教师',
    affiliation: '汕头大学',
    // 首页一句话简介
    tagline: '研究课程与教学设计、教育技术与 AI 时代的学习，教授商务汉语与汉语技能课程，并指导本科生科研与创新创业训练。',
    // 首页“关于我”段落（可多段）
    about: [
      '我在汕头大学任教，工作围绕三件事展开：本科教学、学生科研指导和教育项目设计。课堂上我教授商务汉语精读、汉语读写与听说等课程，也开设面向全校的通识与书院实践类课程。',
      '研究上我关心课程如何被设计出来、技术如何真正进入课堂，以及书院制环境下本科生的课外学习如何发生。我习惯把教学问题转化成可以直接使用的东西——一个课堂互动页面、一套学习资源系统、一份活动空间方案。',
    ],
    email: 'wangsy@stu.edu.cn',
    phone: '183 0150 1736',
    location: '汕头大学东海岸校区行政楼 C502',
    officeHoursText: '周一至周五 09:00–12:00、14:00–18:00（以日程页的实时空闲时段为准）'
  },

  // ---------- 研究方向（首页与研究页都会显示） ----------
  researchAreas: [
    { name: '课程与教学设计', en: 'Curriculum & Instructional Design',
      desc: '逆向设计、国际课程比较、地方与校本课程开发；关注学习目标、证据与教学活动之间的一致性。' },
    { name: '教育技术与 AI 时代的学习', en: 'EdTech & Learning in the Age of AI',
      desc: '课堂互动工具、教师教学工作台、学科知识图谱与数字化教学资源；研究 AI 如何改变个体学习与团队协作。' },
    { name: '书院制与本科生课外学习', en: 'Residential Colleges & Out-of-class Learning',
      desc: '书院制高校中的导师工作、学习空间设计与学生自主学习实践。' },
    { name: '国际中文教育与商务汉语', en: 'International Chinese Education & Business Chinese',
      desc: '面向国际学生的商务汉语与汉语技能课程设计，以及留学生毕业论文的研究设计指导。' }
  ],

  // ---------- 进行中的研究与项目 ----------
  // status 可填：进行中 / 筹备中 / 已完成
  projects: [
    {
      title: '《智慧格致：AI 时代的超级个体与协同团队》课程建设',
      status: '进行中', period: '2026 秋季学期起',
      summary: '一门面向本科生的跨学科课程，探讨 AI 工具如何放大个体能力、重塑团队协作方式，并通过项目式学习让学生在真实任务中练习人机协同。',
      tags: ['课程设计', 'AI 与学习']
    },
    {
      title: '商务汉语课堂的互动化改造',
      status: '进行中', period: '2026 秋季学期',
      summary: '以《商务汉语精读 A》为试点，搭建离线教学工作台（词卡、随机提问、计时、批注等课堂工具）和 H5 课堂互动页面，让精读课从“讲—练”转向“预测—任务—模拟”。',
      tags: ['教育技术', '国际中文教育']
    },
    {
      title: '书院一楼学生学习空间规划',
      status: '筹备中', period: '2026',
      summary: '从书院导师、教育建筑与室内设计三个视角，为书院一楼的学生活动空间做功能与动线规划，目标是改善本科生课外学习的方式。',
      tags: ['书院制', '学习空间']
    },
    {
      title: 'K–12 教材资源与学科知识图谱',
      status: '进行中', period: '2026',
      summary: '整理人教版小学到高中各学科电子教材资源，并以交互式思维导图呈现各学段知识结构，服务师范生培养与课程比较研究。',
      tags: ['课程资源', '数字化']
    },
    {
      title: '澄海玩具产业带 × 教育：大学生创新创业训练项目',
      status: '进行中', period: '2026',
      summary: '指导学生团队围绕汕头澄海玩具产业带开展两条线的探索：教育类玩具的供应链与电商化运营验证，以及“汕潮玩”潮汕文化潮玩的电商赋能计划。',
      tags: ['学生指导', '创新创业']
    },
    {
      title: '中泰大学毕业生职业价值观比较（本科毕业论文指导）',
      status: '进行中', period: '2026–2027',
      summary: '指导泰国留学生围绕“稳定”与“自我实现”两个维度比较中泰大学毕业生的职业价值观，重点打磨可比的抽样框架与双语混合研究设计。',
      tags: ['学生指导', '国际中文教育']
    }
  ],

  // ---------- 论文与成果 ----------
  // 格式示例：{ year: 2025, authors: '王世赟', title: '……', venue: '《……》', note: '', url: '' }
  publications: [],

  // ---------- 教学：课程说明（按课程名匹配日历里的课程，不在日历里的也会显示） ----------
  courses: [
    { title: '商务汉语精读（A）', en: 'Business Chinese Intensive Reading A', audience: '汉语国际教育专业本科生 / 国际学生',
      desc: '以《新商务汉语精读教程（上册）》为主线，围绕求职面试、商务沟通等真实情境展开精读、词汇与语言点学习，配合课堂模拟与写作任务。', links: [
        { title: '课程工作台', url: 'https://wangshiyun404.github.io/business-chinese-reading-a/', desc: '教材、课程安排、授课进度、随机抽问与画笔' },
        { title: '第3课《入职培训》课堂互动', url: 'https://wangshiyun404.github.io/business-chinese-reading-a/#lesson=3&section=lx1', desc: '新员工找部门、生词消消乐' },
        { title: '第5课《会见客户》大屏翻页课件', url: 'https://wangshiyun404.github.io/business-chinese-reading-a/#lesson=5&section=daodu', desc: '39页全屏翻页、音节留空标音、全彩插画、千问慢速配音、逐题揭晓与五关课堂闯关' },
        { title: '期中错题讲评', url: './business-chinese-midterm-review/', desc: '原卷19题逐题投影，点击在卷面查看答案和阅读证据' }
      ] },
    { title: '汉语读写（A）', en: 'Chinese Reading & Writing A', audience: '国际学生',
      desc: '以篇章阅读与应用写作为核心，训练学术与日常场景中的中文读写能力。', links: [{ title: '课程工作台', url: 'https://wangshiyun404.github.io/chinese-reading-writing-a/', desc: '课件动画、视频、授课进度、随机点名与画笔' }] },
    { title: '中级汉语听说（A）', en: 'Intermediate Chinese Listening & Speaking A', audience: '国际学生',
      desc: '通过情境对话、任务型活动与口头报告，提升中级阶段的汉语听力理解与口语表达。', links: [{ title: '课程工作台', url: 'https://wangshiyun404.github.io/intermediate-chinese-listening-speaking-a/', desc: 'SIE2141B 教学工作台' }] },
    { title: '智慧格致：AI时代的超级个体与协同团队', en: 'AI-era Super Individuals & Collaborative Teams', audience: '全校本科生（通识）',
      desc: '跨学科通识课。学习使用 AI 工具完成真实项目，讨论个体能力边界、团队协作方式与伦理边界的变化。', links: [{ title: '书院实践课备课资源清单', url: 'https://wangshiyun404.github.io/ai-super-individual-course/' }] },
    { title: '知识、大学与发展', en: 'Knowledge, University and Development', audience: '全校本科生（通识）',
      desc: '讨论大学的知识生产方式、课程结构的国际比较，以及高等教育与个人、社会发展的关系。', links: [{ title: '第11讲 课件', url: 'https://wangshiyun404.github.io/lecture-11/', desc: '全球化与信息化时代的大学' }, { title: '第12讲 课件', url: 'https://wangshiyun404.github.io/lecture-12/', desc: '中国大学发展的反思与前瞻' }, { title: '第13讲 课件', url: 'https://wangshiyun404.github.io/lecture-13/', desc: '未来大学的形态与知识使命（一）' }, { title: '第14讲 课件', url: 'https://wangshiyun404.github.io/lecture-14/', desc: '未来大学的形态与知识使命（二）' }, { title: '第15讲 课件', url: 'https://wangshiyun404.github.io/lecture-15/', desc: '未来大学的形态与知识使命（三）' }, { title: '第11&12讲 · 知识闯关', url: 'https://wangshiyun404.github.io/quiz-11-12/', desc: '配套小游戏' }, { title: '第13周 · 未来大学雷达站', url: 'https://wangshiyun404.github.io/quiz-13/', desc: '配套小游戏' }, { title: '第14周 · 大学城邦创新局', url: 'https://wangshiyun404.github.io/quiz-14/', desc: '配套小游戏' }, { title: '第15周 · 知识拼图实验室', url: 'https://wangshiyun404.github.io/quiz-15/', desc: '配套小游戏' }], past: true }
  ],

  // ---------- 页脚 / 外部链接（可选） ----------
  links: [
    // { label: 'ORCID', url: 'https://orcid.org/…' },
    // { label: '汕头大学', url: 'https://www.stu.edu.cn/' }
  ]
};

// 首页入口：我的 AI 作品（说明取自各仓库描述或页面标题）
window.SITE.aiWorks = [
  { title: '世界技能博物馆 · 3D 摄影展厅', url: './ai-works/worldskills-museum/', desc: '走进上海世界技能博物馆的 16 个三维主题展厅，浏览 154 张现场照片，沿世界技能大赛年表放大阅读展签。' },
  { title: 'SAÇAK · 土库曼斯坦经典美食志', url: './ai-works/turkmen-cuisine/', desc: '收录 10 道经典土库曼美食的中、英、土库曼三语名称与读音，含可按人数换算的食材清单、分步做法与内置厨房计时器。' },
  { title: '越南全景旅行地图', url: 'https://sites.google.com/view/vietnamtravelatlas/full-page-embed', desc: '通过地图探索越南，查看旅行路线、景点、饮食与文化。' },
  { title: '与 AI 共事：教与学中的 AI Agent 实操工作坊', url: './ai-works/ai-agent-teaching-workshop/?v=clicker20261121', desc: '教师工作坊网页讲义：从认识 AI Agent 到备课、组卷、评语与家校沟通实操。支持手机翻页和电脑全屏。' },
  { title: '生肖 × 星座 · Zodiac Explorer', url: './ai-works/zodiac-explorer/', desc: '中英双语生肖星座游戏：生日查询、40 位名人对比、汉语学习闯关、双人配对与分享卡。配对与运势仅供娱乐。' },
  { title: '团队项目六站路线图', url: './ai-works/team-project-roadmap.html', desc: '跟着小兔逐站开启团队项目：定题立项、比较方案、制作原型、反馈迭代、整理交付与展示答辩。' },
      { title: '以AI之问，叩产业之门', url: './ai-works/ai-enterprise-visit-20261107/', desc: '汕头大学《AI时代的超级个体与协同团队》企业行：走进五家企业，重温现场对话、滑动相册与原声视频。' },
      { title: '拼音歌词 101 首', url: 'https://wangshiyun404.github.io/pinyin-geci/', desc: '带拼音、简谱和俄语/土库曼语翻译的华语歌曲跟唱网页工具，供汉语课堂使用' },
      { title: '织毯学土库曼语', url: 'https://wangshiyun404.github.io/turkmen-haly/', desc: '零基础土库曼语学习网页游戏：从 30 个字母到日常会话' },
      { title: '冲工夫茶学潮汕话', url: 'https://wangshiyun404.github.io/chaoshan-gongfu-tea/', desc: '冲工夫茶学潮汕话' },
      { title: '地球的公转与四季变化', url: 'https://wangshiyun404.github.io/earth-seasons-3d/', desc: '会立起来的科学书 · 教科版六上 互动演示' },
      { title: '三体游戏', url: 'https://wangshiyun404.github.io/santi-ai-game/', desc: 'AI 低模叙事探索 · 非官方同人改编，原著 © 刘慈欣' },
      { title: '智能体评测闯关', url: 'https://wangshiyun404.github.io/agent-eval-game/', desc: '中文互动小游戏 · Terminal-Bench 与 Harbor' },
      { title: 'AI 缩略语猜猜看', url: 'https://wangshiyun404.github.io/ai-acronyms/', desc: '课堂热身小游戏' },
];
