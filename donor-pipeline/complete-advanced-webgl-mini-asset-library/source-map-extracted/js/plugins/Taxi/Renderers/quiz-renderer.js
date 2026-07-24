import Quiz from "../../../pages/quiz";
import paletteChanger from "../../paletteChanger";
import BaseRenderer from "./default-renderer";

let about;
class QuizRenderer extends BaseRenderer {
  onEnter() {
    about = new Quiz(this.wrap);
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

export default QuizRenderer;
