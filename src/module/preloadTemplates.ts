/**
 * @file A file that manages preloading our system templates
 */
import LBB from "./config";

const preloadHandlebarsTemplates = async () => {
  const templatePaths = [
    // Character Sheets
    `${LBB.systemPath()}/templates/actors/character-sheet.html`,
    `${LBB.systemPath()}/templates/actors/monster-sheet.html`,
    // Character Sheets Partials
    `${LBB.systemPath()}/templates/actors/partials/character-header.html`,
    `${LBB.systemPath()}/templates/actors/partials/character-attributes-tab.html`,
    `${LBB.systemPath()}/templates/actors/partials/character-encumbrance.html`,
    `${LBB.systemPath()}/templates/actors/partials/character-abilities-tab.html`,
    `${LBB.systemPath()}/templates/actors/partials/character-spells-tab.html`,
    `${LBB.systemPath()}/templates/actors/partials/character-inventory-tab.html`,
    `${LBB.systemPath()}/templates/actors/partials/actor-item-summary.html`,
    `${LBB.systemPath()}/templates/actors/partials/character-notes-tab.html`,
    `${LBB.systemPath()}/templates/actors/partials/monster-header.html`,
    `${LBB.systemPath()}/templates/actors/partials/monster-attributes-tab.html`,
    // Item Display
    `${LBB.systemPath()}/templates/actors/partials/item-auto-tags-partial.html`,
    // Party Sheet
    `${LBB.systemPath()}/templates/apps/party-sheet.html`,
    // `${LBB.systemPath()}/templates/apps/party-xp.html`,
    // Combat Tab
    `${LBB.systemPath()}/templates/sidebar/combat-tracker-combatant.hbs`,
    `${LBB.systemPath()}/templates/apps/combat-set-groups.hbs`,
  ];
  return foundry.applications.handlebars.loadTemplates(templatePaths);
};

export default preloadHandlebarsTemplates;
