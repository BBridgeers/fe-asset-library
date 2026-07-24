
class About {
  constructor(el) {
    this.el = el;

    // this.blackHoleText = new BlackHoleText(GL);
    // this.loadAssets().then(this.init);
    // this.shaker = new ScreenShaker(GL);
    this.init();
  }
  startPage() {
    // this.blackHoleText = new BlackHoleText(GL);
    // this.loadAssets().then(this.init);
  }
  loadAssets() {
    // return Promise.all([this.blackHoleText.loadAssets()]);
  }
  init = () => {};
  stopPage() {
    this.el = null;
  }
  onLeave() {}
}

export default About;
