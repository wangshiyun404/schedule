// 土库曼斯坦经典美食数据档案 (SAÇAK · Turkmen Culinary Archive)
// 包含严格核对的中文、英文与土库曼语拉丁字母规范拼写，以及可按份量缩放的食材清单、分步做法与烹饪时长。

window.TURKMEN_DISHES = [
  {
    id: 'palow',
    index: '01',
    nameZh: '土库曼手抓饭',
    nameEn: 'Turkmen Pilaf (Plov)',
    nameTm: 'Palow',
    pronunciation: '帕洛夫 · [pɑˈlow]',
    category: 'feast',
    categoryLabel: '盛宴主菜',
    regionOrContext: '婚礼、节庆与最高规格待客主菜',
    cookware: '铸铁深锅 Kazan（或厚底铸铁锅）',
    difficulty: '中等',
    baseServings: 4,
    timing: {
      prepMinutes: 40,
      cookMinutes: 70,
      totalMinutes: 110,
      prepLabel: '40 分钟（含泡米）',
      cookLabel: '70 分钟',
      totalLabel: '约 1 小时 50 分钟',
      timeBucket: 'medium'
    },
    tagline: '绵羊脂香、粗切胡萝卜与粒粒分明的金黄焖饭，土库曼待客之道的皇冠。',
    story: '在土库曼斯坦，Palow（土库曼手抓饭）是家庭聚会与国家庆典不可或缺的主角。相比中亚邻国版本，土库曼抓饭格外强调「肉、胡萝卜、大米」近乎均等的丰厚比例，并极少堆砌复杂香料，仅凭优质羊肉、粗条黄/红胡萝卜、整头大蒜与孜然，在厚重铸铁锅（Kazan）中焖出松散干爽、脂香四溢的本味。',
    image: 'assets/images/palow.jpg',
    ingredients: [
      { group: '主料', name: '带脂羊肩肉或羊腿肉（切大块）', amount: 600, unit: 'g', note: '保留少量带骨羊排更提鲜' },
      { group: '主料', name: '中长粒大米（低淀粉、不易粘连）', amount: 500, unit: 'g', note: '提前淘洗至水清' },
      { group: '主料', name: '胡萝卜（切 0.5 cm 粗条，切勿擦丝）', amount: 500, unit: 'g', note: '土库曼传统偏好黄红双色搭配' },
      { group: '主料', name: '黄皮洋葱（切半月薄片）', amount: 2, unit: '个', note: '约 240g' },
      { group: '油脂与香料', name: '羊尾油（或纯植物油/棉籽油）', amount: 120, unit: 'ml', note: '半羊尾油半植物油风味最正宗' },
      { group: '油脂与香料', name: '整头大蒜（剥去最外层脏皮、留蒜衣）', amount: 2, unit: '头', note: '洗净切去根须' },
      { group: '油脂与香料', name: '孜然粒（Zira）', amount: 1.5, unit: '茶匙', note: '用手搓碎释放香气' },
      { group: '油脂与香料', name: '海盐', amount: 2, unit: '茶匙', note: '焖米汤底需略微偏咸' },
      { group: '油脂与香料', name: '现磨黑胡椒', amount: 1, unit: '茶匙', note: '' },
      { group: '油脂与香料', name: '沸水', amount: 750, unit: 'ml', note: '用于炖煮抓饭底汤 Zirvak' }
    ],
    steps: [
      {
        title: '温盐水浸泡大米与改刀备料',
        durationMinutes: 30,
        durationLabel: '30 分钟',
        detail: '将大米反复轻柔淘洗 4–5 次至洗米水清澈，用约 50°C 温水加半茶匙盐浸泡 30 分钟后沥干备用。同时将羊肉切 4 cm 见方大块，胡萝卜切成约 0.5 cm 粗的长条（切条才能在久焖后保持完整不糊化），洋葱切半月片。'
      },
      {
        title: '炼油高温煸炒羊肉与洋葱',
        durationMinutes: 15,
        durationLabel: '15 分钟',
        detail: '铸铁锅（Kazan）大火烧热，倒入植物油（若用羊尾油则先中火煸出油脂并捞出油渣）至微微冒烟。下入羊肉块大火猛煸 6–8 分钟至表面焦褐锁汁，再加入洋葱片翻炒 5–7 分钟至金黄焦糖化。'
      },
      {
        title: '炒香胡萝卜并慢炖底汤（Zirvak）',
        durationMinutes: 40,
        durationLabel: '40 分钟',
        detail: '铺入胡萝卜条翻炒 5 分钟至微软出甜香，撒入搓碎的孜然粒、盐和黑胡椒。倒入沸水没过食材约 1.5 cm，将两头完整大蒜埋入锅中，转中小火敞盖或半盖慢炖 35 分钟，使羊肉酥软、胡萝卜甜味与肉脂完全融入底汤。'
      },
      {
        title: '平铺大米并大火收汤',
        durationMinutes: 10,
        durationLabel: '10 分钟',
        detail: '将沥干的大米轻轻均匀铺在胡萝卜层上方，切记不要翻动下层肉菜。用勺背轻压米面，必要时沿锅边补少量沸水至刚好高出米面 1 cm。转中大火敞盖煮约 10 分钟，直到表面汤汁基本被米粒吸干。'
      },
      {
        title: '聚拢米堆与微火焖熟（Damlama）',
        durationMinutes: 25,
        durationLabel: '25 分钟',
        detail: '将锅边米粒轻轻向中心聚拢成小山丘，用筷子垂直扎出 4–5 个透气孔直达锅底以便蒸汽循环。调至最小火，严密盖上锅盖（可垫一层干净棉布吸收冷凝水）焖蒸 25 分钟。'
      },
      {
        title: '静置松米与大盘装盛',
        durationMinutes: 5,
        durationLabel: '5 分钟',
        detail: '关火后焖置 5 分钟开盖。先取出整头焖至绵软如奶油的大蒜，再由底向上轻柔翻拌米饭、胡萝卜与羊肉，堆叠装入宽口大瓷盘，顶部放上整头烤蒜，趁热上桌。'
      }
    ],
    servingTips: '土库曼家庭享用 Palow 时，常配以清爽的番茄薄洋葱沙拉（Şakarap）解腻，并佐以滚烫的沙漠绿茶（Gök çaý）。整头焖蒜可直接挤出绵密蒜泥抹在米饭上同食。'
  },
  {
    id: 'dograma',
    index: '02',
    nameZh: '多格拉玛羊肉泡馍',
    nameEn: 'Dograma (Torn Flatbread & Lamb Broth)',
    nameTm: 'Dograma',
    pronunciation: '多格拉玛 · [doɡɾɑˈmɑ]',
    category: 'soup',
    categoryLabel: '暖心汤品',
    regionOrContext: '土库曼最具象征意义的国民节庆菜',
    cookware: '深口炖汤锅、烤箱或馕坑',
    difficulty: '中等',
    baseServings: 4,
    timing: {
      prepMinutes: 40,
      cookMinutes: 120,
      totalMinutes: 160,
      prepLabel: '40 分钟（含烤饼与撕馍）',
      cookLabel: '2 小时（炖肉高汤）',
      totalLabel: '约 2 小时 40 分钟',
      timeBucket: 'slow'
    },
    tagline: '手撕死面烤饼、细拆炖羊肉与爽脆生洋葱，临桌冲入滚烫清羊汤的仪式之味。',
    story: 'Dograma 源自土库曼语动词 dogramak（意为「切碎、撕碎」），在古尔邦节（Gurbanlyk）与传统祈福宴席（Sadaka）上几乎是必做之菜。全家人围坐一起亲手将放凉的无酵扁面包（Petir çörek）掰成黄豆大小的细丁，是充满温情与凝聚力的集体仪式。',
    image: 'assets/images/dograma.jpg',
    ingredients: [
      { group: '清炖羊汤', name: '带骨羊腿肉或羊肋排', amount: 900, unit: 'g', note: '带骨带脂汤味更醇厚' },
      { group: '清炖羊汤', name: '冷水', amount: 2200, unit: 'ml', note: '一次性加足冷水炖煮' },
      { group: '清炖羊汤', name: '整颗洋葱（入汤提鲜）', amount: 1, unit: '个', note: '去皮切十字' },
      { group: '清炖羊汤', name: '盐', amount: 2, unit: '茶匙', note: '炖至尾声调味' },
      { group: '无酵死面饼（Petir çörek）', name: '中筋面粉', amount: 350, unit: 'g', note: '不加酵母，口感紧实耐泡' },
      { group: '无酵死面饼（Petir çörek）', name: '温水', amount: 180, unit: 'ml', note: '' },
      { group: '无酵死面饼（Petir çörek）', name: '盐（揉面用）', amount: 0.75, unit: '茶匙', note: '' },
      { group: '拌馍与点睛配料', name: '白洋葱或黄洋葱（极细切丝）', amount: 2, unit: '个', note: '生洋葱的辛甜是灵魂' },
      { group: '拌馍与点睛配料', name: '现磨粗粒黑胡椒', amount: 1.5, unit: '茶匙', note: '用量要足，暖身提香' }
    ],
    steps: [
      {
        title: '文火清炖羊肉高汤',
        durationMinutes: 105,
        durationLabel: '1 小时 45 分钟',
        detail: '带骨羊肉冷水下锅，大火烧沸后彻底撇净浮沫。投入 1 颗整洋葱，转微火保持汤面似开非开的状态慢炖 1.5–1.75 小时，至羊肉轻松脱骨、汤色清亮金黄。出锅前 15 分钟加盐调味，捞出羊肉稍凉，滤清高汤继续小火保温。'
      },
      {
        title: '和面烘烤无酵扁饼（Petir çörek）',
        durationMinutes: 30,
        durationLabel: '30 分钟',
        detail: '炖汤期间，将面粉、盐与温水揉成偏硬且光滑的无酵面团，醒面 15 分钟后分成两团，擀成约 1 cm 厚的圆饼，用叉子在表面扎满气孔。放入预热 220°C 的烤箱中层烤 15–18 分钟至金黄微脆，取出彻底晾凉。'
      },
      {
        title: '仪式感手撕烤饼与手撕羊肉',
        durationMinutes: 20,
        durationLabel: '20 分钟',
        detail: '这是 Dograma 最地道的一步：将晾凉的死面饼用手一点点掰碎成 1–1.5 cm 的不规则小块（不建议用刀切，手撕断面更能挂汤）。同时将炖酥的羊肉去骨，手撕或细切成与饼丁大小相当的肉丝肉粒。'
      },
      {
        title: '混合三味静置融合',
        durationMinutes: 10,
        durationLabel: '10 分钟',
        detail: '将 2 个生洋葱切成极薄的半月细丝，用少许盐轻轻抓揉几下减少辛辣刺口感。在大盆中将撕好的饼丁、羊肉粒与生洋葱丝充分拌匀，覆盖干净纱布静置 5–10 分钟，让洋葱清香和肉香提前浸润干饼。'
      },
      {
        title: '分碗冲汤并撒足黑胡椒',
        durationMinutes: 5,
        durationLabel: '5 分钟',
        detail: '将干拌好的「馍肉葱」盛入深瓷碗约七分满，临吃前立刻淋入滚沸的清羊肉高汤至完全没过食材，表面慷慨撒上现磨粗粒黑胡椒。趁饼丁外软里韧、洋葱仍带微脆时即刻享用。'
      }
    ],
    servingTips: '正宗吃法绝不可提前泡汤，一定要「现吃现浇滚汤」，才能体会到死面饼吸饱羊汤却依旧弹牙的绝妙层次；吃不完的干拌料可次日热汤再浇。'
  },
  {
    id: 'islekli',
    index: '03',
    nameZh: '牧羊人夹心肉饼',
    nameEn: 'Ishlekli (Turkmen Shepherd\'s Meat Pie)',
    nameTm: 'İşlekli',
    pronunciation: '伊什莱克利 · [iʃlecˈli]',
    category: 'pastry',
    categoryLabel: '面食烘焙',
    regionOrContext: '卡拉库姆沙漠牧羊人传承的双层大肉派',
    cookware: '烤盘与烤箱（传统埋于沙漠炭灰沙坑中烘烤）',
    difficulty: '中等',
    baseServings: 6,
    timing: {
      prepMinutes: 35,
      cookMinutes: 40,
      totalMinutes: 75,
      prepLabel: '35 分钟',
      cookLabel: '40 分钟',
      totalLabel: '约 1 小时 15 分钟',
      timeBucket: 'medium'
    },
    tagline: '昔日埋入滚烫沙漠红沙与炭火中烤制的双层酥皮大肉派，切开瞬间肉汁四溢。',
    story: 'İşlekli 是土库曼斯坦独树一帜的沙漠游牧智慧结晶。过去牧羊人在广袤的卡拉库姆沙漠放牧时没有烤炉，便把包满手切羊肉与大量洋葱的双层圆饼直接埋入被篝火烤热的沙漠细沙与余烬之下烘烤。如今用家庭烤箱烤制，同样外皮金黄酥脆、内馅鲜嫩多汁。',
    image: 'assets/images/islekli.jpg',
    ingredients: [
      { group: '饼皮面团', name: '中筋面粉', amount: 500, unit: 'g', note: '' },
      { group: '饼皮面团', name: '温水', amount: 260, unit: 'ml', note: '按面粉吸水性微调' },
      { group: '饼皮面团', name: '融化黄油或植物油', amount: 45, unit: 'ml', note: '令烤皮酥松不干硬' },
      { group: '饼皮面团', name: '盐（饼皮用）', amount: 1, unit: '茶匙', note: '' },
      { group: '丰腴羊肉馅', name: '肥瘦相间羊肉（3:7 肥瘦，手切小丁）', amount: 600, unit: 'g', note: '手切比机绞更锁汁' },
      { group: '丰腴羊肉馅', name: '黄洋葱（切细丁）', amount: 3, unit: '个', note: '约 360g，肉与洋葱比例接近 2:1' },
      { group: '丰腴羊肉馅', name: '番茄（去皮切细丁，可选）', amount: 1, unit: '个', note: '增加内馅湿润果酸感' },
      { group: '丰腴羊肉馅', name: '现磨黑胡椒', amount: 1.5, unit: '茶匙', note: '' },
      { group: '丰腴羊肉馅', name: '盐（肉馅用）', amount: 1.5, unit: '茶匙', note: '' },
      { group: '表面涂刷', name: '蛋黄液或牛奶', amount: 2, unit: '汤匙', note: '烘烤上色呈金棕色' }
    ],
    steps: [
      {
        title: '揉制油润饼皮并醒面',
        durationMinutes: 20,
        durationLabel: '20 分钟',
        detail: '将面粉、盐、温水与融化黄油揉成光滑且略带韧性的面团，揉约 5–6 分钟至表面细腻，盖上湿布或保鲜膜静置醒面 15 分钟，使面筋充分松弛便于擀圆。'
      },
      {
        title: '手切羊肉洋葱多汁内馅',
        durationMinutes: 15,
        durationLabel: '15 分钟',
        detail: '将带脂肪的羊肉手工切成 0.5 cm 见方的细丁，洋葱切碎丁（也可加少许去皮番茄丁增添鲜甜汤汁）。拌入盐和足量黑胡椒，用手抓匀腌渍片刻，让洋葱汁与羊肉充分交融。'
      },
      {
        title: '擀制双层饼皮并锁边塑形',
        durationMinutes: 10,
        durationLabel: '10 分钟',
        detail: '将面团按约 55% 与 45% 分为一大一小两份。大份擀成直径约 32 cm、厚约 3 mm 的底层圆皮铺在烘培纸上；均匀铺满肉馅，四周留 2.5 cm 空白。小份擀成 28 cm 顶皮覆盖其上，将底层多出的边缘向上翻折并捏出花绳状紧实锁边，防止烤制漏汁。'
      },
      {
        title: '扎透气孔与刷液高温烘烤',
        durationMinutes: 40,
        durationLabel: '40 分钟',
        detail: '烤箱提前预热至 200°C。在顶皮正中央剪或扎出一个 1 cm 小圆气孔（避免蒸汽撑破饼皮），表面均匀刷一层蛋黄牛奶液。中层烘烤 35–40 分钟至表皮金黄酥脆、中央气孔能看到肉汁轻轻沸腾。'
      },
      {
        title: '静置回油切块享用',
        durationMinutes: 5,
        durationLabel: '5 分钟',
        detail: '出炉后表面轻刷少许黄油，静置 5 分钟让内部滚烫肉汁稍微稳定。像披萨一样切成三角形大块，趁热手抓享用，小心滚烫肉汁。'
      }
    ],
    servingTips: '吃 İşlekli 时记得先轻咬一小口吸吮里面鲜甜滚烫的肉汤，再大口咬下酥脆面皮！若制成单人份迷你圆形烤肉派，在土库曼则被称为 Fitçi（菲特奇）。'
  },
  {
    id: 'gutap',
    index: '04',
    nameZh: '半月煎馅饼',
    nameEn: 'Gutap (Stuffed Crescent Flatbread)',
    nameTm: 'Gutap',
    pronunciation: '古塔普 · [ɡuˈtɑp]',
    category: 'pastry',
    categoryLabel: '面食烘焙',
    regionOrContext: '街头市集与日常家常最受欢迎的薄馅饼',
    cookware: '厚底铸铁平底锅或铁板煎锅',
    difficulty: '简单',
    baseServings: 4,
    timing: {
      prepMinutes: 30,
      cookMinutes: 20,
      totalMinutes: 50,
      prepLabel: '30 分钟',
      cookLabel: '20 分钟',
      totalLabel: '约 50 分钟',
      timeBucket: 'quick'
    },
    tagline: '薄如蝉翼的半月烙饼，干烙起虎皮焦斑后刷满融化黄油，可荤可素。',
    story: 'Gutap 是土库曼日常餐桌与巴扎（市集）上最轻快诱人的风味小吃。半月形的极薄面皮里既可包入牛肉/羊肉洋葱馅（Etli gutap），也常见清爽的菠菜香草馅（Gökli gutap）或甜润南瓜馅（Kädi gutap），干锅烙熟后趁热刷上黄油叠放焖软，香气扑鼻。',
    image: 'assets/images/gutap.jpg',
    ingredients: [
      { group: '筋道薄面皮', name: '中筋面粉', amount: 400, unit: 'g', note: '' },
      { group: '筋道薄面皮', name: '温水（或一半开菲尔酸奶/牛奶）', amount: 210, unit: 'ml', note: '加少许酸奶面皮更柔软' },
      { group: '筋道薄面皮', name: '盐（面团用）', amount: 0.75, unit: '茶匙', note: '' },
      { group: '经典鲜肉馅（可换菠菜或南瓜）', name: '羊腿肉末或牛肉末', amount: 400, unit: 'g', note: '带约 20% 脂肪口感最佳' },
      { group: '经典鲜肉馅（可换菠菜或南瓜）', name: '洋葱（切极细碎末）', amount: 2, unit: '个', note: '约 200g' },
      { group: '经典鲜肉馅（可换菠菜或南瓜）', name: '冷水或肉汤（打馅增汁）', amount: 45, unit: 'ml', note: '薄烙易熟且不干柴' },
      { group: '经典鲜肉馅（可换菠菜或南瓜）', name: '新鲜香菜或欧芹碎', amount: 20, unit: 'g', note: '' },
      { group: '经典鲜肉馅（可换菠菜或南瓜）', name: '盐与现磨黑胡椒', amount: 1, unit: '茶匙', note: '各约 1 茶匙' },
      { group: '出锅灵魂刷油', name: '无盐黄油（融化）', amount: 45, unit: 'g', note: '每烙好一张立刻双面刷油' }
    ],
    steps: [
      {
        title: '揉制柔软筋道面团并静置',
        durationMinutes: 20,
        durationLabel: '20 分钟',
        detail: '面粉加盐拌匀，分次倒入温水揉成光滑柔软且不粘手的面团（约揉 5 分钟）。盖保鲜膜醒面 15 分钟，之后搓成长条均分成 10–12 个高尔夫球大小的小剂子。'
      },
      {
        title: '调制湿润易熟的细馅',
        durationMinutes: 10,
        durationLabel: '10 分钟',
        detail: '将肉末、极细洋葱碎、香菜碎、盐和黑胡椒混合，分两次加入少许冷水朝同一方向搅拌上劲，使馅料呈略微湿润易涂抹的状态。若做素食版，可用切碎的嫩菠菜/葱花加少许融化黄油与盐，或擦丝南瓜配炒香洋葱。'
      },
      {
        title: '擀薄皮、铺薄馅、压紧半月边',
        durationMinutes: 10,
        durationLabel: '10 分钟',
        detail: '取一个面剂擀成直径约 18–20 cm、薄约 1.5 mm 的大圆薄饼。在一半饼皮上薄薄均匀铺一层肉馅（切勿铺太厚，确保干烙 3 分钟内熟透），对折成半月形，排出内部空气后用手指压紧边缘，并用滚轮刀或盘边压出整齐花边。'
      },
      {
        title: '无油干锅中火烙出虎皮焦斑',
        durationMinutes: 16,
        durationLabel: '16 分钟（分批烙制）',
        detail: '厚底平底锅或铸铁煎锅不放油，中火充分烧热。放入 1–2 个半月饼干烙，每面约烙 2.5–3 分钟，至饼皮微微鼓起、表面出现诱人的金褐色虎皮斑点，边缘轻压微弹即熟。'
      },
      {
        title: '趁热刷黄油叠放焖软',
        durationMinutes: 4,
        durationLabel: '4 分钟',
        detail: '每烙好一张 Gutap 立刻移入盘中，双面趁热大方刷上融化的黄油，一张叠一张盖上干净棉布保温。利用余温与黄油蒸汽回软，饼皮柔韧鲜香、满口黄油与肉汁。'
      }
    ],
    servingTips: '土库曼当地人吃 Gutap 喜欢卷起来蘸酸奶（Gatyk）或撒一点漆树粉/干辣椒碎，搭配滚烫绿茶，是最惬意的下午茶或轻正餐。'
  },
  {
    id: 'corek',
    index: '05',
    nameZh: '土库曼馕（馕坑烤饼）',
    nameEn: 'Turkmen Tamdyr Flatbread',
    nameTm: 'Tamdyr çörek',
    pronunciation: '塔姆德尔·乔雷克 · [tɑmˈdɯɾ tʃøˈɾec]',
    category: 'pastry',
    categoryLabel: '面食烘焙',
    regionOrContext: '每顿饭神圣不可缺席的生命主食',
    cookware: '土库曼粘土馕坑 Tamdyr（家庭可用烘焙石板+高温烤箱）',
    difficulty: '中等',
    baseServings: 6,
    timing: {
      prepMinutes: 25,
      cookMinutes: 105,
      totalMinutes: 130,
      prepLabel: '25 分钟',
      cookLabel: '1 小时 45 分钟（含发酵与烘烤）',
      totalLabel: '约 2 小时 10 分钟',
      timeBucket: 'slow'
    },
    tagline: '外圈饱满蓬松、饼心印有传统菱形戳花，承载土库曼千年敬意与团圆的圣饼。',
    story: '在土库曼斯坦，Çörek（面包/馕）远不止是果腹之物，而是神圣与富足的象征。传统妇女在院中烧旺圆穹粘土馕坑（Tamdyr），将用木制戳花器（Çekiç）压出精美纹路的发酵面饼贴上滚烫坑壁烤至金黄酥香。没有掰开共享的 Çörek，任何一顿饭都不算完整。',
    image: 'assets/images/corek.jpg',
    ingredients: [
      { group: '面团主料', name: '高筋或中筋小麦面粉', amount: 600, unit: 'g', note: '蛋白质 11% 左右嚼劲最佳' },
      { group: '面团主料', name: '温牛奶（约 38°C）', amount: 180, unit: 'ml', note: '令囊心更香醇柔韧' },
      { group: '面团主料', name: '温水（约 38°C）', amount: 170, unit: 'ml', note: '' },
      { group: '面团主料', name: '即发酵母', amount: 7, unit: 'g', note: '约 2 茶匙' },
      { group: '面团主料', name: '细砂糖', amount: 1, unit: '茶匙', note: '激活酵母并助表皮上色' },
      { group: '面团主料', name: '盐', amount: 1.5, unit: '茶匙', note: '' },
      { group: '面团主料', name: '植物油或融化羊脂/黄油', amount: 30, unit: 'ml', note: '' },
      { group: '表面点缀', name: '牛奶或酸奶水（刷面用）', amount: 2, unit: '汤匙', note: '烤出温润琥珀光泽' },
      { group: '表面点缀', name: '白芝麻与黑种草籽（Nigella）', amount: 1.5, unit: '汤匙', note: '' }
    ],
    steps: [
      {
        title: '活化酵母与揉制光滑面团',
        durationMinutes: 15,
        durationLabel: '15 分钟',
        detail: '将温水、温牛奶、糖与酵母搅拌静置 5 分钟至表面起绵密泡沫。倒入面粉、盐与油脂中，充分揉搓 8–10 分钟至面团光滑富有弹性、不粘盆壁。'
      },
      {
        title: '温暖处一次发酵至两倍大',
        durationMinutes: 60,
        durationLabel: '60 分钟',
        detail: '面团表面抹薄油，盖湿布或保鲜膜置于 26–28°C 温暖处发酵约 60 分钟，直到体积膨胀至原来的 2 倍大，手指蘸面戳洞不回缩。'
      },
      {
        title: '分割松弛并压制经典凹心圆饼',
        durationMinutes: 25,
        durationLabel: '25 分钟',
        detail: '排气后将面团均分为 2 个大圆球，盖布松弛 15 分钟。在烘焙纸上用手掌将每份面团由中心向外按压推展成直径约 24 cm 的圆饼：留出 3 cm 宽、饱满厚实的外圈边，将中央压成仅 0.5 cm 厚的凹陷饼心。'
      },
      {
        title: '压印传统戳花（Çekiç）并二次微醒',
        durationMinutes: 15,
        durationLabel: '15 分钟',
        detail: '使用中亚传统馕戳（Çekiç）或叉子在中央凹陷处密集扎出对称几何点阵花纹（既美观又防止烘烤时饼心鼓包）。静置二次醒发 15 分钟，此时将烤箱连同烘焙石板或倒扣烤盘预热至 240°C 高温。'
      },
      {
        title: '刷液撒芝麻高温急烤',
        durationMinutes: 15,
        durationLabel: '15 分钟',
        detail: '表面均匀刷上牛奶液，撒白芝麻与黑种草籽。迅速移入 240°C 高温烤箱的滚烫石板/烤盘上，烤 12–15 分钟至外圈高高隆起、整体呈诱人的金红琥珀色。出炉后用干净棉布轻覆 5 分钟即可手掰享用。'
      }
    ],
    servingTips: '土库曼餐桌铁律：Çörek 必须正面朝上摆放，切忌倒扣；传统习惯以手掰成块而非用刀切，掉在桌上的面包屑也要怀着敬意拾起。'
  },
  {
    id: 'unas',
    index: '06',
    nameZh: '手擀面豆汤',
    nameEn: 'Unash (Noodle & Black-Eyed Pea Soup)',
    nameTm: 'Unaş',
    pronunciation: '乌纳什 · [uˈnɑʃ]',
    category: 'soup',
    categoryLabel: '暖心汤品',
    regionOrContext: '冬日暖胃与产后滋补的经典家庭汤面',
    cookware: '深汤锅、擀面杖',
    difficulty: '中等',
    baseServings: 4,
    timing: {
      prepMinutes: 35,
      cookMinutes: 50,
      totalMinutes: 85,
      prepLabel: '35 分钟（含手擀切面）',
      cookLabel: '50 分钟',
      totalLabel: '约 1 小时 25 分钟',
      timeBucket: 'medium'
    },
    tagline: '软糯眉豆、筋道手切细面与醇厚羊骨清汤，临碗舀入酸奶与干薄荷，酸香暖心。',
    story: 'Unaş（土库曼手擀面豆汤）是土库曼家庭最温柔治愈的传统汤品，尤其盛行于寒冷季节或招待远道而来的亲友。豆类的绵密淀粉微微勾浓了羊骨清汤，手切面条滑爽弹牙，最后点睛一勺浓稠酸奶（Gatyk）与搓碎的干薄荷，风味清鲜回甘。',
    image: 'assets/images/unas.jpg',
    ingredients: [
      { group: '汤底与豆类', name: '带骨羊肉或牛肉（切小块）', amount: 400, unit: 'g', note: '' },
      { group: '汤底与豆类', name: '干眉豆（黑眼豆）或去皮绿豆/鹰嘴豆', amount: 150, unit: 'g', note: '提前冷水浸泡 2 小时更易软' },
      { group: '汤底与豆类', name: '黄洋葱（切细丁）', amount: 1, unit: '个', note: '' },
      { group: '汤底与豆类', name: '胡萝卜（切小丁）', amount: 1, unit: '根', note: '可选，增添自然清甜' },
      { group: '汤底与豆类', name: '番茄酱或去皮切碎番茄', amount: 1.5, unit: '汤匙', note: '微调色泽与酸鲜' },
      { group: '汤底与豆类', name: '清水', amount: 1800, unit: 'ml', note: '' },
      { group: '汤底与豆类', name: '植物油、盐与黑胡椒', amount: 1.5, unit: '茶匙', note: '油 2 汤匙，盐约 1.5 茶匙' },
      { group: '手工鸡蛋面团', name: '中筋面粉', amount: 200, unit: 'g', note: '' },
      { group: '手工鸡蛋面团', name: '鸡蛋', amount: 1, unit: '个', note: '让面条久煮不糊' },
      { group: '手工鸡蛋面团', name: '温水与少许盐', amount: 60, unit: 'ml', note: '加 0.5 茶匙盐' },
      { group: '出锅灵魂浇头', name: '原味浓稠酸奶（Gatyk 或希腊酸奶）', amount: 120, unit: 'g', note: '' },
      { group: '出锅灵魂浇头', name: '干薄荷碎与新鲜莳萝/香菜', amount: 2, unit: '茶匙', note: '' }
    ],
    steps: [
      {
        title: '炒香肉菜并慢煮眉豆汤底',
        durationMinutes: 35,
        durationLabel: '35 分钟',
        detail: '汤锅烧热植物油，下羊肉块与洋葱丁中大火炒至微焦出香，加入胡萝卜丁与番茄酱翻炒 2 分钟。冲入清水大火烧沸撇去浮沫，倒入泡发沥干的眉豆，转中小火加盖慢炖 30 分钟至眉豆软糯开花、羊肉嫩熟。'
      },
      {
        title: '揉制鸡蛋硬面团并醒面',
        durationMinutes: 20,
        durationLabel: '20 分钟',
        detail: '煮豆的同时，将面粉、鸡蛋、盐与温水揉成偏硬且紧实的面团，揉匀后盖湿布醒发 15 分钟。面团偏硬是手切面爽滑耐煮的关键。'
      },
      {
        title: '擀制薄面片与手切细面条',
        durationMinutes: 15,
        durationLabel: '15 分钟',
        detail: '案板撒足防粘干粉，将醒好的面团擀成约 1 mm 厚的均匀薄大面片，静置微风吹干 3 分钟便于切条。表面撒干粉折成手风琴状，用锋利厨刀切成 2–3 mm 宽的细长面条，轻轻抖散多余浮粉。'
      },
      {
        title: '下入鲜面滚煮调味',
        durationMinutes: 8,
        durationLabel: '8 分钟',
        detail: '待锅中眉豆完全绵软、汤汁微稠时，调中大火保持沸腾，分次抖散下入手切面条并轻轻搅动防粘。煮约 5–7 分钟至面条浮起断生且仍有筋骨，加入盐与黑胡椒调准咸淡。'
      },
      {
        title: '盛碗点缀酸奶与薄荷香气',
        durationMinutes: 2,
        durationLabel: '2 分钟',
        detail: '将热气腾腾的 Unaş 盛入陶碗，正中央舀上一大勺冰凉微酸的浓稠酸奶（Gatyk），撒上掌心搓碎的干薄荷与新鲜莳萝碎，上桌拌匀即食。'
      }
    ],
    servingTips: '土库曼当地流行一句谚语称赞 Unaş 能驱散一切风寒；喜欢微辣口感的食客还会在酸奶上撒少许红辣椒粉，热汤配凉酸奶的冷热碰撞极为迷人。'
  },
  {
    id: 'gowurdak',
    index: '07',
    nameZh: '油封炖羊肉',
    nameEn: 'Gowurdak (Slow-Fried Preserved Lamb)',
    nameTm: 'Gowurdak',
    pronunciation: '戈乌尔达克 · [ɡowuɾˈdɑk]',
    category: 'feast',
    categoryLabel: '盛宴主菜',
    regionOrContext: '流传千年的游牧民族「土库曼油封肉」',
    cookware: '厚重铸铁锅 Kazan 或荷兰锅',
    difficulty: '简单',
    baseServings: 4,
    timing: {
      prepMinutes: 15,
      cookMinutes: 75,
      totalMinutes: 90,
      prepLabel: '15 分钟',
      cookLabel: '1 小时 15 分钟',
      totalLabel: '约 1 小时 30 分钟',
      timeBucket: 'medium'
    },
    tagline: '以羊尾自身油脂慢火炸炖收汁，外层焦香琥珀、内里酥烂脱纤维的游牧至味。',
    story: '在没有冰箱的古代卡拉库姆沙漠，游牧民族发明了 Gowurdak（意为「煎炸保鲜的肉」）：将新鲜羊肉切块用自身练出的羊油小火慢炸透熟，再连肉带油封入陶罐，竟能在炎热气候下保存数月不坏。如今它既是令人欲罢不能的硬菜，也常作为浇头与鸡蛋、米饭或热汤同烹。',
    image: 'assets/images/gowurdak.jpg',
    ingredients: [
      { group: '核心主料', name: '带肥瘦羊腿肉或羊肩肉（切 3 cm 块）', amount: 1000, unit: 'g', note: '擦干表面水分防溅油' },
      { group: '核心主料', name: '羊尾油（切 1.5 cm 小丁）', amount: 200, unit: 'g', note: '若无羊尾油可用 120ml 植物油+50g 黄油替代' },
      { group: '提香调味', name: '海盐', amount: 2, unit: '茶匙', note: '分次加入更入味' },
      { group: '提香调味', name: '现磨黑胡椒', amount: 1, unit: '茶匙', note: '' },
      { group: '提香调味', name: '温水', amount: 150, unit: 'ml', note: '先焖酥再收干煎香' },
      { group: '佐餐配菜', name: '甜白洋葱（切极薄圆环）', amount: 1, unit: '个', note: '生拌解腻' },
      { group: '佐餐配菜', name: '新鲜香菜与红石榴籽', amount: 30, unit: 'g', note: '点缀提鲜' }
    ],
    steps: [
      {
        title: '擦干羊肉与炼出清亮羊脂',
        durationMinutes: 15,
        durationLabel: '15 分钟',
        detail: '用厨房纸将羊肉块表面水分彻底吸干。冷锅放入切小丁的羊尾油，中中小火耐心煸炼约 12 分钟，待雪白羊脂充分炼出成清亮滚油、油渣呈金黄微脆时，将酥香油渣捞出（油渣撒盐就是绝佳零嘴）。'
      },
      {
        title: '大火煸炒锁汁与蒸发水汽',
        durationMinutes: 15,
        durationLabel: '15 分钟',
        detail: '转中大火，分两批下入擦干的羊肉块快速翻炒，使每块肉表面均匀裹满羊油并微微变色。继续翻炒至羊肉析出的血水完全蒸发，锅底重回清亮油声。'
      },
      {
        title: '微火加盖焖酥肉质',
        durationMinutes: 30,
        durationLabel: '30 分钟',
        detail: '调入一半海盐与黑胡椒，沿锅边淋入温水，加盖转小火慢焖 30 分钟，让羊肉结缔组织充分软化、内里变得酥嫩多汁。'
      },
      {
        title: '敞盖慢煎至琥珀焦香',
        durationMinutes: 15,
        durationLabel: '15 分钟',
        detail: '打开锅盖调至中火，将多余水分彻底收干。补足剩余海盐，转为中小火耐心翻炒煎炸 12–15 分钟，直至羊肉外表形成诱人的深琥珀色焦香脆壳、轻轻一压便能顺纹理松散。'
      },
      {
        title: '热铁盘佐生洋葱与热馕上桌',
        durationMinutes: 5,
        durationLabel: '5 分钟',
        detail: '将滋滋作响的 Gowurdak 盛入温热的深瓷盘或小铁锅，表面铺上清爽甜脆的生白洋葱圈、香菜碎与几粒石榴籽。配撕开的温热 Tamdyr çörek 蘸着盘底醇香羊油同食。'
      }
    ],
    servingTips: '若有剩余 Gowurdak，连油密封冷藏保存一周风味更佳！土库曼经典快手早餐就是将两勺 Gowurdak 下锅加热，直接打入两个土鸡蛋煎成「油封羊肉炒蛋」。'
  },
  {
    id: 'somsa',
    index: '08',
    nameZh: '馕坑烤包子',
    nameEn: 'Somsa (Baked Lamb Pastries)',
    nameTm: 'Somsa',
    pronunciation: '索姆萨 · [somˈsɑ]',
    category: 'pastry',
    categoryLabel: '面食烘焙',
    regionOrContext: '丝路古道与土库曼茶馆的标志性酥皮烤点',
    cookware: '烤箱烤盘（传统贴于粘土馕坑 Tamdyr 烤制）',
    difficulty: '讲究',
    baseServings: 6,
    timing: {
      prepMinutes: 50,
      cookMinutes: 30,
      totalMinutes: 80,
      prepLabel: '50 分钟（含起酥松弛与包制）',
      cookLabel: '30 分钟',
      totalLabel: '约 1 小时 20 分钟',
      timeBucket: 'medium'
    },
    tagline: '层层起酥的三角烤包子，咬破芝麻金黄脆壳，手切羊肉与洋葱鲜汁瞬间迸发。',
    story: 'Somsa 是横跨丝绸之路的经典烤面点，在土库曼斯坦尤其讲究「手切羊肉丁+羊尾油丁+双倍甜洋葱」的黄金馅料配比，并以涂抹黄油卷叠而成的薄层酥皮包裹成饱满三角形或水滴形，洒满黑白芝麻烘烤至酥掉渣。',
    image: 'assets/images/somsa.jpg',
    ingredients: [
      { group: '多层酥皮面团', name: '中筋面粉', amount: 450, unit: 'g', note: '' },
      { group: '多层酥皮面团', name: '温水', amount: 220, unit: 'ml', note: '' },
      { group: '多层酥皮面团', name: '盐（面团用）', amount: 1, unit: '茶匙', note: '' },
      { group: '多层酥皮面团', name: '软化黄油或融化羊脂（起酥涂抹）', amount: 90, unit: 'g', note: '形成层层酥脆薄片' },
      { group: '爆汁羊肉洋葱馅', name: '肥瘦羊肉（手切 0.5 cm 小丁）', amount: 500, unit: 'g', note: '配约 60g 羊尾油丁更香' },
      { group: '爆汁羊肉洋葱馅', name: '黄洋葱（切小丁）', amount: 3, unit: '个', note: '约 350g，锁住爆汁鲜甜' },
      { group: '爆汁羊肉洋葱馅', name: '孜然粒（微搓碎）', amount: 1, unit: '茶匙', note: '' },
      { group: '爆汁羊肉洋葱馅', name: '现磨黑胡椒与盐', amount: 1.5, unit: '茶匙', note: '盐 1.5 茶匙、黑胡椒 1 茶匙' },
      { group: '刷面点缀', name: '全蛋液', amount: 1, unit: '个', note: '' },
      { group: '刷面点缀', name: '白芝麻与黑芝麻', amount: 2, unit: '汤匙', note: '' }
    ],
    steps: [
      {
        title: '和面擀薄并卷制多层油酥卷',
        durationMinutes: 25,
        durationLabel: '25 分钟',
        detail: '面粉、盐与温水揉成光滑面团醒 15 分钟。将面团擀成一张极薄的大长方形（约 1.5 mm 厚），均匀刷满软化黄油，从长边紧紧卷成一个实心长卷，盘成蜗牛状放入冰箱冷藏定型 25 分钟。'
      },
      {
        title: '手切爆汁羊肉洋葱内馅',
        durationMinutes: 15,
        durationLabel: '15 分钟',
        detail: '冷藏起酥卷期间，手工将羊肉（及少许羊尾油）切成细小肉丁，洋葱切成等大细丁，加入盐、现磨黑胡椒与搓碎的孜然粒拌匀备用。切勿提前很久放盐以免洋葱过早出水。'
      },
      {
        title: '切段擀涡轮酥皮并包成三角形',
        durationMinutes: 15,
        durationLabel: '15 分钟',
        detail: '取出冷藏变硬的面卷切成 12 等份。将每段切面朝上竖放，掌心按扁后擀成中间略厚、边缘稍薄的圆皮（能看到细腻漩涡油层）。放上饱满一大勺肉馅，将三边向中心折拢捏紧成饱满立体三角形。'
      },
      {
        title: '刷蛋液撒芝麻高温烤酥',
        durationMinutes: 30,
        durationLabel: '30 分钟',
        detail: '收口朝下摆入垫烘焙纸的烤盘，表面刷全蛋液，慷慨撒满白芝麻与黑芝麻。放入预热 200°C 的烤箱中层烤 28–32 分钟，至外皮层层绽开、通体金黄酥亮，出炉稍凉 3 分钟防烫嘴即可享用。'
      }
    ],
    servingTips: '现烤出炉的 Somsa 外酥内烫，最宜搭配一壶滚烫解腻的土库曼绿茶（Gök çaý）或清甜哈密瓜（Gawun）。'
  },
  {
    id: 'pisme',
    index: '09',
    nameZh: '金黄菱形油果',
    nameEn: 'Pishme (Fried Diamond Dough Pastries)',
    nameTm: 'Pişme',
    pronunciation: '皮什梅 · [piʃˈme]',
    category: 'tea-drink',
    categoryLabel: '茶点与饮品',
    regionOrContext: '节日茶席与婚庆礼盒必备的吉祥面点',
    cookware: '深口铸铁油炸锅、漏勺',
    difficulty: '简单',
    baseServings: 6,
    timing: {
      prepMinutes: 20,
      cookMinutes: 55,
      totalMinutes: 75,
      prepLabel: '20 分钟',
      cookLabel: '55 分钟（含 40 分钟醒发 + 15 分钟炸制）',
      totalLabel: '约 1 小时 15 分钟',
      timeBucket: 'medium'
    },
    tagline: '金黄鼓胀如小枕头的酥软菱形面果，外脆内松，土库曼待客茶席的温暖底色。',
    story: '几乎每一位走进土库曼家庭的客人，第一眼都会在铺开的 Saçak 餐布上看到满满一碗金灿灿的 Pişme。这种小巧蓬松的菱形炸面团微甜带奶香，象征富足与好客；无论搭配红茶、绿茶、蜂蜜、果酱还是干脆配汤吃，都令人停不下来。',
    image: 'assets/images/pisme.jpg',
    ingredients: [
      { group: '奶香面团', name: '中筋面粉', amount: 450, unit: 'g', note: '' },
      { group: '奶香面团', name: '温牛奶', amount: 220, unit: 'ml', note: '约 38°C' },
      { group: '奶香面团', name: '鸡蛋', amount: 1, unit: '个', note: '增添蓬松与金黄色泽' },
      { group: '奶香面团', name: '细砂糖', amount: 45, unit: 'g', note: '传统呈温和清甜，可按喜好增减' },
      { group: '奶香面团', name: '融化无盐黄油', amount: 40, unit: 'g', note: '' },
      { group: '奶香面团', name: '即发酵母', amount: 5, unit: 'g', note: '约 1.5 茶匙' },
      { group: '奶香面团', name: '盐', amount: 0.5, unit: '茶匙', note: '衬托奶香甜味' },
      { group: '炸制与佐食', name: '清香植物油（炸制用）', amount: 500, unit: 'ml', note: '选耐高温葵花籽油或玉米油' },
      { group: '炸制与佐食', name: '蜂蜜或糖粉（佐食可选）', amount: 2, unit: '汤匙', note: '原味佐茶已极佳' }
    ],
    steps: [
      {
        title: '揉制柔软香甜发酵面团',
        durationMinutes: 12,
        durationLabel: '12 分钟',
        detail: '将温牛奶、细砂糖与酵母搅匀静置 5 分钟激活。打入鸡蛋、倒入融化黄油拌匀，再加入面粉与盐揉成细腻柔软、略有弹性且不粘手的面团。'
      },
      {
        title: '温暖醒发至轻盈蓬松',
        durationMinutes: 40,
        durationLabel: '40 分钟',
        detail: '盖上保鲜膜放于温暖处发酵 40 分钟至体积膨大至 1.8–2 倍，内部充满细密蜂窝，这样做出的 Pişme 才会中空松软、不吸多余油脂。'
      },
      {
        title: '擀片切出标志性菱形块',
        durationMinutes: 10,
        durationLabel: '10 分钟',
        detail: '面团轻柔排气后擀成约 6–7 mm 厚的均匀面片。先竖切出约 3 cm 宽的长条，再斜向 60 度切成大小一致的菱形（或小方块），盖干布静置松弛 8 分钟。'
      },
      {
        title: '175°C 中火分批油炸鼓胀',
        durationMinutes: 13,
        durationLabel: '13 分钟',
        detail: '深锅倒入植物油烧至 175°C（插入木筷周围冒细密小泡）。分批轻放菱形面块，入油数秒便会像小枕头一样鼓起漂浮。用漏勺轻轻翻滚使各面均匀上色，每批炸约 2–3 分钟至通体呈温暖金棕色，捞出铺厨房纸沥油即可。'
      }
    ],
    servingTips: '热食外皮微脆、内里如云朵般绵软；放凉后依然松软香甜。土库曼人家常与蜂蜜、凝脂奶油（Gaýmak）以及小瓷碗盛装的绿茶（Gök çaý）一同款待宾客。'
  },
  {
    id: 'cal',
    index: '10',
    nameZh: '发酵骆驼奶',
    nameEn: 'Chal (Fermented Camel Milk)',
    nameTm: 'Çal',
    pronunciation: '查尔 · [tʃɑl]',
    category: 'tea-drink',
    categoryLabel: '茶点与饮品',
    regionOrContext: '卡拉库姆沙漠最具传奇色彩的天然益生菌消暑饮品',
    cookware: '陶瓷罐或玻璃发酵瓶（传统使用皮囊或土陶罐）',
    difficulty: '简单',
    baseServings: 4,
    timing: {
      prepMinutes: 15,
      cookMinutes: 720,
      totalMinutes: 735,
      prepLabel: '15 分钟操作',
      cookLabel: '12–24 小时自然发酵',
      totalLabel: '约 12 小时（含自然发酵）',
      timeBucket: 'slow'
    },
    tagline: '丝滑微气泡、清爽微酸带天然乳香的沙漠甘露，盛夏解渴与佐肉解腻的绝配。',
    story: '在夏季酷热干燥的土库曼斯坦，Çal（发酵骆驼奶）被誉为「沙漠白金」。新鲜骆驼奶以老酵头（传统称 Gor）在陶罐中经乳酸菌与天然酵母协同发酵而成，产生细腻绵密的天然微气泡与独特清爽酸香，富含维生素 C 与益生菌，是享用完丰盛羊肉盛宴后的完美解腻饮品。',
    image: 'assets/images/cal.jpg',
    ingredients: [
      { group: '发酵原料', name: '新鲜全脂骆驼奶（巴氏杀菌或生鲜煮沸放温）', amount: 1000, unit: 'ml', note: '若难寻骆驼奶，家庭体验可用全脂山羊奶/鲜牛奶近似复刻风味' },
      { group: '发酵原料', name: '老酵头 Çal 或原味活菌开菲尔（Kefir）引子', amount: 150, unit: 'ml', note: '需含乳酸菌与酵母菌双重活性菌群' },
      { group: '调和与饮用', name: '冷开水（传统稀释用，可选）', amount: 150, unit: 'ml', note: '土库曼盛夏常略兑凉水令口感更清爽轻盈' },
      { group: '调和与饮用', name: '海盐（极少许，可选）', amount: 0.25, unit: '茶匙', note: '依个人偏好微调矿感' }
    ],
    steps: [
      {
        title: '器皿消毒与乳温控制',
        durationMinutes: 10,
        durationLabel: '10 分钟',
        detail: '将广口玻璃瓶或洁净陶罐以沸水彻底烫洗消毒并晾干。若使用生鲜骆驼奶，先小火加热至 82°C 保持 30 秒杀菌，再自然冷却至约 30–32°C 的温热状态（切忌过烫杀死发酵菌种）。'
      },
      {
        title: '接入酵头充分搅打充气',
        durationMinutes: 5,
        durationLabel: '5 分钟',
        detail: '将室温的老 Çal 酵头（或活菌原味开菲尔引子）缓缓倒入温热的骆驼奶中，用洁净木勺或蛋抽快速搅打 1 分钟，使菌群分布均匀并带入细微空气。'
      },
      {
        title: '温暖暗处静置自然发酵',
        durationMinutes: 720,
        durationLabel: '12–24 小时',
        detail: '瓶口覆双层透气纱布或半虚掩盖子（释放自然发酵产生的微量二氧化碳），置于 25–28°C 阴凉避光处静置发酵 12–18 小时（偏爱浓酸与明显气泡感可延至 24 小时）。期间每隔 4–6 小时轻轻搅动一次，风味更均匀细腻。'
      },
      {
        title: '冷藏定型与剧烈摇匀出泡',
        durationMinutes: 60,
        durationLabel: '冷藏 1 小时以上',
        detail: '当乳液呈丝滑微稠状、散发出清新乳酸醇香并带细密微泡时，转入冰箱 4°C 冷藏降温（低温会减缓酸化并锁住二氧化碳气泡）。饮用前充分摇匀或倾倒拉泡，倒入土库曼小瓷碗（Piala）冰凉享用。'
      }
    ],
    servingTips: '每次喝完记得留出约 150 ml 作为下一次发酵的「老酵头（Gor）」，这正是土库曼游牧人家代代延续 Çal 醇厚风味的秘密！盛夏时节常搭配现切土库曼甜瓜（Gawun）饮用。'
  }
];

