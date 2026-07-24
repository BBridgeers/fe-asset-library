import gsap from "gsap/all";
import BlackHoleText from "../components/BlackHoleText";
import GL from "../gl";
import { cursor } from "../plugins";
import addToMailchimp from "../plugins/mailchimp";
import ScreenShaker from "../plugins/screenShake";

class Home {
  constructor(el) {
    this.blackHoleText = new BlackHoleText(GL);
    this.loadAssets().then(this.init);
    this.shaker = new ScreenShaker(GL);
    this.el = el;
  }
  startPage() {
    // this.blackHoleText = new BlackHoleText(GL);
    // this.loadAssets().then(this.init);
  }
  loadAssets() {
    return Promise.all([this.blackHoleText.loadAssets()]);
  }
  init = () => {
    this.blackHoleText.init();
    this.blackHoleText.setParent(GL.scene);
    this.blackHoleText.animateIn();

    this.shaker.init();
    gsap.ticker.add(this.update);

  };
  //   animateIn(){
  //     this.blackHoleText.animateIn();

  //   }
  update = () => {
    //
    this.blackHoleText.update();
  };
  stopPage() {
    this.blackHoleText.remove();
    this.shaker.remove();
    this.el = null;
  }
  onLeave() {
    this.blackHoleText.animateOut();
    cursor.restart();
  }
}

export default Home;
