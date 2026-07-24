import gsap from 'gsap/all'
import { GLTFLoader } from '@ogl'
import evt from '../plugins/events'
import GL from '../gl'

class Render {
  constructor (el) {
    this.isControlsOpened = false
    this.el = el
  }

  toggleControls () {
    if (this.isControlsOpened) {
      this.controlsWrapper.classList.remove('opened')
      this.indexEle.style.transform = 'translateY(0px)'
      this.titleEle.style.transform = 'translateY(0px)'
      // this.controlsButton.style.transform = `translate(-50%,0px)`;
    } else {
      this.controlsWrapper.classList.add('opened')
      this.indexEle.style.transform = `translateY(${
        -this.measurements.controlsHeight + this.measurements.indexBottom - 36
      }px)`
      this.titleEle.style.transform = `translateY(${
        -this.measurements.controlsHeight + this.measurements.titleBottom - 36
      }px)`
      // The button is at the bottom so there is no need to calculate it.
      // controlsButton.style.transform = `translate(-50%,${
      //   -controlsHeight + (52 - 36)
      // }px)`;
    }

    this.isControlsOpened = !this.isControlsOpened
  }

  startPage () {
    const controlsToggles = document.querySelectorAll('.openControls')
    this.controlsToggles = controlsToggles
    const controls = document.querySelector('.controls')

    const indexEle = document.querySelector('.issueUI-index')
    const titleEle = document.querySelector('.renderInfo-titles')

    const indexRect = indexEle.getBoundingClientRect()
    const indexBottom = window.innerHeight - (indexRect.top + indexRect.height)

    const titleEleRect = titleEle.getBoundingClientRect()
    const titleBottom =
      window.innerHeight - (titleEleRect.top + titleEleRect.height)
    const controlsHeight = controls.offsetHeight

    this.controlsWrapper = controls
    this.indexEle = indexEle
    this.titleEle = titleEle

    this.measurements = {
      controlsHeight,
      indexBottom,
      titleBottom
    }
    this.toggleControls = this.toggleControls.bind(this)
    for (let i = controlsToggles.length - 1; i >= 0; i--) {
      controlsToggles[i].addEventListener('click', this.toggleControls)
    }
    //  () => {
    //   if (this.isControlsOpened) {
    //     controls.classList.remove("opened");
    //     indexEle.style.transform = `translateY(0px)`;
    //     titleWrapperEle.style.transform = `translateY(0px)`;
    //     controlsButton.style.transform = `translate(-50%,0px)`;
    //   } else {
    //     controls.classList.add("opened");
    //     indexEle.style.transform = `translateY(${
    //       -controlsHeight + indexBottom - 36
    //     }px)`;
    //     titleWrapperEle.style.transform = `translateY(${
    //       -controlsHeight + titleWrapperBottom - 36
    //     }px)`;
    //     // The button is at the bottom so there is no need to calculate it.
    //     // controlsButton.style.transform = `translate(-50%,${
    //     //   -controlsHeight + (52 - 36)
    //     // }px)`;
    //   }

    //   this.isControlsOpened = !this.isControlsOpened;
    // });

    this.startDemo()

    const loading = document.querySelector('.render-loading')
    // loading.remove()
    gsap.to(loading, { opacity: 0, duration: 0.8, ease: 'power2.inOut' })

    this.setupControls()
  }

  setupControls () {
    const qualityWrapper = document.querySelector('.quality-radios')
    const radios = qualityWrapper.querySelectorAll('.radio-input')

    for (let i = 0; i < radios.length; i++) {
      const radio = radios[i]
      radio.addEventListener('click', () => {
        if (radio.checked) {
          GL.setQuality(radio.value)
        }
      })
    }
    // evt.on("force-stop", this.onForceStop);
  }

  stopDemo (force) {
    if (this.stopped) return
    this.stopped = true

    window.startDemo = false
    evt.emit('stop-demo', force)
    this.el = null
    const controlsToggles = this.controlsToggles
    for (let i = controlsToggles.length - 1; i >= 0; i--) {
      controlsToggles[i].removeEventListener('click', this.toggleControls)
    }
    // evt.off("force-stop", this.onForceStop);
  }

  animateOut () {
    // ! How does this not cause a race condition?
    // > This is extremely confusing but the renderToRender
    // > transiton handles the animation. That takes a set
    // > Ammount of time. So, in my renders I have it so
    // > the out animation is .49 seconds to match the
    // Regular transition.
    evt.emit('renderAnimateOut')
  }

  onForceStop = () => {
    this.stopDemo(true)
  }

  startDemo () {
    console.log('starting demo')
    window.startDemo = true
    evt.emit('start-demo')
    console.log('Finishing Demo')
  }
}

export default Render
