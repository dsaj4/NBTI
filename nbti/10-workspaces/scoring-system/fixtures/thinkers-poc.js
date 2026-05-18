const DIMENSIONS = [
  "D1_CONCEPT_VS_SITUATION",
  "D2_STRUCTURE_VS_MODEL",
  "D3_VALUE_REVALUATION",
  "D4_INTERVENTION_VS_MINIMAL_ACTION",
  "D5_PRINCIPLE_VS_DETOUR",
  "D6_SELF_CREATION_VS_COMMON_STRUCTURE",
];

const PEOPLE = [
  profile("socrates", {
    D1_CONCEPT_VS_SITUATION: 2,
    D2_STRUCTURE_VS_MODEL: 0,
    D3_VALUE_REVALUATION: 0,
    D4_INTERVENTION_VS_MINIMAL_ACTION: 0,
    D5_PRINCIPLE_VS_DETOUR: 2,
    D6_SELF_CREATION_VS_COMMON_STRUCTURE: 0,
  }),
  profile("laozi", {
    D1_CONCEPT_VS_SITUATION: -2,
    D2_STRUCTURE_VS_MODEL: 0,
    D3_VALUE_REVALUATION: -1,
    D4_INTERVENTION_VS_MINIMAL_ACTION: -2,
    D5_PRINCIPLE_VS_DETOUR: -2,
    D6_SELF_CREATION_VS_COMMON_STRUCTURE: 0,
  }),
  profile("plato", {
    D1_CONCEPT_VS_SITUATION: 1,
    D2_STRUCTURE_VS_MODEL: -2,
    D3_VALUE_REVALUATION: -1,
    D4_INTERVENTION_VS_MINIMAL_ACTION: 0,
    D5_PRINCIPLE_VS_DETOUR: 1,
    D6_SELF_CREATION_VS_COMMON_STRUCTURE: 0,
  }),
  profile("marx", {
    D1_CONCEPT_VS_SITUATION: 0,
    D2_STRUCTURE_VS_MODEL: 2,
    D3_VALUE_REVALUATION: 0,
    D4_INTERVENTION_VS_MINIMAL_ACTION: 2,
    D5_PRINCIPLE_VS_DETOUR: 0,
    D6_SELF_CREATION_VS_COMMON_STRUCTURE: -2,
  }),
  profile("nietzsche", {
    D1_CONCEPT_VS_SITUATION: 0,
    D2_STRUCTURE_VS_MODEL: 0,
    D3_VALUE_REVALUATION: 2,
    D4_INTERVENTION_VS_MINIMAL_ACTION: 2,
    D5_PRINCIPLE_VS_DETOUR: 0,
    D6_SELF_CREATION_VS_COMMON_STRUCTURE: 2,
  }),
];

