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
  resumePdf: 'assets/resume-page-1.webp',   // opened directly on the live site
  resumePages: ['assets/resume-page-1.webp'],   // shown in place where a browser frame blocks PDFs
  links: [
    { label: 'asuka-42.github.io', url: 'https://asuka-42.github.io/' },
    { label: 'asukalib.framer.website', url: 'https://asukalib.framer.website/' }
  ],

  music: {                          // swap the file and the title for your own track
    src: 'assets/side-a.mp3',
    title: { en: 'Side A, placeholder loop', zh: 'A 面，占位循环曲' }
  },

  // what the console and the pile of cases open
  desk: { cart1: { group: 'game' }, cart2: { group: 'level' } },

  // Colour. accent: the one colour that is not in the painting (null = the pink it was painted in).
  // title: LEVEL DESIGNER on the first page only. '#D7D3C7' is the white of the cloth on the left; null = the accent.
  look: { accent: null, title: '#D7D3C7' },

  ui: {
    work: { en: 'Work', zh: '作品' }, about: { en: 'About me', zh: '关于我' }, resume: { en: 'Résumé', zh: '简历' }, up: { en: 'Previous cover', zh: '上一张' }, down: { en: 'Next cover', zh: '下一张' }, contact: { en: 'Contact', zh: '联系' },
    selected: { en: 'Selected work', zh: '精选作品' }, skip: { en: 'Skip intro', zh: '跳过开场' }, other: { en: '中文', zh: 'English' },
    pan: { en: 'Drag sideways to see the whole desk.', zh: '左右拖动，看完整张桌子。' },
    play: { en: 'Play the record', zh: '播放唱片' }, stop: { en: 'Stop the record', zh: '停下唱片' }, playing: { en: 'Playing', zh: '正在播放' },
    book: { en: 'Open my work', zh: '翻开我的作品' }, face: { en: 'About me', zh: '关于我' }, insert: { en: 'Open', zh: '打开' },
    plan: { en: 'Plan', zh: '平面图' }, blockout: { en: 'Blockout', zh: '白盒' }, light: { en: 'Lit scene', zh: '打光场景' },
    lightNote: { en: 'Real whitebox, lit in Unreal Engine 5', zh: '真实白盒，UE5 实机灯光' },
    prev: { en: 'Previous', zh: '上一页' }, next: { en: 'Next', zh: '下一页' }, open: { en: 'Open project', zh: '查看项目' },
    all: { en: 'All projects', zh: '全部作品' }, back: { en: 'Back to the desk', zh: '回到书桌' }, tba: { en: 'To be added', zh: '待补充' },
    drag: { en: 'Drag to compare', zh: '拖动对比' }, video: { en: 'Watch the gameplay video', zh: '观看演示视频' }, later: { en: 'Still to come', zh: '还会补充' }, beatKey: { en: ['Start', 'Combat', 'Puzzle', 'Exploration'], zh: ['起点', '战斗', '解密', '探索'] }, playedT: { en: 'Games I’ve played', zh: '游戏经历' }, skillsT: { en: 'Tools & skills', zh: '工具与技能' }, nextProject: { en: 'Next project', zh: '下一个项目' },
    emailTba: { en: 'Email to be added', zh: '邮箱待补充' }, pdfTba: { en: 'PDF to be added', zh: 'PDF 待补充' }, pdf: { en: 'Open the full page', zh: '展开整页简历' },
    contactLine: { en: 'Looking for a level design internship, April to August 2027.', zh: '正在寻找 2027 年 4 月至 8 月的关卡策划实习。' }
  },

  // The parts of Work, from top to bottom, and the projects in each. One project may stand in two parts.
  groups: [
    { id: 'level', hash: 'level-design', name: { en: 'Level Design', zh: '关卡作品' }, items: ['medicine', 'museum', 'please-act-normal', 'tiny-escape'] },
    { id: 'intern', hash: 'internship', name: { en: 'Internship', zh: '实习经历' }, items: ['tripeaks'] },
    { id: 'game', hash: 'game-projects', name: { en: 'Game Projects', zh: '游戏项目' }, items: ['behave', 'shadow-hop', 'tommy', 'shoemaker', 'please-act-normal'] }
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
      line: { en: 'Shrink, grow, and carry Caravaggio’s Saint Jerome out of an overrun museum. It is the painting on this site’s first page.', zh: '缩小、变大，把卡拉瓦乔的《圣杰罗姆》带出沦陷的博物馆。它就是这个网站首页上的那幅画。' },
      image: 'assets/museum-courtyard.webp', cover: 'assets/museum-courtyard.webp', caption: { en: 'Whitebox, the courtyard', zh: '白盒，天井区' },
      video: { url: 'https://www.bilibili.com/video/BV1RnP7ziEsJ/', where: 'bilibili', length: '12:36', poster: 'assets/museum-wall.webp' },
      sections: {
        overview: { en: 'A virus has turned most people into the infected. A scientist finds the outline of a protein in the dark parts of a Saint Jerome copy, and only the original in the Galleria Borghese can complete the cure. Four areas, 15 sub-areas, about 18 minutes.', zh: '丧尸病毒爆发后，科学家彩叶在一幅《圣杰罗姆》仿作的暗部里发现了一段蛋白质结构的轮廓，只有博尔盖塞美术馆里的真迹才能补全解药。关卡包括四大区域、15 个子区域，约 18 分钟。' },
        role: { en: 'Solo project: level design, whitebox and the level design document.', zh: '独立完成：关卡设计、白盒和关卡设计文档。' },
        tools: { en: 'Unreal Engine 5 with Blueprints, the built-in third-person template and the Blockout Tools plugin.', zh: 'UE5 蓝图、自带 3C、关卡白盒插件 Blockout Tools。' },
        time: '2026.02',
        goals: { list: [
          { en: 'Size is the key. Combat, puzzles, exploration and every lock grow out of shrinking to half size or growing to double.', zh: '尺寸就是钥匙：战斗、解密、探索和锁钥结构都围绕“放大”与“缩小”展开。' },
          { en: 'The route keeps returning to the main hall, so players feel the space connect and build a mental map.', zh: '流程反复回到中心枢纽，让玩家产生联通的感受，构建起心智地图。' },
          { en: 'No dead space. Every room holds supplies to find or enemies to face.', zh: '不存在无用空间，每个空间都有可搜索的物资或小怪。' }
        ] },
        layout: { text: { en: 'The main hall is the hub. The old city wall, the courtyard and the back of house radiate from it across three floors. The numbers are the order of play.', zh: '博物馆大厅是枢纽，古城墙区、天井区、后勤区从这里向外辐射，共三层。编号就是流程顺序。' },
          images: [{ src: 'assets/museum-f1.webp', cap: { en: 'First floor', zh: '一层' } }, { src: 'assets/museum-f2.webp', cap: { en: 'Second floor', zh: '二层' } }, { src: 'assets/museum-f3.webp', cap: { en: 'Third floor', zh: '三层' }, wide: true }],
          note: { en: 'Arrows: black is the start, red is combat, blue is a puzzle, green is exploration.', zh: '箭头：黑色是起点，红色是战斗，蓝色是解密，绿色是探索。' },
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
      line: { en: 'A three-part horror level: a forest path, a cabin in the woods, then a maze.', zh: '三段式恐怖关卡：林间小路，林中木屋，迷宫。' },
      image: 'assets/sketch-escape.webp', caption: { en: 'Placeholder sketch', zh: '占位草图' }, placeholder: true,
      video: { url: 'https://www.youtube.com/watch?v=bOls1XBLLjY', where: 'YouTube' },
      sections: {
        overview: { en: 'Made within the time limit of the Global Game Jam.', zh: '在 Global Game Jam 的限时内完成。' }, role: { en: 'Level design.', zh: '关卡设计。' }, tools: 'Unreal Engine',
        flow: { text: { en: 'Forest path, cabin in the woods, then the maze.', zh: '林间小路，林中木屋，然后是迷宫。' }, image: 'assets/sketch-escape.webp' }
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
      line: { en: 'You are the hero inside the film, dodging enemies on screen while the cinema audience gets in your way.', zh: '你是电影里正在冒险的主角，一边躲开银幕上的敌人，一边扛住影院观众的干扰。' },
      image: 'assets/behave-top.webp', cover: 'assets/behave-shot.webp', caption: { en: 'In-game', zh: '实机画面' },
      video: { url: 'https://youtu.be/wzKVwS5KTT4', where: 'YouTube', poster: 'assets/behave-shot.webp' },
      sections: {
        overview: { en: 'Breaking the fourth wall, the game turns filming the screen, kicking seats and talking loudly into mechanics, so players feel what that behaviour does.', zh: '游戏借“打破第四面墙”，把拍屏、踢椅背、大声说话这些不文明观影行为直接做成玩法，让玩家亲身感受它们的影响。' },
        role: { en: 'Designer, programmer and artist. Art, music and most sound effects come from the Unity Asset Store.', zh: '策划、程序、美术。美术、音乐和大部分音效来自 Unity 商店的公开资源。' },
        tools: 'Unity · C#', time: { en: 'January to June 2025. The first version was finished in early June, the second after playtests.', zh: '2025 年 1 月至 6 月。6 月初完成第一版，试玩后做出第二版。' },
        layout: { text: { en: 'Three levels build up: filming, noise, then both. Green grass is a fixed safe zone, yellow grass is one you can push.', zh: '三关递进：拍屏 → 噪音 → 混合。绿草是固定的安全区，黄草可以推动。' }, images: [{ src: 'assets/behave-l1.webp', cap: { en: 'Level 1: filming', zh: '第一关：拍屏' } }, { src: 'assets/behave-l2.webp', cap: { en: 'Level 2: noise', zh: '第二关：噪音' } }, { src: 'assets/behave-l3.webp', cap: { en: 'Level 3: both', zh: '第三关：混合' }, wide: true }] },
        flow: { text: { en: 'Every 7 seconds someone films the screen and time stops. Players move from cover to cover, or freeze for 3 seconds.', zh: '每 7 秒有人拍屏，时间停止。玩家要在遮挡物之间移动，否则会被定住 3 秒。' }, images: [{ src: 'assets/behave-loop.webp', cap: { en: 'The time-stop loop', zh: '时停循环' } }] },
        pacing: { en: 'Level 1 teaches time stop, safe zones and screen shake. Level 2 takes time stop away, so noise, enemy attacks and enemy vision can be learned in a simpler, safer place. Level 3 brings everything together.', zh: '第一关教时停、安全区和震屏；第二关撤掉时停，让玩家在更简单、更安全的环境里学会噪音、敌人攻击和敌人视野；第三关把它们合在一起。' },
        combat: { text: { en: 'Visible enemy vision cones set the pacing and tension. A raycast plus an angle check finds the player, and a mesh updated at runtime shows the danger. Click noisy viewers to quiet them: past four, enemies hear you and attack.', zh: '敌人视野可视化，用来控制节奏、营造紧张感：射线加角度判定找到玩家，动态网格画出危险区域。用鼠标点击让吵闹的观众安静，超过 4 人，敌人就会发现主角并攻击。' }, images: [{ src: 'assets/behave-noise.webp', cap: { en: 'The audience-noise loop', zh: '观众噪音循环' } }] },
        iterations: { en: 'After self-testing and playtests with friends, I added cheering animations to the audience and moved the fixed and movable safe zones.', zh: '经过自测和朋友试玩，加入了观众欢呼的动画，并调整了固定和可推动安全区的位置。' },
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
      kind: { en: 'Solo 2D narrative game', zh: '个人 2D 叙事游戏' }, tools: 'Unity · C#', when: '2025.06 – 2025.09',
      line: { en: 'The mute owner of a cassette shop plays songs that help visitors face themselves and recover memories.', zh: '一家磁带店不会说话的店主，用歌帮来客面对内心、找回记忆。' },
      image: 'assets/tommy-shop.webp', caption: { en: 'Game art: the cassette shop', zh: '游戏美术：磁带店' }, hide: ['blockout', 'combat', 'layout'],
      sections: {
        overview: { en: 'Tommy is taken from The Who’s 1969 concept album. With a magical Walkman he plays songs for his visitors, and in the end heals himself.', zh: '主角取自 The Who 1969 年的概念专辑《Tommy》。他用一台有魔力的随身听给来客放歌，最后也治愈了自己。' },
        role: { en: 'Designer, writer, programmer and artist. The 2D art was made with AI tools or taken from the Unity Asset Store.', zh: '玩法、叙事、程序、美术和音效。2D 美术由 AI 工具生成，或来自 Unity 商店的公开资源。' },
        tools: 'Unity · C#', time: '2025.06 – 2025.09',
        goals: { en: 'Music amplifies emotion. Read a visitor’s mood from dialogue and play the tape with the right feeling. Two or three tapes can be combined into one that blends their emotions.', zh: '放大音乐的力量：通过对话读出来客的情绪，选对应情绪的磁带播放；也可以把两三盘磁带合成新磁带，融合情绪。' },
        flow: { text: { en: 'Three levels: a tutorial, helping miner Page through grief, then helping amnesiac singer Ian piece his memories together.', zh: '三关：教学关，帮矿工 Page 走出好友离世的悲伤，帮失忆的歌手 Ian 拼回记忆。' }, images: [{ src: 'assets/tommy-loop.webp', cap: { en: 'The core loop', zh: '核心循环' } }] },
        pacing: { en: 'Each level adds one idea: play a tape, choose the right tape, then combine tapes when no single one fits.', zh: '每一关只加一个新东西：播放磁带，选对磁带，找不到合适的就自己合成。' },
        environment: { en: 'Every song, from 60s to 80s rock, is chosen for its place in the plot and in time. The unfinished tape from level 1 is completed by its composer in level 3.', zh: '选曲贯穿 60 至 80 年代摇滚，每首歌都对应剧情和时代。第一关那盘残缺的磁带，由第三关的作曲者亲手补全。' },
        iterations: { en: 'After playtests, the cast went from four to three and level 2’s lead changed from band member to miner.', zh: '试玩后修改剧本：主角从 4 位减到 3 位，第二关主角由乐队成员改为矿工。' },
        final: { image: 'assets/tommy-end.webp' }
      }
    },
    {
      id: 'shoemaker', title: 'SHOEMAKER', name: { en: 'Shoemaker', zh: 'Shoemaker' },
      kind: { en: 'Competitive multiplayer board game', zh: '多人竞技桌游' }, tools: { en: 'Board game', zh: '桌游' }, when: '2025.10 – 2025.11',
      line: { en: 'Players are running-shoe designers who turn raw materials into finished shoes.', zh: '玩家扮演跑鞋设计师，用手里的材料设计并制作鞋子。' },
      image: 'assets/shoemaker-cover.webp', caption: { en: 'Cover art', zh: '封面' }, hide: ['video', 'combat', 'pacing', 'environment', 'tools'], rename: { goals: { en: 'Design goals', zh: '设计目标' }, layout: { en: 'Table layout', zh: '桌面布局' }, blockout: { en: 'Paper prototype', zh: '纸面原型' } },
      sections: {
        overview: { en: 'Cards follow a real shoe’s structure, upper, midsole and outsole, plus special parts such as carbon plates and torsion bars.', zh: '卡牌按真实跑鞋结构拆分为鞋面、中底、大底，再加上碳板、抗扭片这类特殊材料。' },
        role: { en: 'Designer and artist. The card art was generated with AI tools.', zh: '策划、美术。卡面美术由 AI 工具生成。' }, time: '2025.10.01 – 2025.11.12',
        goals: { text: { en: 'Scoring rewards balance: the smaller the gap between commercial and artistic score, the higher the multiplier. Raw material cards always add up to 6, so no card is good at both.', zh: '计分鼓励平衡：商业分和艺术分差距越小，倍率越高。原材料卡的两项分数之和固定为 6，没有一张牌两头都高。' }, images: [{ src: 'assets/shoemaker-upper.webp' }, { src: 'assets/shoemaker-mesh.webp' }] },
        layout: { image: 'assets/shoemaker-table.webp' },
        flow: { text: { en: 'Three phases: card drafting, factory processing, then shoemaking and scoring. The first card in a factory decides which part it can make.', zh: '三个阶段：轮抽选卡，放入工厂加工，制鞋结算。工厂放下的第一张牌决定它只能加工哪种部件。' }, image: 'assets/shoemaker-factory.webp' },
        blockout: { text: { en: 'Key card details written on scrap paper for the first playtests with friends.', zh: '先把关键数值写在废纸上，和朋友做最初的几轮试玩。' }, images: [{ src: 'assets/shoemaker-paper.webp' }, { src: 'assets/shoemaker-notes.webp' }] },
        iterations: { list: [
          { en: 'Four playtests: two with 3 players, one with 4, one with 5.', zh: '共 4 次试玩：两局 3 人、一局 4 人、一局 5 人。' },
          { en: 'Clearing a factory took half a hand at 20 points and left the others idle, so the bar dropped to 12.', zh: '工厂清空分定在 20 分太高，要打掉近半手牌，另外两座工厂长期闲置，于是降到 12 分。' },
          { en: 'Too few Sole-grain cards kept some players from finishing a pair, so each type went from 3 to 6.', zh: '大底纹路牌太少，有的玩家凑不出一双鞋，于是每种从 3 张加到 6 张。' }
        ] },
        final: { image: 'assets/shoemaker-cards.webp' }
      }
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
        { cover: 'assets/covers/007-first-light.webp', name: { en: '007 First Light', zh: '007 初露锋芒' }, by: 'IO Interactive', year: '2026' },
        { cover: 'assets/covers/expedition-33.webp', name: { en: 'Clair Obscur: Expedition 33', zh: '光与影：33\u00a0号远征队' }, by: 'Sandfall Interactive', year: '2025' },
        { cover: 'assets/covers/cyberpunk-2077.webp', name: { en: 'Cyberpunk 2077', zh: '赛博朋克 2077' }, by: 'CD PROJEKT RED', year: '2020' },
        { cover: 'assets/covers/death-stranding.webp', name: { en: 'Death Stranding', zh: '死亡搁浅' }, by: { en: 'Kojima Productions', zh: '小岛工作室' }, year: '2019' },
        { cover: 'assets/covers/death-stranding-2.webp', name: { en: 'Death Stranding\u00a02: On the Beach', zh: '死亡搁浅\u00a02：冥滩之上' }, by: { en: 'Kojima Productions', zh: '小岛工作室' }, year: '2025' },
        { cover: 'assets/covers/limbo.webp', name: { en: 'LIMBO', zh: '地狱边境' }, by: 'Playdead', year: '2010' },
        { cover: 'assets/covers/resident-evil-4.webp', name: { en: 'Resident Evil 4', zh: '生化危机 4' }, by: { en: 'Capcom', zh: '卡普空' }, year: '2023' },
        { cover: 'assets/covers/the-last-of-us-part-1.webp', name: { en: 'The Last of Us Part I', zh: '最后生还者 第一部' }, by: { en: 'Naughty Dog', zh: '顽皮狗' }, year: '2022' },
        { cover: 'assets/covers/animal-well.webp', name: { en: 'ANIMAL WELL', zh: '动物井' }, by: 'Billy Basso', year: '2024' },
        { cover: 'assets/covers/black-myth-wukong.webp', name: { en: 'Black Myth: Wukong', zh: '黑神话：悟空' }, by: { en: 'Game Science', zh: '游戏科学' }, year: '2024' },
        { cover: 'assets/covers/zelda-breath-of-the-wild.webp', name: { en: 'The Legend of Zelda: Breath of the Wild', zh: '塞尔达传说：旷野之息' }, by: { en: 'Nintendo', zh: '任天堂' }, year: '2017' },
        { cover: 'assets/covers/titanfall-2.webp', name: { en: 'Titanfall 2', zh: '泰坦陨落 2' }, by: { en: 'Respawn Entertainment', zh: '重生娱乐' }, year: '2016' },
        { cover: 'assets/covers/god-of-war.webp', name: { en: 'God of War', zh: '战神' }, by: { en: 'Santa Monica Studio', zh: '圣莫尼卡工作室' }, year: '2018' }
      ] },
      { id: 'films', shape: 'poster', projector: true, name: { en: 'Films', zh: '电影' }, blank: { name: { en: 'Film title', zh: '电影名' }, by: { en: 'Director, year', zh: '导演，年份' } }, items: [
        { cover: 'assets/covers/hateful-eight.webp', name: { en: 'The Hateful Eight', zh: '八恶人' }, by: { en: 'Quentin Tarantino', zh: '昆汀·塔伦蒂诺' }, year: '2015' },
        { cover: 'assets/covers/farewell-my-concubine.webp', name: { en: 'Farewell My Concubine', zh: '霸王别姬' }, by: { en: 'Chen Kaige', zh: '陈凯歌' }, year: '1993', ratio: 0.699 },
        { cover: 'assets/covers/sicario.webp', name: { en: 'Sicario', zh: '边境杀手' }, by: { en: 'Denis Villeneuve', zh: '丹尼斯·维伦纽瓦' }, year: '2015' },
        { cover: 'assets/covers/fight-club.webp', name: { en: 'Fight Club', zh: '搏击俱乐部' }, by: { en: 'David Fincher', zh: '大卫·芬奇' }, year: '1999' },
        { cover: 'assets/covers/a-clockwork-orange.webp', name: { en: 'A Clockwork Orange', zh: '发条橙' }, by: { en: 'Stanley Kubrick', zh: '斯坦利·库布里克' }, year: '1971' },
        { cover: 'assets/covers/monster.webp', name: { en: 'Monster', zh: '怪物' }, by: { en: 'Hirokazu Kore-eda', zh: '是枝裕和' }, year: '2023', ratio: 0.750 },
        { cover: 'assets/covers/devils-on-the-doorstep.webp', name: { en: 'Devils on the Doorstep', zh: '鬼子来了' }, by: { en: 'Jiang Wen', zh: '姜文' }, year: '2000' },
        { cover: 'assets/covers/hana-bi.webp', name: { en: 'Hana-bi', zh: '花火' }, by: { en: 'Takeshi Kitano', zh: '北野武' }, year: '1997' },
        { cover: 'assets/covers/drive-my-car.webp', name: { en: 'Drive My Car', zh: '驾驶我的车' }, by: { en: 'Ryusuke Hamaguchi', zh: '滨口龙介' }, year: '2021' },
        { cover: 'assets/covers/terrorizers.webp', name: { en: 'The Terrorizers', zh: '恐怖分子' }, by: { en: 'Edward Yang', zh: '杨德昌' }, year: '1986', ratio: 0.705 },
        { cover: 'assets/covers/oldboy.webp', name: { en: 'Oldboy', zh: '老男孩' }, by: { en: 'Park Chan-wook', zh: '朴赞郁' }, year: '2003' },
        { cover: 'assets/covers/ran.webp', name: { en: 'Ran', zh: '乱' }, by: { en: 'Akira Kurosawa', zh: '黑泽明' }, year: '1985' },
        { cover: 'assets/covers/requiem-for-a-dream.webp', name: { en: 'Requiem for a\u00a0Dream', zh: '梦之安魂曲' }, by: { en: 'Darren Aronofsky', zh: '达伦·阿伦诺夫斯基' }, year: '2000' },
        { cover: 'assets/covers/mountains-may-depart.webp', name: { en: 'Mountains May Depart', zh: '山河故人' }, by: { en: 'Jia Zhangke', zh: '贾樟柯' }, year: '2015' },
        { cover: 'assets/covers/the-social-network.webp', name: { en: 'The Social Network', zh: '社交网络' }, by: { en: 'David Fincher', zh: '大卫·芬奇' }, year: '2010' },
        { cover: 'assets/covers/a-touch-of-sin.webp', name: { en: 'A\u00a0Touch of\u00a0Sin', zh: '天注定' }, by: { en: 'Jia Zhangke', zh: '贾樟柯' }, year: '2013' },
        { cover: 'assets/covers/the-handmaiden.webp', name: { en: 'The Handmaiden', zh: '小姐' }, by: { en: 'Park Chan-wook', zh: '朴赞郁' }, year: '2016' },
        { cover: 'assets/covers/hidden-man.webp', name: { en: 'Hidden Man', zh: '邪不压正' }, by: { en: 'Jiang Wen', zh: '姜文' }, year: '2018' },
        { cover: 'assets/covers/there-will-be-blood.webp', name: { en: 'There Will Be\u00a0Blood', zh: '血色将至' }, by: { en: 'Paul Thomas Anderson', zh: '保罗·托马斯·安德森' }, year: '2007' },
        { cover: 'assets/covers/in-the-heat-of-the-sun.webp', name: { en: 'In the Heat of\u00a0the\u00a0Sun', zh: '阳光灿烂的日子' }, by: { en: 'Jiang Wen', zh: '姜文' }, year: '1994' },
        { cover: 'assets/covers/the-grandmaster.webp', name: { en: 'The Grandmaster', zh: '一代宗师' }, by: { en: 'Wong Kar-wai', zh: '王家卫' }, year: '2013' }
      ] },
      { id: 'music', shape: 'square', name: { en: 'Music', zh: '音乐' }, blank: { name: { en: 'Album title', zh: '专辑名' }, by: { en: 'Artist, year', zh: '音乐人，年份' } }, items: [
        { cover: 'assets/covers/all-things-must-pass.webp', name: 'All Things Must Pass', by: 'George Harrison', year: '1970' },
        { cover: 'assets/covers/american-football.webp', name: 'American Football', by: 'American Football', year: '1999' },
        { cover: 'assets/covers/funeral.webp', name: 'Funeral', by: 'Arcade Fire', year: '2004' },
        { cover: 'assets/covers/igor.webp', name: 'IGOR', by: 'Tyler, The Creator', year: '2019' },
        { cover: 'assets/covers/in-the-aeroplane-over-the-sea.webp', name: 'In the Aeroplane Over the\u00a0Sea', by: 'Neutral Milk Hotel', year: '1998' },
        { cover: 'assets/covers/kid-a.webp', name: 'Kid\u00a0A', by: 'Radiohead', year: '2000' },
        { cover: 'assets/covers/led-zeppelin-iv.webp', name: 'Led Zeppelin\u00a0IV', by: 'Led Zeppelin', year: '1971' },
        { cover: 'assets/covers/modal-soul.webp', name: 'Modal Soul', by: 'Nujabes', year: '2005' },
        { cover: 'assets/covers/ok-computer.webp', name: 'OK\u00a0Computer', by: 'Radiohead', year: '1997' },
        { cover: 'assets/covers/the-life-of-pablo.webp', name: 'The Life of\u00a0Pablo', by: 'Kanye West', year: '2016' },
        { cover: 'assets/covers/abbey-road.webp', name: 'Abbey Road', by: 'The Beatles', year: '1969' },
        { cover: 'assets/covers/unknown-pleasures.webp', name: 'Unknown Pleasures', by: 'Joy Division', year: '1979' },
        { cover: 'assets/covers/lo-ta-yu-home-3.webp', name: { en: 'Home\u00a0III', zh: '家\u00a0III' }, by: { en: 'Lo Ta-yu', zh: '罗大佑' }, year: '2017' },
        { cover: 'assets/covers/wish-you-were-here.webp', name: 'Wish You Were Here', by: 'Pink Floyd', year: '1975' },
        { cover: 'assets/covers/lo-ta-yu-comrade-lover.webp', name: { en: 'Comrade Lover', zh: '爱人同志' }, by: { en: 'Lo Ta-yu', zh: '罗大佑' }, year: '1988' },
        { cover: 'assets/covers/brahms-mutter-karajan.webp', name: { en: 'Brahms: Violin & Double Concertos', zh: '勃拉姆斯：小提琴协奏曲、二重协奏曲' }, by: { en: 'Mutter, Meneses, Karajan', zh: '穆特、梅内塞斯、卡拉扬' }, year: '1983' },
        { cover: 'assets/covers/faye-wong-sing-and-play.webp', name: { en: 'Sing and Play', zh: '唱游' }, by: { en: 'Faye Wong', zh: '王菲' }, year: '1998' },
        { cover: 'assets/covers/cui-jian-show-you-colour.webp', name: { en: 'Show You Colour', zh: '给你一点颜色' }, by: { en: 'Cui Jian', zh: '崔健' }, year: '2005' },
        { cover: 'assets/covers/dou-wei-black-dream.webp', name: { en: 'Black Dream', zh: '黑梦' }, by: { en: 'Dou Wei', zh: '窦唯' }, year: '1994' },
        { cover: 'assets/covers/cui-jian-balls-under-the-red-flag.webp', name: { en: 'Balls Under the\u00a0Red\u00a0Flag', zh: '红旗下的蛋' }, by: { en: 'Cui Jian', zh: '崔健' }, year: '1994' },
        { cover: 'assets/covers/omnipotent-youth-society.webp', name: { en: 'Inside the Cable\u00a0Temple', zh: '冀西南林路行' }, by: { en: 'Omnipotent Youth Society', zh: '万能青年旅店' }, year: '2020' },
        { cover: 'assets/covers/rachmaninov-weissenberg-karajan.webp', name: { en: 'Rachmaninov: Piano\u00a0Concerto No.\u00a02', zh: '拉赫玛尼诺夫：第二钢琴协奏曲' }, by: { en: 'Weissenberg, Karajan', zh: '魏森伯格、卡拉扬' }, year: { en: 'rec.\u00a01972', zh: '1972\u00a0年录音' } },
        { cover: 'assets/covers/sodagreen-trouble.webp', name: { en: 'What’s the Trouble on Your\u00a0Mind', zh: '你在烦恼什么（苏打绿版）' }, by: { en: 'Sodagreen', zh: '苏打绿' }, year: '2024' },
        { cover: 'assets/covers/stefanie-sun-against-the-light.webp', name: { en: 'Against the\u00a0Light', zh: '逆光' }, by: { en: 'Stefanie Sun', zh: '孙燕姿' }, year: '2007' },
        { cover: 'assets/covers/chopin-zimerman.webp', name: { en: 'Chopin: 4\u00a0Ballades', zh: '肖邦：四首叙事曲' }, by: { en: 'Krystian Zimerman', zh: '齐默尔曼' }, year: '1988' },
        { cover: 'assets/covers/jay-chou-yeh-hui-mei.webp', name: { en: 'Yeh Hui-mei', zh: '叶惠美' }, by: { en: 'Jay Chou', zh: '周杰伦' }, year: '2003' }
      ] }
    ]
  },

  resume: {
    title: 'RÉSUMÉ',
    rows: [
      ['2026 – 2028', { en: 'Duke University', zh: '杜克大学' }, { en: 'MEng, Game Design, Development & Innovation (GDDI)', zh: '游戏设计、开发与创新 (GDDI) 工程硕士' }],
      ['2026.05 – 08', '贝塔游戏', { en: 'Level Design Intern. Built 400+ levels, proposed 10+ card elements, about five of which passed draft review and one went into development.', zh: '关卡策划实习生。累计产出 400+ 关；提出 10+ 个新元素，约 5 个通过草案评审，其中 1 个进入开发。' }],
      ['2023 – 2026', { en: 'University of Lancashire (UK)', zh: '英国兰开夏大学（University of Lancashire）' }, { en: 'Electronic Engineering', zh: '电子工程' }]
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
