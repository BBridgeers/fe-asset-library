import { brandPalettes as palettes } from "../brandPalettes";
import store from "../store";
// import * as THREE from "../lib/three";
// import gsap from "gsap";
import evt from "./events.js";
// import { Color } from "@ogl";

let root = document.documentElement;

let keys = ["BG", "BGLight", "text", "inactive", "highlight", "highlightHover"];


/**
 * PaletteChanger.
 */
class PaletteChanger {
  /**
   * constructor.
   */
  constructor() {
    this.index = 0;
    this.currentPalette = null
    let savedIndex = window.localStorage.getItem("color-mode");
    if (savedIndex != null) {
      this.index = Number(savedIndex);
    }
    let currentPalette = palettes[this.index];

    this.setPalette(currentPalette);
    this.setCSSProperties(currentPalette);

    this.hidden = false;
    // this.textColor = new Color
    this.rightWrapper = document.getElementsByClassName(
      "palette-list--right"
    )[0];
    this.leftWrapper = document.getElementsByClassName("palette-list--left")[0];
    this.eles = Array.from(document.getElementsByClassName("palette-item"));
  }
  /**
   * setPalette.
   *
   * @param {import('../brandPalettes.js').Palette} palette
   */
  setPalette(palette) {
    // Remove last class from body
    if (this.currentPalette) {
      document.body.classList.remove("palette-" + this.currentPalette.id);
    }
    document.body.classList.add("palette-" + palette.id);

    this.currentPalette = palette;
    window.currentPalette = palette;
  }
  /**
   * init.
   *
   * @param {} core
   */
  init(core) {
    let currentPalette = this.currentPalette;
    this.setCSSProperties(currentPalette);
    this.addEvents();
  }
  /**
   * setCSSProperties.
   *
   * @param {} palette
   */
  setCSSProperties(palette) {
    keys.forEach((key) => {
      root.style.setProperty("--" + key, palette[key]);
    });
  }
  /**
   * hide.
   */
  hide() {
    this.hidden = true;
    if (store.isSmall) return;
    this.rightWrapper.classList.add("hidden");
    this.leftWrapper.classList.add("hidden");
  }
  /**
   * show.
   */
  show() {
    if (store.isSmall) {
      this.hidden = true;
      return;
    }
    this.hidden = false;
    this.rightWrapper.classList.remove("hidden");
    this.leftWrapper.classList.remove("hidden");
  }
  /**
   * onResize.
   */
  onResize = () => {
    if (store.isSmall) {
      this.hidden = true;
      return;
    }
    this.hidden = false;
  };
  /**
   * onItemClick.
   *
   * @param {MouseEvent} e
   */
  onItemClick = (e) => {
    e.preventDefault();
    if (this.hidden) return;
    const target = e.target;

    // Window/document can be target
    if(!(target instanceof HTMLElement)) return;

    let paletteId = Number(target.dataset.palette);
    this.swap(paletteId);

    // Persist it on MANUAL update.
    //
  };
  /**
   * saveToStorage.
   *
   * @param {number} id
   */
  saveToStorage(id) {
    window.localStorage.setItem("color-mode", String(id));
  }
  /**
   * addEvents.
   */
  addEvents() {
    // evt.on("text-restore", this.swapNext);

    evt.on("resize", this.onResize);
    this.eles.forEach((el) => {
      evt.on("click", el, this.onItemClick);
      evt.on("tap", el, this.onItemClick);
    });
  }
  /**
   * swapNext.
   */
  swapNext = () => {
    // let nextIndex = (this.index + 1) % palettes.length;
    this.swap(this.index + 1);
  };
  /**
   * swapPrev.
   */
  swapPrev = () => {
    // let nextIndex = (this.index + 1) % palettes.length;
    let index = this.index - 1;
    if (index < 0) {
      index = palettes.length - 1;
    }
    this.swap(index);
  };
  /**
   * swap.
   *
   * @param {number} nextIndex
   */
  swap(nextIndex) {
    if (this.isAnimating || nextIndex === this.index) return;
    this.isAnimating = true;
    // let core = this.core;
    nextIndex = nextIndex % palettes.length;

    this.eles[nextIndex].classList.add("active");
    this.eles[this.index].classList.remove("active");

    let nextPalette = palettes[nextIndex];
    let prevPalette = palettes[this.index];
    this.setCSSProperties(nextPalette);

    this.setPalette(nextPalette);
    // core.uColorTarget.value = new Color(nextPalette.text);

    // TEMP
    this.isAnimating = false;

    evt.emit("PALLETE_CHANGE", this.currentPalette, prevPalette);
    // gsap.to(core.uColorProgress, {
    //   value: 1,
    //   duration: 1,
    //   ease: "power2.inOut",
    //   onComplete: () => {
    //     this.isAnimating = false;

    //     core.uColor.value = new Color(nextPalette.text);
    //     core.uColorTarget.value = new Color(nextPalette.text);
    //     core.uColorProgress.value = 0;
    //   },
    // });

    this.index = nextIndex;
    this.saveToStorage(this.index);
  }
}

// Avoid duplicated events
let paletteChanger = window.paletteChanger;
if (paletteChanger == null) {
  paletteChanger = new PaletteChanger();
}
window.paletteChanger = paletteChanger;
export default paletteChanger;
