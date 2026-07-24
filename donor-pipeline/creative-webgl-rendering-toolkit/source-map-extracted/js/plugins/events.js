import e from "@unseenco/e";

/**
 * To make easier removing sections.
 */
class DemoEvents extends e {
  constructor() {
    super();
    this.currentSection = null;
    this.sections = {};
  }
  begin(key) {
    this.sections[key] = [];
    this.currentSection = key;
  }
  end() {
    this.currentSection = null;
  }
  offSection(key) {
    let events = this.sections[key];
    if (events == null) return;

    events.forEach((itemArgs) => {
      this.off(...itemArgs);
    });

    this.sections[key] = null;
    // delete this.sections
  }
  on(...args) {
    if (this.currentSection) {
      this.sections[this.currentSection].push([...args]);
    }

    super.on(...args);
  }
}

let evt = window.evt;
if (evt == null) {
  evt = new DemoEvents();
}
window.evt = evt;
export default evt;