export const THINKERS_POC_PACK = {
  id: "thinkers-poc",
  version: "2026-05-18-poc",
  dimensions: DIMENSIONS.map((id) => ({ id })),
  people: PEOPLE,
  hiddenPeople: [],
  hiddenTriggerRules: [],
  questions: [
    question("Q1_REASONABLE", [
      option("A", { D1_CONCEPT_VS_SITUATION: 2, D5_PRINCIPLE_VS_DETOUR: 1 }, { socrates: 2, nietzsche: 1 }, "move.definition-check"),
      option("B", { D1_CONCEPT_VS_SITUATION: -2, D4_INTERVENTION_VS_MINIMAL_ACTION: -2 }, { laozi: 2 }, "move.reduce-intervention"),
      option("C", { D2_STRUCTURE_VS_MODEL: 2, D6_SELF_CREATION_VS_COMMON_STRUCTURE: -1 }, { marx: 2 }, "move.structure-backside"),
      option("D", { D2_STRUCTURE_VS_MODEL: -2, D1_CONCEPT_VS_SITUATION: 1 }, { plato: 2 }, "move.ideal-model"),
    ]),
    question("Q2_REPEATED_FAILURE", [
      option("A", { D2_STRUCTURE_VS_MODEL: 2, D4_INTERVENTION_VS_MINIMAL_ACTION: 1 }, { marx: 2 }, "move.structure-backside"),
      option("B", { D3_VALUE_REVALUATION: 2, D6_SELF_CREATION_VS_COMMON_STRUCTURE: 2 }, { nietzsche: 2 }, "move.value-genealogy"),
      option("C", { D1_CONCEPT_VS_SITUATION: 2 }, { socrates: 2 }, "move.definition-check"),
      option("D", { D4_INTERVENTION_VS_MINIMAL_ACTION: -2, D5_PRINCIPLE_VS_DETOUR: -1 }, { laozi: 2 }, "move.reduce-intervention"),
    ]),
    question("Q3_OVERPACKED_PLAN", [
      option("A", { D4_INTERVENTION_VS_MINIMAL_ACTION: -2, D5_PRINCIPLE_VS_DETOUR: -1 }, { laozi: 2 }, "move.empty-space"),
      option("B", { D2_STRUCTURE_VS_MODEL: -2, D1_CONCEPT_VS_SITUATION: 1 }, { plato: 2 }, "move.ideal-model"),
      option("C", { D2_STRUCTURE_VS_MODEL: 1 }, { marx: 1, plato: 1 }, "move.classify"),
      option("D", { D1_CONCEPT_VS_SITUATION: 2 }, { socrates: 2 }, "move.definition-check"),
    ]),
    question("Q4_LIFE_VALUE", [
      option("A", { D3_VALUE_REVALUATION: 2, D6_SELF_CREATION_VS_COMMON_STRUCTURE: 1 }, { nietzsche: 2 }, "move.value-genealogy"),
      option("B", { D1_CONCEPT_VS_SITUATION: 2 }, { socrates: 2 }, "move.definition-check"),
      option("C", { D2_STRUCTURE_VS_MODEL: 2, D6_SELF_CREATION_VS_COMMON_STRUCTURE: -1 }, { marx: 2 }, "move.structure-backside"),
      option("D", { D4_INTERVENTION_VS_MINIMAL_ACTION: -1, D5_PRINCIPLE_VS_DETOUR: -1 }, { laozi: 2 }, "move.flexible-detour"),
    ]),
    question("Q5_PRINCIPLE_COST", [
      option("A", { D5_PRINCIPLE_VS_DETOUR: 2, D1_CONCEPT_VS_SITUATION: 1 }, { socrates: 2 }, "move.principle-cost"),
      option("B", { D5_PRINCIPLE_VS_DETOUR: -2, D4_INTERVENTION_VS_MINIMAL_ACTION: -1 }, { laozi: 2 }, "move.flexible-detour"),
      option("C", { D3_VALUE_REVALUATION: 1, D6_SELF_CREATION_VS_COMMON_STRUCTURE: 2 }, { nietzsche: 2 }, "move.self-overcome"),
      option("D", { D2_STRUCTURE_VS_MODEL: 1, D6_SELF_CREATION_VS_COMMON_STRUCTURE: -2 }, { marx: 2 }, "move.structure-pressure"),
    ]),
    question("Q6_SURFACE_PATCH", [
      option("A", { D2_STRUCTURE_VS_MODEL: -2 }, { plato: 2 }, "move.ideal-model"),
      option("B", { D2_STRUCTURE_VS_MODEL: 2, D4_INTERVENTION_VS_MINIMAL_ACTION: 1 }, { marx: 2 }, "move.structure-backside"),
      option("C", { D4_INTERVENTION_VS_MINIMAL_ACTION: -2 }, { laozi: 2 }, "move.reduce-intervention"),
      option("D", { D1_CONCEPT_VS_SITUATION: 2 }, { socrates: 2 }, "move.definition-check"),
    ]),
    question("Q7_STRONG_OPPONENT", [
      option("A", { D5_PRINCIPLE_VS_DETOUR: -2, D4_INTERVENTION_VS_MINIMAL_ACTION: -1 }, { laozi: 2 }, "move.flexible-detour"),
      option("B", { D3_VALUE_REVALUATION: 1, D6_SELF_CREATION_VS_COMMON_STRUCTURE: 2 }, { nietzsche: 2 }, "move.self-overcome"),
      option("C", { D5_PRINCIPLE_VS_DETOUR: 2, D1_CONCEPT_VS_SITUATION: 1 }, { socrates: 2 }, "move.principle-cost"),
      option("D", { D2_STRUCTURE_VS_MODEL: 1, D4_INTERVENTION_VS_MINIMAL_ACTION: 2 }, { marx: 2 }, "move.structure-conflict"),
    ]),
    question("Q8_BEAUTIFUL_ADVICE", [
      option("A", { D1_CONCEPT_VS_SITUATION: 2 }, { socrates: 2 }, "move.definition-check"),
      option("B", { D3_VALUE_REVALUATION: 2, D6_SELF_CREATION_VS_COMMON_STRUCTURE: 1 }, { nietzsche: 2 }, "move.value-genealogy"),
      option("C", { D2_STRUCTURE_VS_MODEL: -1, D1_CONCEPT_VS_SITUATION: 1 }, { plato: 2 }, "move.ideal-model"),
      option("D", { D4_INTERVENTION_VS_MINIMAL_ACTION: -1, D5_PRINCIPLE_VS_DETOUR: -1 }, { laozi: 2 }, "move.reduce-intervention"),
    ]),
  ],
};

