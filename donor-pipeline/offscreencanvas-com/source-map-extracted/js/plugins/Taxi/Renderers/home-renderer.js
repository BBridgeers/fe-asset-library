import Home from "../../../pages/Home";
import store from "../../../store";
import paletteChanger from "../../paletteChanger";
import BaseRenderer from "./default-renderer";
import { Renderer } from "@unseenco/taxi";

let home;

class HomeRenderer extends BaseRenderer {
  onEnter() {
    console.log("home")
    home = new Home(this.wrap);

    paletteChanger.show();
  }
  onLeave() {
    //
    home.onLeave();
    store.dom.root.style.transform = "";
  }
  onEnterCompleted() {
    super.onEnterCompleted();
    
    home.startPage();
    //
  }
  onLeaveCompleted() {
    //
    home.stopPage();
    store.dom.root.style.transform = "";
    home = null;
  }
}

export default HomeRenderer;
