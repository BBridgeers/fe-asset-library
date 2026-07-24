
import IssueList from "../../../pages/IssueList";
import BaseRenderer from "./default-renderer";

let issueList;

class IssueListRenderer extends BaseRenderer {
  onEnter() {
    issueList = new IssueList();
  }
  onLeave() {
    //
  }
  onEnterCompleted() {
    issueList.startPage();
    //
  }
  onLeaveCompleted() {
    //
  }
}

export default IssueListRenderer;
