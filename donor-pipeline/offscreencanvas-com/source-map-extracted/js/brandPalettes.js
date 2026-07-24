// Needs to be rquire because elevent uses this for a filter
const palettes = require("./palettes.json")

let brandPalettes = palettes.palettes;
let paletteOrder = palettes.order;
const paletteKeys = [
  "BG",
  "BGLight",
  "text",
  "inactive",
  "highlight",
  "highlightHover",
];

/**
 * @typedef {Object} Palette - creates a new type named 'SpecialType'
 * @property {number} index - a string property of SpecialType
 * @property {string} accentPalette - 
 * @property {string} id - 
 * @property {string} BG - 
 * @property {string} BGLight - 
 * @property {string} text - 
 * @property {string} highlightHover - 
 * @property {string} inactive - 
 * @property {string} highlight - 
 */


/**
 * @typedef {"black" | "pink" | "aquamarine" | "blue" | "darkblue" | "grey" | "white" | "orange" } PaletteKeys
 */

module.exports = { brandPalettes, paletteOrder, paletteKeys };
