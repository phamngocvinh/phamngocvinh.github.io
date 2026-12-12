// Bondforge — Verified Game Data (sourced from 3_sources/data/demo & mvp)

window.BONDFORGE_DATA = {
  groupColors: {
    nonmetal: "#4f8ef7",
    noble_gas: "#9b59b6",
    alkali_metal: "#e74c3c",
    alkaline_earth_metal: "#e67e22",
    post_transition_metal: "#7f9cb8",
    halogen: "#1abc9c",
    transition_metal: "#95a5a6",
    compound: "#f1c40f",
    spell: "#a855f7"
  },

  groupLabels: {
    nonmetal: "Nonmetal",
    noble_gas: "Noble Gas",
    alkali_metal: "Alkali Metal",
    alkaline_earth_metal: "Alkaline Earth",
    post_transition_metal: "Post-Transition Metal",
    halogen: "Halogen",
    transition_metal: "Transition Metal",
    compound: "Compound",
    spell: "Reaction Spell"
  },

  keywords: [
    { id: "taunt", name: "Taunt", category: "MVP Core", desc: "Enemies must attack this minion first.", inspiration: "Dense solids & structural metals (Fe, NaCl, CaCO3)." },
    { id: "spread", name: "Spread", category: "MVP Core", desc: "When attacking, deal 1 extra damage to a minion next to the target.", inspiration: "Flowing liquids like Water (H2O)." },
    { id: "stealth", name: "Stealth", category: "MVP Core", desc: "Cannot be targeted until it attacks.", inspiration: "Colorless, odorless gases (N, CH4)." },
    { id: "charge", name: "Charge", category: "MVP Core", desc: "Can attack immediately when played.", inspiration: "Highly reactive alkali metals (Na, K)." },
    { id: "rush", name: "Rush", category: "MVP Core", desc: "Can attack immediately, but only minions.", inspiration: "Reactive gases & active metals (H2, O2, Mg, Ca, Cu)." },
    { id: "unstable", name: "Unstable", category: "MVP Core", desc: "Loses 1 Health at the end of its owner's turn.", inspiration: "Volatile alkali metals & peroxides (Na, K, H2O2)." },
    { id: "inert", name: "Inert", category: "MVP Core", desc: "Cannot receive buffs or debuffs.", inspiration: "Noble gases & stable oxides (He, CO2)." },
    { id: "battlecry", name: "Battlecry", category: "Trigger", desc: "Triggers an effect when played from your hand.", inspiration: "Immediate chemical reaction on contact." },
    { id: "deathrattle", name: "Deathrattle", category: "Trigger", desc: "Triggers an effect when this minion dies.", inspiration: "Energy discharge or decomposition upon breakdown (Li, SO2)." },
    { id: "divine_shield", name: "Divine Shield", category: "Defense", desc: "The first time this minion takes damage, ignore it.", inspiration: "Natural Al2O3 passivation oxide layer on Aluminum." },
    { id: "poisonous", name: "Poisonous", category: "Combat", desc: "Destroy any minion damaged by this.", inspiration: "Toxic & corrosive agents (CO)." }
  ],

  cards: [
    // Elements
    { id: "H", name: "Hydrogen", symbol: "H", z: 1, group: "nonmetal", state: "gas", valences: [1], type: "element_minion", mana: 1, attack: 1, health: 1, keywords: [], desc: "Lightest element and primary building block for H2, H2O, CH4, and HCl.", art: "card_H.png" },
    { id: "He", name: "Helium", symbol: "He", z: 2, group: "noble_gas", state: "gas", valences: [0], type: "element_minion", mana: 1, attack: 0, health: 3, keywords: ["taunt", "inert"], desc: "Zero valence ports. Cannot bond in the Alchemy Lab.", art: "card_He.png" },
    { id: "Li", name: "Lithium", symbol: "Li", z: 3, group: "alkali_metal", state: "solid", valences: [1], type: "element_minion", mana: 1, attack: 2, health: 1, keywords: ["deathrattle"], desc: "Deathrattle: Gain +1 temporary Mana (this turn, or at the start of your next turn).", art: null },
    { id: "C", name: "Carbon", symbol: "C", z: 6, group: "nonmetal", state: "solid", valences: [2, 4], type: "element_minion", mana: 2, attack: 2, health: 3, keywords: ["battlecry"], desc: "Choose One: Graphite (+1 Attack) or Diamond (+2 Health and Taunt).", art: "card_C.png" },
    { id: "N", name: "Nitrogen", symbol: "N", z: 7, group: "nonmetal", state: "gas", valences: [3], type: "element_minion", mana: 2, attack: 1, health: 3, keywords: ["stealth"], desc: "Inert atmospheric gas at room temperature; bonds into NH3.", art: "card_N.png" },
    { id: "O", name: "Oxygen", symbol: "O", z: 8, group: "nonmetal", state: "gas", valences: [2], type: "element_minion", mana: 2, attack: 2, health: 3, keywords: [], desc: "Essential oxidizer used to craft H2O, CO2, O2, and metal oxides.", art: "card_O.png" },
    { id: "Na", name: "Sodium", symbol: "Na", z: 11, group: "alkali_metal", state: "solid", valences: [1], type: "element_minion", mana: 3, attack: 4, health: 2, keywords: ["charge", "unstable"], desc: "Reactive alkali metal. Reacts violently with Water (H2O).", art: "card_Na.png" },
    { id: "Mg", name: "Magnesium", symbol: "Mg", z: 12, group: "alkaline_earth_metal", state: "solid", valences: [2], type: "element_minion", mana: 3, attack: 3, health: 3, keywords: ["rush", "battlecry"], desc: "Battlecry: Deal 1 damage to the lowest-HP enemy minion.", art: "card_Mg.png" },
    { id: "Al", name: "Aluminum", symbol: "Al", z: 13, group: "post_transition_metal", state: "solid", valences: [3], type: "element_minion", mana: 4, attack: 3, health: 5, keywords: ["divine_shield"], desc: "Natural Al2O3 oxide layer blocks the first instance of damage.", art: null },
    { id: "S", name: "Sulfur", symbol: "S", z: 16, group: "nonmetal", state: "solid", valences: [2, 4, 6], type: "element_minion", mana: 3, attack: 3, health: 3, keywords: ["battlecry"], desc: "Choose One: Deal 1 damage to all other minions, or restore 2 Health to a damaged ally (or your Hero).", art: null },
    { id: "Cl", name: "Chlorine", symbol: "Cl", z: 17, group: "halogen", state: "gas", valences: [1], type: "element_minion", mana: 4, attack: 5, health: 3, keywords: ["battlecry"], desc: "Battlecry: Deal 1 damage to all enemy minions.", art: "card_Cl.png" },
    { id: "K", name: "Potassium", symbol: "K", z: 19, group: "alkali_metal", state: "solid", valences: [1], type: "element_minion", mana: 4, attack: 4, health: 3, keywords: ["charge", "unstable"], desc: "Even more reactive than Sodium; explodes when meeting Water.", art: "card_K.png" },
    { id: "Ca", name: "Calcium", symbol: "Ca", z: 20, group: "alkaline_earth_metal", state: "solid", valences: [2], type: "element_minion", mana: 5, attack: 4, health: 6, keywords: ["rush", "battlecry"], desc: "Battlecry: Give your strongest friendly minion +2 Health.", art: "card_Ca.png" },
    { id: "Fe", name: "Iron", symbol: "Fe", z: 26, group: "transition_metal", state: "solid", valences: [2, 3], type: "element_minion", mana: 4, attack: 3, health: 6, keywords: ["taunt"], desc: "Sturdy frontline metal. Rusts (-1 Attack) when exposed to H2O or O.", art: "card_Fe.png" },
    { id: "Cu", name: "Copper", symbol: "Cu", z: 29, group: "transition_metal", state: "solid", valences: [1, 2], type: "element_minion", mana: 3, attack: 2, health: 4, keywords: ["rush"], desc: "Spell Damage +1 while on board.", art: null },

    // Compounds
    { id: "H2", name: "Hydrogen Gas", symbol: "H2", group: "compound", type: "compound", mana: 1, attack: 2, health: 1, keywords: ["rush", "unstable"], desc: "Fast 1-mana burst minion crafted from 2 Hydrogen atoms.", art: "card_H2.png" },
    { id: "O2", name: "Oxygen Gas", symbol: "O2", group: "compound", type: "compound", mana: 2, attack: 2, health: 2, keywords: ["rush"], desc: "Active diatomic gas for immediate board trades.", art: "card_O2.png" },
    { id: "NaCl", name: "Sodium Chloride", symbol: "NaCl", group: "compound", type: "compound", mana: 2, attack: 2, health: 3, keywords: ["taunt"], desc: "Crystalline salt barrier.", art: "card_NaCl.png" },
    { id: "HCl", name: "Hydrochloric Acid", symbol: "HCl", group: "compound", type: "compound", mana: 2, attack: 2, health: 2, keywords: ["battlecry"], desc: "Battlecry: Deal 1 damage to the lowest-HP enemy minion.", art: "card_HCl.png" },
    { id: "CO", name: "Carbon Monoxide", symbol: "CO", group: "compound", type: "compound", mana: 2, attack: 2, health: 2, keywords: ["poisonous", "battlecry"], desc: "Battlecry: If you have Fe2O3 on board, reduce it into a 4/7 Iron (Fe).", art: null },
    { id: "NH3", name: "Ammonia", symbol: "NH3", group: "compound", type: "compound", mana: 2, attack: 1, health: 3, keywords: ["battlecry"], desc: "Battlecry: Give another friendly minion +1/+1.", art: null },
    { id: "H2O", name: "Water", symbol: "H2O", group: "compound", type: "compound", mana: 3, attack: 2, health: 5, keywords: ["spread"], desc: "Flows across the board with Spread; dissolves Salt Boss armor.", art: "card_H2O.png" },
    { id: "CO2", name: "Carbon Dioxide", symbol: "CO2", group: "compound", type: "compound", mana: 3, attack: 3, health: 4, keywords: ["inert"], desc: "Key counter card against Boss H2O: triggers Acid Rain to weaken Ice Crystal.", art: "card_CO2.png" },
    { id: "H2O2", name: "Hydrogen Peroxide", symbol: "H2O2", group: "compound", type: "compound", mana: 3, attack: 3, health: 2, keywords: ["unstable"], desc: "High-attack unstable compound that decomposes rapidly.", art: "card_H2O2.png" },
    { id: "NaOH", name: "Sodium Hydroxide", symbol: "NaOH", group: "compound", type: "compound", mana: 3, attack: 3, health: 4, keywords: ["battlecry"], desc: "Battlecry: Restore 2 Health to the lowest-HP friendly minion.", art: "card_NaOH.png" },
    { id: "SO2", name: "Sulfur Dioxide", symbol: "SO2", group: "compound", type: "compound", mana: 3, attack: 2, health: 3, keywords: ["deathrattle"], desc: "Deathrattle: Deal 1 damage to all minions.", art: null },
    { id: "CH4", name: "Methane", symbol: "CH4", group: "compound", type: "compound", mana: 5, attack: 5, health: 7, keywords: ["stealth"], desc: "Heavy tetrahedral hydrocarbon hiding in Stealth.", art: "card_CH4.png" },
    { id: "CaCO3", name: "Calcium Carbonate", symbol: "CaCO3", group: "compound", type: "compound", mana: 5, attack: 4, health: 8, keywords: ["taunt"], desc: "When fighting HCl or hit by Acid Corrosion, deal 1 damage to all enemy minions.", art: null },
    { id: "Fe2O3", name: "Iron(III) Oxide", symbol: "Fe2O3", group: "compound", type: "compound", mana: 5, attack: 5, health: 7, keywords: ["taunt"], desc: "Can be reduced into buffed Iron (Fe) by CO or Thermite Reaction.", art: null },

    // Spells & Tokens
    { id: "spell_spark", name: "Electric Spark", symbol: "⚡", group: "spell", type: "spell", mana: 1, attack: null, health: null, keywords: [], desc: "Combine allied H and O on board into H2O and deal 2 damage to all enemy minions.", art: "card_spell_spark.png" },
    { id: "spell_catalyst", name: "Catalyst", symbol: "⚗", group: "spell", type: "spell", mana: 1, attack: null, health: null, keywords: [], desc: "The next card you play this turn costs 1 less Mana (minimum 1).", art: "card_spell_catalyst.png" },
    { id: "spell_noble_shield", name: "Noble Shield", symbol: "🛡", group: "spell", type: "spell", mana: 1, attack: null, health: null, keywords: [], desc: "Give a friendly minion Divine Shield and +1 Health.", art: null },
    { id: "spell_electrolysis", name: "Electrolysis", symbol: "⚡H₂O", group: "spell", type: "spell", mana: 2, attack: null, health: null, keywords: [], desc: "Decompose an allied H2O minion to draw H and O from your deck.", art: "card_spell_electrolysis.png" },
    { id: "spell_acid_corrosion", name: "Acid Corrosion", symbol: "H⁺", group: "spell", type: "spell", mana: 2, attack: null, health: null, keywords: [], desc: "Deal 1 damage to an enemy minion and permanently reduce its Attack by 1.", art: "card_spell_acid_corrosion.png" },
    { id: "spell_neutralization", name: "Neutralization", symbol: "pH 7", group: "spell", type: "spell", mana: 2, attack: null, health: null, keywords: [], desc: "Neutralize an Acid/Base minion (Silence, 0 ATK or destroy if <=3 HP, Heal Hero 3), or deal 2 damage.", art: null },
    { id: "spell_thermite", name: "Thermite Reaction", symbol: "🔥", group: "spell", type: "spell", mana: 3, attack: null, health: null, keywords: [], desc: "Reduce allied Fe2O3 into 5/8 Fe and deal 2 damage to an enemy minion, or give an ally +2/+1 and Rush.", art: null }
  ],

  compounds: [
    { formula: "H2", name: "Hydrogen Gas", recipe: "2× H (valence 1)", cost: 2, role: "1-mana 2/1 Rush + Unstable" },
    { formula: "CH4", name: "Methane", recipe: "1× C (v4) + 4× H (v1)", cost: 10, role: "5-mana 5/7 Stealth" },
    { formula: "H2O", name: "Water", recipe: "2× H (v1) + 1× O (v2)", cost: 10, role: "3-mana 2/5 Spread" },
    { formula: "NH3", name: "Ammonia", recipe: "1× N (v3) + 3× H (v1)", cost: 10, role: "2-mana 1/3 Battlecry +1/+1" },
    { formula: "CO", name: "Carbon Monoxide", recipe: "1× C (v2) + 1× O (v2)", cost: 14, role: "2-mana 2/2 Poisonous + Ore Reduction" },
    { formula: "O2", name: "Oxygen Gas", recipe: "2× O (v2)", cost: 16, role: "2-mana 2/2 Rush" },
    { formula: "H2O2", name: "Hydrogen Peroxide", recipe: "2× H (v1) + 2× O (v2)", cost: 18, role: "3-mana 3/2 Unstable" },
    { formula: "HCl", name: "Hydrochloric Acid", recipe: "1× H (v1) + 1× Cl (v1)", cost: 18, role: "2-mana 2/2 Battlecry 1 dmg" },
    { formula: "NaOH", name: "Sodium Hydroxide", recipe: "1× Na (v1) + 1× O (v2) + 1× H (v1)", cost: 20, role: "3-mana 3/4 Battlecry Heal 2" },
    { formula: "CO2", name: "Carbon Dioxide", recipe: "1× C (v4) + 2× O (v2)", cost: 22, role: "3-mana 3/4 Inert (Counters Boss H2O)" },
    { formula: "NaCl", name: "Sodium Chloride", recipe: "1× Na (v1) + 1× Cl (v1)", cost: 28, role: "2-mana 2/3 Taunt" },
    { formula: "CaCO3", name: "Calcium Carbonate", recipe: "1× Ca (v2) + 1× C (v4) + 3× O (v2)", cost: 32, role: "5-mana 4/8 Taunt Anti-Acid" },
    { formula: "SO2", name: "Sulfur Dioxide", recipe: "1× S (v4) + 2× O (v2)", cost: 32, role: "3-mana 2/3 Deathrattle AOE 1" },
    { formula: "Fe2O3", name: "Iron(III) Oxide", recipe: "2× Fe (v3) + 3× O (v2)", cost: 44, role: "5-mana 5/7 Taunt Reducible Ore" }
  ],

  chapters: [
    {
      order: 1,
      id: "atmosphere",
      name: "Chapter 1: Atmosphere",
      status: "Active",
      elements: ["H", "He", "C", "N", "O"],
      boss: "Boss H2O — Water",
      bossHp: 18,
      weapon: "Ice Crystal (3 ATK)",
      mechanicName: "Acid Rain",
      desc: "Ascend through swirling sky currents where ancient winds and weightless gases awaken. Boss H2O's Solid Ice bypasses Taunt until you summon CO2 on your board to trigger Acid Rain and melt its attack."
    },
    {
      order: 2,
      id: "ocean",
      name: "Chapter 2: Ocean",
      status: "Active",
      elements: ["Na", "Cl", "Mg"],
      boss: "Boss NaCl — Salt",
      bossHp: 8,
      weapon: "Salt Crystal (2 ATK)",
      mechanicName: "Dissolve",
      desc: "Dive into luminous salt caverns where restless tides and crystalline currents collide. Attack Boss NaCl directly with Water (H2O) to dissolve its crystal lattice for +4 extra damage—and split it into Na+ and Cl- ions."
    },
    {
      order: 3,
      id: "lab",
      name: "Chapter 3: Alchemy Lab",
      status: "Coming Soon",
      elements: ["HCl", "NaOH"],
      boss: "Boss HCl — Hydrochloric Acid",
      bossHp: null,
      weapon: "Corrosive Flask",
      mechanicName: "Acid-Base Neutralization",
      desc: "Step inside the arcane alchemist's chamber, brimming with volatile flasks and hidden formulas."
    },
    {
      order: 4,
      id: "mine",
      name: "Chapter 4: Ore Mines",
      status: "Coming Soon",
      elements: ["Fe", "Ca", "C"],
      boss: "Boss Fe2O3 — Iron Oxide",
      bossHp: null,
      weapon: "Rust Bastion",
      mechanicName: "Blast Furnace Reduction",
      desc: "Venture deep beneath the earth where glowing veins of ore and ancient stone lie dormant."
    },
    {
      order: 5,
      id: "volcano",
      name: "Chapter 5: Volcanic Rift",
      status: "Coming Soon",
      elements: ["S", "SO2"],
      boss: "Boss SO2 — Sulfur Dioxide",
      bossHp: null,
      weapon: "Pyroclast",
      mechanicName: "Sulfur Fumes",
      desc: "Brave the scorched volcanic rift, alive with ember vents, ash storms, and primal heat."
    }
  ]
};
