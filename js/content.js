/* ------------------------------------------------------------------
   Everything a visitor reads or watches is listed here.
   Text:   { en: '…', zh: '…' }      Images: a file in assets/
   null    = not written yet. The page shows a short "to be added" line.
   placeholder: true = a stand-in made for this preview. Replace it.
------------------------------------------------------------------- */
window.SITE = {
  lang: 'en',                       // language on first visit: 'en' or 'zh'
  name: 'Tianyu Chen',
  domain: 'https://asuka-42.github.io/',
  email: '18179052468@163.com',
  phone: '+86 181 7905 2468',
  wechat: 'Asuka_42_LIT',
  resumePdf: 'assets/resume-page-1.webp?v=fd210955',
  resumeFile: 'assets/tianyu-chen-resume.pdf?v=f857e0a0', resumeFileName: '陈天雨 - 关卡策划 实习.pdf',   // the download button; this copy has no phone number
  resumePages: ['assets/resume-page-1.webp?v=fd210955'],   // shown in place where a browser frame blocks PDFs

  // Silent until the record is clicked. Then it comes up slowly, over `fade` seconds, and stays quiet: `level` is the final volume, from 0 to 1.
  // To change the music, change the file, the title and, for a louder or softer recording, the level.
  music: {
    src: 'assets/music.mp3', level: .312, fade: 6,
    title: ''                       // shown after "Playing", for example 'Title, Artist'; empty shows no name
  },

  // what the console and the pile of cases open
  desk: { cart1: { group: 'game' }, cart2: { group: 'level' } },

  // Colour. accent: the one colour that is not in the painting (null = the pink it was painted in).
  // title: LEVEL DESIGNER on the first page only. '#D7D3C7' is the white of the cloth on the left; null = the accent.
  look: { accent: null, title: '#D7D3C7' },

  ui: {
    mail: { en: 'Email', zh: '邮箱' }, phone: { en: 'Phone', zh: '手机' }, wechat: { en: 'WeChat', zh: '微信' }, copy: { en: 'Copy', zh: '复制' }, copied: { en: 'Copied', zh: '已复制' }, home: { en: 'Home', zh: '首页' }, statsOff: { en: 'This device is no longer counted', zh: '这台设备不再计入访问统计' }, statsOn: { en: 'This device is counted again', zh: '这台设备重新计入访问统计' }, toHome: { en: 'Back to the homepage', zh: '回到首页' }, work: { en: 'Work', zh: '作品' }, about: { en: 'About me', zh: '关于我' }, resume: { en: 'Résumé', zh: '简历' }, up: { en: 'Previous cover', zh: '上一张' }, down: { en: 'Next cover', zh: '下一张' }, contact: { en: 'Contact', zh: '联系' },
    selected: { en: 'Selected work', zh: '精选作品' }, skip: { en: 'Skip intro', zh: '跳过开场' }, other: { en: '中文', zh: 'English' },
    pan: { en: 'Drag sideways to see the whole desk.', zh: '左右拖动，看完整张桌子。' },
    play: { en: 'Play music', zh: '播放音乐' }, stop: { en: 'Stop music', zh: '停止播放' }, mute: { en: 'Mute the music', zh: '静音' }, unmute: { en: 'Music on', zh: '打开音乐' }, projects: { en: 'Projects', zh: '游戏项目' }, playing: { en: 'Playing', zh: '正在播放' },
    book: { en: 'Open my work', zh: '翻开我的作品' }, face: { en: 'About me', zh: '关于我' }, insert: { en: 'Open', zh: '打开' },
    plan: { en: 'Plan', zh: '平面图' }, blockout: { en: 'Blockout', zh: '白盒' }, light: { en: 'Lit scene', zh: '打光场景' },
    lightNote: { en: 'Real whitebox, lit in Unreal Engine 5', zh: '真实白盒，UE5 实机灯光' },
    prev: { en: 'Previous', zh: '上一页' }, next: { en: 'Next', zh: '下一页' }, open: { en: 'Open project', zh: '查看项目' },
    all: { en: 'All projects', zh: '全部作品' }, back: { en: 'Back to the desk', zh: '回到书桌' }, tba: { en: 'To be added', zh: '待补充' },
    drag: { en: 'Drag to compare', zh: '拖动对比' }, video: { en: 'Watch the gameplay video', zh: '观看演示视频' }, later: { en: 'Still to come', zh: '还会补充' }, beatKey: { en: ['Start', 'Combat', 'Puzzle', 'Exploration'], zh: ['起点', '战斗', '解谜', '探索'] }, playedT: { en: 'Games I’ve played', zh: '游戏经历' }, skillsT: { en: 'Tools & skills', zh: '工具与技能' }, nextProject: { en: 'Next project', zh: '下一个项目' },
    emailTba: { en: 'Email to be added', zh: '邮箱待补充' }, pdfTba: { en: 'PDF to be added', zh: 'PDF 待补充' }, pdf: { en: 'Open the full page', zh: '展开整页简历' }, download: { en: 'Download résumé (PDF, in Chinese)', zh: '下载简历 PDF' }, downloadShort: { en: 'Download PDF', zh: '下载简历 PDF' },
    contactLine: { en: 'Looking for a level design internship, April to August 2027.', zh: '正在寻找 2027 年 4 月至 8 月的关卡策划实习。' }
  },

  // The parts of Work, from top to bottom, and the projects in each. One project may stand in two parts.
  groups: [
    { id: 'level', hash: 'level-design', name: { en: 'Level Design', zh: '关卡作品' }, items: ['medicine', 'museum', 'please-act-normal', 'tiny-escape', 'stone-mason'] },
    { id: 'intern', hash: 'internship', name: { en: 'Internship', zh: '实习经历' }, items: ['tripeaks'] },
    { id: 'game', hash: 'game-projects', name: { en: 'Game Projects', zh: '游戏项目' }, items: ['behave', 'shadow-hop', 'tommy', 'shoemaker', 'please-act-normal', 'redemption', 'chat-bubble'] }
  ],

  // Order here = which project "Next project" leads to
  projects: [
    {
      id: 'medicine', title: 'MEDICINE', name: { en: 'Medicine', zh: '《药》' },
      kind: { en: 'Solo level', zh: '个人关卡作品' }, tools: 'Blender → Unreal Engine 5 · AGLS', when: { en: 'In progress', zh: '进行中' },
      line: { en: 'A convention center turned field hospital, and the truck yard outside it. About 20 minutes, linear, Joel alone.', zh: '会展中心改造的野战医院，外加一片卡车场。约 20 分钟线性流程，主角只有乔尔。' },
      image: 'assets/med-lit.webp', cover: 'assets/med-cover.webp', caption: { en: 'Current whitebox in UE5', zh: '现在这版白盒，UE5 实机画面' },
      compare: { a: 'assets/med-blockout.webp', b: 'assets/med-lit.webp' },
      rename: { combat: { en: 'Puzzle & combat', zh: '谜题与战斗' }, environment: { en: 'Light as a guide', zh: '用光引路' }, final: { en: 'Blockout to lit scene', zh: '白盒到实机' } },
      // Text and numbers come from the iteration record of 22 December 2026, the pictures from the level in Unreal Engine.
      sections: {
        overview: { text: { en: 'Omaha, late summer of 2033. Joel locks a feverish Ellie in a truck and goes alone into an old field hospital to find medicine, then carries her out. Set in the world of The Last of Us Part I, roughly 30% outdoors and 70% indoors.', zh: '2033 年夏末，奥马哈。乔尔把发烧的艾莉锁在货车里，独自走进旧医疗站找药，拿到药后背她离开。放在《最后生还者 第一部》的世界观里，室外约三成，室内约七成。' },
          big: true, images: [{ src: 'assets/med-yard.webp', cap: { en: 'The truck yard, where the level starts and ends', zh: '卡车堆场，关卡从这里开始，也在这里结束' }, wide: true }] },
        role: { en: 'Solo project: layout, whitebox and the level narrative design document.', zh: '独立完成：布局、白盒和关卡叙事设计文档。' },
        tools: { en: 'Whitebox built in Blender, then brought into Unreal Engine 5.8 on the AGLS locomotion template for playtesting. Every object is its own actor, about 3,600 of them.', zh: '在 Blender 搭白盒，导入 UE 5.8，接 AGLS 移动模板试玩。每件东西都是单独的 Actor，现在约 3600 件。' },
        time: { en: 'In progress. First idea on 24 October 2026, first whitebox in the engine on 3 December. About 20 minutes of play, linear.', zh: '进行中。2026 年 10 月 24 日开始构思，12 月 3 日第一版白盒进引擎。流程约 20 分钟，线性。' },
        goals: { list: [
          { en: 'Every area can be told apart at a glance. Each of the ten ward units has its own color, theme and landmark.', zh: '每块区域一眼能认出来：十个病房单元各有主色、主题和地标。' },
          { en: 'The ground floor opens in three steps, and only a puzzle opens the next one: the south of Hall A, the north of Hall A with the pharmacy, then Hall B.', zh: '一层分成三段，只能靠解谜依次打开：A 展厅南侧，A 展厅北侧加药房，B 展厅。' },
          { en: 'The route is a closed loop. It goes in at the west dock and comes back down the outside stair to the yard.', zh: '路线是闭环：从西边的装卸口进，从外楼梯回到堆场。' }
        ] },
        layout: { text: { en: 'Hospital scale, details and zone connections follow the real Javits New York Medical Station. Two halls, 144 by 60 meters in all, with the pharmacy and the support area between them and the truck yard to the south.', zh: '野战医院的尺度、细节和分区连接参考纽约贾维茨中心医疗站的真实布局。两个展厅一共 144 × 60 米，中间是药房和支援区，南面是卡车堆场。' },
          big: true, images: [{ src: 'assets/med-plan.webp', cap: { en: 'Plan, drawn from the current whitebox', zh: '平面图，按现在这版白盒画的' }, wide: true }, { src: 'assets/med-halla.webp', cap: { en: 'Hall A in the engine, with the roof taken off', zh: '引擎里的 A 展厅，掀开屋顶看' }, wide: true }] },
        flow: { text: { en: 'The red line is the player path on the current whitebox.', zh: '红线就是玩家动线，画在现在这版白盒上。' }, steps: [
          { en: 'Truck yard: past the stalled cars to the west dock', zh: '卡车堆场：穿过堵死的车流，到西边的装卸口' },
          { en: 'Dock: the shutter is stuck, a generator raises it', zh: '装卸口：卷帘门卡住了，用发电机把它升起来' },
          { en: 'Hall A: carry a ladder to the defense line and climb over', zh: 'A 展厅：搬梯子，翻过防线' },
          { en: 'Family ward: follow the string lights', zh: '家庭区：跟着彩灯走' },
          { en: 'Pharmacy: already emptied. Push a cabinet and climb the wall', zh: '药房：药已经被搬空，推柜子翻墙' },
          { en: 'Hall B: five intensive care units, and a Bloater that breaks through a wall', zh: 'B 展厅：五个 ICU，巨无霸破墙出来' },
          { en: 'Container stack: lay a plank across to the upper floor', zh: '集装箱堆：搭木板，上二层' },
          { en: 'Upper floor: find the medicine, take the outside stair back to the truck', zh: '二层：找到药，从外楼梯回到车旁' }
        ], image: 'assets/med-route.webp' },
        blockout: { text: { en: 'Heights were fixed as rules first, then the whole level was built to them. The proportions are measured from screenshots of The Last of Us Part I.', zh: '先把高度定成规则，整关照着搭。比例是对着《最后生还者 第一部》的截图量的。' }, table: [
          [{ en: 'Height', zh: '高度' }, { en: 'Meaning', zh: '作用' }],
          [{ en: 'Up to 0.45 m', zh: '0.45 米以下' }, { en: 'Walk straight onto it', zh: '直接走上去' }],
          [{ en: '0.5 to 1.25 m', zh: '0.5 到 1.25 米' }, { en: 'Vault over it', zh: '翻越' }],
          [{ en: 'Up to 2.3 m', zh: '2.3 米以下' }, { en: 'Climb it', zh: '攀爬' }],
          [{ en: '3.05 m', zh: '3.05 米' }, { en: 'Ward partitions, out of reach', zh: '病房隔断，爬不上去' }],
          [{ en: '3.66 m', zh: '3.66 米' }, { en: 'Steel fences, 20% above the partitions', zh: '铁栏杆，比隔断高 20%' }]
        ], image: 'assets/med-model.webp', note: { en: 'Horizontal field of view: 73.7° in play, 60° while aiming.', zh: '横向视野：平时 73.7°，瞄准时 60°。' } },
        combat: { text: { en: 'The first puzzle is the defense line. The gate is welded shut and two of the three spans carry razor wire. On the third the wire has been cut and a tarp thrown over the top, so that is where the ladder goes. A heap of mattresses breaks the fall from 3.66 m, and from the heap the top is out of reach, so there is no way back. A Clicker waits in the open space in front. It cannot see, it only hears.', zh: '第一个谜题是翻过防线。大门焊死了，三跨里有两跨拉着刀片铁丝网；东边那一跨的铁丝网被人剪断，顶上搭着防水布，梯子就架在那里。翻过去有一堆床垫接住 3.66 米的落差，站在床垫上又够不回栏杆顶，所以只能往前走。防线前的空地上有一只循声者：看不见，只听声音。' },
          big: true, images: [{ src: 'assets/med-front.webp', cap: { en: 'The defense line, at eye level', zh: '防线，玩家视角' }, wide: true }, { src: 'assets/med-span.webp', cap: { en: 'The cut wire and the tarp', zh: '剪断的铁丝网和防水布' } }, { src: 'assets/med-inside.webp', cap: { en: 'The other side, mattresses at the landing', zh: '翻过去之后，落点上的床垫' } }] },
        environment: { text: { en: 'Warm string lights rise more than two meters above the ward walls, so they can be seen from the rest of the hall, and a thick cable on the floor leads up to them. At the other end of the hall a cold white light tower gives a second direction.', zh: '家庭区的暖色彩灯高出墙顶两米多，在别处也看得见；地上一根粗电缆一路接到灯上。展厅另一头是冷白的灯塔，一冷一暖，给玩家指方向。' },
          big: true, images: [{ src: 'assets/med-family.webp', cap: { en: 'Family ward', zh: '家庭区' }, wide: true }, { src: 'assets/med-far.webp', cap: { en: 'The same lights from across the hall', zh: '从展厅里远远看过去' } }, { src: 'assets/med-tower.webp', cap: { en: 'The light tower, with the pharmacy sign behind it', zh: '灯塔，后面是药房的招牌' } }] },
        iterations: { table: [
          [{ en: 'December 2026', zh: '2026 年 12 月' }, { en: 'What changed', zh: '改了什么' }],
          ['3', { en: 'First whitebox in the engine: 389 models, and every ward looked the same.', zh: '第一版白盒进引擎：389 个模型，病房全都一样。' }],
          ['5', { en: 'Each ward unit got its own color, theme and landmark. Checked against the script, most puzzles could be walked around, so the ground floor was cut into three sections.', zh: '每个病房单元给了主色、主题和地标。对照剧本一查，大部分谜题能绕过去，于是把一层切成三段。' }],
          ['11 – 12', { en: 'The route was drawn by hand on the plan, then 19 roadblocks were placed to keep the player on it.', zh: '在俯视图上手绘动线，再放 19 处路障，把玩家收到这条线上。' }],
          ['14 – 17', { en: 'Heights became rules and the level was rebuilt to them. Most of the rooms along the route were closed off.', zh: '高度定成规则，全场照着重做；动线两边的病房大部分封掉。' }],
          ['18', { en: 'The defense line changed from solid board to bars, so the player can see the ward behind it. The ladder puzzle became playable.', zh: '防线从整面黑板改成栏杆，隔着就能看到里面的病区；搬梯子的谜题能玩了。' }],
          ['19', { en: 'Overcast light outside, dark halls inside, string lights as the landmark.', zh: '室外调成阴天，室内压暗，彩灯当远处的引导。' }],
          ['22', { en: 'Fences and partitions were lowered to match the narrower camera, and the landing behind the defense line was rebuilt.', zh: '视野收窄以后，围栏和隔断跟着降低；翻过防线后的落点重做。' }]
        ] }
      }
    },
    {
      id: 'museum', title: 'THE MUSEUM', name: { en: 'The Museum', zh: '博物馆' }, tag: { en: 'Museum', zh: '博物馆' },
      kind: { en: 'Solo hub-based level whitebox', zh: '个人线性箱庭关卡白盒' }, tools: 'Unreal Engine 5 · Blueprints · Blockout Tools', when: '2026.02',
      line: { en: "A linear hub-based level of combat, puzzles and exploration, built around the player growing and shrinking. The player has to find the painting Saint Jerome in the museum and carry it out.", zh: "以玩家“放大”与“缩小”为核心机制设计的线性战斗解谜探索箱庭关卡，玩家需要在博物馆中找到画作《圣杰罗姆》并将其带出博物馆。" },
      image: 'assets/museum-courtyard.webp', cover: 'assets/museum-courtyard.webp', caption: { en: 'Whitebox, the courtyard', zh: '白盒，天井区' },
      video: { url: 'https://www.bilibili.com/video/BV1RnP7ziEsJ/', where: 'bilibili', length: '12:36', poster: 'assets/museum-wall.webp' },
      sections: {
        overview: { en: 'A virus has turned most people into the infected. A scientist finds the outline of a protein in the dark parts of a Saint Jerome copy, and only the original in the Galleria Borghese can complete the cure. Four areas, 15 sub-areas, about 18 minutes.', zh: '丧尸病毒爆发后，科学家彩叶在一幅《圣杰罗姆》仿作的暗部里发现了一段蛋白质结构的轮廓，只有博尔盖塞美术馆里的真迹才能补全解药。关卡包括四大区域、15 个子区域，约 18 分钟。' },
        role: { en: 'Solo project: level design, whitebox and the level design document.', zh: '独立完成：关卡设计、白盒和关卡设计文档。' },
        tools: { en: 'Unreal Engine 5 with Blueprints, the built-in third-person template and the Blockout Tools plugin.', zh: 'UE5 蓝图、自带 3C、关卡白盒插件 Blockout Tools。' },
        time: '2026.02',
        goals: { list: [
          { en: 'Size is the key. Combat, puzzles, exploration and every lock grow out of shrinking to half size or growing to double.', zh: '尺寸就是钥匙：战斗、解谜、探索和锁钥结构都围绕“放大”与“缩小”展开。' },
          { en: 'The route keeps returning to the main hall, so players feel the space connect and build a mental map.', zh: '流程反复回到中心枢纽，让玩家产生连通的感受，构建起心智地图。' },
          { en: 'No dead space. Every room holds supplies to find or enemies to face.', zh: '不存在无用空间，每个空间都有可搜索的物资或小怪。' }
        ] },
        layout: { text: { en: 'The main hall is the hub. The old city wall, the courtyard and the back of house radiate from it across three floors. The numbers are the order of play.', zh: '博物馆大厅是枢纽，古城墙区、天井区、后勤区从这里向外辐射，共三层。编号就是流程顺序。' },
          images: [{ src: 'assets/museum-f1.webp', cap: { en: 'First floor', zh: '一层' } }, { src: 'assets/museum-f2.webp', cap: { en: 'Second floor', zh: '二层' } }, { src: 'assets/museum-f3.webp', cap: { en: 'Third floor', zh: '三层' }, wide: true }],
          note: { en: 'Arrows: black is the start, red is combat, blue is a puzzle, green is exploration.', zh: '箭头：黑色是起点，红色是战斗，蓝色是解谜，绿色是探索。' },
          link: { url: 'https://docs.qq.com/doc/DZkZRenBSTXNhaW5X', label: { en: 'Read the level design document (Chinese)', zh: '阅读关卡设计文档' } } },
        flow: { text: { en: 'One big goal is split into small ones, so there is always a reason to move on.', zh: '把一个大目标拆成小目标，让玩家一直处在较强的动力之中。' }, steps: [
          { en: 'Find the access card to the courtyard', zh: '获得天井区的门禁卡' }, { en: 'Take the painting', zh: '获得画作《圣杰罗姆》' }, { en: 'Reach the broadcast room', zh: '进入广播室激活系统' }, { en: 'Restore its power', zh: '激活广播室的电力系统' }, { en: 'Find the cassette', zh: '寻找广播室的磁带' }, { en: 'Clear the Listeners at the door while the music plays', zh: '消灭堵在大厅门口的寻声者' }, { en: 'Carry the painting out', zh: '带出画作《圣杰罗姆》' } ] },
        pacing: { text: { en: 'Fights 8 and 15 share the main hall and contrast with each other. Fight 15 kills the friendly guide and lowers the mood; fight 20, set to music, releases it.', zh: '战斗 8 和 15 同在大厅，形成对比。战斗 15 引入 NPC 的死亡，压低玩家的情绪，再由配合音乐的战斗 20 释放出来。' }, beats: 's c e e c p c c e p e c e c c e e c e c' },
        blockout: { text: { en: 'The courtyard is modeled on the Cour Marly and Cour Puget in the Louvre, and the wall area on the old city wall in its Sully wing.', zh: '天井区参考了卢浮宫黎塞留馆的马利中庭和皮热中庭，古城墙区参考了叙利馆的古代城墙。' }, images: [{ src: 'assets/museum-courtyard.webp', cap: { en: 'Courtyard', zh: '天井区' } }, { src: 'assets/museum-wall.webp', cap: { en: 'Old city wall', zh: '古城墙区' } }] },
        combat: { text: { en: 'What you can fight depends on how big you are. Listeners hunt by sound and only die while music plays over the museum speakers.', zh: '能打谁，取决于你有多大。寻声者靠声音找人，只有广播播放音乐时才能被击杀。' },
          table: [
            [{ en: 'Size', zh: '尺寸' }, { en: 'Jump', zh: '跳跃高度' }, { en: 'Stealth', zh: '潜行' }, { en: 'What it opens up', zh: '能做什么' }],
            [{ en: 'Half', zh: '缩小（1/2）' }, '1.6 m', { en: 'Strong, Listeners miss small steps', zh: '强，寻声者听不到小脚步' }, { en: 'Fits through small openings', zh: '钻过狭小的开口' }],
            [{ en: 'Normal', zh: '正常' }, '2.5 m', { en: 'Medium', zh: '中等' }, { en: 'Kills normal enemies', zh: '击杀普通敌人' }],
            [{ en: 'Double', zh: '巨型（2 倍）' }, '2.5 m', { en: 'None', zh: '无' }, { en: 'Kills normal and giant enemies, breaks glass', zh: '击杀普通和巨型敌人，击碎玻璃' }] ],
          images: [{ src: 'assets/museum-normal.webp', cap: { en: 'Normal enemy: barely notices a small player', zh: '普通敌人：不易察觉缩小的玩家' } }, { src: 'assets/museum-giant.webp', cap: { en: 'Giant enemy: only a giant player can kill it', zh: '巨型敌人：只有巨型尺寸能击杀' } }, { src: 'assets/museum-listener.webp', cap: { en: 'Listener: hunts by sound', zh: '寻声者：通过声音寻找目标' } }], cols: 3 }
      }
    },
    {
      id: 'please-act-normal', title: 'PLEASE ACT NORMAL', name: { en: 'Please Act Normal', zh: 'Please Act Normal' },
      kind: { en: 'Duke GDDI Class of 2028 capstone, team project', zh: 'Duke GDDI 2028 届毕业设计，团队项目' }, tools: 'Unreal Engine 5 · Git', when: { en: 'In production', zh: '制作中' },
      line: { en: 'I handle level and content design on the team. The demo is in main production.', zh: '在团队里负责关卡与内容设计。demo 目前处于主要制作阶段。' },
      image: 'assets/sketch-wip.webp', caption: { en: 'Images to be added', zh: '图片待补充' }, placeholder: true,
      sections: { overview: { en: 'Duke GDDI Class of 2028 capstone. The demo is in main production; level flow diagrams and in-engine shots will be added here.', zh: 'Duke GDDI 2028 届毕业设计。demo 目前处于主要制作阶段，后续会在这里补上关卡流程图和实机截图。' }, role: { en: 'Level and content design.', zh: '关卡与内容设计。' }, tools: 'Unreal Engine 5 · Git', time: { en: 'In production.', zh: '制作中。' } }
    },
    {
      id: 'tiny-escape', title: 'TINY ESCAPE', name: { en: 'Tiny Escape', zh: 'Tiny Escape' },
      kind: { en: '3D horror level, Global Game Jam', zh: '3D 恐怖关卡 · Global Game Jam' }, tools: 'Unreal Engine', when: null,
      line: { en: "A 3D horror level designed at the Global Game Jam, in three parts: a forest path, a cabin in the woods and a maze. The space tightens step by step, from open to closed, and the fear builds layer by layer.", zh: "在 Global Game Jam 中设计的 3D 恐怖关卡，分为林间小路、林中木屋、迷宫三段，空间从开阔到封闭逐步收紧，让恐怖感一层层加压。" },
      image: 'assets/tiny-escape.webp', focus: '0% 50%', ratio: 1.61, caption: { en: 'Title screen', zh: '标题画面' },
      video: { url: 'https://www.youtube.com/watch?v=bOls1XBLLjY', where: 'YouTube' },
      sections: {
        overview: { en: 'Made within the time limit of the Global Game Jam.', zh: '在 Global Game Jam 的限时内完成。' }, role: { en: 'Level design.', zh: '关卡设计。' }, tools: 'Unreal Engine',
        flow: { text: { en: 'Forest path, cabin in the woods, then the maze.', zh: '林间小路，林中木屋，然后是迷宫。' } }
      }
    },
    {
      // An article he wrote for GCORES (gcores.com/articles/198310). The four points are the ones from the old site, the rest is taken from the article itself.
      id: 'stone-mason', title: 'STONE MASON', name: { en: "God of War: Stone Mason", zh: "新《战神》石匠关卡拆解" },
      kind: { en: "Level breakdown, article on GCORES", zh: "关卡分析文章，发表于机核" }, tools: 'God of War (2018)', when: '2025.05',
      line: { en: "This article takes apart the Stone Mason level in God of War (2018), split into four areas, with a summary at the end.", zh: "拆解并讨论《战神 4》中的石匠关卡。由于关卡过于庞大，为方便分析会将其拆成四个区域，最后进行总结。" },
      image: 'assets/stone-mason.webp', caption: { en: "God of War (2018), the Stone Mason level", zh: "《战神》（2018），石匠关卡" },
      hide: ['role', 'tools', 'time', 'video', 'pacing', 'blockout', 'combat', 'environment', 'iterations', 'challenges', 'reflection'],
      rename: { overview: { en: "What it covers", zh: "分析了什么" }, goals: { en: "Difficulty that rises in waves", zh: "振荡向上的难度" }, layout: { en: "What the level does well", zh: "设计优点" }, flow: { en: "Weak points and how to improve them", zh: "设计缺点及改进" }, final: { en: "Full article", zh: "全文" } },
      sections: {
        overview: { list: [
          { en: "How to use frameworks and consistent visual language to guide players along key paths.", zh: "如何利用框架和一致的视觉语言，指引玩家走上关键道路。" },
          { en: "How to modulate players’ emotional curves through in-game combat, creating an oscillating upward RPG curve.", zh: "如何通过战斗调节玩家的情感曲线，形成振荡向上的 RPG 曲线。" },
          { en: "How to evoke spatial emotional resonance in players through scene design.", zh: "如何通过场景的布置来激发玩家的空间情感共鸣。" },
          { en: "Dissecting the final boss battle from narrative and combat perspectives, along with pacing control.", zh: "从叙事和战斗两个方面拆解最后的 BOSS 战，以及它的节奏控制。" } ] },
        goals: { text: { en: "If difficulty climbed like a staircase, players could easily predict how hard the next fight would be, and facing trouble all the time they would be under constant pressure. Tension and release, the way God of War does it, helps players get into flow.", zh: "试想一下，如果难度呈阶梯上升，玩家便很容易预计到下一场战斗的难度，而且总是面对困境，会持续有心理压力。《战神》中这样张弛有度的战斗难度设计，更有助于玩家进入心流的状态。" }, terms: [
          [{ en: "The first four fights", zh: "前四场战斗" }, { en: "Low → medium → low → high", zh: "低 → 中 → 低 → 高" }],
          [{ en: "The six phases of the double boss fight", zh: "双 BOSS 战的六个阶段" }, { en: "Medium → easy → hard → easy → hell → easy", zh: "中等 → 简单 → 困难 → 简单 → 地狱 → 简单" }] ] },
        layout: { list: [
          { en: "Fights create the high points of the emotional curve; story and exploration, placed between two fights, control the pace and create the lows. Together they give a curve that rises in waves.", zh: "通过战斗创造情感曲线的高点，再将叙事和探索安排在两场战斗之间，控制游戏节奏，制造情感低谷。三者结合，便创造出了振荡向上的情感曲线。" },
          { en: "Fights and puzzles both follow the same logic: learn, practise, challenge, surprise.", zh: "战斗和探索中的解谜元素均遵循了学习、练习、挑战、惊喜的设计逻辑，使游玩过程层层递进。" },
          { en: "The developers keep strictly to their design metrics, which makes the whole level believable and consistent.", zh: "开发者严格遵守了设计 metrics，这让整个关卡变得更加真实可信且自洽。" },
          { en: "Composition separates the critical path from the optional ones, so players can explore as they like and rarely take a side path by mistake.", zh: "擅于利用构图让玩家分辨出关键道路和非关键道路，可以根据自己的意愿进行探索，减少了想走主线却进入支线的概率。" },
          { en: "The story does not rely on text. Words draw a circle with a gap in it, and environmental storytelling lets players fill the gap.", zh: "不依赖文字来叙事，而是通过文字描绘出一个空缺的圆环，再通过环境叙事来填补空缺。" },
          { en: "It is an efficient level: existing mechanics are reused with small changes, so the puzzles share one logic and still feel fresh.", zh: "高效的关卡设计：重复并带有修饰地使用现有的游戏机制创造谜题，底层逻辑虽然一样，但仍具有一定新鲜感。" },
          { en: "Space carries emotion: open scenes build an epic feeling, narrow ones limit movement and create tension.", zh: "利用开阔的场景构建壮阔的史诗感，利用狭窄的空间限制玩家行动从而创造紧张感。" } ] },
        flow: { list: [
          { en: "Few kinds of enemies. The werewolf is new; those that come later are reskins of earlier ones. New move sets would help without designing new enemies.", zh: "怪物种类较少，虽然引入了新怪物狼人，但随后出现的怪物都是原先怪物的换皮。可以为其增加新的动作模组，这样不用设计新的怪物，工作量相对较小。" },
          { en: "The scenes all share one style, inside and outside. A place that survived the giant’s death, full of green, would refresh the eye.", zh: "整个关卡场景较为单一，室内室外都是一个风格。可以搭建一个在巨人死后幸免于难的场景，里面生机盎然，布满绿色植被，给玩家以视觉上的调剂。" },
          { en: "Almost no side paths. One could start at the puzzle chest in the second area, which comes early and already has a door that opens with a puzzle.", zh: "几乎不存在支线路径。可以在第二个区域的解谜宝箱处增加一条路径，因为这里原本就设计了一个通过解谜才能开启的门，并且位于游戏的前中期。" } ] },
        final: { text: { en: "The full article is in Chinese.", zh: "文章发表在机核。" }, link: { url: 'https://www.gcores.com/articles/198310', label: { en: "Read the article on GCORES", zh: "阅读全文" } } }
      }
    },
    {
      id: 'tripeaks', book: false, title: 'INTERNSHIP', name: { en: '贝塔游戏', zh: '贝塔游戏' },
      kind: { en: 'Level design intern', zh: '关卡策划实习生' }, tools: { en: 'TriPeaks solitaire, mobile game', zh: 'TriPeaks 休闲纸牌手游' }, when: '2026.05 – 2026.08',
      line: { en: 'Built 400+ levels and proposed 10+ new card elements. About half passed the first review and one went into development.', zh: '独立搭建 400+ 个关卡，提出 10+ 个新卡牌元素，约一半通过初审，其中 1 个进入开发。' },
      image: 'assets/sketch-tripeaks.webp', caption: { en: 'Placeholder sketch', zh: '占位草图' }, placeholder: true, hide: ['video', 'blockout', 'combat', 'environment', 'tools', 'flow'],
      sections: {
        overview: { en: 'A casual solitaire game for mobile. I worked on it as a level design intern at 贝塔游戏.', zh: '一款休闲纸牌手游。我在贝塔游戏实习期间参与制作。' },
        role: { list: [
          { en: 'Built 400+ levels, configured and self-tested them in the level editor and data tables.', zh: '在关卡编辑器和配置表中完成配置与自测，累计产出 400+ 关。' },
          { en: 'Proposed 10+ card elements, including Magnet, Twin, Mirror, Seesaw and Wormhole cards, and presented them at review.', zh: '提出磁铁牌、双胞胎牌、镜像牌、跷跷板牌、虫洞牌等 10+ 个新元素，主讲草案评审会。' },
          { en: 'Wrote requirement docs covering purpose, rules, data fields, editor support, tests and art needs, then followed the element in development with engineers and artists.', zh: '撰写新元素需求文档，覆盖设计目的、功能规则、配置表字段、编辑器支持、关卡测试和美术动效需求，并对接程序、美术推进落地。' }
        ] },
        goals: { en: 'Levels follow two hard-level specs, with difficulty controlled by numbers: layer count, range and topology ratio.', zh: '按两类困难关规范搭建，用层级数、极差、拓扑比等指标控制难度。' },
        time: '2026.05 – 2026.08',
        layout: { text: { en: 'Three peaks, cleared upward from the open bottom row.', zh: '三座牌峰，翻开底排向上消除。' }, image: 'assets/sketch-tripeaks.webp' },
        iterations: { en: 'I used AI to draft element ideas in bulk, then filtered them by engine limits, by whether they give players a new decision, and by overlap with existing elements. I also wrote competitor reports on Candy Crush Solitaire and Disney Solitaire.', zh: '用 AI 批量生成元素方案，再从引擎限制、能否带来新的操作选择、是否与现有元素重复三个方面筛选和修改；另外完成 Candy Crush Solitaire、Disney Solitaire 的竞品分析报告。' },
        final: { en: 'About half of the proposed elements passed the first review and one went into development.', zh: '约一半新元素通过初审，其中 1 个进入开发。' }
      }
    },
    {
      id: 'behave', title: 'BEHAVE!', name: { en: 'Behave!', zh: 'Behave!' },
      kind: { en: 'Solo 2D + 3D adventure', zh: '个人 2D + 3D 冒险游戏' }, tools: 'Unity · C#', when: '2025.01 – 2025.06',
      line: { en: "Behave is a 2D and 3D adventure game. In the game, players take on the role of the protagonist currently embarking on an adventure within the movie.", zh: "Behave 是一款 2D 与 3D 结合的冒险游戏。玩家扮演的，是电影里正在冒险的主角。" },
      image: 'assets/behave-top.webp', cover: 'assets/behave-shot.webp', caption: { en: 'In-game', zh: '实机画面' },
      video: { url: 'https://youtu.be/wzKVwS5KTT4', where: 'YouTube', poster: 'assets/behave-shot.webp' },
      rename: { goals: { en: "Why this game", zh: "为什么做这个游戏" }, layout: { en: "Safe zone", zh: "安全区" }, flow: { en: "Time stops", zh: "时停" }, pacing: { en: "Level design", zh: "关卡设计" }, combat: { en: "Audience and enemies", zh: "观众与敌人" }, environment: { en: "Narrative design", zh: "叙事设计" } }, hide: ['blockout'],
      sections: {
        overview: { en: "He must overcome distractions from the audience and evade enemies lurking on the screen. By employing a concept akin to breaking the fourth wall, the actions of cinema-goers directly impact the on-screen protagonist. This cleverly transforms disruptive theatre behaviour into gameplay mechanics, combined with well-designed level layouts. Players thus experience the consequences of such behaviour firsthand, encouraging them to regulate their own conduct during movie screenings.", zh: "他要克服观众带来的干扰，躲开潜伏在银幕上的敌人。游戏借用了类似“打破第四面墙”的概念：影院观众的行为会直接影响银幕上的主角，把不文明的观影行为巧妙地变成玩法，再配合精心设计的关卡布局。玩家由此亲身体会这些行为的后果，从而在观影时约束自己的举止。" },
        role: { en: "Designer, Programmer, Artist. All art assets are sourced from publicly available assets within the Unity Store.", zh: "策划、程序、美术。美术资源全部来自 Unity 商店的公开资源。" },
        tools: 'Unity · C#', time: '2025.01.13 – 2025.06.22',
        goals: { en: "I’m a movie enthusiast who frequently visits theatres to watch theatrical releases or attend film festivals. A significant portion of films takes time to draw me in—throughout the viewing experience, there might only be a handful of moments when the film truly opens its doors and allows me to become fully immersed. Yet during these immersive moments, some similarly engrossed but inconsiderate audience members might talk loudly, kick the seat in front, or raise their phone—illuminating the screen like a flashlight—to take photos. The result? While they achieve their own immersive experience, the viewing enjoyment of those around them—and mine—is significantly diminished. I believe most such viewers are unaware of the consequences of their actions, which is why they behave this way. Therefore, I want to create a game that allows players to experience the harm caused by these uncivilised movie-going behaviours. This would foster a better viewing environment, enabling everyone to enjoy an excellent cinematic experience.", zh: "我是个影迷，经常去影院看院线电影，也参加电影节。很多电影需要时间才能把我带进去，整场下来，也许只有寥寥几个时刻，电影才真正向我敞开大门，让我完全沉浸。可偏偏在这些时刻，有些同样看得入神却不顾别人的观众，会大声说话、踢前排椅背，或者举起手机拍照，把银幕照得像打了手电。结果呢？他们获得了自己的沉浸体验，周围人和我的观影乐趣却大打折扣。我相信这些观众大多并没有意识到自己行为的后果，所以才会这样做。因此我想做一个游戏，让玩家体会这些不文明观影行为造成的伤害，从而营造更好的观影环境，让每个人都能享受一场好电影。" },
        layout: { text: { en: "Since the time-stop mechanic originates from photography, and SafeZones are opaque shelters, players can avoid being captured by time-stopping simply by hiding behind them. SafeZones come in two types: movable Safes and fixed SafeZones. The addition of movable SafeZones aims to enhance the game’s depth and replayability.", zh: "时停机制来自拍照，而安全区是不透光的遮挡物，所以玩家只要躲在后面，就不会被时停定住。安全区分两种：可移动的和固定的。加入可移动安全区，是为了增加游戏的深度和重玩性。" }, images: [{ src: 'assets/behave-l1.webp', cap: { en: "Level 1: Screen shooting", zh: "第一关：拍屏" } }, { src: 'assets/behave-l2.webp', cap: { en: "Level 2: Noise", zh: "第二关：噪音" } }, { src: 'assets/behave-l3.webp', cap: { en: "Level 3: MIX", zh: "第三关：混合" }, wide: true }] },
        flow: { text: { en: "The time pause players encounter every seven seconds during gameplay mirrors the act of spectators taking screenshots on screen. Photography is essentially the act of freezing a moment in time, so the time pause on screen represents the impact of spectators taking screenshots of the characters within the game world. A screen flash accompanies each time pause.", zh: "玩家每七秒会遇到一次时间暂停，对应的是观众对着银幕拍照。拍照本质上就是把某个瞬间定格，所以银幕上的时停，代表观众拍屏对游戏世界里角色的影响。每次时停都伴随一次屏幕闪光。" }, images: [{ src: 'assets/behave-loop.webp', cap: { en: "The time-stop loop", zh: "时停循环" } }] },
        pacing: { terms: [
          [{ en: "Level 1: Screen shooting", zh: "第一关：拍屏" }, { en: "Introduce players to the three game mechanics: TimeStops, SafeZone, and ScreenVibrate. Familiarise players with left/right movement and jumping actions. Learn to evade TimeStops using SafeZone and employ the Jump skill to traverse certain pits.", zh: "向玩家介绍三个机制：时停、安全区和屏幕震动，熟悉左右移动和跳跃。学会用安全区躲避时停，用跳跃越过一些坑。" }],
          [{ en: "Level 2: Noise", zh: "第二关：噪音" }, { en: "The introduction of CinemaManager allows the TimeStops mechanism to be phased out in a logical manner, creating a simpler and safer environment for players to learn the three game mechanics: AudienceNoise, EnemyAttack, and EnemyVision. Learn to click on the audience to transition them from a noisy state to a quiet one.", zh: "影院经理登场，让时停机制顺理成章地暂时退出，在更简单、更安全的环境里学习三个机制：观众噪音、敌人攻击和敌人视野。学会点击观众，让他们从吵闹变安静。" }],
          [{ en: "Level 3: MIX", zh: "第三关：混合" }, { en: "Through narrative exposition, CinemaManager departs the auditorium, reintroducing the TimeStops mechanism into the game in a more rational manner. By integrating the three core mechanics—TimeStops, SafeZone, and AudienceNoise—the game’s difficulty is heightened. Players must simultaneously contend with the challenges posed by TimeStops and AudienceNoise.", zh: "剧情里影院经理离开放映厅，时停机制自然地回到游戏中。时停、安全区、观众噪音三个核心机制合在一起，难度随之提高，玩家要同时应对时停和观众噪音。" }] ] },
        combat: { terms: [
          [{ en: "AudienceNoise", zh: "观众噪音" }, { en: "Since the player character must evade enemy surveillance during their adventure, the game mechanics dictate that enemies on screen can hear noise from the audience. When noise exceeds four viewers, enemies detect the player and launch attacks. By design, a random audience member in the theatre will start making noise every 3 seconds. Players must click on that viewer with the mouse to silence them.", zh: "主角在冒险中要躲避敌人的监视，所以银幕上的敌人能听到观众的噪音。吵闹的观众超过四人，敌人就会发现玩家并发起攻击。每 3 秒会有一名随机观众开始吵闹，玩家要用鼠标点击他，让他安静下来。" }],
          [{ en: "EnemyVision", zh: "敌人视野" }, { en: "Enemy vision is visualised. If the protagonist enters an enemy’s field of vision, the enemy will enter an attack state and hurl stones at the protagonist. Visualising enemy vision allows for controlling the game’s pacing and creating a tense atmosphere.", zh: "敌人的视野是可见的。主角一旦进入视野，敌人就会进入攻击状态，向主角扔石头。把敌人视野可视化，可以控制游戏节奏，营造紧张的氛围。" }],
          [{ en: "ScreenVibrate", zh: "屏幕震动" }, { en: "Every five seconds, the screen vibrates once, symbolising the behaviour of some moviegoers who kick the seats in front of them. This serves as a reminder that disruptive behaviour in theatres doesn’t just affect the characters on screen—it also impacts the environment.", zh: "每五秒屏幕震动一次，象征有些观众踢前排椅背。它提醒玩家：影院里的不文明行为影响的不只是银幕上的角色，也影响整个环境。" }] ], images: [{ src: 'assets/behave-noise.webp', cap: { en: "The audience-noise loop", zh: "观众噪音循环" } }] },
        environment: { en: "Behave! tells the story of the film’s protagonist overcoming disruptive behaviour from theatre audiences and evading enemy surveillance to ultimately succeed in their adventure. The game demonstrates three types of disruptive movie-watching behaviour—screen shooting, kicking seats, and loud talking—and how they interfere with the protagonist’s experience. This allows players to feel the harm caused by such actions, thereby encouraging them to regulate their own behaviour in theatres.", zh: "Behave! 讲的是电影主角克服影院观众的不文明行为、躲开敌人监视，最终完成冒险的故事。游戏展示了三种不文明观影行为：拍屏、踢椅背、大声说话，以及它们如何干扰主角。玩家由此感受到这些行为造成的伤害，从而约束自己在影院里的举止。" },
        iterations: { en: "Conduct self-testing and invite friends to play, then iterate improvements based on the discrepancy between their actual experience and the intended experience. (Added audience cheer animations and adjusted the placement of SafeZone and MovableSafeZone.)", zh: "先自测，再请朋友试玩，根据实际体验和预期体验之间的差距迭代。（加入观众欢呼的动画，调整了固定安全区和可移动安全区的位置。）" },
        final: { image: 'assets/behave-screen.webp' }
      }
    },
    {
      id: 'shadow-hop', title: 'SHADOW HOP', name: { en: 'Shadow Hop', zh: 'Shadow Hop' },
      kind: { en: 'Solo game, Duke GAMEDSGN 530', zh: '个人游戏 · Duke GAMEDSGN 530 课程项目' }, tools: 'Playdate · Lua · Playdate SDK', when: { en: 'About one month', zh: '约一个月' },
      line: { en: 'You are a shadow spirit that can only exist in darkness. The Playdate crank turns the sun, and shadows become paths.', zh: '玩家是只能活在黑暗里的影子精灵。Playdate 的摇杆转动太阳，影子变成路。' },
      image: 'assets/sketch-shadow.webp', caption: { en: 'Placeholder sketch', zh: '占位草图' }, placeholder: true,
      sections: {
        overview: { en: 'A 1-bit top-down game. You are just a pair of eyes, hopping from shadow to shadow. Inspired by SCHiM.', zh: '一款 1-bit 俯视角游戏。玩家只有一双眼睛，在影子之间跳跃前进。灵感来自 SCHiM。' },
        role: { en: 'Solo project.', zh: '独立完成。' }, tools: 'Playdate · Lua · Playdate SDK', time: { en: 'About one month.', zh: '约一个月。' },
        goals: { en: 'The crank controls the sun angle, turning shadows into crossable paths.', zh: '用摇杆控制太阳角度，把影子“转”成能通过的路。' },
        flow: { image: 'assets/sketch-shadow.webp' },
        iterations: { en: 'Prototyped and playtested several variants, then shipped the one where the player rides the moving shadow.', zh: '做了多个变体原型并测试，最终选定“玩家随移动的影子一起移动”的版本。' }
      }
    },
    {
      id: 'tommy', title: 'TOMMY', name: { en: 'Tommy', zh: 'Tommy' },
      kind: { en: 'Solo 2D narrative game', zh: '个人 2D 叙事游戏' }, tools: 'Unity · C#', when: '2025.07 – 2025.10',
      line: { en: "Tommy is a 2D narrative-driven game. Through his magical Walkman, Tommy plays different music to guide people in confronting their inner selves, awakening dormant memories.", zh: "Tommy 是一款 2D 叙事游戏。Tommy 用他那台有魔力的随身听播放不同的音乐，引导人们直面内心，唤醒沉睡的记忆。" },
      video: { url: 'https://www.youtube.com/watch?v=b4Kmw7jzm2I', where: 'YouTube' },
      image: 'assets/tommy-shop.webp', caption: { en: 'Game art: the cassette shop', zh: '游戏美术：磁带店' }, hide: ['blockout', 'combat', 'layout'], rename: { goals: { en: "Why this game", zh: "为什么做这个游戏" }, flow: { en: "Core gameplay mechanics", zh: "核心玩法" }, pacing: { en: "Level design", zh: "关卡设计" }, environment: { en: "Narrative design", zh: "叙事设计" } },
      sections: {
        overview: { en: "Players take on the role of Tommy, a mute owner of a cassette store, helping people overcome pain, make choices, and rediscover their true selves. In the process of healing others time and again, Tommy ultimately achieves his own redemption.", zh: "玩家扮演 Tommy，一家磁带店不会说话的店主，帮助人们走出痛苦、做出选择、重新找到真正的自己。在一次次治愈别人的过程中，Tommy 最终也完成了自己的救赎。" },
        role: { en: "Designer, Programmer, Artist. All art assets are sourced from publicly available assets in the Unity Store or generated by AI.", zh: "策划、程序、美术。美术资源来自 Unity 商店的公开资源，或由 AI 生成。" },
        tools: 'Unity · C#', time: '2025.07 – 2025.10',
        goals: { paras: [
          { en: "As a child, I read a fairy tale where the protagonist healed illnesses and wounds with music. At the time, it seemed unbelievable, but now, the more I listen, the more I feel it holds truth. Different seasons, times of day, and moods all correspond to distinct melodies. They help me regulate my emotions and rediscover calm.", zh: "小时候读过一个童话，主角用音乐治好疾病和伤口。那时觉得不可思议，可现在听得越多，越觉得它有道理。不同的季节、时刻和心情，都有对应的旋律。它们帮我调节情绪，重新找回平静。" },
          { en: "I’ve always wanted to incorporate my favorite songs into my own games for others to experience. So I decided to create a game that amplifies music’s power—one where it visibly influences people’s emotions and even aids in memory recovery. At this point, the game still needed a protagonist. Why not draw one from the concept albums I’d listened to? And so, the game’s protagonist Tommy was born—taken from the title character of The Who’s 1969 concept album Tommy.", zh: "我一直想把自己喜欢的歌放进自己的游戏里，让别人也能体会。于是我决定做一个放大音乐力量的游戏：在这里，音乐能明显影响人的情绪，甚至帮人找回记忆。这时游戏还缺一个主角，为什么不从我听过的概念专辑里找一个呢？于是主角 Tommy 诞生了，他取自 The Who 1969 年的概念专辑《Tommy》的同名主人公。" } ] },
        flow: { terms: [
          [{ en: "Magical Walkman", zh: "有魔力的随身听" }, { en: "The emotions conveyed by the music played through this Walkman are amplified. For instance, if a sad person hears joyful music emanating from the magical Walkman, their sorrow will swiftly turn to joy.", zh: "用这台随身听播放音乐，音乐传达的情绪会被放大。比如一个悲伤的人听到它放出欢快的音乐，悲伤很快就会变成喜悦。" }],
          [{ en: "Composite tape", zh: "合成磁带" }, { en: "Combining two music tapes representing distinct emotions creates a new tape that fuses the sentiments of both. For example, merging a tape expressing sadness with one conveying tranquillity results in a tape expressing a sense of release.", zh: "把两盘代表不同情绪的磁带合在一起，会得到一盘融合两种情绪的新磁带。比如悲伤加上宁静，会变成一盘表达释然的磁带。" }] ], images: [{ src: 'assets/tommy-loop.webp', cap: { en: "The core loop", zh: "核心循环" } }] },
        pacing: { terms: [
          [{ en: "Level 1: Tommy", zh: "第一关：Tommy" }, { en: "Let players experience the power of music played through the Walkman and learn how to use it to play music. This also sets the stage for Ian to find Tommy’s tape shop and repair the tape in the third level.", zh: "让玩家感受随身听播放音乐的力量，学会用它放歌。同时为第三关埋下伏笔：Ian 会找到 Tommy 的磁带店，把磁带修好。" }],
          [{ en: "Level 2: Jimmy Page", zh: "第二关：Jimmy Page" }, { en: "Players must interpret the NPC’s current emotional state through their dialogue. By referencing the tape’s description of the emotions it contains, players should select and play the appropriate tape to soothe the NPC’s feelings and help them overcome their predicament.", zh: "玩家要从对话里读出 NPC 当下的情绪，再参考磁带上对情绪的描述，选出合适的磁带播放，安抚 NPC 的心情，帮他走出困境。" }],
          [{ en: "Level 3: Ian Curtis", zh: "第三关：Ian Curtis" }, { en: "When unable to locate a tape containing the desired emotion, players must synthesize two music tapes representing distinct emotions to generate a new tape that blends the sentiments of both.", zh: "找不到想要的情绪时，玩家要把两盘代表不同情绪的磁带合成，得到一盘融合两种情绪的新磁带。" }] ] },
        environment: { en: "Tommy tells a story of healing through music. The protagonist, Tommy, was once deaf, mute, and blind. After a DJ cured his eyesight and hearing with a magical Walkman, he still couldn’t speak, communicating with the world solely through music. Using cassette tapes, he helps different people overcome grief and confusion: miner Page finds solace in music for his friend’s death and regains the courage to live; band singer Ian rediscovers his memories through melodies. Ultimately, music heals Tommy once more, allowing him to speak again. He continues his journey, healing the world through music.", zh: "Tommy 讲的是一个用音乐治愈的故事。主角 Tommy 曾经又聋又哑又盲。一位 DJ 用有魔力的随身听治好了他的眼睛和耳朵，但他仍然不能说话，只能用音乐和世界交流。他用磁带帮助不同的人走出悲伤和迷茫：矿工 Page 在音乐里为好友的离世找到慰藉，重新有了生活的勇气；乐队主唱 Ian 在旋律中找回记忆。最后，音乐再一次治愈了 Tommy，让他重新开口说话。他继续上路，用音乐治愈世界。" },
        iterations: { en: "Conduct testing and revise the game script: four protagonists became three, and the identity of the second level protagonist changed from band member to miner.", zh: "测试之后修改剧本：主角从四位减到三位，第二关主角的身份由乐队成员改为矿工。" },
        final: { image: 'assets/tommy-end.webp' }
      }
    },
    {
      id: 'shoemaker', title: 'SHOEMAKER', name: { en: 'Shoemaker', zh: 'Shoemaker' },
      kind: { en: 'Competitive multiplayer board game', zh: '多人竞技桌游' }, tools: { en: 'Board game', zh: '桌游' }, when: '2025.10 – 2025.11',
      line: { en: "In Shoemaker you step into the role of a visionary shoe designer. You will combine the raw materials at your disposal to design and craft unique shoes, turning rough components into stylish, eye-catching shoes.", zh: "在 Shoemaker 里，你是一位有远见的鞋履设计师，把手头的原材料组合起来，设计并制作独一无二的鞋子，把粗糙的部件变成时髦、抢眼的鞋。" },
      image: 'assets/shoemaker-cover.webp', caption: { en: 'Cover art', zh: '封面' }, hide: ['video', 'combat', 'environment', 'tools'], rename: { goals: { en: "Why this game", zh: "为什么做这个游戏" }, flow: { en: "Core gameplay mechanics", zh: "核心玩法" }, pacing: { en: "Scoring and cards", zh: "计分与卡牌" }, layout: { en: 'Table layout', zh: '桌面布局' }, blockout: { en: 'Paper prototype', zh: '纸面原型' } },
      sections: {
        overview: { paras: [
          { en: "Earning score for crafting a pair of shoes. The player with the highest final score wins.", zh: "做出一双鞋就能得分，最终得分最高的玩家获胜。" },
          { en: "The overall structure of running shoes can be broadly divided into three parts: Upper, Insole, and Sole. Most shoes also incorporate additional components such as carbon plates, torsion bars, heel counters, and support plates. To keep the shoe design sufficiently streamlined, the game treats the common elements found in nearly every shoe—Upper, Insole, and Sole—as Raw Material Cards. Components like carbon plates and torsion bars, which are not present in every shoe, are instead designed as Special Material Cards.", zh: "跑鞋的结构大体分为三部分：鞋面、中底和大底，多数鞋还会加上碳板、抗扭片、后跟杯、支撑片这类部件。为了让设计足够精简，游戏把几乎每双鞋都有的鞋面、中底、大底做成原材料卡；碳板、抗扭片这类并非每双鞋都有的，则做成特殊材料卡。" } ] },
        role: { en: "Designer, Artist. All art assets for this board game are AI-generated.", zh: "策划、美术。这款桌游的美术资源全部由 AI 生成。" }, time: '2025.10.01 – 2025.11.12',
        goals: { paras: [
          { en: "I’ve loved shoes since I was a kid. Back in elementary school, watching older students sprint across the court in their colorful basketball sneakers made me think they looked incredibly cool. By middle school, I started binge-watching online reviews of all kinds of shoes—basketball sneakers, badminton shoes, running shoes. The sleek lines, bold color schemes, and ultra-light designs of running shoes especially captivated me. Later, long-distance running became a mandatory part of exams, giving me more chances to try different running shoes and deepening my fascination with them.", zh: "我从小就喜欢鞋。小学时看高年级学生穿着五颜六色的篮球鞋在球场上飞奔，觉得帅极了。到了初中，我开始在网上狂看各种鞋的测评：篮球鞋、羽毛球鞋、跑鞋。跑鞋流畅的线条、大胆的配色和极轻的设计尤其吸引我。后来长跑成了考试必考项目，我有了更多机会尝试不同的跑鞋，也越来越着迷。" },
          { en: "As my knowledge grew, I no longer satisfied myself with superficial review videos. Instead, I actively sought out more professional, in-depth reviews and educational content. Gradually, I discovered the fascinating world of running shoe design and manufacturing. After learning about these processes, I found myself instinctively examining every new pair of running shoes from a structural and craftsmanship perspective, gaining a deeper understanding of the reasoning behind their designs.", zh: "懂得多了以后，我不再满足于浅显的测评视频，开始主动去找更专业、更深入的测评和科普内容，慢慢发现了跑鞋设计与制造这个迷人的世界。了解这些工艺之后，每看到一双新跑鞋，我都会下意识地从结构和做工的角度去观察，更理解设计背后的道理。" },
          { en: "During this journey, a quiet thought began to take root in my mind: wouldn’t it be great to design a pair of shoes myself? Taking this idea further, I wondered—why not create a board game centered around shoemaking? This way, more people could learn about the journey from design to production, understand the components that make up shoes, and experience the joy and sense of accomplishment that comes with designing one pair of shoes through gameplay.", zh: "这一路上，一个念头悄悄在我心里扎了根：要是能自己设计一双鞋该多好？再往下想：为什么不做一款以制鞋为主题的桌游呢？这样，更多人就能了解一双鞋从设计到生产的过程，认识鞋子的组成部分，并在游戏里体会亲手设计一双鞋的快乐和成就感。" } ] },
        layout: { image: 'assets/shoemaker-table.webp' },
        flow: { text: { en: "The game consists of three phases.", zh: "游戏分为三个阶段。" }, terms: [
          [{ en: "Design Phase: card drafting", zh: "设计阶段：轮抽选卡" }, { en: "All players start with a set number of cards. Each round, simultaneously select 1 card from your hand, place it face down in front of you, then pass the remaining cards clockwise to the next player. The process of building one’s deck through Drafting is inherently enjoyable. This experience of constructing something from scratch and making trade-offs closely mirrors the process of “designing a pair of shoes,” perfectly aligning with the game’s core theme.", zh: "所有玩家以固定数量的手牌开始。每一轮，大家同时从手牌里选 1 张，正面朝下放在自己面前，再把剩下的牌顺时针传给下一位。通过轮抽组建牌组本身就很有乐趣。从零开始搭建、不断取舍的体验，很接近“设计一双鞋”的过程，和游戏的核心主题完全契合。" }],
          [{ en: "Processing Phase: factories", zh: "加工阶段：工厂" }, { en: "In reality, a factory typically processes only specific parts of a shoe. To reflect this, the Processing Phase is designed such that each factory can process only one specific shoe part. The exact part is not predetermined but is decided by the first card drawn into that factory. When either the Commercial Score or Artistic Score on a factory card exceeds 12 points, that factory immediately resolves and is cleared, returning to its initial state.", zh: "现实里，一家工厂通常只加工鞋子的某个部分。为了体现这一点，加工阶段的每座工厂只能加工一种部件。具体是哪一种并不预先规定，而是由放进工厂的第一张牌决定。工厂的商业分或艺术分超过 12 分时，立刻结算并清空，回到初始状态。" }],
          [{ en: "Shoemaking Phase: scoring", zh: "制鞋阶段：计分" }, { en: "Upon completing each pair of shoes, players earn 1 Grey Score, encouraging gameplay goals centered around “crafting one or more complete pairs of shoes.”", zh: "每完成一双鞋，玩家获得 1 点灰色分，鼓励大家以“做出一双或多双完整的鞋”为目标。" }] ], image: 'assets/shoemaker-factory.webp' },
        pacing: { paras: [
          { en: "The scoring system is designed to reward players who maintain a good balance between Artistic Score and Commercial Score. The design grants a multiplier bonus only to players with a smaller difference between their Artistic Score and Commercial Score. Ultimately, players’ total scores are compared, and the highest final score wins.", zh: "计分系统奖励那些在艺术分和商业分之间保持平衡的玩家：两项分数差距越小，倍率越高。最后比较总分，最高者获胜。" },
          { en: "The materials and craftsmanship used in a shoe’s upper essentially determine its overall positioning in terms of commercial viability and artistic merit. This is akin to cinema: arthouse films rarely achieve the box office success of commercial blockbusters, while commercial films typically fall short of the artistic heights reached by arthouse cinema. Consequently, Raw Material Cards will never feature cards with exceptionally high scores in both Commercial and Artistic categories. The sum of these two scores will always equal 6, reflecting this inherent trade-off.", zh: "鞋面的材料和工艺，基本决定了一双鞋在商业和艺术上的定位。这很像电影：艺术片很少有商业大片的票房，商业片通常也达不到艺术片的高度。所以原材料卡里不会出现两项分数都特别高的牌，两项之和固定为 6，体现这种天然的取舍。" } ], images: [{ src: 'assets/shoemaker-upper.webp' }, { src: 'assets/shoemaker-mesh.webp' }] },
        blockout: { text: { en: "Jot down key card details on scrap paper and run initial playtests with friends.", zh: "先把卡牌的关键信息写在废纸上，和朋友做最初的试玩。" }, images: [{ src: 'assets/shoemaker-paper.webp' }, { src: 'assets/shoemaker-notes.webp' }] },
        iterations: { text: { en: "A total of 4 tests were conducted (2 three-player games, 1 four-player game, and 1 five-player game). Below are excerpts from the records of two tests that led to key rule changes.", zh: "一共做了 4 次测试（2 局三人、1 局四人、1 局五人）。下面是其中两次的记录，它们带来了关键的规则改动。" }, terms: [
          [{ en: "Playtest 1", zh: "第 1 次试玩" }, { en: "The factory clearance score is set too high at 20 points. Clearing a factory typically requires playing nearly half of one’s hand, leaving the other two factories idle for extended periods and preventing the intended Processing Phase strategy from developing. Solution: Lower the factory clearance score to 12 points.", zh: "工厂的清空分定在 20 分，太高了。清空一座工厂通常要打掉近半手牌，另外两座长期闲置，加工阶段预想的策略发展不起来。解决办法：把清空分降到 12 分。" }],
          [{ en: "Playtest 3", zh: "第 3 次试玩" }, { en: "To assemble a complete sole, you need 1 Sole-grain + 1 Sole-material. However, there are only two types of Sole-grain, with 3 tiles of each type (6 tiles total). This limited supply often prevents some players from completing a full pair of shoes during the Shoemaking phase. Solution: Increase the number of Sole-grain to 6 per type.", zh: "拼出一个完整的大底，需要 1 张大底纹路 + 1 张大底材料。但大底纹路只有两种，每种 3 张，一共 6 张。数量不够，常常有玩家在制鞋阶段凑不出一双完整的鞋。解决办法：每种大底纹路加到 6 张。" }] ] },
        final: { image: 'assets/shoemaker-cards.webp' }
      }
    },
    {
      id: 'redemption', title: 'REDEMPTION', name: { en: "Redemption", zh: "《救赎》" },
      kind: { en: "Practice project", zh: "练习作品" }, tools: { en: "Game level design / Gameplay design", zh: "关卡设计 / 玩法设计" }, when: null,
      line: { en: "A 2.5D escape room puzzle game.", zh: "一款 2.5D 密室解谜游戏。" },
      image: 'assets/redemption.webp', focus: '0% 50%', caption: { en: "Title screen", zh: "标题画面" }, hide: ['goals', 'layout', 'flow', 'pacing', 'blockout', 'combat', 'environment', 'iterations', 'challenges', 'final', 'reflection'],
      sections: { role: { en: "Game level design / Gameplay design.", zh: "关卡设计 / 玩法设计。" } }
    },
    {
      id: 'chat-bubble', title: 'BATTLE! CHAT BUBBLE', name: 'Battle! Chat Bubble',
      kind: { en: "Practice project", zh: "练习作品" }, tools: { en: "Game level design / Gameplay design", zh: "关卡设计 / 玩法设计" }, when: null,
      line: { en: "A 2D platform dodge game. Most levels were designed around the game’s core mechanics.", zh: "一款 2D 平台躲避游戏，大部分关卡围绕游戏的核心机制设计。" },
      image: 'assets/chat-bubble.webp', focus: '0% 50%', caption: { en: "Title screen", zh: "标题画面" }, hide: ['goals', 'layout', 'flow', 'pacing', 'blockout', 'combat', 'environment', 'iterations', 'challenges', 'final', 'reflection'],
      sections: { role: { list: [
          { en: "Participate in the initial brainstorming sessions for game design, engage in divergent thinking based on the official theme, select references, and ultimately determine the core gameplay mechanics and general flow of the game.", zh: "参与前期的头脑风暴，根据官方主题发散思考、挑选参考，最终确定核心玩法机制和游戏的大致流程。" },
          { en: "Most levels were designed around the game’s core mechanics. By introducing new mechanics and varying the gameplay pace, we addressed the issue of repetitive progression and enhanced the game’s overall appeal.", zh: "大部分关卡围绕核心机制设计。通过引入新机制、变化游戏节奏，解决了流程重复的问题，提升了整体吸引力。" },
          { en: "Collaborate with another planner to draft the project proposal, and provide the programming, art, and sound teams with a detailed list of requirements based on the proposal to ensure the project’s successful completion.", zh: "和另一位策划合作撰写策划案，并据此给程序、美术、音效整理详细的需求清单，保证项目顺利完成。" },
          { en: "Assist the copywriter in crafting in-game text to ensure it aligns with the level’s theme.", zh: "协助文案撰写游戏内的文字，让它贴合关卡的主题。" } ] } }
    }
  ],

  // The project page template: every project shows these, in this order
  sections: [
    ['overview', { en: 'Overview', zh: '概述' }], ['role', { en: 'My responsibilities', zh: '我的职责' }], ['tools', { en: 'Engine & tools', zh: '引擎与工具' }], ['time', { en: 'Development time', zh: '开发周期' }],
    ['video', { en: 'Gameplay video', zh: '演示视频' }], ['goals', { en: 'Level design goals', zh: '关卡设计目标' }], ['layout', { en: 'Level layout', zh: '关卡布局' }], ['flow', { en: 'Player flow', zh: '玩家动线' }],
    ['pacing', { en: 'Pacing & tension graph', zh: '节奏与张力曲线' }], ['blockout', { en: 'Blockout', zh: '白盒' }], ['combat', { en: 'Combat design', zh: '战斗设计' }], ['environment', { en: 'Environmental storytelling', zh: '环境叙事' }],
    ['iterations', { en: 'Iterations', zh: '迭代过程' }], ['challenges', { en: 'Challenges & solutions', zh: '难点与解决' }], ['final', { en: 'Final result', zh: '最终效果' }], ['reflection', { en: 'Reflection', zh: '复盘' }]
  ],

  about: {
    title: 'ABOUT ME',
    // under the heading: the name, in the language of the page only
    name: { en: 'Tianyu Chen', zh: '陈天雨' },
    // a number is a row of the résumé below (0 and 2 = the two universities, 1 = internship); a list is a row of its own
    history: [
      { name: { en: 'Education', zh: '教育经历' }, rows: [0, 2] },
      { name: { en: 'Internship', zh: '实习经历' }, rows: [1] },
      { name: { en: 'Looking for', zh: '意向岗位' }, rows: [['2027.04 – 08', { en: 'Level Designer', zh: '关卡策划' }, { en: 'In China. An internship from April to August 2027, ideally one with a return offer.', zh: '国内的关卡策划岗位。可在 2027 年 4 月至 8 月实习，倾向可转正的暑期实习。' }]] }
    ],
    pre: 'Parts of me',      // stands before the three words in the box
    /* Three separate wheels, one on screen at a time. Order = order on the wheel; add or remove lines freely, every list can be any length.
       One line per work, for example
         { cover: 'assets/covers/yi-yi.jpg', name: { en: 'Yi Yi', zh: '一一' }, by: 'Edward Yang', year: '2000', note: 'why it is here (optional)' }
       Cover sizes: games 16:9 lying (1600 x 900), films 2:3 standing (1000 x 1500), music square (1200 x 1200).
       A poster that is not 2:3 keeps its own shape: add ratio: width / height.
       An empty line { } shows a stand-in cover and the words in "blank". */
    lists: [
      { id: 'games', shape: 'wide', name: { en: 'Games', zh: '游戏' }, blank: { name: { en: 'Game title', zh: '游戏名' }, by: { en: 'Studio, year', zh: '开发商，年份' } }, items: [
        { cover: 'assets/covers/the-last-of-us-part-1.webp', name: { en: 'The Last of Us Part I', zh: '最后生还者 第一部' }, by: { en: 'Naughty Dog', zh: '顽皮狗' }, year: '2022' },
        { cover: 'assets/covers/death-stranding.webp', name: { en: 'Death Stranding', zh: '死亡搁浅' }, by: { en: 'Kojima Productions', zh: '小岛工作室' }, year: '2019' },
        { cover: 'assets/covers/god-of-war.webp', name: { en: 'God of War', zh: '战神' }, by: { en: 'Santa Monica Studio', zh: '圣莫尼卡工作室' }, year: '2018' },
        { cover: 'assets/covers/resident-evil-4.webp', name: { en: 'Resident Evil 4', zh: '生化危机 4' }, by: { en: 'Capcom', zh: '卡普空' }, year: '2023' },
        { cover: 'assets/covers/expedition-33.webp', name: { en: 'Clair Obscur: Expedition 33', zh: '光与影：33\u00a0号远征队' }, by: 'Sandfall Interactive', year: '2025' },
        { cover: 'assets/covers/007-first-light.webp', name: { en: '007 First Light', zh: '007 初露锋芒' }, by: 'IO Interactive', year: '2026' },
        { cover: 'assets/covers/death-stranding-2.webp', name: { en: 'Death Stranding\u00a02: On the Beach', zh: '死亡搁浅\u00a02：冥滩之上' }, by: { en: 'Kojima Productions', zh: '小岛工作室' }, year: '2025' },
        { cover: 'assets/covers/cyberpunk-2077.webp', name: { en: 'Cyberpunk 2077', zh: '赛博朋克 2077' }, by: 'CD PROJEKT RED', year: '2020' },
        { cover: 'assets/covers/limbo.webp', name: { en: 'LIMBO', zh: '地狱边境' }, by: 'Playdead', year: '2010' },
        { cover: 'assets/covers/animal-well.webp', name: { en: 'ANIMAL WELL', zh: '动物井' }, by: 'Billy Basso', year: '2024' },
        { cover: 'assets/covers/black-myth-wukong.webp', name: { en: 'Black Myth: Wukong', zh: '黑神话：悟空' }, by: { en: 'Game Science', zh: '游戏科学' }, year: '2024' },
        { cover: 'assets/covers/zelda-breath-of-the-wild.webp', name: { en: 'The Legend of Zelda: Breath of the Wild', zh: '塞尔达传说：旷野之息' }, by: { en: 'Nintendo', zh: '任天堂' }, year: '2017' },
        { cover: 'assets/covers/titanfall-2.webp', name: { en: 'Titanfall 2', zh: '泰坦陨落 2' }, by: { en: 'Respawn Entertainment', zh: '重生娱乐' }, year: '2016' }
      ] },
      { id: 'films', shape: 'poster', projector: true, name: { en: 'Films', zh: '电影' }, blank: { name: { en: 'Film title', zh: '电影名' }, by: { en: 'Director, year', zh: '导演，年份' } }, items: [
        { cover: 'assets/covers/a-clockwork-orange.webp', name: { en: 'A Clockwork Orange', zh: '发条橙' }, by: { en: 'Stanley Kubrick', zh: '斯坦利·库布里克' }, year: '1971' },
        { cover: 'assets/covers/there-will-be-blood.webp', name: { en: 'There Will Be\u00a0Blood', zh: '血色将至' }, by: { en: 'Paul Thomas Anderson', zh: '保罗·托马斯·安德森' }, year: '2007' },
        { cover: 'assets/covers/monster.webp', name: { en: 'Monster', zh: '怪物' }, by: { en: 'Hirokazu Kore-eda', zh: '是枝裕和' }, year: '2023', ratio: 0.750 },
        { cover: 'assets/covers/terrorizers.webp', name: { en: 'The Terrorizers', zh: '恐怖分子' }, by: { en: 'Edward Yang', zh: '杨德昌' }, year: '1986', ratio: 0.705 },
        { cover: 'assets/covers/drive-my-car.webp', name: { en: 'Drive My Car', zh: '驾驶我的车' }, by: { en: 'Ryusuke Hamaguchi', zh: '滨口龙介' }, year: '2021' },
        { cover: 'assets/covers/requiem-for-a-dream.webp', name: { en: 'Requiem for a\u00a0Dream', zh: '梦之安魂曲' }, by: { en: 'Darren Aronofsky', zh: '达伦·阿伦诺夫斯基' }, year: '2000' },
        { cover: 'assets/covers/hidden-man.webp', name: { en: 'Hidden Man', zh: '邪不压正' }, by: { en: 'Jiang Wen', zh: '姜文' }, year: '2018' },
        { cover: 'assets/covers/hana-bi.webp', name: { en: 'Hana-bi', zh: '花火' }, by: { en: 'Takeshi Kitano', zh: '北野武' }, year: '1997' },
        { cover: 'assets/covers/the-handmaiden.webp', name: { en: 'The Handmaiden', zh: '小姐' }, by: { en: 'Park Chan-wook', zh: '朴赞郁' }, year: '2016' },
        { cover: 'assets/covers/ran.webp', name: { en: 'Ran', zh: '乱' }, by: { en: 'Akira Kurosawa', zh: '黑泽明' }, year: '1985' },
        { cover: 'assets/covers/a-touch-of-sin.webp', name: { en: 'A\u00a0Touch of\u00a0Sin', zh: '天注定' }, by: { en: 'Jia Zhangke', zh: '贾樟柯' }, year: '2013' },
        { cover: 'assets/covers/sicario.webp', name: { en: 'Sicario', zh: '边境杀手' }, by: { en: 'Denis Villeneuve', zh: '丹尼斯·维伦纽瓦' }, year: '2015' },
        { cover: 'assets/covers/fight-club.webp', name: { en: 'Fight Club', zh: '搏击俱乐部' }, by: { en: 'David Fincher', zh: '大卫·芬奇' }, year: '1999' },
        { cover: 'assets/covers/devils-on-the-doorstep.webp', name: { en: 'Devils on the Doorstep', zh: '鬼子来了' }, by: { en: 'Jiang Wen', zh: '姜文' }, year: '2000' },
        { cover: 'assets/covers/oldboy.webp', name: { en: 'Oldboy', zh: '老男孩' }, by: { en: 'Park Chan-wook', zh: '朴赞郁' }, year: '2003' },
        { cover: 'assets/covers/mountains-may-depart.webp', name: { en: 'Mountains May Depart', zh: '山河故人' }, by: { en: 'Jia Zhangke', zh: '贾樟柯' }, year: '2015' },
        { cover: 'assets/covers/the-social-network.webp', name: { en: 'The Social Network', zh: '社交网络' }, by: { en: 'David Fincher', zh: '大卫·芬奇' }, year: '2010' },
        { cover: 'assets/covers/in-the-heat-of-the-sun.webp', name: { en: 'In the Heat of\u00a0the\u00a0Sun', zh: '阳光灿烂的日子' }, by: { en: 'Jiang Wen', zh: '姜文' }, year: '1994' },
        { cover: 'assets/covers/the-grandmaster.webp', name: { en: 'The Grandmaster', zh: '一代宗师' }, by: { en: 'Wong Kar-wai', zh: '王家卫' }, year: '2013' },
        { cover: 'assets/covers/farewell-my-concubine.webp', name: { en: 'Farewell My Concubine', zh: '霸王别姬' }, by: { en: 'Chen Kaige', zh: '陈凯歌' }, year: '1993', ratio: 0.699 },
        { cover: 'assets/covers/hateful-eight.webp', name: { en: 'The Hateful Eight', zh: '八恶人' }, by: { en: 'Quentin Tarantino', zh: '昆汀·塔伦蒂诺' }, year: '2015' }
      ] },
      { id: 'music', shape: 'square', name: { en: 'Music', zh: '音乐' }, blank: { name: { en: 'Album title', zh: '专辑名' }, by: { en: 'Artist, year', zh: '音乐人，年份' } }, items: [
        { cover: 'assets/covers/abbey-road.webp', name: 'Abbey Road', by: 'The Beatles', year: '1969' },
        { cover: 'assets/covers/the-life-of-pablo.webp', name: 'The Life of\u00a0Pablo', by: 'Kanye West', year: '2016' },
        { cover: 'assets/covers/chopin-zimerman.webp', name: { en: 'Chopin: 4\u00a0Ballades', zh: '肖邦：四首叙事曲' }, by: { en: 'Krystian Zimerman', zh: '齐默尔曼' }, year: '1988' },
        { cover: 'assets/covers/all-things-must-pass.webp', name: 'All Things Must Pass', by: 'George Harrison', year: '1970' },
        { cover: 'assets/covers/american-football.webp', name: 'American Football', by: 'American Football', year: '1999' },
        { cover: 'assets/covers/funeral.webp', name: 'Funeral', by: 'Arcade Fire', year: '2004' },
        { cover: 'assets/covers/modal-soul.webp', name: 'Modal Soul', by: 'Nujabes', year: '2005' },
        { cover: 'assets/covers/brahms-mutter-karajan.webp', name: { en: 'Brahms: Violin & Double Concertos', zh: '勃拉姆斯：小提琴协奏曲、二重协奏曲' }, by: { en: 'Mutter, Meneses, Karajan', zh: '穆特、梅内塞斯、卡拉扬' }, year: '1983' },
        { cover: 'assets/covers/in-the-aeroplane-over-the-sea.webp', name: 'In the Aeroplane Over the\u00a0Sea', by: 'Neutral Milk Hotel', year: '1998' },
        { cover: 'assets/covers/kid-a.webp', name: 'Kid\u00a0A', by: 'Radiohead', year: '2000' },
        { cover: 'assets/covers/igor.webp', name: 'IGOR', by: 'Tyler, The Creator', year: '2019' },
        { cover: 'assets/covers/unknown-pleasures.webp', name: 'Unknown Pleasures', by: 'Joy Division', year: '1979' },
        { cover: 'assets/covers/led-zeppelin-iv.webp', name: 'Led Zeppelin\u00a0IV', by: 'Led Zeppelin', year: '1971' },
        { cover: 'assets/covers/ok-computer.webp', name: 'OK\u00a0Computer', by: 'Radiohead', year: '1997' },
        { cover: 'assets/covers/lo-ta-yu-home-3.webp', name: { en: 'Home\u00a0III', zh: '家\u00a0III' }, by: { en: 'Lo Ta-yu', zh: '罗大佑' }, year: '2017' },
        { cover: 'assets/covers/wish-you-were-here.webp', name: 'Wish You Were Here', by: 'Pink Floyd', year: '1975' },
        { cover: 'assets/covers/lo-ta-yu-comrade-lover.webp', name: { en: 'Comrade Lover', zh: '爱人同志' }, by: { en: 'Lo Ta-yu', zh: '罗大佑' }, year: '1988' },
        { cover: 'assets/covers/faye-wong-sing-and-play.webp', name: { en: 'Sing and Play', zh: '唱游' }, by: { en: 'Faye Wong', zh: '王菲' }, year: '1998' },
        { cover: 'assets/covers/cui-jian-show-you-colour.webp', name: { en: 'Show You Colour', zh: '给你一点颜色' }, by: { en: 'Cui Jian', zh: '崔健' }, year: '2005' },
        { cover: 'assets/covers/cui-jian-balls-under-the-red-flag.webp', name: { en: 'Balls Under the\u00a0Red\u00a0Flag', zh: '红旗下的蛋' }, by: { en: 'Cui Jian', zh: '崔健' }, year: '1994' },
        { cover: 'assets/covers/omnipotent-youth-society.webp', name: { en: 'Inside the Cable\u00a0Temple', zh: '冀西南林路行' }, by: { en: 'Omnipotent Youth Society', zh: '万能青年旅店' }, year: '2020' },
        { cover: 'assets/covers/rachmaninov-weissenberg-karajan.webp', name: { en: 'Rachmaninov: Piano\u00a0Concerto No.\u00a02', zh: '拉赫玛尼诺夫：第二钢琴协奏曲' }, by: { en: 'Weissenberg, Karajan', zh: '魏森伯格、卡拉扬' }, year: { en: 'rec.\u00a01972', zh: '1972\u00a0年录音' } },
        { cover: 'assets/covers/sodagreen-trouble.webp', name: { en: 'What’s the Trouble on Your\u00a0Mind', zh: '你在烦恼什么（苏打绿版）' }, by: { en: 'Sodagreen', zh: '苏打绿' }, year: '2024' },
        { cover: 'assets/covers/stefanie-sun-against-the-light.webp', name: { en: 'Against the\u00a0Light', zh: '逆光' }, by: { en: 'Stefanie Sun', zh: '孙燕姿' }, year: '2007' },
        { cover: 'assets/covers/jay-chou-yeh-hui-mei.webp', name: { en: 'Yeh Hui-mei', zh: '叶惠美' }, by: { en: 'Jay Chou', zh: '周杰伦' }, year: '2003' },
        { cover: 'assets/covers/dou-wei-black-dream.webp', name: { en: 'Black Dream', zh: '黑梦' }, by: { en: 'Dou Wei', zh: '窦唯' }, year: '1994' }
      ] }
    ]
  },

  resume: {
    title: 'RÉSUMÉ',
    rows: [
      ['2026 – 2028', { en: 'Duke University', zh: '杜克大学' }, { en: 'MEng, Game Design, Development & Innovation (GDDI)', zh: '游戏设计、开发与创新 (GDDI) 工程硕士' }],
      ['2026.05 – 08', '贝塔游戏', { en: 'Level Design Intern. Built 400+ levels, proposed 10+ card elements, about five of which passed draft review and one went into development.', zh: '关卡策划实习生。累计产出 400+ 关；提出 10+ 个新元素，约 5 个通过草案评审，其中 1 个进入开发。' }],
      ['2023 – 2026', { en: 'University of Lancashire (UK)', zh: '兰开夏大学' }, { en: 'Electronic Engineering', zh: '电子工程' }]
    ],
    skills: ['Unreal Engine 5', 'Unity', 'Blender', 'C#', 'C / C++', 'Lua · Playdate SDK', 'Git', { en: 'Level whiteboxing', zh: '关卡白盒' }, { en: '2D layout sketching', zh: '平面布局草图' }, { en: 'Design docs', zh: '设计文档' }, { en: 'IELTS 7.0', zh: '雅思 7.0' }],
    played: [
      { en: 'Open world: GTA V (150 h), Assassin’s Creed Odyssey (107 h), Red Dead Redemption 2 (67 h), Death Stranding (59 h), Cyberpunk 2077 (59 h), Outer Wilds (31 h), Breath of the Wild (30 h)', zh: '开放世界：GTA5（150h 通关）、刺客信条奥德赛（107h 通关）、荒野大镖客 2（67h）、死亡搁浅（59h 通关）、赛博朋克 2077（59h 通关）、星际拓荒（31h）、塞尔达旷野之息（30h）' },
      { en: 'Action: God of War (2018), Black Myth: Wukong (68 h), Sekiro (28 h), It Takes Two (23 h), Resident Evil 4 Remake (20 h), Hi-Fi Rush', zh: '动作：战神 4（二周目）、黑神话：悟空（68h 通关）、只狼（28h）、双人成行（23h）、生化四重制版（20h）、Hi-Fi Rush（通关）' },
      { en: 'Shooters: Rainbow Six Siege (181 h), Valorant (170 h), Delta Force (70 h), Battlefield V (55 h)', zh: '射击：彩虹六号（181h）、无畏契约（170h）、三角洲行动（70h）、战地五（55h）' },
      { en: 'Others: Dead Cells (40 h), Expedition 33 (34 h), The Last of Us (19 h), Animal Well (18 h)', zh: '其他：重生细胞（40h）、33 号远征队（34h）、最后的生还者（19h）、动物井（18h）' }
    ]
  }
};
