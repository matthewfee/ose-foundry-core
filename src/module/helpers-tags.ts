/**
 * @file Contains helpers for tag generation
 */

const OseTags = {
  /**
   * Returns the formula used for dice roll calculations
   * @param actor.actor
   * @param actor - The actor object which owns the item with roll data
   * @param data.roll - The string used to generate a formula
   * @param actor.data
   * @returns tagFormula - The constructed roll formula
   */
  rollTagFormula({
    actor = {},
    data = {
      roll: "",
    },
  } = {}) {
    const formulaData = {
      actor,
      data,
    };

    return new Roll(data.roll, formulaData).formula;
  },

  /**
   * Returns the roll type and target value of rolls
   * @param rollType.rollType
   * @param rollType - Type of roll target used
   * @param rollType.rollTarget
   * @returns tagTarget - The constructed type and target value
   */
  rollTagTarget({
    rollType = "" as keyof typeof CONFIG.LBB.roll_type,
    rollTarget = null,
  } = {}) {
    return rollTarget === null
      ? ""
      : ` ${CONFIG.LBB.roll_type[rollType]}${rollTarget}`;
  },
};

export default OseTags;
