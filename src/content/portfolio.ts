/** Content-first draft: only reviewed facts are published. Planned sections
 * are explicitly marked; no invented videos, results, metrics or credentials. */
export const portfolio = {
  name: "Jayaram Chou", chineseName: "周家鸿",
  title: "Unreal Engine / C++ Gameplay Programmer", graduation: "2028 届",
  github: "https://github.com/jaychou-fantasy",
  projects: [
    {
      id: "stellar-front", number: "01", title: "Stellar Front", label: "FLAGSHIP / MULTIPLAYER",
      subtitle: "从行星地表到轨道空间站", description: "探索太空题材的阶段制多人玩法：游戏目标、阵营、区域运输与空间站关卡如何协同。",
      status: "开发中", tags: ["Unreal Engine", "C++", "多人玩法", "关卡与运输"],
      media: "/portfolio/aster-ring.webp", mediaCaption: "ASTER RING · 项目实机截图（开发版本）",
      systems: [
        {title: "阶段与阵营", text: "预留 GameMode / GameState 职责、阶段切换条件与阵营状态的技术讲解。"},
        {title: "区域运输与交互", text: "预留空间站、传送、区域切换的设计约束、实现细节与验证记录。"},
        {title: "多人状态同步", text: "预留服务端权威、复制与联机测试的案例；实际结果待最终验证。"},
        {title: "Aster Ring 空间站", text: "现有空间站迭代与实机素材已记录；后续补充关卡布局、探索路线和版本对比。"}
      ],
      caseTitle:"多区域玩法的系统边界", question:"如何让轨道和地表的游戏目标共同服务一个清晰的玩法循环？",
      approach:"以阶段状态为中心，拆分交互、运输与目标模块。后续用具体代码、流程图和测试说明设计如何落地。",
      evidence:"已存在 Aster Ring 空间站开发截图与交接记录；完整联机对局仍需验收。"
    },
    {
      id: "autobattlelike-val", number: "02", title: "AutoBattlelike_Val", label: "TACTICAL SIMULATION / AI",
      subtitle: "从玩家操作到团队战术指挥", description: "电竞战术经理原型，通过指令、局势信息、站位评分让 AI 队员自主行动。",
      status: "原型开发", tags: ["Unreal Engine", "C++", "Utility AI", "战术系统"],
      media: null, mediaCaption: "实机截图与演示视频待补充",
      systems: [
        {title: "战术板与指令", text: "预留成员选择、路径与任务安排的交互设计、执行状态和边界条件。"},
        {title: "战术站位决策", text: "预留 Utility AI 评分输入、候选位置、决策与执行的解耦。"},
        {title: "经济与商店", text: "预留装备购买、资金与战术流程的系统说明。"},
        {title: "比赛分析", text: "预留回合分析、热力图及独立分析原型测试；未完成部分明确标注。"}
      ],
      caseTitle:"可解释的 AI 位置选择", question:"指挥五人队伍时，如何让 AI 的站位选择可以解释并响应局势变化？",
      approach:"分离评分、决策和执行；在独立原型中验证规则，再讨论 UE 集成。",
      evidence:"已有站位、比赛分析相关设计与逻辑原型；完整对局与正式集成仍待验证。"
    }
  ],
  notes: [
    {id:"tutorials",label:"01 / TUTORIALS", title:"我的 UE 教程",description:"用自己的理解讲清概念、写出示例，给出参考来源和实际验证。", topics:["Gameplay Framework：GameMode / GameState / PlayerState","Enhanced Input：输入事件与触发机制","ActionSystem：动作与交互的系统设计"]},
    {id:"dev-logs",label:"02 / DEV LOGS",title:"开发日志",description:"真实记录项目中的问题、决策、挫折、修复与迭代。",topics:["Stellar Front：空间站与区域运输","AutoBattlelike_Val：战术站位评分","多人同步与测试：开发中的问题记录"]},
    {id:"learning-notes",label:"03 / LEARNING NOTES",title:"学习笔记",description:"从学习课程到独立游戏开发，记录知识与反思。",topics:["ActionRoguelike：Tom Looman 课程实践与反思","UE C++：类职责、状态和数据组织","从课程项目迁移到自己的 Gameplay 系统"]}
  ],
  toolkit: [
    {title:"Gameplay 可复用模块",description:"预留个人开发的可复用组件、C++ 模块、Blueprint 与使用案例。"},
    {title:"编辑器与工程工具",description:"预留独立维护的辅助工具、数据处理和测试脚本。"},
    {title:"精选资源说明",description:"仅在确认公开权限后展示个人制作或可再分发资源；私人原始资产库不公开。"}
  ],
  journey: [
    {title:"学习基础",date:"课程实践时期",description:"学习 Tom Looman 的 UE Gameplay 课程；ActionRoguelike 是课程成果，记录在学习笔记，而非代表作品。"},
    {title:"独立项目开发",date:"当前",description:"Stellar Front 与 AutoBattlelike_Val，面向 Gameplay 系统、联机架构和 AI 决策的独立实践。"},
    {title:"实习与成长",date:"未来",description:"预留实习经历、团队合作与重要里程碑。"}
  ]
} as const;

export type PortfolioProject = (typeof portfolio.projects)[number];
