export const THINKERS_POC_SERIES = {
  id: "thinkers-poc",
  version: "2026-05-18-poc",
  title: "思想家系列",
};

export const THINKERS_POC_PERSON_CARDS = [
  personCard("socrates", "苏格拉底", "追问型清醒者", "你不是爱抬杠，你只是不能让一个概念糊着过关。", {
    oneSentenceModel: "你不是急着证明自己知道，而是先把问题问到没有人能轻易糊弄过去。",
    tags: ["反诘", "自知无知", "定义追问", "原则行动"],
    hitText: "你很难被一句漂亮话立刻说服。别人觉得“差不多就行”，你会默默举手：差不多是哪一部分，行又是怎么行？",
    strengths: ["把模糊共识拆成可讨论的问题。", "发现漂亮话背后的前提漏洞。", "在压力下仍然优先检查正当性。"],
    funnyRisks: ["别人只是想聊天，你已经把问题开成小型审判。"],
    scene: {
      title: "审判中的自辩",
      copy: "当公开文本中的苏格拉底形象站在审判现场，他没有把重点放在讨好式求饶，而是继续解释自己的追问使命。",
      caseSeedIds: ["case-socrates-001"],
      caseType: "verified-history",
      historicityRisk: "medium",
    },
    learnableMove: "遇到所有人都默认成立的判断时，先问：“这里最关键的那个词，具体是什么意思？”",
    shareLine: "我的脑回路：先把问题问清楚，再决定要不要加入世界。",
    sourceClaimIds: ["claim-socrates-001", "claim-socrates-002"],
  }),
  personCard("laozi", "老子", "反向松弛大师", "你不是没行动力，你只是看得出哪里已经用力过度。", {
    oneSentenceModel: "你不急着用力解决问题，而是先看哪里用力过度，哪里应该留白，哪里可以顺势而动。",
    tags: ["无为", "柔弱胜刚强", "知止", "留白", "顺势"],
    hitText: "你对“越解决越糟”的场面有天然警觉。别人忙着加规则，你会先看哪里可以少做一点。",
    strengths: ["给过度紧绷的系统降噪。", "在冲突里找到低位、柔软、绕行的路径。"],
    funnyRisks: ["该出手时，你还在观察水流方向。"],
    scene: {
      title: "水处下而不争",
      copy: "《道德经》用水来说明一种不争高位的力量：水利万物，却总往低处去。",
      caseSeedIds: ["case-laozi-003"],
      caseType: "metaphor",
      historicityRisk: "low",
    },
    learnableMove: "遇到越管越乱的问题时，问：“有没有哪一部分，是因为我太用力了才卡住？”",
    shareLine: "我的脑回路：少一点强行，多一点顺势。",
    sourceClaimIds: ["claim-laozi-001", "claim-laozi-002"],
  }),
  personCard("plato", "柏拉图", "理想结构师", "你不是脱离现实，你只是先想看清现实应该长什么骨架。", {
    oneSentenceModel: "你不满足于修补眼前的影子，而是想先找到背后那套真正成形的结构。",
    tags: ["理念", "模型建构", "洞穴转身", "秩序感"],
    hitText: "你很难只盯着眼前的碎片修修补补。别人忙着处理现象，你会先退一步看结构。",
    strengths: ["从混乱现象中抽出上层结构。", "用理想模型校准现实判断。"],
    funnyRisks: ["别人想修个椅子，你可能先设计一套椅子共和国。"],
    scene: {
      title: "洞穴寓言",
      copy: "《理想国》用洞穴寓言说明一种认知转向：人可能把墙上的影子当成现实。",
      caseSeedIds: ["case-plato-001"],
      caseType: "metaphor",
      historicityRisk: "low",
    },
    learnableMove: "遇到混乱问题时，先画出它背后的结构：哪些只是影子，哪些才是让影子出现的东西？",
    shareLine: "我的脑回路：别急着修影子，先看看洞外有没有太阳。",
    sourceClaimIds: ["claim-plato-001", "claim-plato-002"],
  }),
  personCard("marx", "马克思", "系统拆墙人", "你不是想把事情复杂化，你只是看见了背后的那堵墙。", {
    oneSentenceModel: "你不太相信问题只是个人没做好，你会先看是哪堵看不见的墙把大家推成这样。",
    tags: ["结构分析", "异化", "阶级视角", "表象背面"],
    hitText: "你很少满足于“这个人不够努力”这种解释。只要同一个问题反复出现，你就会开始看结构。",
    strengths: ["把重复出现的问题还原到结构。", "看见表面物品背后的劳动和关系。"],
    funnyRisks: ["别人吐槽老板，你已经开始画生产关系图。"],
    scene: {
      title: "商品拜物教",
      copy: "《资本论》分析商品时，不只看价格和物品本身，而是追问它背后被遮蔽的劳动和社会关系。",
      caseSeedIds: ["case-marx-001"],
      caseType: "textual-example",
      historicityRisk: "low",
    },
    learnableMove: "遇到反复出现的问题时，问：“是什么结构，让不同的人都在这里做出差不多的选择？”",
    shareLine: "我的脑回路：别只看现象，墙后面通常还有一套施工图。",
    sourceClaimIds: ["claim-marx-001", "claim-marx-003"],
  }),
  personCard("nietzsche", "尼采", "价值爆破手", "你不是叛逆，你只是想知道这套价值是谁写的。", {
    oneSentenceModel: "你不太满足于继承一套价值表，你会先问它是谁写的、为什么写、还配不配支配我。",
    tags: ["价值重估", "自我超越", "道德谱系", "生命强度"],
    hitText: "你对“大家都说这是好的”这种话有天然警觉。你不是为了反对而反对，而是会追问价值来源。",
    strengths: ["追问价值来源，而不是只接受价值标签。", "把危机看成重新定义自己的机会。"],
    funnyRisks: ["别人只是想随大流，你已经在重估整条河。"],
    scene: {
      title: "道德谱系追问",
      copy: "《道德谱系》追问善恶判断从哪里来，背后藏着怎样的历史、心理和生命状态。",
      caseSeedIds: ["case-nietzsche-002"],
      caseType: "textual-example",
      historicityRisk: "low",
    },
    learnableMove: "当你被一个价值判断压住时，先问：“它从哪里来？它让我更有生命力，还是只让我更听话？”",
    shareLine: "我的脑回路：先重估价值，再决定要不要服从。",
    sourceClaimIds: ["claim-nietzsche-001", "claim-nietzsche-002"],
  }),
  personCard("heraclitus", "赫拉克利特", "流变捕手", "你不是反复横跳，你只是看见事情一直在变。", {
    oneSentenceModel: "你习惯在矛盾和变化里寻找更深的运动逻辑。",
    tags: ["流变", "张力", "对立统一"],
    hitText: "你对固定答案不太放心，因为局面本身一直在变。",
    strengths: ["在冲突中看见变化方向。", "接受张力不是失败，而是系统正在运动。"],
    funnyRisks: ["别人想要定论，你在提醒大家河已经不是刚才那条河。"],
    scene: {
      title: "人不能两次踏进同一条河",
      copy: "这句常见概括可作为流变思想的入口：世界不是静态物，而是持续变化的过程。",
      caseSeedIds: ["case-heraclitus-001"],
      caseType: "textual-example",
      historicityRisk: "medium",
    },
    learnableMove: "遇到卡住的问题时，问：“这里真正变化的东西是什么？”",
    shareLine: "我的脑回路：先看变化，再谈答案。",
    sourceClaimIds: ["claim-heraclitus-001"],
  }),
];

