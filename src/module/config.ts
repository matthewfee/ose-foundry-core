/**
 * @file System-wide configuration settings. Should be reachable elsewhere in the system at `CONFIG.LBB`
 */
import OseDataModelCharacterEncumbranceBasic from "./actor/data-model-classes/data-model-character-encumbrance-basic";
import OseDataModelCharacterEncumbranceComplete from "./actor/data-model-classes/data-model-character-encumbrance-complete";
import OseDataModelCharacterEncumbranceDetailed from "./actor/data-model-classes/data-model-character-encumbrance-detailed";
import OseDataModelCharacterEncumbranceDisabled from "./actor/data-model-classes/data-model-character-encumbrance-disabled";
import OseDataModelCharacterEncumbranceItemBased from "./actor/data-model-classes/data-model-character-encumbrance-item-based";

export type OseConfig = typeof LBB;

export type Attribute = keyof OseConfig["scores"];
export type ExplorationSkill = keyof OseConfig["exploration_skills"];
export type RollType = keyof OseConfig["roll_type"];
export type Save = keyof OseConfig["saves_long"];
export type Armor = keyof OseConfig["armor"];
export type Color = keyof OseConfig["colors"];
export type InventoryItemTag = keyof OseConfig["tags"];
export type EncumbranceOption = keyof OseConfig["encumbranceOptions"];
export type ApplyDamageOption = keyof OseConfig["apply_damage_options"];

