export const THINKERS_POC_SERIES = {
  id: "thinkers-poc",
  version: "2026-05-18-poc",
  title: "思想家系列",
};

export const THINKERS_POC_PERSON_CARDS = [
  personCard("socrates", "苏格拉底", "概念验票员", "你不是爱抬杠，你只是不能让关键词逃票进站。", {
    oneSentenceModel: "你会先给概念验票：没说清的共识，不能直接上车。",
    tags: ["反诘", "自知无知", "定义追问", "原则行动"],
    hitText: "你很难被一句漂亮话立刻带走。别人说“差不多就行”，你脑内已经举手：差不多是哪一部分，行又是怎么行？你不是非要赢，你只是受不了一个没验票的关键词直接坐到主桌。",
    strengths: ["把模糊共识拆成可讨论的问题。", "发现漂亮话背后的前提漏洞。", "在压力下仍然优先检查正当性。"],
    funnyRisks: ["别人只是点杯奶茶，你已经在追问“随便”的定义。", "很容易把轻松局聊成概念安检。"],
    scene: {
      title: "审判中的自辩",
      copy: "当公开文本中的苏格拉底形象站在审判现场，他没有把重点放在讨好式求饶，而是继续解释自己的追问使命。",
      caseSeedIds: ["case-socrates-001"],
      caseType: "verified-history",
      historicityRisk: "medium",
    },
    learnableMove: "遇到所有人都默认成立的判断时，先问：“这里最关键的那个词，具体是什么意思？”",
    shareLine: "我的脑回路：关键词先验票，共识再进站。",
    sourceClaimIds: ["claim-socrates-001", "claim-socrates-002"],
  }),
  personCard("laozi", "老子", "低耗系统管理员", "你不是没行动力，你只是怀疑按钮太多才会死机。", {
    oneSentenceModel: "你不急着加动作，而是先看哪里过度用力、哪里需要留白、哪里可以顺势。",
    tags: ["无为", "柔弱胜刚强", "知止", "留白", "顺势"],
    hitText: "你对“越解决越糟”的场面有天然警觉。别人忙着加规则、加流程、加一个新的表格，你会先看是不是手太多，局面才被拧到发紧。你不是摆烂，你是在给系统降噪。",
    strengths: ["给过度紧绷的系统降噪。", "在冲突里找到低位、柔软、绕行的路径。", "看见留白本身也是一种功能。"],
    funnyRisks: ["大家都在狂按按钮，你先怀疑是不是按钮太多。", "该开会时，你可能先建议少开一个会。"],
    scene: {
      title: "水处下而不争",
      copy: "《道德经》用水来说明一种不争高位的力量：水利万物，却总往低处去。",
      caseSeedIds: ["case-laozi-003"],
      caseType: "metaphor",
      historicityRisk: "low",
    },
    learnableMove: "遇到越管越乱的问题时，问：“有没有哪一部分，是因为我太用力了才卡住？”",
    shareLine: "我的脑回路：少按几个按钮，系统可能自己活过来。",
    sourceClaimIds: ["claim-laozi-001", "claim-laozi-002"],
  }),
  personCard("plato", "柏拉图", "洞外建模师", "你不是脱离现实，你只是想先看看这堆影子的原文件。", {
    oneSentenceModel: "你不满足于修补眼前的影子，而是想找到背后那套真正成形的结构。",
    tags: ["理念", "模型建构", "洞穴转身", "秩序感"],
    hitText: "你很难只盯着眼前的碎片修修补补。别人忙着擦墙上的影子，你会先想：等一下，光源在哪，模型在哪，原文件是不是压根没打开？你不是嫌现实麻烦，你只是想先看清它应该长什么骨架。",
    strengths: ["从混乱现象中抽出上层结构。", "用理想模型校准现实判断。", "把一团乱麻变成可讨论的框架。"],
    funnyRisks: ["别人想修个椅子，你可能先打开“椅子本质研究”。", "需求会还没开始，你已经在画系统蓝图。"],
    scene: {
      title: "洞穴寓言",
      copy: "《理想国》用洞穴寓言说明一种认知转向：人可能把墙上的影子当成现实。",
      caseSeedIds: ["case-plato-001"],
      caseType: "metaphor",
      historicityRisk: "low",
    },
    learnableMove: "遇到混乱问题时，先画出它背后的结构：哪些只是影子，哪些才是让影子出现的东西？",
    shareLine: "我的脑回路：别急着修影子，先找原文件。",
    sourceClaimIds: ["claim-plato-001", "claim-plato-002"],
  }),
  personCard("marx", "马克思", "墙后施工图读者", "你不是想把事情复杂化，你只是看见墙后还有施工图。", {
    oneSentenceModel: "你不太相信问题只是个人没做好，你会先看是哪套结构把大家推成这样。",
    tags: ["结构分析", "异化", "阶级视角", "表象背面"],
    hitText: "你很少满足于“这个人不够努力”这种解释。只要同一个问题反复出现，你就会开始翻墙背面：谁设计了流程，谁吃到收益，谁承担代价，谁被迫把自己活成一个待办事项。",
    strengths: ["把重复出现的问题还原到结构。", "看见表面物品背后的劳动和关系。", "对“个人锅”保持高度警觉。"],
    funnyRisks: ["别人只是吐槽老板，你已经开始画系统关系图。", "一句“大家都不容易”，会让你立刻想问谁最不容易。"],
    scene: {
      title: "商品拜物教",
      copy: "《资本论》分析商品时，不只看价格和物品本身，而是追问它背后被遮蔽的劳动和社会关系。",
      caseSeedIds: ["case-marx-001"],
      caseType: "textual-example",
      historicityRisk: "low",
    },
    learnableMove: "遇到反复出现的问题时，问：“是什么结构，让不同的人都在这里做出差不多的选择？”",
    shareLine: "我的脑回路：别只看墙，墙后通常还有施工图。",
    sourceClaimIds: ["claim-marx-001", "claim-marx-003"],
  }),
  personCard("nietzsche", "尼采", "人生规则卸载器", "你不是叛逆，你只是想知道这套价值凭什么默认安装。", {
    oneSentenceModel: "你不太满足于继承一套价值表，你会先问它是谁写的、为什么写、还配不配支配我。",
    tags: ["价值重估", "自我超越", "道德谱系", "生命强度"],
    hitText: "你对“大家都说这是好的”这种话有天然警觉。你不是为了反对而反对，而是会点开设置页：这套价值是谁写的，为什么默认安装，它是在增强生命，还是只是在把服从包装得很好看？",
    strengths: ["追问价值来源，而不是只接受价值标签。", "把危机看成重新定义自己的机会。", "对伪装成高尚的怨气很敏感。"],
    funnyRisks: ["别人只是随大流，你已经在重估整条河。", "普通选择题到你这里，容易升级成生命强度测试。"],
    scene: {
      title: "道德谱系追问",
      copy: "《道德谱系》追问善恶判断从哪里来，背后藏着怎样的历史、心理和生命状态。",
      caseSeedIds: ["case-nietzsche-002"],
      caseType: "textual-example",
      historicityRisk: "low",
    },
    learnableMove: "当你被一个价值判断压住时，先问：“它从哪里来？它让我更有生命力，还是只让我更听话？”",
    shareLine: "我的脑回路：人生规则先卸载，再决定要不要重装。",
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
