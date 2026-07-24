import Issue from "../../../pages/issue";
import paletteChanger from "../../paletteChanger";
import BaseRenderer from "./default-renderer";

let issue;
class IssueRenderer extends BaseRenderer {
  onEnter() {
    issue = new Issue();
    paletteChanger.show();
  }
  onLeave() {
    issue.onLeave();
    //
  }
  onEnterCompleted() {
    super.onEnterCompleted();
    issue.startPage();
    //
  }
  onLeaveCompleted() {
    //
  }
}

export default IssueRenderer;