export const THINKERS_POC_REPORT_COPY = {
  explanationFragments: {
    "move.definition-check": {
      title: "先定义，再站队",
      copy: "你会先确认关键概念有没有被说清楚，而不是急着接受一个漂亮结论。",
      sourceClaimIds: ["claim-socrates-001"],
    },
    "move.principle-cost": {
      title: "原则需要承担成本",
      copy: "当代价出现时，你仍倾向于检查这件事是否正当，而不是只看短期损益。",
      sourceClaimIds: ["claim-socrates-004"],
    },
    "move.reduce-intervention": {
      title: "减少不必要的用力",
      copy: "你会注意到有些问题越处理越乱，真正有效的动作可能是松开一点。",
      sourceClaimIds: ["claim-laozi-002"],
    },
    "move.empty-space": {
      title: "给系统留呼吸口",
      copy: "你能看见空白、缓冲和不做的价值，不急着把每个缝隙都填满。",
      sourceClaimIds: ["claim-laozi-004"],
    },
    "move.flexible-detour": {
      title: "不把胜负押在硬碰硬上",
      copy: "你会寻找更低、更软、更顺势的路径，绕开最硬的阻力，而不是把局面推成正面对抗。",
      sourceClaimIds: ["claim-laozi-003", "claim-laozi-006"],
    },
    "move.ideal-model": {
      title: "先看结构骨架",
      copy: "你不满足于修表面现象，会尝试找出背后更稳定的模型。",
      sourceClaimIds: ["claim-plato-001"],
    },
    "move.classify": {
      title: "把混乱放回框架里",
      copy: "你会先区分核心、重复和装饰性的部分，让问题变成可以被讨论的结构。",
      sourceClaimIds: ["claim-plato-004"],
    },
    "move.structure-backside": {
      title: "看见表象背面",
      copy: "你会追问重复问题背后的关系、流程和代价，而不是只归因到某个人。",
      sourceClaimIds: ["claim-marx-001"],
    },
    "move.structure-pressure": {
      title: "看见结构正在推人妥协",
      copy: "你会注意到某些选择不是单个人突然软弱，而是更大的流程、激励和关系在持续施压。",
      sourceClaimIds: ["claim-marx-004", "claim-marx-006"],
    },
    "move.structure-conflict": {
      title: "把冲突看成结构出口",
      copy: "你会把眼前冲突放回更大的结构矛盾里看，寻找它为什么会在这里爆出来。",
      sourceClaimIds: ["claim-marx-001", "claim-marx-004"],
    },
    "move.value-genealogy": {
      title: "追问价值是谁写的",
      copy: "你会检查某个价值判断的来源：它是在创造生命，还是只是包装好的服从。",
      sourceClaimIds: ["claim-nietzsche-001"],
    },
    "move.self-overcome": {
      title: "把危机当成重写机会",
      copy: "你不太愿意只恢复原状，更想借这个节点重新定义自己要成为什么。",
      sourceClaimIds: ["claim-nietzsche-003"],
    },
    "move.contrast-pattern": {
      title: "在对立里看见运动",
      copy: "你的回答同时保留了强追问和低干预，这更像是在变化与张力中找路径。",
      sourceClaimIds: ["claim-heraclitus-001"],
    },
  },
  dimensionFragments: {
    D1_CONCEPT_VS_SITUATION: {
      label: "概念追问",
      highCopy: "你更倾向先把概念问清楚。",
      lowCopy: "你更倾向先看具体局势如何流动。",
      midCopy: "你会在概念和局势之间来回校准。",
    },
    D2_STRUCTURE_VS_MODEL: {
      label: "结构归因",
      highCopy: "你更容易看见现象背后的系统结构。",
      lowCopy: "你更容易先建立理想模型或上层秩序。",
      midCopy: "你会同时参考结构和模型。",
    },
    D3_VALUE_REVALUATION: {
      label: "价值重估",
      highCopy: "你更倾向追问价值来源。",
      lowCopy: "你更倾向先承接既有规范。",
      midCopy: "你会在继承和重估之间切换。",
    },
    D4_INTERVENTION_VS_MINIMAL_ACTION: {
      label: "行动力度",
      highCopy: "你更倾向主动介入，把问题推到结构变化。",
      lowCopy: "你更倾向减少干预，让局面恢复弹性。",
      midCopy: "你会根据局势调节出手力度。",
    },
    D5_PRINCIPLE_VS_DETOUR: {
      label: "原则与绕行",
      highCopy: "你更倾向先守住原则边界。",
      lowCopy: "你更倾向寻找柔软绕行的路径。",
      midCopy: "你会在原则和绕行之间权衡。",
    },
    D6_SELF_CREATION_VS_COMMON_STRUCTURE: {
      label: "自我创造",
      highCopy: "你更倾向把选择看成自我创造。",
      lowCopy: "你更倾向先看共同结构如何塑造选择。",
      midCopy: "你会同时考虑自我和结构。",
    },
  },
  hiddenRuleFragments: {
    "H-HERACLITUS-CONTRAST": {
      title: "强追问 + 低干预",
      copy: "你一方面会追问概念，另一方面又不急着强行介入。这种组合更像是在变化和张力里找路径。",
      sourceClaimIds: ["claim-heraclitus-001"],
    },
  },
};

function personCard(personId, displayName, resultName, tagline, data) {
  return {
    id: `person-card-${personId}-v0`,
    personId,
    seriesId: "thinkers-poc",
    status: "READY",
    updatedAt: "2026-05-18",
    display: {
      displayName,
      resultName,
      tagline,
      oneSentenceModel: data.oneSentenceModel,
      thinkingTags: data.tags,
    },
    copy: {
      hitText: data.hitText,
      strengths: data.strengths,
      funnyRisks: data.funnyRisks,
      signatureScene: data.scene,
      learnableMove: data.learnableMove,
      shareLine: data.shareLine,
      safetyNote: `本结果是基于公开文本和传统材料抽象出的思维模式匹配，不是心理诊断，也不代表${displayName}本人授权或真实内心。`,
    },
    traceability: {
      sourceDossierId: personId,
      sourceClaimIds: data.sourceClaimIds,
      caseSeedIds: data.scene.caseSeedIds,
      riskNoteIds: [`risk-${personId}-001`],
      sourceIds: [],
    },
  };
}
