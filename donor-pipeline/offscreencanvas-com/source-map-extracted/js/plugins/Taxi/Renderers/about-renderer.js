import About from "../../../pages/about";
import paletteChanger from "../../paletteChanger";
import BaseRenderer from "./default-renderer";

let about;
class AboutRenderer extends BaseRenderer {
  onEnter() {
    about = new About(this.wrap);
    paletteChanger.show();
  }
  onLeave() {
    about.onLeave();
    //
  }
  onEnterCompleted() {
    super.onEnterCompleted();
    about.startPage();
    //
  }
  onLeaveCompleted() {
    about.stopPage();
    //
  }
}

export default AboutRenderer;
