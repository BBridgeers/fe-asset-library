import EmailCourse from "../../../pages/emailCourse";
import paletteChanger from "../../paletteChanger";
import BaseRenderer from "./default-renderer";

let about;
class EmailCourseRenderer extends BaseRenderer {
  onEnter() {
    about = new EmailCourse(this.wrap);
    paletteChanger.show();
  }
  onLeave() {
    about.onLeave();
    //
  }
  onEnterCompleted() {
    // Do not initialize the regular form
    // super.onEnterCompleted();
    window.fd("form:handle", {
      formId: "654afcdabc4fe22c785f45e5",
      rootEl: ".form-2",
    });
    about.startPage();
    //
  }
  onLeaveCompleted() {
    about.stopPage();
    //
  }
}

export default EmailCourseRenderer;