export const LBB = {
  /** Path for system dist */
  systemPath(): string {
    return `${this.systemRoot}/dist`;
  },
  /** Root path for LBB system */
  get systemRoot(): string {
    return `/systems/${game.system.id}`;
  },
  /** Path for system assets */
  get assetsPath(): string {
    return `${this.systemRoot}/assets`;
  },
  get encumbrance() {
    const variant = game.settings.get(game.system.id, "encumbranceOption");
    return this.encumbranceOptions[variant] || this.encumbranceOptions.disabled;
  },
  encumbranceOptions: {
    basic: OseDataModelCharacterEncumbranceBasic,
    detailed: OseDataModelCharacterEncumbranceDetailed,
    complete: OseDataModelCharacterEncumbranceComplete,
    disabled: OseDataModelCharacterEncumbranceDisabled,
    itembased: OseDataModelCharacterEncumbranceItemBased,
  },
  scores: {
    str: "LBB.scores.str.long",
    int: "LBB.scores.int.long",
    dex: "LBB.scores.dex.long",
    wis: "LBB.scores.wis.long",
    con: "LBB.scores.con.long",
    cha: "LBB.scores.cha.long",
  },
  scores_short: {
    str: "LBB.scores.str.short",
    int: "LBB.scores.int.short",
    dex: "LBB.scores.dex.short",
    wis: "LBB.scores.wis.short",
    con: "LBB.scores.con.short",
    cha: "LBB.scores.cha.short",
  },
  exploration_skills: {
    ld: "LBB.exploration.ld.long",
    od: "LBB.exploration.od.long",
    sd: "LBB.exploration.sd.long",
    fs: "LBB.exploration.ft.long",
  },
  exploration_skills_short: {
    ld: "LBB.exploration.ld.abrev",
    od: "LBB.exploration.od.abrev",
    sd: "LBB.exploration.sd.abrev",
    fs: "LBB.exploration.ft.abrev",
  },
  roll_type: {
    result: "=",
    above: "≥",
    below: "≤",
  },
  saves_short: {
    death: "LBB.saves.death.short",
    wand: "LBB.saves.wand.short",
    paralysis: "LBB.saves.paralysis.short",
    breath: "LBB.saves.breath.short",
    spell: "LBB.saves.spell.short",
  },
  saves_long: {
    death: "LBB.saves.death.long",
    wand: "LBB.saves.wand.long",
    paralysis: "LBB.saves.paralysis.long",
    breath: "LBB.saves.breath.long",
    spell: "LBB.saves.spell.long",
  },
  armor: {
    unarmored: "LBB.armor.unarmored",
    light: "LBB.armor.light",
    heavy: "LBB.armor.heavy",
    shield: "LBB.armor.shield",
  },
  apply_damage_options: {
    selected: "selected",
    targeted: "targeted",
    originalTarget: "originalTarget",
  },
  colors: {
    green: "LBB.colors.green",
    red: "LBB.colors.red",
    yellow: "LBB.colors.yellow",
    purple: "LBB.colors.purple",
    blue: "LBB.colors.blue",
    orange: "LBB.colors.orange",
    white: "LBB.colors.white",
  },
  languages: [
    "Common",
    "Lawful",
    "Chaotic",
    "Neutral",
    "Bugbear",
    "Doppelgänger",
    "Dragon",
    "Dwarvish",
    "Elvish",
    "Gargoyle",
    "Gnoll",
    "Gnomish",
    "Goblin",
    "Halfling",
    "Harpy",
    "Hobgoblin",
    "Kobold",
    "Lizard Man",
    "Medusa",
    "Minotaur",
    "Ogre",
    "Orcish",
    "Pixie",
  ],
  tags: {
    melee: "LBB.items.Melee",
    missile: "LBB.items.Missile",
    slow: "LBB.items.Slow",
    twohanded: "LBB.items.TwoHanded",
    blunt: "LBB.items.Blunt",
    brace: "LBB.items.Brace",
    splash: "LBB.items.Splash",
    reload: "LBB.items.Reload",
    charge: "LBB.items.Charge",
  },
  auto_tags: {
    get melee() {
      return {
        label: CONFIG.LBB.tags.melee,
        image: `${CONFIG.LBB.assetsPath}/melee.png`,
        icon: "fa-sword",
      };
    },
    get missile() {
      return {
        label: CONFIG.LBB.tags.missile,
        image: `${CONFIG.LBB.assetsPath}/missile.png`,
        icon: "fa-bow-arrow",
      };
    },
    get slow() {
      return {
        label: CONFIG.LBB.tags.slow,
        image: `${CONFIG.LBB.assetsPath}/slow.png`,
        icon: "fa-weight-hanging",
      };
    },
    get twohanded() {
      return {
        label: CONFIG.LBB.tags.twohanded,
        image: `${CONFIG.LBB.assetsPath}/twohanded.png`,
        icon: "fa-hands-holding",
      };
    },
    get blunt() {
      return {
        label: CONFIG.LBB.tags.blunt,
        image: `${CONFIG.LBB.assetsPath}/blunt.png`,
        icon: "fa-hammer-crash",
      };
    },
    get brace() {
      return {
        label: CONFIG.LBB.tags.brace,
        image: `${CONFIG.LBB.assetsPath}/brace.png`,
        icon: "fa-block-brick",
      };
    },
    get splash() {
      return {
        label: CONFIG.LBB.tags.splash,
        image: `${CONFIG.LBB.assetsPath}/splash.png`,
        icon: "fa-burst",
      };
    },
    get reload() {
      return {
        label: CONFIG.LBB.tags.reload,
        image: `${CONFIG.LBB.assetsPath}/reload.png`,
        icon: "fa-gear",
      };
    },
    get charge() {
      return {
        label: CONFIG.LBB.tags.charge,
        image: `${CONFIG.LBB.assetsPath}/charge.png`,
        icon: "fa-person-running",
      };
    },
  },
  tag_images: {
    get melee() {
      return `${CONFIG.LBB.assetsPath}/melee.png`;
    },
    get missile() {
      return `fa-bow-arrow`;
    },
    get slow() {
      return `${CONFIG.LBB.assetsPath}/slow.png`;
    },
    get twohanded() {
      return `${CONFIG.LBB.assetsPath}/twohanded.png`;
    },
    get blunt() {
      return `${CONFIG.LBB.assetsPath}/blunt.png`;
    },
    get brace() {
      return `${CONFIG.LBB.assetsPath}/brace.png`;
    },
    get splash() {
      return `${CONFIG.LBB.assetsPath}/splash.png`;
    },
    get reload() {
      return `${CONFIG.LBB.assetsPath}/reload.png`;
    },
    get charge() {
      return `${CONFIG.LBB.assetsPath}/charge.png`;
    },
  },
  monster_saves: {
    0: {
      d: 14,
      w: 15,
      p: 16,
      b: 17,
      s: 18,
    },
    1: {
      d: 12,
      w: 13,
      p: 14,
      b: 15,
      s: 16,
    },
    4: {
      d: 10,
      w: 11,
      p: 12,
      b: 13,
      s: 14,
    },
    7: {
      d: 8,
      w: 9,
      p: 10,
      b: 10,
      s: 12,
    },
    10: {
      d: 6,
      w: 7,
      p: 8,
      b: 8,
      s: 10,
    },
    13: {
      d: 4,
      w: 5,
      p: 6,
      b: 5,
      s: 8,
    },
    16: {
      d: 2,
      w: 3,
      p: 4,
      b: 3,
      s: 6,
    },
    19: {
      d: 2,
      w: 2,
      p: 2,
      b: 2,
      s: 4,
    },
    22: {
      d: 2,
      w: 2,
      p: 2,
      b: 2,
      s: 2,
    },
  },
  monster_thac0: {
    0: 20,
    1: 19,
    2: 18,
    3: 17,
    4: 16,
    5: 15,
    6: 14,
    7: 13,
    9: 12,
    10: 11,
    12: 10,
    14: 9,
    16: 8,
    18: 7,
    20: 6,
    22: 5,
  },
};

export default LBB;