window.TURKMEN_CULTURE_PILLARS = [
  {
    tm: 'Saçak',
    zh: '迎宾餐布',
    en: 'Ceremonial Tablecloth',
    desc: '土库曼语中「铺开 Saçak」即代表最高规格的好客之道。无论是沙漠毡房还是现代客厅，铺上织锦餐布、摆满 Çörek 与茶点，是款待贵客的起点。'
  },
  {
    tm: 'Tamdyr',
    zh: '土库曼粘土馕坑',
    en: 'Traditional Clay Oven',
    desc: '以特制粘土与羊毛纤维塑成的穹顶烤炉，用沙漠梭梭柴烧至炽热，贴壁烤出的 Tamdyr çörek 与 Somsa 带着难以复制的焦香与烟火灵魂。'
  },
  {
    tm: 'Kazan',
    zh: '厚重铸铁大锅',
    en: 'Cast-Iron Cauldron',
    desc: '导热均匀且极易蓄热的半球形铸铁锅，是慢焖 Palow 手抓饭、油封 Gowurdak 羊肉与炖煮清亮肉汤的核心器皿。'
  },
  {
    tm: 'Gök çaý',
    zh: '沙漠热绿茶',
    en: 'Turkmen Green Tea',
    desc: '在酷暑干燥的卡拉库姆气候里，土库曼人以小瓷碗（Piala）慢品滚烫绿茶来发汗解暑，同时完美化解羊肉与面食的丰腴油脂。'
  }
];
