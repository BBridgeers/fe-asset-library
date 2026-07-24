import Render from '../../../pages/Render'
import paletteChanger from '../../paletteChanger'
import BaseRenderer from './default-renderer'

let render
class RenderRenderer extends BaseRenderer {
  onEnter () {
    console.log('Entering')
    render = new Render(this.wrap)
    paletteChanger.show()
    console.log('Done')
  }

  onLeave () {
    render.animateOut()
  }

  onEnterCompleted () {
    console.log('Completed')
    super.onEnterCompleted()
    render.startPage()
    console.log('Done')
    //
  }

  onLeaveCompleted (force) {
    render.stopDemo(force)
    //
  }

  /**
   * Called when transitioning away from the current page.
   * @param {Transition} transition
   * @param {string|HTMLElement|false} trigger
   * @param {boolean} removeOldContent
   * @return {Promise<null>}
   */
  //   Customized to let the demo know if it can wait for its animation
  // Or it's forced to stop when told.
  leave (transition, trigger, removeOldContent) {
    return new Promise((resolve) => {
      this.onLeave()

      transition.leave({ trigger, from: this.content }).then(() => {
        if (removeOldContent) {
          this.remove()
        }

        // true
        // Render to render
        // Render to other webtl

        // false
        // Webgl to regular page.
        this.onLeaveCompleted(true)
        resolve()
      })
    })
  }
}

export default RenderRenderer