export const REPLAY_PERSONAS = [
  stable("RP-SOCRATES-01", "socrates", {
    Q1_REASONABLE: "A",
    Q2_REPEATED_FAILURE: "C",
    Q3_OVERPACKED_PLAN: "D",
    Q4_LIFE_VALUE: "B",
    Q5_PRINCIPLE_COST: "A",
    Q6_SURFACE_PATCH: "D",
    Q7_STRONG_OPPONENT: "C",
    Q8_BEAUTIFUL_ADVICE: "A",
  }, ["socrates", "plato", "nietzsche"]),
  stable("RP-LAOZI-01", "laozi", {
    Q1_REASONABLE: "B",
    Q2_REPEATED_FAILURE: "D",
    Q3_OVERPACKED_PLAN: "A",
    Q4_LIFE_VALUE: "D",
    Q5_PRINCIPLE_COST: "B",
    Q6_SURFACE_PATCH: "C",
    Q7_STRONG_OPPONENT: "A",
    Q8_BEAUTIFUL_ADVICE: "D",
  }, ["laozi", "socrates", "plato"]),
  stable("RP-PLATO-01", "plato", {
    Q1_REASONABLE: "D",
    Q2_REPEATED_FAILURE: "C",
    Q3_OVERPACKED_PLAN: "B",
    Q4_LIFE_VALUE: "B",
    Q5_PRINCIPLE_COST: "A",
    Q6_SURFACE_PATCH: "A",
    Q7_STRONG_OPPONENT: "C",
    Q8_BEAUTIFUL_ADVICE: "C",
  }, ["plato", "socrates", "marx"]),
  stable("RP-MARX-01", "marx", {
    Q1_REASONABLE: "C",
    Q2_REPEATED_FAILURE: "A",
    Q3_OVERPACKED_PLAN: "C",
    Q4_LIFE_VALUE: "C",
    Q5_PRINCIPLE_COST: "D",
    Q6_SURFACE_PATCH: "B",
    Q7_STRONG_OPPONENT: "D",
    Q8_BEAUTIFUL_ADVICE: "C",
  }, ["marx", "plato", "socrates"]),
  stable("RP-NIETZSCHE-01", "nietzsche", {
    Q1_REASONABLE: "A",
    Q2_REPEATED_FAILURE: "B",
    Q3_OVERPACKED_PLAN: "B",
    Q4_LIFE_VALUE: "A",
    Q5_PRINCIPLE_COST: "C",
    Q6_SURFACE_PATCH: "A",
    Q7_STRONG_OPPONENT: "B",
    Q8_BEAUTIFUL_ADVICE: "B",
  }, ["nietzsche", "plato", "socrates"]),
  boundary("RP-MIXED-SOCRATES-PLATO", "socrates__plato", {
    Q1_REASONABLE: "A",
    Q2_REPEATED_FAILURE: "C",
    Q3_OVERPACKED_PLAN: "B",
    Q4_LIFE_VALUE: "B",
    Q5_PRINCIPLE_COST: "A",
    Q6_SURFACE_PATCH: "A",
    Q7_STRONG_OPPONENT: "C",
    Q8_BEAUTIFUL_ADVICE: "C",
  }),
  boundary("RP-MIXED-MARX-NIETZSCHE", "marx__nietzsche", {
    Q1_REASONABLE: "C",
    Q2_REPEATED_FAILURE: "B",
    Q3_OVERPACKED_PLAN: "C",
    Q4_LIFE_VALUE: "A",
    Q5_PRINCIPLE_COST: "D",
    Q6_SURFACE_PATCH: "B",
    Q7_STRONG_OPPONENT: "D",
    Q8_BEAUTIFUL_ADVICE: "B",
  }),
];

function profile(personId, coreDimensions) {
  return { personId, seriesId: "thinkers-poc", resultName: personId, coreDimensions };
}

function question(id, options) {
  return { id, seriesId: "thinkers-poc", status: "READY", options };
}

function option(id, dimensionWeights, personWeights, explanationKey) {
  return {
    id,
    label: id,
    dimensionWeights,
    personWeights,
    explanationKeys: [explanationKey],
    sourceClaimIds: ["poc.synthetic-weight"],
  };
}

function stable(id, intendedResultPersonId, answers, expectedTop3) {
  return { id, kind: "stable", intendedResultPersonId, answers, expectedTop3 };
}

function boundary(id, expectedTieBreakerGroupId, answers) {
  return { id, kind: "boundary", answers, expectedTieBreakerGroupId };
}
