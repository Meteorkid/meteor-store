// 两款独立游戏共用的触屏与暂停菜单。按键只在这个页面内分发。
(() => {
  const { body } = document
  const id = body.dataset.game
  const kart = id === 'meteor-kart-gp'
  const en = new URLSearchParams(location.search).get('lang') === 'en'
  const local = (zh, english) => en ? english : zh
  document.documentElement.lang = en ? 'en' : 'zh-CN'
  const element = (parent, tag, label = '') => {
    const node = document.createElement(tag)
    node.textContent = label
    parent.append(node)
    return node
  }

  const toggle = element(body, 'button', 'Ⅱ')
  toggle.className = 'menu'
  toggle.ariaLabel = local('暂停并查看操作说明', 'Pause and view controls')
  const menu = element(body, 'dialog')
  menu.setAttribute('aria-labelledby', 'game-title')
  element(menu, 'h1', document.title).id = 'game-title'
  element(menu, 'p', kart
    ? local('轻触赛道或按 Enter 起跑。方向键驾驶，按住 Shift 转向漂移，松开加速。空格使用道具，R 重新起跑，M 静音。', 'Tap the track or press Enter. Steer with the arrows, hold Shift in a turn to drift, release for a boost. Space uses an item, R restarts, M mutes.')
    : local('轻触画面或按 Enter 开始。用方向键移动，Shift 奔跑，靠近文长老按 E 接灯。E 也能交谈、挂灯和上下车，M 查看地图。', 'Tap the scene or press Enter. Move with the arrows, run with Shift, then press E near Elder Wen. E also talks, hangs lanterns and boards the cart. M opens the map.'))
  const resume = element(menu, 'button', local('继续游戏', 'Resume'))
  const back = element(menu, 'a', local('返回产品页', 'Back to product'))
  back.href = `/${en ? 'en' : 'zh'}/products/${id}`
  const pad = element(body, 'div')
  pad.className = 'pad'
  const held = new Map()
  function keyEvent(type, key) {
    window.dispatchEvent(new KeyboardEvent(type, { key, cancelable: true }))
  }
  function release(pointerId) {
    const button = held.get(pointerId)
    if (!button) return
    held.delete(pointerId)
    if ([...held.values()].includes(button)) return
    button.removeAttribute('data-held')
    keyEvent('keyup', button.dataset.key)
  }
  function releaseAll() {
    for (const pointerId of held.keys()) release(pointerId)
  }
  function control(parent, key, label, ariaLabel = label) {
    const button = element(parent, 'button', label)
    button.ariaLabel = ariaLabel
    button.dataset.key = key
    button.onpointerdown = event => {
      event.preventDefault()
      button.setPointerCapture(event.pointerId)
      held.set(event.pointerId, button)
      button.dataset.held = ''
      keyEvent('keydown', key)
    }
    button.onlostpointercapture = event => release(event.pointerId)
    // 辅助技术和键盘会触发不带指针的 click。
    button.onclick = event => {
      if (event.detail !== 0) return
      keyEvent('keydown', key)
      keyEvent('keyup', key)
    }
  }
  const arrows = element(pad, 'div')
  arrows.className = 'arrows'
  control(arrows, 'ArrowUp', '↑', local('前进', 'Forward'))
  control(arrows, 'ArrowLeft', '←', local('左转', 'Left'))
  control(arrows, 'ArrowDown', '↓', local('后退', 'Reverse'))
  control(arrows, 'ArrowRight', '→', local('右转', 'Right'))
  const actions = element(pad, 'div')
  actions.className = 'actions'
  if (!kart) control(actions, 'm', local('地图', 'Map'))
  control(actions, 'Shift', kart ? local('漂移', 'Drift') : local('跑', 'Run'))
  control(actions, kart ? ' ' : 'e', kart ? local('道具', 'Item') : local('互动', 'Act'))

  function pause() {
    releaseAll()
    body.toggleAttribute('data-paused', true)
    window.dispatchEvent(new Event('gamepause'))
    menu.showModal()
  }
  toggle.onclick = pause
  resume.onclick = () => menu.close()
  menu.onclose = () => {
    body.removeAttribute('data-paused')
    window.dispatchEvent(new Event('gameresume'))
    toggle.blur()
  }
  window.addEventListener('blur', releaseAll)
  window.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.open && !event.repeat) {
      event.preventDefault()
      pause()
    }
    if (menu.open || event.target.closest?.('button,a')) event.stopImmediatePropagation()
  }, true)
  pad.addEventListener('contextmenu', event => event.preventDefault())
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && !menu.open) pause()
  })
  const hint = element(body, 'p', local('轻触画面开始 · 横屏视野更大', 'Tap the scene to start · Rotate for a wider view'))
  hint.className = 'hint'
  window.addEventListener('gamestart', () => {
    hint.textContent = kart
      ? local('按住 ↑ 加速 · 同时转向可漂移', 'Hold ↑ to accelerate · Steer into a drift')
      : local('靠近文长老，按互动领取纸灯', 'Approach Elder Wen and tap Act')
  })
  window.addEventListener('gamefinish', () => {
    hint.textContent = local('轻触画面重新开赛', 'Tap the track to race again')
  })
  window.addEventListener('lanternpickup', () => {
    hint.textContent = local('查看地图，靠近地标按互动挂灯', 'Check Map and use Act at a landmark')
  })
})()
