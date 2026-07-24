import HomeRenderer from './plugins/Taxi/Renderers/home-renderer'
import RenderRenderer from './plugins/Taxi/Renderers/render-renderer'
import IssueListRenderer from './plugins/Taxi/Renderers/issueList-renderer'
import QuizRenderer from './plugins/Taxi/Renderers/quiz-renderer'

import { Core } from '@unseenco/taxi'
// TRANSITIONS
import Fade from './plugins/Taxi/Transitions/fade.js'
// import renderTransition from "./plugins/Taxi/Transitions/render.js";
import toIssue from './plugins/Taxi/Transitions/toIssue.js'
// import issueToRender from "./plugins/Taxi/Transitions/issueToRender.js";
import renderToRender from './plugins/Taxi/Transitions/renderToRender.js'
import issueToIssueList from './plugins/Taxi/Transitions/issueToIssueList.js'

import { evt, mouse, cursor, GlobalResize } from './plugins'
import paletteChanger from './plugins/paletteChanger'
import gl from './gl'
import store from './store'
import IssueRenderer from './plugins/Taxi/Renderers/issue-renderer'
import AboutRenderer from './plugins/Taxi/Renderers/about-renderer'
import { MobileMenu } from './components/MobileMenu'
import baseRenderer from './plugins/Taxi/Renderers/default-renderer'
import EmailCourseRenderer from './plugins/Taxi/Renderers/emailCourse-renderer'

const Taxi = new Core({
  removeOldContent: false,
  //   reloadJsFilter: true,
  renderers: {
    home: HomeRenderer,
    issueList: IssueListRenderer,
    issue: IssueRenderer,
    renders: RenderRenderer,
    render: RenderRenderer,
    about: AboutRenderer,
    quiz: QuizRenderer,
    emailCourse: EmailCourseRenderer,
    defaultPage: baseRenderer
  },
  transitions: {
    default: Fade,
    toIssue: Fade,
    issueToIssueList: Fade,
    renderToRender

    // render: renderTransition,
    // home: renderTransition,
    // contextual: {
    // 	issueToRender: issueToRender,
  }
})

// Taxi.addRoute("/issues/.*", "/issues", "issueToIssueList");
let mobileMenu = null
function removeTrailing (href) {
  return href.replace(/\/(\?.+)?$/, '')
}
const links = document.querySelectorAll('nav a')
// updateLinks
window.firstLoad = false
function updateLinks (location = window.location.href) {
  for (let i = 0; i < links.length; i++) {
    const link = links[i]
    // Clean class
    link.classList.remove('is-active')
    // Active link
    if (removeTrailing(link.href) === removeTrailing(location)) {
      link.classList.add('is-active')
    }
  }
}
//   updateLinks(Taxi.location)
Taxi.on('NAVIGATE_IN', () => {
  updateLinks()
})
Taxi.on('NAVIGATE_OUT', ({ trigger, location }) => {
  //   console.log("location", location);
  //   updateLinks();

  if (mobileMenu) {
    mobileMenu.close()
  }
})
store.taxi = Taxi

document.addEventListener('DOMContentLoaded', function (event) {
  if (window.ApplePaySession) {
    document.body.classList.add('isSafari')
  }

  this.isAndroid = /android/i.test(navigator.userAgent.toLowerCase())
  this.isiPhone = /iphone/i.test(navigator.userAgent.toLowerCase())
  this.isiPad = /ipad/i.test(navigator.userAgent.toLowerCase())
  this.isChrome =
    /chrome/i.test(navigator.userAgent.toLowerCase()) &&
    /google inc/i.test(navigator.vendor.toLowerCase())
  this.isIE = /(msie|trident)/i.test(navigator.userAgent.toLowerCase())

  if (this.isAndroid) {
    this.body.classList.add('isAndroid')
  }

  if (this.isiPhone || this.isiPad) {
    this.body.classList.add('isIOS')
  }

  if (this.isChrome) {
    this.body.classList.add('isChrome')
  }

  if (this.isIE) {
    this.body.classList.add('isIE')
  }
  //   MobileMenu()
  mobileMenu = MobileMenu()
  paletteChanger.init()
  window.gl = gl
  store.gl = gl
  gl.init()
})
