/**
 * @file Wire up system settings.
 */
import { ApplyDamageOption, EncumbranceOption } from "./config";

/**
 * Perform setting registration.
 */
const registerSettings = () => {
  game.settings.register(game.system.id, "initiative", {
    name: game.i18n.localize("LBB.Setting.Initiative"),
    hint: game.i18n.localize("LBB.Setting.InitiativeHint"),
    default: "group",
    scope: "world",
    type: String,
    requiresReload: true,
    config: true,
    choices: {
      individual: "LBB.Setting.InitiativeIndividual",
      group: "LBB.Setting.InitiativeGroup",
    },
  });

  game.settings.register(game.system.id, "rerollInitiative", {
    name: game.i18n.localize("LBB.Setting.RerollInitiative"),
    hint: game.i18n.localize("LBB.Setting.RerollInitiativeHint"),
    default: "reset",
    scope: "world",
    type: String,
    config: true,
    choices: {
      keep: "LBB.Setting.InitiativeKeep",
      reset: "LBB.Setting.InitiativeReset",
      reroll: "LBB.Setting.InitiativeReroll",
    },
  });

  game.settings.register(game.system.id, "ascendingAC", {
    name: game.i18n.localize("LBB.Setting.AscendingAC"),
    hint: game.i18n.localize("LBB.Setting.AscendingACHint"),
    default: false,
    scope: "world",
    type: Boolean,
    config: true,
  });

  game.settings.register(game.system.id, "morale", {
    name: game.i18n.localize("LBB.Setting.Morale"),
    hint: game.i18n.localize("LBB.Setting.MoraleHint"),
    default: false,
    scope: "world",
    type: Boolean,
    config: true,
  });

  game.settings.register(game.system.id, "encumbranceOption", {
    name: game.i18n.localize("LBB.Setting.Encumbrance"),
    hint: game.i18n.localize("LBB.Setting.EncumbranceHint"),
    default: "detailed",
    scope: "world",
    type: String,
    config: true,
    requiresReload: true,
    choices: Object.fromEntries(
      Object.values(CONFIG.LBB.encumbranceOptions).map((enc) => [
        enc.type,
        enc.localizedLabel,
      ])
    ) as SettingConfig<EncumbranceOption>["choices"],
  });

  game.settings.register(game.system.id, "encumbranceItemStrengthMod", {
    name: game.i18n.localize("LBB.Setting.EncumbranceItemStrengthMod"),
    hint: game.i18n.localize("LBB.Setting.EncumbranceItemStrengthModHint"),
    default: false,
    scope: "world",
    type: Boolean,
    config: true,
  });

  game.settings.register(game.system.id, "significantTreasure", {
    name: game.i18n.localize("LBB.Setting.SignificantTreasure"),
    hint: game.i18n.localize("LBB.Setting.SignificantTreasureHint"),
    default: 800,
    scope: "world",
    type: Number,
    config: true,
  });

  game.settings.register(game.system.id, "languages", {
    name: game.i18n.localize("LBB.Setting.Languages"),
    hint: game.i18n.localize("LBB.Setting.LanguagesHint"),
    default: "",
    scope: "world",
    type: String,
    config: true,
  });
  game.settings.register(game.system.id, "applyDamageOption", {
    name: game.i18n.localize("LBB.Setting.applyDamageOption"),
    hint: game.i18n.localize("LBB.Setting.applyDamageOptionHint"),
    default: "selected",
    scope: "world",
    type: String,
    config: true,
    choices: {
      selected: game.i18n.localize("LBB.Setting.damageSelected"),
      targeted: game.i18n.localize("LBB.Setting.damageTarget"),
      originalTarget: game.i18n.localize("LBB.Setting.damageOriginalTarget"),
    },
  });
  game.settings.register(game.system.id, "invertedCtrlBehavior", {
    name: game.i18n.localize("LBB.Setting.InvertedCtrlBehavior"),
    hint: game.i18n.localize("LBB.Setting.InvertedCtrlBehaviorHint"),
    default: false,
    scope: "world",
    type: Boolean,
    config: true,
  });
  game.settings.register(game.system.id, "ignoreAttackBonusOnDamageRoll", {
    name: game.i18n.localize("LBB.Setting.ignoreAttackBonusOnDamageRoll"),
    hint: game.i18n.localize("LBB.Setting.ignoreAttackBonusOnDamageRollHint"),
    default: false,
    scope: "world",
    type: Boolean,
    config: true,
    requiresReload: true,
  });
  game.settings.register(game.system.id, "hasPromptedDefaultLBBTokenRing", {
    default: false,
    scope: "world",
    type: Boolean,
  });
};

declare global {
  namespace ClientSettings {
    // Include LBB settings in addition to foundry default settings
    interface Values {
      "ose.initiative": "individual" | "group";
      "ose.rerollInitiative": "keep" | "reset" | "reroll";
      "ose.ascendingAC": boolean;
      "ose.morale": boolean;
      "ose.encumbranceOption": EncumbranceOption;
      "ose.significantTreasure": number;
      "ose.languages": string;
      "ose.applyDamageOption": ApplyDamageOption;
      "ose.ignoreAttackBonusOnDamageRoll": boolean;
    }
  }
}

export default registerSettings;
