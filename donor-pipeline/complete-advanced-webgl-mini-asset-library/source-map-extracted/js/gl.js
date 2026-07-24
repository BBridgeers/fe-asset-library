import {
  Renderer,
  Color,
  Camera,
  Transform,
  Box,
  Mesh,
  Program,
  Vec2,
  Plane,
  Vec3
} from '@ogl'
import { bindAll } from './utils'
import evt from './plugins/events'
import DRACOLoader from './lib/ogl/DracoLoader'
// Import the resized to make sure the size is correct before creating GL.
import './plugins/GlobalResize'
import gsap from 'gsap'
const QUALITY = {
  LOW: 0,
  MEDIUM: 1,
  HIGH: 2
}
function getMaxDPR (quality) {
  if (quality == QUALITY.LOW) {
    return 1
  } else if (quality == QUALITY.MEDIUM) {
    return 2
  } else if (quality == QUALITY.HIGH) {
    return 2.0
  }
  return 1
}

function mix (a, b, t) {
  return a * (1 - t) + b * t
}

Color.prototype.mix = function (target, t, color = this) {
  color.r = mix(this.r, target.r, t)
  color.g = mix(this.g, target.g, t)
  color.b = mix(this.b, target.b, t)
  return color
}

Vec3.prototype.mix = function (target, t, vec = this) {
  vec.x = mix(this.x, target.x, t)
  vec.y = mix(this.y, target.y, t)
  vec.z = mix(this.z, target.z, t)
  return vec
}
Vec2.prototype.mix = function (target, t, vec = this) {
  vec.x = mix(this.x, target.x, t)
  vec.y = mix(this.y, target.y, t)
  return vec
}
class CoreBase {
  constructor () {
    this.container = document.getElementById('app-wrapper')
    this.quality = QUALITY.HIGH
    this.vp = {
      width: this.container.offsetWidth,
      height: this.container.offsetHeight,
      dpr: Math.min(window.devicePixelRatio, getMaxDPR(this.quality))
    }
    this.canvas = document.getElementById('app-canvas')
    this.renderer = new Renderer({
      canvas: this.canvas,
      antialias: this.quality >= QUALITY.MEDIUM,
      // antialias: false,
      alpha: true,
      premultipliedAlpha: true,
      dpr: this.vp.dpr,
      preserveDrawingBuffer: is_dev
    })

    // document.body.append(this.stats.dom);

    this.renderer.setSize(this.vp.width, this.vp.height)
    const gl = this.renderer.gl
    this.camera = new Camera(gl, {
      aspect: this.vp.width / this.vp.height
    })
    this.camera.position.z = 10
    this.scene = new Transform()
    this.gl = gl
    this.viewSize = this.getViewSizeAtDepth()
    this.uViewSize = {
      value: new Vec2(this.viewSize.width, this.viewSize.height)
    }
    this.uResolution = {
      value: new Vec2(this.vp.width * this.vp.dpr, this.vp.height * this.vp.dpr)
    }

    this.shouldDownload = false
    this.uTime = { value: 0.0 }
    this.uTimeDelta = { value: 0 }

    const draco = new DRACOLoader(gl)
    draco.setDecoderPath('/draco/')
    draco.preload()
    this.draco = draco
    this.lastTime = 0

    this.enabled = true

    bindAll(this, ['init', 'tick', 'resize'])
  }

  setQuality (quality) {
    this.quality = quality
    evt.emit('gl-quality')
  }

  disposeDraco () {
    if (this.draco == null) return
    this.draco.dispose()
    this.draco = null
  }

  getViewSizeAtDepth (depth = 0) {
    const fovInRadians = (this.camera.fov * Math.PI) / 180
    const height = Math.abs(
      (this.camera.position.z - depth) * Math.tan(fovInRadians / 2) * 2
    )
    return { width: height * this.camera.aspect, height }
  }

  loadAssets () {
    return new Promise((res) => {
      res()
    })
  }

  init () {
    // let geometry = new Plane(this.gl);
    // let vertex = `
    // uniform mat4 modelMatrix;
    // uniform mat4 modelViewMatrix;
    // 	uniform mat4 viewMatrix;
    // 	uniform mat4 projectionMatrix;
    // 	attribute vec2 uv;
    // 	attribute vec3 position;
    // 	varying vec2 vUv;
    // 	void main() {
    // 		vec3 transformed = position;
    // 		vUv = uv;
    // 		gl_Position =  projectionMatrix * modelViewMatrix * vec4(transformed, 1.);
    // 	}
    // `;
    // let fragment = `
    // 	precision highp float;
    // 	varying vec2 vUv;
    // 	void main() {
    // 		gl_FragColor = vec4(1.0);
    // 	}
    // `;
    // let program = new Program(this.gl, { fragment, vertex });
    // let mesh = new Mesh(this.gl, { program, geometry });
    // mesh.setParent(this.scene);
    this.addEvents()
  }

  addEvents () {
    // resize
    // window.addEventListener("resize", this.resize);
    // added Event
    evt.on('resize', this.resize)
    // window.addEventListener("keydown", this.onKeyDown.bind(this));
    gsap.ticker.add(this.tick)
  }

  disable () {
    this.enabled = false
  }

  enable () {
    this.enabled = true
  }

  // onKeyDown(e) {
  // 	if (e.code == "KeyP") {
  // 		this.shouldDownload = true;
  // 	}
  // }
  resize () {
    if (!this.enabled) return

    this.vp.width = this.container.offsetWidth
    this.vp.height = this.container.offsetHeight

    this.vp.dpr = Math.min(window.devicePixelRatio, getMaxDPR(this.quality))
    this.camera.perspective({
      aspect: this.vp.width / this.vp.height
    })
    this.renderer.setSize(this.vp.width, this.vp.height)
    this.viewSize = this.getViewSizeAtDepth()

    this.uResolution.value.x = this.vp.width * this.vp.dpr
    this.uResolution.value.y = this.vp.height * this.vp.dpr

    this.uViewSize.value.x = this.viewSize.width
    this.uViewSize.value.y = this.viewSize.height

    evt.emit('gl-resize')
  }

  update (t, delta) {
    if (is_dev) {
      if (window.dev && window.dev.stopped) {
        // t = window.devTime
        // delta = 0;
        t = window.dev.time
        delta = 0
      }
    }
    this.uTime.value = t
    this.uTimeDelta.value = delta
    if (!is_dev || is_dev && !(window.dev && window.dev.stopped)) {
      evt.emit('gl-update', t, delta)
    }
  }

  render (t, delta) {
    this.renderer.render({ scene: this.scene, camera: this.camera })
    evt.emit('gl-render', t, delta)

    if (is_dev) {
      if (window.taskAfterRender) {
        window.taskAfterRender(this)
        window.taskAfterRender = null
      }
    }
  }

  tick (t) {
    if (!this.enabled) return

    // Gsap returns seconds not miliseconds
    t *= 1000
    // console.log(t)
    const delta = t - this.lastTime
    this.lastTime = t
    const stats = window.stats
    if (stats) stats.begin()
    this.update(t, delta)
    this.render(t, delta)
    if (stats) stats.end()
  }
}

let core = window.gl
if (core == null) {
  core = new CoreBase()
  window.gl = core
}
export default core
