import gsap from "gsap";
import store from "../store.js";
import  evt  from "./events.js";

class ScreenShaker {
  constructor() {}
  init() {
    this.addEvents();
      gsap.set(store.dom.root, {y: 0, x: 0})
  }
  addEvents() {
    evt.on("text-break", this.breakShake);
    evt.on("text-restore", this.restoreShake);
  }
  removeEvents(){
    evt.off("text-break", this.breakShake);
    evt.off("text-restore", this.restoreShake);

	gsap.killTweensOf(store.dom.root)
	gsap.set(store.dom.root, {x: 0, y: 0})
  }
  remove(){
	  this.removeEvents()
  }
  breakShake =() =>{

	this.shake(1);
  }
  restoreShake = () =>{
	  this.shake(3, 0.05);
  }
  shake(strength = 1, duration = 0.05)  {
    let t1 = gsap.timeline();
    let dirX = Math.random() > 0.5 ? -1 : 1;
    let dirY = Math.random() > 0.5 ? -1 : 1;
    let amplitude = 50 * strength;
    t1.fromTo(
      store.dom.root,
      { x: 0, y: 0 },
      {
        x: 0.2 + Math.random() * 0.2 * dirX * amplitude,
        y: 0.2 + Math.random() * 0.2 * dirY * amplitude,
        duration: duration,
        ease: "power2.in",
      }
    );
    t1.to(store.dom.root, {
      x: 1 * Math.random() * 0.6 * -dirX * amplitude,
      y: 1 * Math.random() * 0.6 * -dirY * amplitude,
      duration: duration,
      ease: "power0.in",
    });
    t1.to(store.dom.root, {
      x: 0.6 * Math.random() * 0.4 * dirX * amplitude,
      y: 0.6 * Math.random() * 0.4 * dirY * amplitude,
      duration: duration,
      ease: "power0.in",
    });

    t1.to(store.dom.root, {
      x: 0,
      y: 0,
      duration: duration,
      ease: "power2.out",
    });
  };
}

export default ScreenShaker;
