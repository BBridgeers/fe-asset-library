import { Renderer } from "@unseenco/taxi";

class BaseRenderer extends Renderer {
  onEnterCompleted() {
    window.fd("form:handle", {
      formId: "63110ad4e336b8a8b0e6baeb",
      rootEl: ".form-flodesk",
    });
    //
  }
}

export default BaseRenderer;
