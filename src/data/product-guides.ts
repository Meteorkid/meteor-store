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
      chapters: [[0,'查看请求'],[4,'多个会话'],[10,'收起到顶边']],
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
      chapters: [[0,'Review a request'],[4,'Multiple sessions'],[10,'Compact view']],
      article: 'xisland-agent-hooks',
    },
  },
  xnook: {
    zh: {
      goal: '把最常用的两项操作留在手边',
      steps: [
        ['找到工作区', 'Mac 上播放一首歌，把指针移到屏幕顶边。Windows 上打开主面板，进入画布编辑。'],
        ['安排常用组件', 'Mac 上试一次暂停和继续，再切换到日历。Windows 上把日历和便签放到相邻位置，保存布局。'],
        ['试一次实际任务', 'Mac 上用一份测试文件试试托盘的拖入与取出。Windows 上退出编辑，确认组件仍在刚才的位置。'],
      ],
      tip: '两端布局不同。Mac 媒体卡片没有内容时，先确认播放器正在播放。Windows 版从画布开始，操作见下方实景图。',
      chapters: [[0,'展开面板'],[5,'控制媒体'],[10,'查看日历']], article: 'xnook-shortcuts-and-nookflow',
      note: '影片为 macOS 版，画廊另有 Windows 画布实景。',
    },
    en: {
      goal: 'Keep two everyday actions close at hand',
      steps: [
        ['Find your workspace', 'Play a song and move to the top of your Mac display. On Windows, open the home dashboard and edit the canvas.'],
        ['Arrange essentials', 'On Mac, pause and resume playback, then open Calendar. On Windows, place Calendar beside Notes and save the layout.'],
        ['Try a real task', 'On Mac, drag a sample file into the shelf and back out. On Windows, leave edit mode and check that the widgets stayed in place.'],
      ],
      tip: 'If the Mac media card is empty, start playback in a supported player. On Windows start with the canvas shown in the screenshots.',
      chapters: [[0,'Expand the panel'],[5,'Control playback'],[10,'View calendar']], article: 'xnook-shortcuts-and-nookflow',
      note: 'The film shows macOS. Find the Windows dashboard in the gallery.',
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
      chapters: [[0,'终端概览'],[3,'读取用量'],[7,'调整字段']],
    },
    en: {
      goal: 'Show your first terminal status line',
      steps: [
        ['Match the build', 'Check the chip in About This Mac. Choose Apple silicon or Intel, install the build and run statux --help in a new terminal.'],
        ['Check the environment', 'Run statux doctor. Check that it can find the agent you actually use. Leave other integrations unconfigured for now.'],
        ['Choose your widgets', 'Run statux --tui to pick model and context fields. Follow the setup for Claude Code, Codex or iTerm2.'],
      ],
      tip: 'Missing usage alongside a visible model often means the source did not supply that field. Redact personal paths before sharing diagnostics.',
      chapters: [[0,'Terminal overview'],[3,'Read usage'],[7,'Choose fields']],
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
      chapters: [[0,'电脑端启动'],[3,'手机端配对'],[7,'会话状态']],
      note: '配对流程示意。真实连接只使用你自己电脑上生成的入口。',
    },
    en: {
      goal: 'Check one test session from your own phone',
      steps: [
        ['Prepare the host', 'Follow the platform guide for Claude Code, AoE and Tailscale. Use your own devices and set a unique access password first.'],
        ['Pair your phone', 'Start the service, verify the address on the host and scan the newly generated code from your phone. Open a test project.'],
        ['Close the connection', 'Stop the host service as documented. Refresh on the phone to confirm that access has ended. Closing a tab alone leaves the host running.'],
      ],
      tip: 'Keep the pairing link and QR code private. If pairing fails, check service status on the host before sharing any diagnostics.',
      chapters: [[0,'Start on host'],[3,'Pair a phone'],[7,'Session state']],
      note: 'Pairing illustration. Use only a link generated on your own computer.',
    },
  },
  'cursor-source-analyzer': {
    zh: {
      goal: '从一次代码提问追到上下文的来源',
      steps: [
        ['打开本地面板', '按仓库说明准备 Python 和 Node.js 环境。在项目目录按快速开始启动前后端，打开终端列出的本地地址。'],
        ['从索引开始', '用全局搜索查找“索引”或“上下文”，从结果进入架构图。沿连线查看代码片段如何进入上下文。'],
        ['核对一条结论', '打开对应的分析页面，检查资料的版本、出处和推断标识，再决定是否用在自己的技术说明里。'],
      ],
      tip: '网页能打开但没有数据时，检查后端是否也已启动。前端开发服务器与后端使用不同端口。',
      chapters: [[0,'分析总览'],[3,'模块关系'],[6,'上下文路径']],
    },
    en: {
      goal: 'Trace the context behind a coding question',
      steps: [
        ['Open the local dashboard', 'Prepare Python and Node.js as described in the repository. Start both services from the project and open the local address printed in your terminal.'],
        ['Follow the index', 'Search for indexing or context, open a result and follow the graph edges to see how snippets reach the context builder.'],
        ['Verify a conclusion', 'Open the corresponding analysis. Check its version, sources and inference labels before citing it in your own notes.'],
      ],
      tip: 'If the page opens without data, check the backend. The development server and the API use different ports.',
      chapters: [[0,'Analysis overview'],[3,'Module links'],[6,'Context path']],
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
      chapters: [[0,'全身视图'],[6,'手部细节'],[11,'定位骨骼']],
    },
    en: {
      goal: 'Locate the frontal bone and examine it in profile',
      steps: [
        ['Load the model', 'Open the online app and wait for the skeleton. Drag with a mouse or one finger to get your bearings.'],
        ['Find a bone', 'Open the list, search for Frontal Bone and select a result. Match the highlighted structure with its name in the detail view.'],
        ['Change the angle', 'Zoom with the wheel or a pinch, turn to the side and compare the frontal and parietal bones. Use a preset to return to the front.'],
      ],
      tip: 'The viewer needs WebGL. For a blank canvas, check the network and hardware acceleration, then retry in a WebGL-capable browser.',
      chapters: [[0,'Whole skeleton'],[6,'Hand detail'],[11,'Locate a bone']],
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
      chapters: [[0,'浏览书库'],[5,'选择章节'],[10,'开始练习']],
    },
    en: {
      goal: 'Practice a paragraph and find the tricky parts',
      steps: [
        ['Choose a passage', 'Open the online app. Sign in to the store and return to Tollow. Pick a book and chapter or import your own text.'],
        ['Follow the caret', 'Focus the passage and type, including punctuation and spaces. For flagged characters, check the keyboard layout and character width.'],
        ['Review the session', 'Select a passage during practice and save it with optional tags. Revisit the original from Favorites and check your sessions in Analytics.'],
      ],
      tip: 'The free experience saves data in this browser for your account. Check the account, device and browser. Clearing site data may erase local records. Cross-device sync requires the corresponding access.',
      chapters: [[0,'Browse the library'],[5,'Select a chapter'],[10,'Start typing']],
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
      chapters: [[0,'识别手势'],[4,'按顺序完成'],[11,'特效触发']],
    },
    en: {
      goal: 'Have the camera recognize your first sequence',
      steps: [
        ['Preview the signs', 'Open the experience, choose the novice level and pick a technique. Look at palm orientation and rehearse the first pose.'],
        ['Enable your camera', 'Select Activate Webcam and allow camera access in the browser prompt. Keep both hands and all fingertips in even frontal light.'],
        ['Follow the sequence', 'Adjust your pose using the landmarks. Wait for confirmation of each sign before changing to the next one, then watch the effect.'],
      ],
      tip: 'For permission errors, check camera access in site settings and system settings. Close other apps that are using the camera.',
      chapters: [[0,'Hand tracking'],[4,'Match the signs'],[11,'Trigger the effect']],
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
      chapters: [[0,'指针绘制'],[5,'颜色混合'],[10,'流体扩散']],
    },
    en: {
      goal: 'Paint a current, then try hands-free control',
      steps: [
        ['Draw a circle', 'Open the experience and drag a finger or mouse across the canvas. This works with the camera off.'],
        ['Adjust quality', 'Open the floating control panel and compare the same stroke at two quality levels. Lower the setting for slow devices and check that Pause is off.'],
        ['Opt into gestures', 'Enable gesture control, grant camera access and wait for the model. Move your fingertips slowly in good light.'],
      ],
      tip: 'If drawing works but gestures do not, check camera permissions and the model loading message. Turn gestures off to keep drawing with a pointer.',
      chapters: [[0,'Pointer strokes'],[5,'Mix colors'],[10,'Watch diffusion']],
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
      chapters: [[0,'导入记录'],[4,'选择对话'],[8,'查看回复']], article: 'ex-memory-first-import',
    },
    en: {
      goal: 'Try one import and conversation with fictional data',
      steps: [
        ['Sign in and set up models', 'Open the online app and sign in. Configure chat and embedding models separately. Check your providers’ charges and data policies first.'],
        ['Use a fictional sample', 'Start creating a mirror with sample text. Check the speakers and sequence, confirm creation and wait for processing.'],
        ['Check a response', 'Ask something answered by the sample. Compare the generated answer with the text and correct any wrong memories or speaker details.'],
      ],
      tip: 'Generated responses may be wrong. Import only your own or authorized records. Review the privacy information before using real content.',
      chapters: [[0,'Import records'],[4,'Select a chat'],[8,'Review a response']], article: 'ex-memory-first-import',
    },
  },
  'ui-design-system': {
    zh: {
      goal: '给一张登录表单做设计检查',
      steps: [
        ['查看技能说明', '打开源码仓库，先读 SKILL.md 和安装说明。选择与你的编码助手匹配的技能目录，在测试项目中启用。'],
        ['指定一项任务', '提供登录页和使用场景，让助手先提出字体、颜色、按钮和输入错误反馈的改进方案。'],
        ['在真实尺寸下验收', '用手机宽度重新打开页面，再用 Tab 走完输入框和提交按钮。确认焦点、错误提示和文字都清晰。'],
      ],
      tip: '助手找不到技能时先检查目录层级和文件名，再按对应工具的说明重新加载。站内提供介绍和源码入口。',
      chapters: [[0,'查看规范'],[4,'浏览组件'],[7,'比较色阶']],
    },
    en: {
      goal: 'Review the design of one sign-in form',
      steps: [
        ['Read the skill', 'Open the repository and review SKILL.md and the setup guide. Select the directory for your coding agent and enable the skill in a test project.'],
        ['Scope the brief', 'Provide the page and usage context. Ask for a proposal covering typography, color, buttons and validation feedback.'],
        ['Verify at actual widths', 'Check a narrow mobile viewport, then Tab through the inputs and submit button. Confirm that focus, errors and text remain visible.'],
      ],
      tip: 'If the agent cannot find the skill, verify the directory depth and filename, then reload as described in its documentation.',
      chapters: [[0,'Design rules'],[4,'Browse components'],[7,'Compare colors']],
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
      chapters: [[0,'选择输出'],[5,'分路调节'],[10,'延迟示意']], article: 'duocast-first-play',
      note: '影片演示参数操作，波形为原理示意。下方另有 Windows 实景图。',
    },
    en: {
      goal: 'Play one track through two outputs',
      steps: [
        ['Start with a local track', 'Connect two output devices and lower their volume. Open the build for your system and play a local track with a clear beat.'],
        ['Check each route', 'Select speakers for the first route, confirm playback and choose another device for the second. Change each volume to verify the assignment.'],
        ['Align the beat', 'Add delay gradually to the earlier output. Once the beats align, try system audio or adjust the equalizer.'],
      ],
      tip: 'If system audio is silent, check recording permissions. Bluetooth latency varies and simultaneous playback on two Bluetooth headsets depends on the devices and system.',
      chapters: [[0,'Choose outputs'],[5,'Adjust each route'],[10,'Delay illustration']], article: 'duocast-first-play',
      note: 'Parameter walkthrough with illustrative waveforms. Windows screenshots are included below.',
    },
  },
  maclike: {
    zh: {
      goal: '改一个桌面选项，再验证能否恢复',
      steps: [
        ['打开 Core', '在 Windows 10 或 11 x64 上准备 .NET 9 桌面运行时。解压运行包并打开 MacLikeCore.exe，查看体检和组件列表。'],
        ['保存当前快照', '先解决组件冲突，再创建一份能认出的主题快照。记下当前选项，一次只调整一项，例如强调色。'],
        ['检查和恢复', '应用后核对实际变化。如果效果不合适，从快照恢复主题，再运行一次体检。'],
      ],
      tip: 'Core 管理配置，不会自动装齐第三方组件。缺少组件时按仓库说明查看整合包。主题快照不能代替系统备份。',
      chapters: [[0,'桌面体检'],[6,'主题选项'],[18,'快照操作']],
    },
    en: {
      goal: 'Change one desktop option and test recovery',
      steps: [
        ['Open Core', 'Install the .NET 9 Desktop Runtime on Windows 10 or 11 x64. Extract the build, start MacLikeCore.exe and review Health and Components.'],
        ['Save a snapshot', 'Resolve conflicts, then name a theme snapshot you can recognize. Record the original value and change just one setting, such as the accent color.'],
        ['Verify and restore', 'Apply the change and inspect the result. If needed, restore the theme snapshot and run the health check again.'],
      ],
      tip: 'Core manages configuration. Use the repository guide for third-party component installation. A theme snapshot is separate from a full system backup.',
      chapters: [[0,'Health check'],[6,'Theme options'],[18,'Snapshot actions']],
    },
  },
  'selection-translator': {
    zh: {
      goal: '把 river bank 的语境译法存进生词本',
      steps: [
        ['选中一段文字', '把应用放到“应用程序”后再按需授权。在英文句子里选中 river bank，按默认快捷键 ⌥D，核对上下文里的“河岸”。'],
        ['试一次截图识别', '在无法选中文字的图片上按 ⌥O，框选一行并检查识别结果。首次使用 OCR 时按系统提示授予录屏权限。'],
        ['收藏并复习', '在结果浮窗里点收藏，按 ⌥L 打开历史与生词本，搜索 river bank。需要调整按键时打开设置里的快捷键。'],
      ],
      tip: '如果快捷键无响应，检查辅助功能权限和按键冲突。升级后系统仍可能显示旧的应用包名 SelectionTranslator.app。',
      chapters: [[0,'划词翻译'],[5,'截图识别'],[12,'收藏译文'],[20,'打开生词本']],
      note: '这段录屏沿用旧版界面，现用名称为 SelectWrite。',
    },
    en: {
      goal: 'Save the contextual meaning of “river bank”',
      steps: [
        ['Select a phrase', 'Move the app to Applications before granting permissions. Select “river bank” in a sentence and press ⌥D. When translating into Chinese, check for 河岸.'],
        ['Try image recognition', 'Press ⌥O on an image with non-selectable text. Capture one line and verify the recognized text. Grant Screen Recording when macOS asks for OCR access.'],
        ['Save and revisit', 'Star the result, press ⌥L to open History and Vocabulary, then search for “river bank”. Shortcuts can be changed in Settings.'],
      ],
      tip: 'Check Accessibility and shortcut conflicts if nothing happens. macOS may still show the original application bundle name SelectionTranslator.app.',
      chapters: [[0,'Translate'],[5,'Screen OCR'],[12,'Save'],[20,'Vocabulary']],
      note: 'The recording shows an earlier interface. The app is now SelectWrite.',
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
