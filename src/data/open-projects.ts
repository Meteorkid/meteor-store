import type { Product } from './products';
import type { LocalizedText } from './blog-sections';

type Scene = [file: string, zh: string, en: string];

// 直接运行或自行部署的作品没有订单档位。不要为浏览器游戏和源码工具发放软件授权。
function project({
  id, name, scenes, ...details
}: Pick<Product, 'tagline' | 'description' | 'features' | 'keywords' | 'platforms' | 'icon' | 'gradient'> & {
  id: string;
  name: string;
  scenes: Scene[];
  experienceUrl?: string;
}): Product {
  const base = `/products/${id}`;
  const game = Boolean(details.experienceUrl);
  return {
    id, name: { zh: name, en: name },
    category: game ? 'game' : 'developer',
    pricing: [],
    github: `https://github.com/Meteorkid/${id}`,
    license: 'mit',
    logo: `${base}/logo.webp`,
    media: {
      cover: `${base}/showcase.webp`,
      ...(game && {
        demo: `${base}/demo.mp4`,
        demoWebm: `${base}/demo.webm`,
        demoPoster: `${base}/scene-${scenes[0][0]}.webp`,
      }),
      screenshots: scenes.map(([file, zh, en]) => ({ src: `${base}/scene-${file}.webp`, alt: { zh, en } })),
    },
    ...details,
  };
}

const copy = (zh: string, en: string): LocalizedText => ({ zh, en });

