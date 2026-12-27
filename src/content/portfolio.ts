/**
 * Content shared by Recruiter Mode and the future Playable Mode.
 * Keep published claims evidence-based. Add media, CV and email only after
 * their public release has been confirmed.
 */
export const portfolio = {
  name: "Jayaram",
  title: "UE / C++ Gameplay Programmer",
  graduation: "2028 届",
  github: "https://github.com/jaychou-fantasy",
  projects: [
    {
      id: "stellar-front",
      number: "01",
      name: "Stellar Front",
      subtitle: "轨道战场 · 多人 Gameplay 原型",
      category: "MULTIPLAYER / GAMEPLAY",
      status: "开发中",
      engine: "Unreal Engine · C++",
      role: "Gameplay 设计与开发",
      art: "stellar",
      description:
        "从轨道空间站到行星地表，探索阶段制目标、区域运输与多人玩法相互影响的游戏循环。",
      tags: ["多人玩法架构", "阶段状态", "交互与区域运输"],
      problem: "怎样让多个战斗区域共享一套清晰的玩法目标，而不是几个互不相干的关卡？",
      decision: "以游戏阶段和系统状态为中心，拆分独立的玩法模块，并将运输、目标和交互作为具体接口。",
      result: "空间站与玩法原型持续迭代；正式联机集成和完整对局验收仍在进行，不将计划视为已完成。",
      evidence: "项目暂未开放完整源码与实机视频；当前为公开展示用技术概览。",
    },
    {
      id: "autobattle",
      number: "02",
      name: "AutoBattlelike Val",
      subtitle: "电竞战术经理 · AI 决策原型",
      category: "AI / TACTICAL SYSTEMS",
      status: "原型开发",
      engine: "Unreal Engine · C++",
      role: "战术系统原型与开发",
      art: "tactics",
      description:
        "把玩家从瞄准手变成战术指挥者：通过成员指令、站位评分与局势信息，驱动五人团队的自主行动。",
      tags: ["Utility AI", "战术位置评分", "指令与反馈"],
      problem: "当玩家指挥整队 AI 时，如何让位置选择既可解释，又能响应战场变化？",
      decision: "把评分输入、战术决策和执行分开，先在独立的逻辑原型中验证决策规则，再考虑 UE 内的接入。",
      result: "站位与分析方向已有独立原型；完整对局与正式集成仍待验证。",
      evidence: "项目源码暂未公开；不把待审原型描述为已发布功能。",
    },
    {
      id: "action-roguelike",
      number: "03",
      name: "ActionRoguelike",
      subtitle: "动作玩法 · UE C++ 系统实践",
      category: "ACTION / GAMEPLAY SYSTEMS",
      status: "课程实践与扩展",
      engine: "Unreal Engine · C++",
      role: "Gameplay 系统实践",
      art: "action",
      description:
        "从 Tom Looman 的 UE Gameplay 课程实践出发，围绕 ActionSystem、角色交互和玩法系统理解可扩展的 C++ 架构。",
      tags: ["自研 ActionSystem", "Interaction", "Inventory"],
      problem: "如果每个动作和交互都直接与角色耦合，新增玩法会逐渐让改动变得难以维护。",
      decision: "将动作、交互目标、状态与数据的职责拆分，通过可复用接口表达玩法，而不是重复实现同一逻辑。",
      result: "形成独立系统练习与公开代码记录；此处 ActionSystem 指项目自建实现，不声称使用 UE 官方 GAS。",
      evidence: "公开仓库可供进一步查看；课程基础与个人实践应区别标注。",
      github: "https://github.com/jaychou-fantasy/ActionRoguelike",
    },
  ],
  focus: [
    { key: "01", name: "GAMEPLAY SYSTEMS", title: "玩法系统", body: "动作生命周期、交互、角色状态和数据驱动行为。关注接口边界和可复用性，而不只是实现单个效果。" },
    { key: "02", name: "MULTIPLAYER", title: "联机架构", body: "服务端权威、GameMode / GameState 职责和多人玩法状态。把联机验证与设计假设分开记录。" },
    { key: "03", name: "AI & TOOLS", title: "AI 与工程工具", body: "探索战术决策、可解释评分、独立原型与自动化验证，让复杂系统更容易调试和迭代。" },
  ],
} as const;

export type PortfolioProject = (typeof portfolio.projects)[number];
