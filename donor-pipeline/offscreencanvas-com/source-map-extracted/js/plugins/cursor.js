import  evt  from "./events";
import gsap from "gsap";

class Cursor {
  constructor() {
    this.wrapper = document.getElementById("cursor");
    this.smallCursor = document.getElementById("cursor--small");
    this.smallCursorWrapper = document.getElementById("cursor-wrapper--small");
    this.bigCursor = document.getElementById("cursor--big");


    this.addEvents();

    this.count = 0;

    this.anim = null;
  }
  addEvents() {
    evt.on("mousemove", this.onMove);
    // evt.on("mousedown", this.onDown);
    evt.on("text-break", this.onTextBreak);
    evt.on("text-restore", this.onTextRestore);
  }
  onTextBreak = () => {
    gsap.set(this.smallCursorWrapper, {
      scale: this.count + 1,
      transformOrigin: "center center",
    });
    // this.smallCursorWrapper.style.transform = `scale(${this.count + 1})`;
    // this.smallCursorWrapper.style.transformOrigin = "center center";
    // gsap.set(this.smallCursorWrapper, { transformOrigin: "center center" });
    this.count++;
    this.onDown();
  };
  restart(){
	this.count = 0;
    gsap.to(this.smallCursorWrapper, {
      scale: 1,
      ease: "expo.out",
      transformOrigin: "center center",
      duration: 1.5,
    });

  }
  onTextRestore = () => {
	  this.restart()
    // this.count = 0;
    // gsap.to(this.smallCursorWrapper, {
    //   scale: 1,
    //   ease: "expo.out",
    //   transformOrigin: "center center",
    //   duration: 1.5,
    // });

    // this.smallCursorWrapper.style.transform = `scale(${this.count + 1})`;
    // this.smallCursorWrapper.style.transformOrigin = "center center";
    // gsap.set(this.smallCursorWrapper, { transformOrigin: "center center" });
  };
  onMove = (pos)=> {
    this.wrapper.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
    //
  }
  onDown =()=> {
    if (this.anim) {
      this.anim.kill();
      this.anim = null;
    }

    gsap.set(this.bigCursor, { transformOrigin: "50% 50%" });
    gsap.set(this.smallCursor, { transformOrigin: "50% 50%" });
    let t1 = gsap.timeline();
    // let length = (pos) => Math.sqrt(pos.x * pos.x + pos.y * pos.y);
    // let scale = length({
    //   x: (pos.x / window.innerWidth) * 0.25,
    //   y: (pos.y / window.innerHeight) * 1,
    // });
    // scale = scale * scale;
    t1.fromTo(
      this.bigCursor,
      {
        scale: 1,
        opacity: 1,
      },
      {
        scale: 10,
        opacity: 0,
        ease: "power4.out",
        duration: 0.5,
      }
    );
    t1.fromTo(
      this.smallCursor,
      {
        scale: 1,
      },
      {
        scale: 2,
        ease: "power2.out",
        duration: 0.1,
      },
      0
    );
    t1.fromTo(
      this.smallCursor,
      {
        scale: 2,
      },
      {
        scale: 1,
        ease: "power2.out",
        duration: 0.2,
      },
      0.1
    );
    //
  }
}
let cursorManager = window.cursorManager;
if (cursorManager == null) {
	cursorManager = new Cursor();
	window.cursorManager = cursorManager;
}
export default cursorManager