export const openProjects: Product[] = [
  project({
    id: 'lantern-vale',
    name: 'Lantern Vale',
    tagline: copy('趁夜色赶上你之前，点亮山谷里的五盏灯', 'Carry five lanterns across a valley chased by night'),
    description: copy(
      '从村口接过纸灯，和小狐狸 Ember 一起穿过麦田、渡口与森林。你可以步行，也可以驾着灯车走。夜幕从西面追来，已经点亮的地标能护住火光。游戏内文字为英文。',
      'Collect paper lanterns from Elder Wen and cross fields, ferries and forests with Ember the fox. Walk or ride the lantern cart. As night closes in from the west, the landmarks you light shelter your flame.',
    ),
    features: [
      copy('在五处地标挂灯，把天上的灯路一段段连起来', 'Light five landmarks to connect the lantern route overhead'),
      copy('跟着狐狸的足迹找愿星，入夜后收集能得双倍分数', 'Follow Ember to wish-stars worth double in the dark'),
      copy('帮村民完成委托，改善这一局的探索能力', 'Run errands for villagers to unlock upgrades during your trip'),
      copy('打开地图查看夜幕的边界，规划步行或驾车的路线', 'Check the night front on the map before walking or taking the cart'),
    ],
    keywords: { zh: ['灯谷', '提灯山谷', '独立游戏', '开放世界', '网页游戏', '冒险'], en: ['Lantern Vale', 'Night Walks', 'browser game', 'open world', 'adventure'] },
    experienceUrl: '/play/lantern-vale',
    platforms: ['Web', 'Canvas', 'English'],
    icon: '🏮',
    gradient: 'from-amber-400 to-rose-500',
    scenes: [
      ['cover', '灯车经过风车，左侧夜幕正在逼近', 'The cart passes a windmill as the night front approaches'],
      ['front', '月牙形夜幕从山谷西面推进', 'A crescent moon marks the moving night front'],
      ['dome', '点亮地标后，灯光为附近区域提供庇护', 'A lit landmark casts a dome of light'],
      ['festival', '最后一盏灯点亮后的节庆结算示例', 'Example festival results after lighting the last lantern'],
    ],
  }),
  project({
    id: 'meteor-kart-gp',
    name: 'Meteor Kart GP',
    tagline: copy('压弯、蓄力、松开漂移，冲出下一个弯道', 'Hold a drift and slingshot out of the corner'),
    description: copy(
      '俯视赛道上，七名电脑对手和你同场起跑。三圈之内，选好切弯的时机，穿过加速带，再把道具留给最后的直道。单人游玩，游戏内文字为英文。',
      'Race seven computer rivals over three laps on a top-down circuit. Find a line through each bend, hit the boost pads and save an item for the final straight. Single player.',
    ),
    features: [
      copy('八辆赛车同场，三圈后按过线顺序结算', 'Eight karts, three laps and a finish order'),
      copy('按住漂移键转弯，蓄力后松开获得短时加速', 'Hold a drift through a turn, then release for a boost'),
      copy('拾取道具箱，在合适的时机使用道具', 'Pick up item boxes and choose when to use them'),
      copy('小地图和实时排名让你知道下一位对手在哪', 'See the next rival on the minimap and live leaderboard'),
    ],
    keywords: { zh: ['卡丁车', '漂移', '赛车', '竞速', '网页游戏', '独立游戏'], en: ['Meteor Kart GP', 'kart racing', 'drifting', 'browser game', 'arcade'] },
    experienceUrl: '/play/meteor-kart-gp',
    platforms: ['Web', 'Canvas', 'English'],
    icon: '🏁',
    gradient: 'from-orange-400 to-red-600',
    scenes: [
      ['play', '俯视弯道、道具箱和实时排名', 'A top-down corner with item boxes and live standings'],
      ['start', '起跑前的键盘操作提示', 'Keyboard controls on the start screen'],
      ['end', '三圈比赛结束后的名次示例', 'Example standings at the end of a three-lap race'],
    ],
  }),
  project({
    id: 'wechat-bridge',
    name: 'WeChat Bridge',
    tagline: copy('在同一个微信会话里切换 Codex 和 Antigravity', 'Switch between Codex and Antigravity in one WeChat chat'),
    description: copy(
      '把自己的微信 ClawBot 连接到本机的编程助手。默认以只读模式开始，用指令切换后端、查看当前目录和任务状态。需要自行部署和已开通 ClawBot 的微信账号。',
      'Connect your own WeChat ClawBot to local coding agents. Start in read-only mode, switch agents and check the current directory and task status. Self-hosting and a ClawBot-enabled account are required.',
    ),
    features: [
      copy('用 /use 切换助手，保留每个后端的独立会话', 'Switch agents with /use and keep separate sessions'),
      copy('通过 /status 确认当前后端、目录和读写模式', 'Check the active agent, folder and mode with /status'),
      copy('用 allowed_roots 限定可切换的项目目录', 'Limit directory changes to approved project roots'),
      copy('为多个账号分配独立数据目录和配置文件', 'Use a separate data directory and config file for each account'),
    ],
    keywords: { zh: ['微信桥接', '微信机器人', 'Codex', 'Antigravity', 'ClawBot', 'iLink'], en: ['WeChat Bridge', 'iLink', 'ClawBot', 'Codex', 'Antigravity', 'Python'] },
    platforms: ['Python', 'CLI', 'ClawBot'],
    icon: '🔀',
    gradient: 'from-emerald-400 to-teal-500',
    scenes: [
      ['status', '操作示意：用 /status 检查当前助手和只读模式', 'Illustration of checking the active agent and read-only mode with /status'],
      ['switch', '操作示意：用 /use agy 切换到 Antigravity', 'Illustration of switching to Antigravity with /use agy'],
      ['return', '操作示意：用 /use codex 切回原助手', 'Illustration of returning to the original agent with /use codex'],
    ],
  }),
  project({
    id: 'muse-wechat-bridge',
    name: 'Muse WeChat Bridge',
    tagline: copy('用微信给 Muse 留言，在常驻设备上接收和处理', 'Bring a private Muse conversation into WeChat'),
    description: copy(
      '社区维护的 Muse 与微信 ClawBot 桥接工具。你需要一台持续运行的设备和可用的 ClawBot 账号。它只接收发给机器人的消息，无法读取其他聊天或通讯录。',
      'A community integration between Muse and WeChat ClawBot. It needs an always-on host and a ClawBot-enabled account. Only messages sent to the bot are visible to it. Other chats and contacts stay out of scope.',
    ),
    features: [
      copy('本机扫码登录，按主人白名单处理消息', 'Pair locally by QR code and filter messages by owner'),
      copy('通过常驻 hook 把收到的消息交给 Muse', 'Pass incoming messages to Muse through a persistent hook'),
      copy('按状态区分待补发、结果不确定与被拒绝的消息', 'Inspect deferred, uncertain and rejected deliveries separately'),
      copy('用本地诊断命令检查登录状态和运行环境', 'Check sign-in state and the runtime with local diagnostics'),
    ],
    keywords: { zh: ['Muse 微信桥', '微信机器人', '微信桥接', 'ClawBot', 'iLink', '自托管'], en: ['Muse WeChat Bridge', 'ClawBot', 'iLink', 'self-hosted', 'Python'] },
    platforms: ['Python', 'Muse', 'ClawBot'],
    icon: '💬',
    gradient: 'from-sky-400 to-indigo-500',
    scenes: [
      ['preflight', '操作示意：部署前进行本地环境检查', 'Illustration of a local preflight check before setup'],
      ['hook', '流程示意：发给机器人的消息由 hook 转交 Muse', 'Illustration of the hook passing a bot message to Muse'],
      ['queue', '操作示意：查看待补发队列并刷新会话窗口', 'Illustration of inspecting deferred messages and refreshing the reply window'],
    ],
  }),
];
