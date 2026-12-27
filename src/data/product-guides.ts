import type { Locale } from '@/i18n/routing';
import type { productDisplayOrderIds } from './product-order';

type ProductId = (typeof productDisplayOrderIds)[number];
type Step = [title: string, instruction: string];
type Chapter = [second: number, label: string];
export interface ProductGuide {
  goal: string;
  steps: [Step, Step, Step];
  tip: string;
  chapters: [Chapter, Chapter, Chapter, ...Chapter[]];
  article?: string;
  note?: string;
}

// 时间轴对应站内影片，操作步骤对应当前产品。两个桥接项目按顺序切换本地示意画面。
const guides: Record<ProductId, Record<Locale, ProductGuide>> = {
  xisland: {
    zh: {
      goal: '让第一个编程会话出现在屏幕顶边',
      steps: [
        ['选一种接入方式', '打开 XIsland 设置，在下方的集成列表找到你使用的助手。先核对该项支持查看状态、跳转还是审批。'],
        ['启动一条新会话', '按对应说明启用集成，重新打开终端或编辑器。让助手在自己的项目里总结一个文件，观察顶边的状态变化。'],
        ['从提醒回到任务', '展开面板并点选会话。遇到权限请求时先核对项目和动作，再决定允许或拒绝。'],
      ],
      tip: '看得见状态却无法跳转时，到设置的权限页检查辅助功能。确认授权的是当前安装位置的 XIsland。',
      chapters: [[0,'多个会话'],[3,'审阅计划'],[8,'核对请求'],[13,'拒绝请求'],[16,'回复选项']],
      note: '用 XIsland 的示例会话演示审阅和回复。片中没有执行真实命令。',
      article: 'xisland-agent-hooks',
    },
    en: {
      goal: 'Bring your first coding session to the top edge',
      steps: [
        ['Choose an integration', 'Find your agent in the integration list below. Check whether it supports status, window navigation or approvals.'],
        ['Start a fresh session', 'Enable the integration and reopen your terminal or editor. Ask the agent to summarize one file in your project. Watch the top edge for activity.'],
        ['Return to the task', 'Expand the island and choose the session. Read the project and proposed action before responding to a permission request.'],
      ],
      tip: 'If status works but focusing a window fails, check Accessibility in Settings. Grant it to the copy of XIsland at its current location.',
      chapters: [[0,'Active sessions'],[3,'Read the plan'],[8,'Inspect a request'],[13,'Decline a request'],[16,'Answer a question']],
      note: 'XIsland’s sample sessions show how to review and respond. No commands were run.',
      article: 'xisland-agent-hooks',
    },
  },
  xnook: {
    zh: {
      goal: '把最常用的两项操作留在手边',
      steps: [
        ['找到工作区', 'Mac 上播放一首歌，把指针移到屏幕顶边。Windows 上打开主面板，进入画布编辑。'],
        ['安排常用组件', 'Mac 上试一次暂停和继续，再切换到日历。Windows 上把日历和便签放到相邻位置，保存布局。'],
        ['试一次实际任务', 'Mac 上新建一条笔记，填好标题和正文，点“完成”后按标题搜索。Windows 上退出编辑，确认组件仍在刚才的位置。'],
      ],
      tip: '两端布局不同。Mac 媒体卡片没有内容时，先确认播放器正在播放。Windows 版从画布开始，操作见下方实景图。',
      chapters: [[0,'展开媒体'],[4,'查看日历'],[7,'新建笔记'],[11,'记录清单'],[18,'保存并找回']], article: 'xnook-shortcuts-and-nookflow',
      note: 'Mac 版使用示例曲目。可以在片中看到「拍摄清单」保存后如何找回。下方另有 Windows 画布实景。',
    },
    en: {
      goal: 'Keep two everyday actions close at hand',
      steps: [
        ['Find your workspace', 'Play a song and move to the top of your Mac display. On Windows, open the home dashboard and edit the canvas.'],
        ['Arrange essentials', 'On Mac, pause and resume playback, then open Calendar. On Windows, place Calendar beside Notes and save the layout.'],
        ['Try a real task', 'On Mac, add a note with a title and body. Select Done and search for the title. On Windows, leave edit mode and check the widget positions.'],
      ],
      tip: 'If the Mac media card is empty, start playback in a supported player. On Windows start with the canvas shown in the screenshots.',
      chapters: [[0,'Media panel'],[4,'Calendar'],[7,'New note'],[11,'Write a list'],[18,'Save and reopen']], article: 'xnook-shortcuts-and-nookflow',
      note: 'Watch the Mac app switch from a sample track to notes, then save and reopen a checklist. Windows screenshots follow.',
    },
  },
  statux: {
    zh: {
      goal: '在终端里显示第一条状态行',
      steps: [
        ['安装匹配的版本', '在“关于本机”查看芯片类型，选择 Apple 芯片或 Intel 版本。装好后新开终端，运行 statux --help。'],
        ['检查集成环境', '运行 statux doctor，先看使用中的编程助手能否被找到。暂时用不到的集成可以留空。'],
        ['只保留常看字段', '运行 statux --tui 选择模型和上下文字段，按仓库说明接入 Claude Code、Codex 或 iTerm2。'],
      ],
      tip: '能显示模型却没有用量时，检查数据来源是否提供该字段。诊断输出若包含个人路径，请先遮盖再分享。',
      chapters: [[0,'查看命令'],[4,'显示状态行'],[11,'选择字段'],[15,'定制外观'],[19,'保存并验证']],
      note: '前后两次使用同一份示例数据。画面中的用量和费用仅供演示。',
    },
    en: {
      goal: 'Show your first terminal status line',
      steps: [
        ['Match the build', 'Check the chip in About This Mac. Choose Apple silicon or Intel, install the build and run statux --help in a new terminal.'],
        ['Check the environment', 'Run statux doctor. Check that it can find the agent you actually use. Leave other integrations unconfigured for now.'],
        ['Choose your widgets', 'Run statux --tui to pick model and context fields. Follow the setup for Claude Code, Codex or iTerm2.'],
      ],
      tip: 'Missing usage alongside a visible model often means the source did not supply that field. Redact personal paths before sharing diagnostics.',
      chapters: [[0,'Available commands'],[4,'Render a status line'],[11,'Choose a widget'],[15,'Customize the style'],[19,'Save and verify']],
      note: 'Both runs use the same sample input. Usage and cost are examples.',
    },
  },
  'claude-phone-control': {
    zh: {
      goal: '从自己的手机查看一个测试会话',
      steps: [
        ['先在电脑上确认环境', '按仓库中对应系统的说明，检查 Claude Code、AoE 和 Tailscale。只使用自己的设备，先设置独立的访问密码。'],
        ['在手机上连接', '启动服务，核对电脑端显示的地址，再用自己的手机扫描当次生成的二维码。只打开测试项目。'],
        ['用完关闭服务', '在电脑端按文档停止服务，再从手机刷新确认入口已经关闭。退出浏览器本身不会关闭电脑上的服务。'],
      ],
      tip: '把二维码和访问链接当作私密信息保管。连接失败时先检查电脑端服务状态，不要把配对画面发给他人。',
      chapters: [[0,'检查依赖'],[3,'查看命令'],[9,'手机端登录'],[13,'选择会话'],[17,'查看终端']],
      note: '手机横屏视图连接的是本机只读测试会话。未开启公网访问。',
    },
    en: {
      goal: 'Check one test session from your own phone',
      steps: [
        ['Prepare the host', 'Follow the platform guide for Claude Code, AoE and Tailscale. Use your own devices and set a unique access password first.'],
        ['Pair your phone', 'Start the service, verify the address on the host and scan the newly generated code from your phone. Open a test project.'],
        ['Close the connection', 'Stop the host service as documented. Refresh on the phone to confirm that access has ended. Closing a tab alone leaves the host running.'],
      ],
      tip: 'Keep the pairing link and QR code private. If pairing fails, check service status on the host before sharing any diagnostics.',
      chapters: [[0,'Check prerequisites'],[3,'Review the commands'],[9,'Mobile sign-in'],[13,'Select a session'],[17,'Read the terminal']],
      note: 'The mobile browser view connects to a read-only session on the same machine. No public tunnel was opened.',
    },
  },
  'cursor-source-analyzer': {
    zh: {
      goal: '从一次代码提问追到上下文的来源',
      steps: [
        ['打开本地面板', '按仓库说明准备 Python 和 Node.js 环境。在项目目录按快速开始启动前后端，打开终端列出的本地地址。'],
        ['从索引开始', '从左侧菜单打开“架构总览”，再看“代码库索引”和“上下文管理”。沿连线查看代码片段如何进入上下文。'],
        ['核对一条结论', '打开对应的分析页面，检查资料的版本、出处和推断标识，再决定是否用在自己的技术说明里。'],
      ],
      tip: '网页能打开但没有数据时，检查后端是否也已启动。前端开发服务器与后端使用不同端口。',
      chapters: [[0,'功能总览'],[3,'架构图'],[10,'代码库索引'],[16,'上下文管理'],[21,'工具对比']],
      note: '从架构图进入代码索引，再对照上下文管理和工具对比页。',
    },
    en: {
      goal: 'Trace the context behind a coding question',
      steps: [
        ['Open the local dashboard', 'Prepare Python and Node.js as described in the repository. Start both services from the project and open the local address printed in your terminal.'],
        ['Follow the index', 'Use the sidebar to open the architecture graph, codebase index and context manager. Follow the edges to see where snippets come from.'],
        ['Verify a conclusion', 'Open the corresponding analysis. Check its version, sources and inference labels before citing it in your own notes.'],
      ],
      tip: 'If the page opens without data, check the backend. The development server and the API use different ports.',
      chapters: [[0,'Feature map'],[3,'Architecture graph'],[10,'Codebase indexing'],[16,'Context management'],[21,'Compare tools']],
      note: 'Follow the architecture graph to indexing, context management and tool comparisons.',
    },
  },
  omnicrawl: {
    zh: {
      goal: '把一份本地 HTML 转换为 Markdown',
      steps: [
        ['准备环境', '在独立的 Python 虚拟环境内运行 pip install omnicrawl-core，再运行 omnicrawl --help 查看命令列表。'],
        ['转换示例文件', '下载本页的 garden.html。在文件所在目录打开终端，运行 omnicrawl convert garden.html。这个示例只读取本地文件。'],
        ['检查输出', '核对 Roof garden 标题、加粗的 9 am 和两条列表。想保留结果时，在命令末尾加上 --output garden.md。'],
      ],
      tip: '找不到文件时先核对目录。如果提示无法导入 selectolax.parser，可在独立虚拟环境里使用本次验证过的 selectolax 0.4.13。',
      chapters: [[0,'查看 HTML'],[5,'运行转换'],[10,'对照 Markdown']],
      note: '按本地命令的实际输入和输出制作。无需访问外站。',
    },
    en: {
      goal: 'Convert a local HTML file to Markdown',
      steps: [
        ['Prepare a clean environment', 'Run pip install omnicrawl-core in a Python virtual environment. Use omnicrawl --help to check the available commands.'],
        ['Convert the sample', 'Download garden.html here. Open a terminal in the same directory and run omnicrawl convert garden.html. The sample uses a local file.'],
        ['Check the output', 'Verify the Roof garden heading, bold 9 am and two list items. Append --output garden.md to the command to save the result.'],
      ],
      tip: 'Check your working directory if the file is missing. For a selectolax.parser import error, try selectolax 0.4.13 in your virtual environment. That version worked for this example.',
      chapters: [[0,'Local HTML'],[5,'Run convert'],[10,'Verify Markdown']],
      note: 'Illustrated using actual local input and output. No external site is used.',
    },
  },
  'skeleton-anatomy': {
    zh: {
      goal: '找到额骨，再从侧面辨认它',
      steps: [
        ['打开模型', '点击在线体验，等骨骼模型出现。用鼠标拖动或单指滑动，先看清全身的朝向。'],
        ['定位一块骨头', '打开骨骼列表，搜索“额骨”并选中结果。对照模型上的高亮和详情里的名称。'],
        ['换一个角度', '用滚轮或双指放大，旋转到侧面观察它和顶骨的位置关系。用预设视角回到正面。'],
      ],
      tip: '模型加载需要 WebGL。如果画面空白，先检查硬件加速和网络，换到支持 WebGL 的浏览器后重试。',
      chapters: [[0,'旋转模型'],[5,'定位额骨'],[10,'聚焦颅骨'],[16,'查看标志点'],[19,'查看眉间'],[23,'收藏视角']],
      note: '从全身视图定位额骨，点开「眉间」标志点并收藏观察角度。',
    },
    en: {
      goal: 'Locate the frontal bone and examine it in profile',
      steps: [
        ['Load the model', 'Open the online app and wait for the skeleton. Drag with a mouse or one finger to get your bearings.'],
        ['Find a bone', 'Open the list, search for Frontal Bone and select a result. Match the highlighted structure with its name in the detail view.'],
        ['Change the angle', 'Zoom with the wheel or a pinch, turn to the side and compare the frontal and parietal bones. Use a preset to return to the front.'],
      ],
      tip: 'The viewer needs WebGL. For a blank canvas, check the network and hardware acceleration, then retry in a WebGL-capable browser.',
      chapters: [[0,'Orbit the model'],[5,'Find the frontal bone'],[10,'Frame the skull'],[16,'Show landmarks'],[19,'Inspect the glabella'],[23,'Save a view']],
      note: 'Find the frontal bone, inspect the glabella landmark and save the view.',
    },
  },
  tollow: {
    zh: {
      goal: '练完一小段文字，再回看容易打错的地方',
      steps: [
        ['登录并挑选一段', '从在线体验进入，登录商城后回到 Tollow。在书库中选一本书和章节，也可以导入自己的文本。'],
        ['跟着光标打字', '点按正文开始输入。英文空格和标点也要跟着原文输入。遇到标记的错字，先核对输入法和全角、半角。'],
        ['查看练习记录', '练习中选一段文字，按需添加笔记和标签，再点“收藏原文”。以后从“我的收藏”回到原文，也可以在分析页查看练习记录。'],
      ],
      tip: '免费体验按账号保存在当前浏览器。找不到收藏时先核对账号、设备和浏览器。清除站点数据可能移除本机记录，跨设备同步需有相应权限。',
      chapters: [[0,'选择章节'],[7,'跟打原文'],[15,'收藏一段'],[24,'找回收藏']],
      note: '用《论语》演示跟打和收藏。文字由程序输入，画面中的速度不代表真人成绩。',
    },
    en: {
      goal: 'Practice a paragraph and find the tricky parts',
      steps: [
        ['Choose a passage', 'Open the online app. Sign in to the store and return to Tollow. Pick a book and chapter or import your own text.'],
        ['Follow the caret', 'Focus the passage and type, including punctuation and spaces. For flagged characters, check the keyboard layout and character width.'],
        ['Review the session', 'Select a passage during practice and save it with optional tags. Revisit the original from Favorites and check your sessions in Analytics.'],
      ],
      tip: 'The free experience saves data in this browser for your account. Check the account, device and browser. Clearing site data may erase local records. Cross-device sync requires the corresponding access.',
      chapters: [[0,'Choose a chapter'],[7,'Type along'],[15,'Save a passage'],[24,'Review favorites']],
      note: 'This excerpt from The Analects was typed automatically. The speed shown is for demonstration only.',
    },
  },
  'chakra-visualizer': {
    zh: {
      goal: '让镜头识别第一组手势',
      steps: [
        ['读一遍动作顺序', '打开在线体验，选择新手难度和一个招式。在教学里看清手掌朝向，先记住第一个动作。'],
        ['主动打开摄像头', '点击“开启摄像头”，在浏览器提示中允许本站使用。让双手和指尖都留在画面内，尽量使用均匀的正面光线。'],
        ['按提示依次完成', '对照手部关节标记调整姿势，等当前动作确认后再换下一个。完成整组后观察特效。'],
      ],
      tip: '出现权限拒绝时，在地址栏的站点设置中检查相机权限，再检查系统相机权限和其他占用镜头的应用。',
      chapters: [[0,'手势指南'],[7,'右手招式'],[13,'分步练习'],[18,'左手招式'],[23,'准备练习']],
      note: '移动版教学预览会标明使用左手还是右手。摄像头未开启。',
    },
    en: {
      goal: 'Have the camera recognize your first sequence',
      steps: [
        ['Preview the signs', 'Open the experience, choose the novice level and pick a technique. Look at palm orientation and rehearse the first pose.'],
        ['Enable your camera', 'Select Activate Webcam and allow camera access in the browser prompt. Keep both hands and all fingertips in even frontal light.'],
        ['Follow the sequence', 'Adjust your pose using the landmarks. Wait for confirmation of each sign before changing to the next one, then watch the effect.'],
      ],
      tip: 'For permission errors, check camera access in site settings and system settings. Close other apps that are using the camera.',
      chapters: [[0,'Gesture guide'],[7,'Right-hand gesture'],[13,'Follow the steps'],[18,'Left-hand gesture'],[23,'Before practice']],
      note: 'The mobile tutorial shows which hand to use. The camera stayed off.',
    },
  },
  'webgl-fluid-sim': {
    zh: {
      goal: '先画出一条流线，再尝试隔空控制',
      steps: [
        ['在画布上画一个圈', '点击在线体验。用鼠标拖动或用手指划过画布，不用摄像头也可以观察流体。'],
        ['调整质量', '打开浮动控制面板，切换质量并画相同的轨迹。停顿明显时降低质量，检查暂停开关是否已关闭。'],
        ['想用手势时再授权', '打开“手势控制”，允许使用摄像头。待模型加载后，把手掌移到光线充足的位置，慢慢移动指尖。'],
      ],
      tip: '画布能动但手势没反应时，先检查镜头权限和模型加载提示。也可以关闭手势，继续用指针操作。',
      chapters: [[0,'绘制流线'],[5,'交叠颜色'],[10,'暂停观察'],[15,'再次溅射']],
      note: '用鼠标拖动、暂停并按空格键溅射。全程无需摄像头。',
    },
    en: {
      goal: 'Paint a current, then try hands-free control',
      steps: [
        ['Draw a circle', 'Open the experience and drag a finger or mouse across the canvas. This works with the camera off.'],
        ['Adjust quality', 'Open the floating control panel and compare the same stroke at two quality levels. Lower the setting for slow devices and check that Pause is off.'],
        ['Opt into gestures', 'Enable gesture control, grant camera access and wait for the model. Move your fingertips slowly in good light.'],
      ],
      tip: 'If drawing works but gestures do not, check camera permissions and the model loading message. Turn gestures off to keep drawing with a pointer.',
      chapters: [[0,'Draw a stroke'],[5,'Layer colors'],[10,'Freeze the flow'],[15,'Add a burst']],
      note: 'Drag, pause and press Space for a burst of color. No camera is needed.',
    },
  },
  'ex-memory': {
    zh: {
      goal: '先用虚构样例跑通一次导入和对话',
      steps: [
        ['登录并配置模型', '通过在线体验登录商城。在应用设置里分别配置对话模型和文本向量模型，先确认提供方的费用与数据处理规则。'],
        ['导入虚构样例', '打开创建镜像入口，先用示例文本检查人物和说话顺序。确认无误后再创建，等待处理完成。'],
        ['提问并核实来源', '问一个能在样例中找到答案的问题。对照原文检查回复，发现人物或记忆有误时进行纠正。'],
      ],
      tip: '镜像回复由模型生成，可能有误。真实导入仅使用本人或已获授权的记录。在线处理和模型调用的数据说明见隐私说明。',
      chapters: [[0,'新建镜像'],[4,'选择示例'],[7,'指定说话人'],[12,'补充背景'],[17,'导入前核对']], article: 'ex-memory-first-import',
      note: '片中使用测试配置和虚构对话，停在导入确认页。未上传记录或调用模型。',
    },
    en: {
      goal: 'Try one import and conversation with fictional data',
      steps: [
        ['Sign in and set up models', 'Open the online app and sign in. Configure chat and embedding models separately. Check your providers’ charges and data policies first.'],
        ['Use a fictional sample', 'Start creating a mirror with sample text. Check the speakers and sequence, confirm creation and wait for processing.'],
        ['Check a response', 'Ask something answered by the sample. Compare the generated answer with the text and correct any wrong memories or speaker details.'],
      ],
      tip: 'Generated responses may be wrong. Import only your own or authorized records. Review the privacy information before using real content.',
      chapters: [[0,'New mirror'],[4,'Sample chat'],[7,'Choose a speaker'],[12,'Add context'],[17,'Before import']], article: 'ex-memory-first-import',
      note: 'The demo uses test settings and a fictional chat. It stops before upload or model use.',
    },
  },
  'ui-design-system': {
    zh: {
      goal: '给一张登录表单做设计检查',
      steps: [
        ['查看技能说明', '从本页源码入口下载并解压，先读 SKILL.md，再把完整技能目录放到编码助手指定的位置。已有同名目录时先备份。'],
        ['指定一项任务', '提供登录页和使用场景，让助手先提出字体、颜色、按钮和输入错误反馈的改进方案。'],
        ['在真实尺寸下验收', '用手机宽度重新打开页面，再用 Tab 走完输入框和提交按钮。确认焦点、错误提示和文字都清晰。'],
      ],
      tip: '助手找不到技能时先检查目录层级和文件名，再按对应工具的说明重新加载。站内提供介绍和源码入口。',
      chapters: [[0,'项目说明'],[3,'复制技能包'],[9,'核对目录'],[15,'风格选型'],[20,'需求示例'],[25,'设计审查']],
      note: '示例将本页源码包复制到隔离的 Codex 技能目录，再查看项目文档中的风格表和审查案例。',
    },
    en: {
      goal: 'Review the design of one sign-in form',
      steps: [
        ['Read the skill', 'Download this package from the source link and read SKILL.md. Back up any same-name folder before copying the complete skill into your agent’s skills directory.'],
        ['Scope the brief', 'Provide the page and usage context. Ask for a proposal covering typography, color, buttons and validation feedback.'],
        ['Verify at actual widths', 'Check a narrow mobile viewport, then Tab through the inputs and submit button. Confirm that focus, errors and text remain visible.'],
      ],
      tip: 'If the agent cannot find the skill, verify the directory depth and filename, then reload as described in its documentation.',
      chapters: [[0,'Read the overview'],[3,'Copy the skill'],[9,'Check the files'],[15,'Compare styles'],[20,'Example brief'],[25,'Review the audit']],
      note: 'The demo copies this package into a test Codex skills folder, then walks through the style table and audit example in the guide.',
    },
  },

  duocast: {
    zh: {
      goal: '让两路输出播放同一段声音',
      steps: [
        ['先选本地音频', '接好两个输出设备，把音量调低。打开对应系统的 DuoCast，先播放一段有清晰节拍的本地音频。'],
        ['逐路检查输出', '为第一路选择扬声器并确认有声音，再为第二路选择另一台设备。分别调整两路音量，确保设备选对。'],
        ['对齐节拍', '听两路的节拍，给较早响起的那一路逐步增加延迟。对齐后再尝试系统声音或调整均衡器。'],
      ],
      tip: '系统声音无信号时检查系统录音权限。蓝牙延迟可能波动，两副蓝牙耳机能否同时播放取决于设备与系统。',
      chapters: [[0,'查看音源'],[3,'独立音量'],[8,'补偿延迟'],[11,'分路均衡'],[16,'复位与停止']], article: 'duocast-first-play',
      note: 'Mac 版使用静音文件演示两路输出的音量、延迟和均衡器。下方另有 Windows 实景图。',
    },
    en: {
      goal: 'Play one track through two outputs',
      steps: [
        ['Start with a local track', 'Connect two output devices and lower their volume. Open the build for your system and play a local track with a clear beat.'],
        ['Check each route', 'Select speakers for the first route, confirm playback and choose another device for the second. Change each volume to verify the assignment.'],
        ['Align the beat', 'Add delay gradually to the earlier output. Once the beats align, try system audio or adjust the equalizer.'],
      ],
      tip: 'If system audio is silent, check recording permissions. Bluetooth latency varies and simultaneous playback on two Bluetooth headsets depends on the devices and system.',
      chapters: [[0,'Audio source'],[3,'Channel levels'],[8,'Delay adjustment'],[11,'Per-route EQ'],[16,'Reset and stop']], article: 'duocast-first-play',
      note: 'The Mac demo uses a silent file to show level, delay and EQ controls on two outputs. Windows screenshots follow.',
    },
  },
  maclike: {
    zh: {
      goal: '改一个桌面选项，再验证能否恢复',
      steps: [
        ['打开 Core', '在 Windows 10 或 11 x64 上准备 .NET 9 桌面运行时。解压运行包并打开 MacLikeCore.exe，查看体检和组件列表。'],
        ['保存当前快照', '打开“快照”，点“新建快照”，确认列表出现时间和文件名。回到“主题”，先试着改一项，例如强调色。'],
        ['检查和恢复', '应用后核对实际变化。如果效果不合适，从快照恢复主题，再运行一次体检。'],
      ],
      tip: 'Core 管理配置，不会自动装齐第三方组件。缺少组件时按仓库说明查看整合包。主题快照不能代替系统备份。',
      chapters: [[0,'桌面总览'],[3,'检查组件'],[7,'重新体检'],[13,'新建快照'],[17,'主题预览']],
      note: '在 Windows 11 虚拟机中完成体检并创建快照。强调色和圆角只做预览，未应用到系统。',
    },
    en: {
      goal: 'Change one desktop option and test recovery',
      steps: [
        ['Open Core', 'Install the .NET 9 Desktop Runtime on Windows 10 or 11 x64. Extract the build, start MacLikeCore.exe and review Health and Components.'],
        ['Save a snapshot', 'Open Snapshots, create a snapshot and check the timestamp and filename in the list. Return to Theme and try changing just the accent color.'],
        ['Verify and restore', 'Apply the change and inspect the result. If needed, restore the theme snapshot and run the health check again.'],
      ],
      tip: 'Core manages configuration. Use the repository guide for third-party component installation. A theme snapshot is separate from a full system backup.',
      chapters: [[0,'Overview'],[3,'Components'],[7,'Run a check'],[13,'Create a snapshot'],[17,'Theme preview']],
      note: 'The Windows 11 virtual machine ran a health check and saved a snapshot. Theme changes stayed in preview.',
    },
  },
  'selection-translator': {
    zh: {
      goal: '查词、收藏，再写一份可复用的任务稿',
      steps: [
        ['查一个词', '打开“输入翻译”，输入 motion 并点“翻译”。也可以在原文中选词后按 ⌥D，或在图片上按 ⌥O 框选文字。'],
        ['收藏并复习', '点亮译文旁的星标，按 ⌥L 打开历史与生词本。搜索 motion，核对单词和释义。'],
        ['生成任务稿', '打开“Codex 任务”，写下“登录按钮加载时防止重复提交”，点“本机生成”。补充失败后如何重试，再次生成并比较两份结果。'],
      ],
      tip: '如果快捷键无响应，检查辅助功能权限和按键冲突。升级后系统仍可能显示旧的应用包名 SelectionTranslator.app。',
      chapters: [[0,'离线查词'],[7,'收藏单词'],[10,'打开生词本'],[17,'写下需求'],[23,'生成任务稿'],[28,'补充再生成']],
      note: '本地词典和任务稿均在 Mac 上运行。演示没有把任务发送给 Codex。',
    },
    en: {
      goal: 'Look up a word, save it and draft a reusable task brief',
      steps: [
        ['Look up a word', 'Open Input Translation, type “motion” and choose Translate. You can also select text and press ⌥D, or press ⌥O to capture text in an image.'],
        ['Save and review', 'Star the translation, then press ⌥L to open History and Vocabulary. Search for “motion” to review its meaning.'],
        ['Draft a task', 'Open Codex Tasks, describe how the sign-in button should prevent duplicate submissions and generate a draft locally. Add a retry requirement and regenerate to compare.'],
      ],
      tip: 'Check Accessibility and shortcut conflicts if nothing happens. macOS may still show the original application bundle name SelectionTranslator.app.',
      chapters: [[0,'Offline lookup'],[7,'Save the word'],[10,'Open the word list'],[17,'Write a brief'],[23,'Draft a task'],[28,'Refine the draft']],
      note: 'The dictionary lookup and draft generation ran locally on a Mac. Nothing was sent to Codex.',
    },
  },
  'lantern-vale': {
    zh: {
      goal: '从文长老手中接灯，赶到第一座风车',
      steps: [
        ['从村口出发', '打开游戏，点击画面或按 Enter 开始。用 WASD、方向键或触屏方向按钮走近 Elder Wen，按 E 或“互动”接灯。'],
        ['沿路送灯', '按 M 或“地图”确认风车方向，在路上按住 Shift 跑步。靠近灯车按 E 上下车，到地标旁再按 E 挂灯。'],
        ['看夜幕的位置', '检查地图上从西侧推进的夜幕和已点亮的路线。火光变弱时先回到灯罩内，再规划下一段。'],
      ],
      tip: '建议横屏游玩。按顶部暂停键查看操作或返回产品页。本局进度只保留在当前页面，刷新会重新开始。',
      chapters: [[0,'进入山谷'],[2,'灯车与夜幕'],[11,'点灯节庆']],
      note: '用游戏内演示场景录制，包含点灯后的结局预览。',
    },
    en: {
      goal: 'Pick up the lanterns and reach the windmill',
      steps: [
        ['Start in the village', 'Click the scene or press Enter. Use WASD, arrow keys or the touch pad to reach Elder Wen. Press E or Act to collect the lanterns.'],
        ['Follow the road', 'Use M or Map to find the mill and hold Shift to run. Press E near the cart to board or leave it, then E at the landmark to light it.'],
        ['Watch the night front', 'Check the front approaching from the west on the map. Return to a lit dome if your flame is low, then plan the next leg.'],
      ],
      tip: 'Landscape works best. Open the pause menu for controls or to return. Progress stays on this page only and resets when you refresh.',
      chapters: [[0,'Enter the vale'],[2,'Cart and night'],[11,'Lantern festival']],
      note: 'Recorded with in-game demo scenes. Includes a preview of the ending.',
    },
  },
  'meteor-kart-gp': {
    zh: {
      goal: '跑完第一圈，做一次漂移加速',
      steps: [
        ['起步', '点击画面或按 Enter，等倒计时结束。按住 ↑ 或 W 加速，按左右方向键转弯。手机上可以按住屏幕方向键。'],
        ['试一次漂移', '入弯时同时按住 Shift 和转向键，看到蓄力反馈后松开 Shift。触屏使用“漂移”键。'],
        ['用道具冲线', '驶过道具箱，按空格或“道具”使用。看右侧排名和小地图，完成三圈后查看结算。'],
      ],
      tip: 'R 会直接重新开赛，M 切换静音。手机建议横屏。使用顶部暂停键查看控制说明或返回产品页。',
      chapters: [[0,'赛道介绍'],[2,'起跑倒计时'],[8,'过弯与道具']],
      note: '取自游戏内录制，过弯片段使用内置演示车手。',
    },
    en: {
      goal: 'Finish lap one with a drift boost',
      steps: [
        ['Launch', 'Click the track or press Enter and wait for the countdown. Hold ↑ or W to accelerate and steer with the left and right arrows. Touch controls are available on mobile.'],
        ['Charge a drift', 'Hold Shift and steer into a turn. Release Shift after the charge builds. On touch screens use Drift.'],
        ['Race to the line', 'Drive through an item box, then press Space or Item. Watch the minimap and standings and finish all three laps.'],
      ],
      tip: 'R restarts the race immediately. M toggles sound. Use landscape on phones and open the pause menu to check the controls or return.',
      chapters: [[0,'The circuit'],[2,'Countdown'],[8,'Turns and items']],
      note: 'Captured in the game. The cornering segment uses its built-in demo driver.',
    },
  },

  'wechat-bridge': {
    zh: {
      goal: '在只读模式下切换一次助手',
      steps: [
        ['准备本地环境', '先确认微信已开通 ClawBot，并在本机配置好要用的助手。按仓库说明用 Python 3.12 创建独立环境并安装项目。'],
        ['运行预检并配对', '使用 wechat-bridge init-config 初始化配置，限制允许访问的目录。运行 preflight 后，在自己设备上扫码登录并用 doctor 检查状态。'],
        ['确认当前助手', '启动本机服务后，在机器人的会话里发 /status。用 /use agy 或 /use codex 切换后，再发 /status 核对当前助手、目录和只读模式。'],
      ],
      tip: '没有响应时，先检查本机进程、账号绑定和允许的工作目录。不同账号使用独立的数据目录，配对信息留在本机。',
      chapters: [[0,'检查只读状态'],[1,'切到 Antigravity'],[2,'切回 Codex']],
      note: '本页是操作示意，只切换示例画面。不会连接微信、登录账号或执行命令。',
    },
    en: {
      goal: 'Switch agents once in read-only mode',
      steps: [
        ['Prepare locally', 'Check that your WeChat account has ClawBot and set up the agents locally. Follow the repository instructions to install in an isolated Python 3.12 environment.'],
        ['Check and pair', 'Run wechat-bridge init-config and limit allowed folders. Run preflight, complete QR pairing on your devices and verify the session with doctor.'],
        ['Check the active agent', 'Start the service and send /status to your bot. Switch with /use agy or /use codex, then use /status again to verify the agent, folder and read-only mode.'],
      ],
      tip: 'Check the host process, owner binding and allowed folders first. Keep pairing information local and use separate data directories for different accounts.',
      chapters: [[0,'Read-only status'],[1,'Use Antigravity'],[2,'Return to Codex']],
      note: 'Interactive illustration only. No WeChat connection, sign-in or command execution.',
    },
  },
  'muse-wechat-bridge': {
    zh: {
      goal: '在常驻设备上完成一次受控的消息测试',
      steps: [
        ['准备常驻环境', '先读仓库的 SKILL.md。确认已开通微信 ClawBot，并为桥接工具配置独立的虚拟环境和数据目录。'],
        ['检查登录和绑定', '按快速开始运行 ilink.py preflight。在自己的设备上扫码并完成登录，用 doctor 检查状态，确认只绑定了预期账号。'],
        ['接入轮询', '按 examples/muse-hook 的说明启用常驻 hook。向自己的机器人发送不含个人信息的测试内容，再核对接收和回复状态。'],
      ],
      tip: '回复等待补发时，先给机器人发一条消息刷新会话窗口。状态不确定时先核对接收端，避免重复发送。',
      chapters: [[0,'检查运行环境'],[1,'转交给 Muse'],[2,'查看待补发']],
      note: '本地流程示意。切换步骤不会发消息、读取聊天或访问真实队列。',
    },
    en: {
      goal: 'Check one message on an always-on host',
      steps: [
        ['Prepare the host', 'Read SKILL.md in the repository. Confirm ClawBot access and prepare a dedicated virtual environment and data directory.'],
        ['Verify pairing', 'Follow the quick start to run ilink.py preflight. Pair on your own devices, finish login and use doctor to verify the expected owner.'],
        ['Start polling', 'Follow examples/muse-hook to enable the persistent hook. Send a harmless test message to your own bot and verify receipt and reply status.'],
      ],
      tip: 'For deferred replies, message the bot to refresh the reply window. For uncertain delivery, check the receiving device before resending.',
      chapters: [[0,'Preflight'],[1,'Pass to Muse'],[2,'Deferred replies']],
      note: 'Local illustration. Changing steps sends no messages and reads no real chats or queues.',
    },
  },
};

export function getProductGuide(id: string, locale: Locale): ProductGuide {
  return guides[id as ProductId][locale];
}
