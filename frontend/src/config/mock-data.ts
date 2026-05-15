// ============================================
// 兵棋推演系统 — 模拟导航数据（美伊以冲突）
// ============================================

export interface TopNavItem {
  key: string
  title: string
  position: 'left' | 'right'
}

export interface LeftContentItem {
  key: string
  title: string
  component: string
  mockText: string
}

export interface LeftTabConfig {
  key: string
  title: string
  items: LeftContentItem[]
}

// ======== 顶部导航（左4 + 右4） ========

export const mockTopNavItems: TopNavItem[] = [
  { key: 'situation',  title: '综合态势',  position: 'left' },
  { key: 'force',      title: '兵力部署',  position: 'left' },
  { key: 'operation',  title: '作战方案',  position: 'left' },
  { key: 'intel',      title: '情报分析',  position: 'left' },
  { key: 'simulation', title: '推演仿真',  position: 'right' },
  { key: 'logistics',  title: '后勤保障',  position: 'right' },
  { key: 'comms',      title: '通信指挥',  position: 'right' },
  { key: 'system',     title: '系统管理',  position: 'right' },
]

// ======== 左侧Tab配置 ========

export const mockLeftTabConfigs: Record<string, LeftTabConfig> = {
  situation: {
    key: 'situation',
    title: '综合态势',
    items: [
      { key: 'sit-overview',    title: '全局态势',  component: 'SitOverview',    mockText: '当前中东战区态势总览：以军持续加沙地面行动，美军航母战斗群部署波斯湾，伊朗革命卫队在霍尔木兹海峡增兵。冲突等级: 高。' },
      { key: 'sit-realtime',    title: '实时动态',  component: 'SitRealtime',    mockText: '14:32 以军第162师在拉法推进 14:18 胡塞武装发射反舰导弹 13:55 美军驱逐舰拦截3枚巡航导弹' },
      { key: 'sit-alert',       title: '威胁预警',  component: 'ThreatAlert',    mockText: '当前活跃威胁: 17个 ｜ 高危: 5 ｜ 伊朗弹道导弹部队进入战备状态，预计打击窗口: 4-6小时' },
      { key: 'sit-timeline',    title: '事件时间轴', component: 'EventTimeline',  mockText: '2024.10.07 哈马斯突袭以色列 → 以军宣战 → 黎巴嫩真主党参战 → 美军介入 → 红海危机 → 伊朗直接打击' },
    ],
  },
  force: {
    key: 'force',
    title: '兵力部署',
    items: [
      { key: 'force-us',      title: '美军兵力',   component: 'USForce',      mockText: '艾森豪威尔号航母战斗群(波斯湾) | F-35A中队(阿联酋) | 爱国者防空连(以色列) | 特种作战群(约旦)' },
      { key: 'force-israel',   title: '以军兵力',   component: 'IsraelForce',  mockText: '第162装甲师(加沙南部) | 第98伞兵师(黎巴嫩边境) | 铁穹系统×15组 | F-35I中队×2' },
      { key: 'force-iran',     title: '伊朗兵力',   component: 'IranForce',    mockText: '革命卫队圣城旅 | 弹道导弹部队(中程/短程) | 无人机部队(沙赫德-136) | 海军快艇群(霍尔木兹)' },
      { key: 'force-proxy',    title: '代理人力量', component: 'ProxyForce',   mockText: '哈马斯(加沙) 约2万战斗人员 | 真主党(黎巴嫩) 约10万枚火箭弹 | 胡塞武装(也门) 反舰/巡航导弹 | 伊拉克民兵 无人机+火箭弹' },
    ],
  },
  operation: {
    key: 'operation',
    title: '作战方案',
    items: [
      { key: 'op-israel-gaza',    title: '加沙地面行动', component: 'OpGaza',     mockText: '代号"铁剑"行动 | 目标: 清除哈马斯军事能力 | 第162装甲师主攻拉法 | 阶段: 地面清剿第三阶段' },
      { key: 'op-us-intercept',   title: '美军拦截行动', component: 'OpIntercept', mockText: '红海"繁荣守护者"行动 | 驱逐舰编队护航商船 | 累计拦截: 导弹47枚 无人机82架 | AEGIS系统全天候运作' },
      { key: 'op-iran-strike',    title: '伊朗打击评估', component: 'OpIran',     mockText: '4月13日: 伊朗发射300+无人机和导弹 | 以军+美军+约旦空军联合拦截99% | 评估: 下轮打击规模可能更大' },
      { key: 'op-defense',        title: '防空反导',     component: 'OpDefense',   mockText: '铁穹(短程) | 大卫弹弓(中程) | 箭-2/3(远程/高空) | 美军萨德系统(备用)' },
    ],
  },
  intel: {
    key: 'intel',
    title: '情报分析',
    items: [
      { key: 'intel-satellite',  title: '卫星侦察',   component: 'SatIntel',    mockText: '最近过境: KH-11 03:22 UTC | 覆盖: 伊朗伊斯法罕/纳坦兹核设施 | 热成像检测到异常活动' },
      { key: 'intel-signal',     title: '信号情报',     component: 'SigIntel',    mockText: '截获黎巴嫩方向加密通信增加340% | 频段: VHF/UHF | 关联: 真主党指挥网络激活' },
      { key: 'intel-osint',      title: '开源情报',     component: 'Osint',       mockText: '社交媒体监控: 加沙平民伤亡报告 | 船舶AIS: 12艘商船绕行好望角 | 航班追踪: 以色列领空关闭' },
    ],
  },
  simulation: {
    key: 'simulation',
    title: '推演仿真',
    items: [
      { key: 'sim-scenario1',  title: '剧本A: 全面升级', component: 'SimFull',     mockText: '假设: 伊朗1000枚弹道导弹齐射 | 美以联合拦截 | 预估突防率: 8-12% | 预计伤亡: 中等' },
      { key: 'sim-scenario2',  title: '剧本B: 有限打击', component: 'SimLimited',  mockText: '假设: 伊朗通过代理人发动无人机蜂群 | 规模: 200架沙赫德-136 | 目标: 以色列能源设施' },
      { key: 'sim-scenario3',  title: '剧本C: 海上封锁', component: 'SimBlockade', mockText: '假设: 伊朗封锁霍尔木兹海峡 | 全球原油价格+40% | 美军第五舰队反封锁行动' },
    ],
  },
  logistics: {
    key: 'logistics',
    title: '后勤保障',
    items: [
      { key: 'log-supply',   title: '补给线',     component: 'SupplyLine',  mockText: '美军补给路线: 迪戈加西亚→巴林→以色列 | 海运: 3艘预置船 | 空运: C-17每日2架次' },
      { key: 'log-weapon',   title: '弹药储备',   component: 'AmmoDepot',   mockText: '以军弹药: 铁穹Tamir导弹 剩余约1200枚 | JDAM库存: 美军紧急补充1000枚 | 预计可维持: 45天高强度作战' },
      { key: 'log-medical',  title: '医疗支援',   component: 'Medical',     mockText: '前方野战医院: 4所 | 以色列境内: 兰巴姆医疗中心(海法)接收重伤员 | 美军流动外科医院: 约旦境内' },
    ],
  },
  comms: {
    key: 'comms',
    title: '通信指挥',
    items: [
      { key: 'comm-net',     title: '指挥网络', component: 'CommNet',    mockText: '美军CENTCOM司令部(坦帕) → 联合特遣队(巴林) → 前线部队 | 卫星通信: AEHF-1/2 | 延迟: <200ms' },
      { key: 'comm-cyber',   title: '网络态势', component: 'CyberSit',  mockText: '网络攻击检测: 过去24h 23,417次 | 主要来源: 伊朗APT33 | 目标: 以色列水利/电力SCADA系统' },
      { key: 'comm-ew',      title: '电子战',   component: 'EWStatus',  mockText: 'EA-18G咆哮者电子战飞机部署: 阿联酋达夫拉基地 | GPS干扰: 叙利亚/黎巴嫩上空检测到 | 通信干扰: VHF频段' },
    ],
  },
  system: {
    key: 'system',
    title: '系统管理',
    items: [
      { key: 'sys-status',   title: '系统状态', component: 'SysStatus',  mockText: '推演引擎: 运行正常 | 数据库延迟: 12ms | 在线用户: 8 | 推演任务: 3个进行中' },
      { key: 'sys-user',     title: '用户管理', component: 'SysUser',    mockText: '分析师: 5人 | 指挥员: 2人 | 观察员: 3人 | 权限等级: 机密/秘密/公开' },
      { key: 'sys-log',      title: '操作日志', component: 'SysLog',     mockText: '今日操作: 234条 | 最近: 14:35 分析师张某加载剧本A推演数据 | 14:32 系统自动同步卫星情报' },
    ],
  },
}
