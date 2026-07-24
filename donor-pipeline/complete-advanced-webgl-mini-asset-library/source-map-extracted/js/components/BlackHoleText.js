import gsap from "gsap";
import {
  Transform,
  Program,
  Mesh,
  GPGPU,
  Vec2,
  Color,
  Camera,
  GLTFLoader,
  Box,
} from "@ogl";
import DRACOLoader from "../lib/ogl/DracoLoader";
import evt from "../plugins/events";
import paletteChanger from "../plugins/paletteChanger";
import TextureDebug from "../renders/001/TextureDebug";
import store from "../store";
import { deleteGPGPU } from "../utils/ogl";
import { BasicProgram } from "../utils/ogl/basicProgram";

// import DebugTexture from "./debug/texture";
// import PaletteChanger from "../plugins/paletteChanger";

function isInteractableTarget(target) {
  switch (target.tagName) {
    case "A":
    case "INPUT":
    case "BUTTON":
      return true;
  }

  return false;
}

let QUALITY = {
  LOW: 0,
  MEDIUM: 1,
  HIGH: 2,
};
class GPUBreak {
  constructor(core) {
    let gl = core.gl;
    this.core = core;
    let grid = gl.quality == QUALITY.LOW ? 16 : 32;
    let res = grid * grid;
    this.gpupu = new GPGPU(core.gl, {
      data: new Float32Array(res * 4),
      //   data: new Float32Array(window.innerWidth * window.innerHeight),
    });

    core.camera = new Camera(core.gl, {
      aspect: core.vp.width / core.vp.height,
    });
    core.camera.position.z = 10;
    // GL.camera.position.y = 10;

    this.uMouse = { value: new Vec2() };
    this.uRatio = { value: 1 };
    this.uIsExplotion = { value: false };
    this.uForceDone = { value: false };
    this.uForceReset = { value: false };
    this.isInputDisabled = false;
    this.resetProxy = 1;
    this.shouldRemove = false;

    this.clicks = 0;
  }
  init() {
    const gpuFragment = `
		precision highp float;
		uniform sampler2D tMap;
		varying vec2 vUv;
		uniform vec2 uMouse;
		uniform float uRatio;
		uniform bool uIsExplotion;
		uniform bool uForceDone;
		uniform bool uForceReset;
		uniform float uTimeDelta;
		void main() {
			vec2 uv = vUv;
			vec2 mouse = uMouse;
			// Keep the aspect ratio so explotion is circular
			uv.x = (uv.x - 0.5) * uRatio + 0.5;
			mouse.x *= uRatio;

			float toMouse = distance(mouse, uv * 2. -1. );
			float mouseToCenter = length(mouse * vec2(0.25, 1.));
			// As the mouse gets away from the center, make the circle bigger
			float within = step(toMouse, 0.2 + mouseToCenter * mouseToCenter * 0.75 );

			vec3 color = vec3(0.);

			vec4 lastTouch = texture2D(tMap, vUv);

			float initialJump = 0.;
			if(uIsExplotion && within > 0.) {
				color.r = uMouse.x;
				color.g = uMouse.y;
				initialJump = 0.3 * step(lastTouch.b, 0.001);
			} else {
				color.rg = lastTouch.rg;
			}
			

			float isActive = step(0.001,lastTouch.b);
			// The initial jump is used to kickStart the "isActive" check top here
			color.b = lastTouch.b + (isActive * (0.01)) * uTimeDelta * 0.1  + initialJump;
			color.b = clamp(color.b, 0., 1.);

			if(uForceDone){
				color.b = 1.;
				// For animation in.
				lastTouch.b = 1.;
			}
			if(uForceReset){
				color.rgb = vec3(0.);
			}

			gl_FragColor = vec4(color,1.);
			// gl_FragColor = vec4(0.,0.,0.,1.);
		}
	`;
    let pass = this.gpupu.addPass({
      fragment: gpuFragment,
      uniforms: {
        uMouse: this.uMouse,
        uRatio: this.uRatio,
        uIsExplotion: this.uIsExplotion,
        uForceDone: this.uForceDone,
        uForceReset: this.uForceReset,
        uTimeDelta: this.core.uTimeDelta,
      },
    });
    this.addEvents();
  }
  forceReset = () => {
    this.uForceReset.value = true;
  };
  onRestore = () => {
    paletteChanger.swapNext();
    // this.uForceDone.value = true;
  };
  onDown = (ev) => {
    if (
      this.isInputDisabled ||
      isInteractableTarget(ev.target) ||
      store.isMenuOpen
    )
      return;


    this.clicks++;
    if (this.clicks > 3) {
      //   PaletteChanger.swapNext();
      this.clicks = 0;
      //   this.uReset.value = true;
      //   setTimeout(()=>{
      // 	  this.uReset.value
      //   })
      //   this.forceAllDone();

      if (this.supressEvents) return;
      evt.emit("text-restore", ev);
      return;
    }
    this.uIsExplotion.value = true;

    if (this.supressEvents) return;
    evt.emit("text-break");
  };
  render() {
    if (this.disposed) return;

    this.gpupu.render();
    this.uIsExplotion.value = false;
    this.uForceDone.value = false;
    this.uForceReset.value = false;
  }
  onMouseMove = (pos) => {
    this.uMouse.value.set(
      (pos.x / store.width) * 2 - 1,
      -(pos.y / store.height) * 2 + 1
    );
  };
  onResize = () => {
    this.uRatio.value = store.width / store.height;
  };
  addEvents() {
    evt.on("mousemove", this.onMouseMove);
    evt.on("mousedown", this.onDown);
    // evt.on("text-restore", this.onRestore);

    evt.on("resize", this.onResize);
    this.onResize();
  }
  removeEvents() {
    evt.off("mousemove", this.onMouseMove);
    evt.off("mousedown", this.onDown);
    // evt.off("text-restore", this.onRestore);
    evt.off("resize", this.onResize);
  }
  remove() {
    this.disposed = true;
    this.removeEvents();
    let gl = this.core.gl;
    deleteGPGPU(gl, this.gpupu);

    this.core = null;
    this.gpupu = null;
    this.uMouse = null;
    this.uRatio = null;
    this.uIsExplotion = null;
    this.uForceDone = null;
  }
}

export default class BlackHoleText extends Transform {
  constructor(core) {
    super();
    //
    this.core = core;
    this.gpuBreakCurrent = new GPUBreak(core);
    this.geometries = new Map();
    this.order = ["webgl", "websites",  "renders"];
    this.index = 0;
    this.uColor = { value: new Color(paletteChanger.currentPalette.highlight) };
    this.uColorTarget = {
      value: new Color(paletteChanger.currentPalette.highlight),
    };
    this.uColorProgress = { value: 0 };

    this.ele = document.getElementsByClassName("blackHoleText")[0];
  }
  onPaletteChange = (current, prev) => {
    this.uColorTarget.value = new Color(current.highlight);

    gsap.killTweensOf(this.uColorProgress);

    gsap.to(this.uColorProgress, {
      value: 1,
      duration: 0.4,
      ease: "power1.out",
      onComplete: () => {
        if (this.disposed) return;
        this.isAnimating = false;
        this.uColor.value = new Color(current.highlight);
        this.uColorTarget.value = new Color(prev.highlight);
        this.uColorProgress.value = 0;
      },
    });
  };
  load(draco, src, key) {
    return new Promise((res) => {
      draco.load(src, (geometry) => {
        this.geometries.set(key, geometry);
        res();
      });
    });
  }
  loadAssets() {
    let gl = this.core.gl;

    // let draco = new DRACOLoader(gl);
    // draco.setDecoderPath("/draco/");

    if (store.homeText == null) {
      store.homeText = this.geometries;
    } else {
      this.geometries = store.homeText;
      return Promise.resolve();
    }
    let draco = this.core.draco;

    return Promise.all([
      this.load(draco, "/models/websites.drc", "websites"),
      // this.load(draco, "/models/cc.drc", "cc"),
      this.load(draco, "/models/webgl.drc", "webgl"),
      this.load(draco, "/models/renders.drc", "renders"),
    ]);
  }
  createProgram() {
    const program = new Program(this.core.gl, {
      //   side:
      cullFace: null,
      vertex: `
	  precision lowp float;
		  attribute vec3 position;
		  attribute vec4 color; // centroid data
		  uniform mat4 modelViewMatrix;
		  uniform mat4 viewMatrix;
		  uniform mat4 modelMatrix;
		  uniform mat4 projectionMatrix;
  
		  uniform sampler2D tBreak;
		  uniform vec2 uMouse;
		  uniform vec2 uViewSize;
		  uniform float uTime;
		  uniform float uBreakProgress;
		  uniform bool uIsIntroIn;
  
		  vec3 cubicBezier(vec3 p0, vec3 c0, vec3 c1, vec3 p1, float t) {
			  float tn = 1.0 - t;
	  
			  return tn * tn * tn * p0 + 3.0 * tn * tn * t * c0 + 3.0 * tn * t * t * c1 + t * t * t * p1;
		  }
		  float cubicOut(float t) {
			  float f = t - 1.0;
			  return f * f * f + 1.0;
			}
			float cubicIn(float t) {
			  return t * t * t;
			}
			highp float random(vec2 co)
			{
				highp float a = 12.9898;
				highp float b = 78.233;
				highp float c = 43758.5453;
				highp float dt= dot(co.xy ,vec2(a,b));
				highp float sn= mod(dt,3.14);
				return fract(sin(sn) * c);
			}
		  void main() {
			  vec3 transformed = position;
			  // float progress = sin(uTime) * 0.5 + 0.5;
			  // progress = 1.;
			  vec3 centroid = color.rgb *12. - 6.;
			  
			  vec4 worldCentroid = modelViewMatrix * vec4(centroid, 1.);
			  vec3 worldMouse = vec3((uMouse * 0.5) * uViewSize,0.);
			  vec2 screenUV = worldCentroid.xy / uViewSize + 0.5;
  
			  vec4 mPos = modelMatrix * vec4(transformed, 1.);
			  vec4 mCentroid = modelMatrix * vec4(centroid, 1.);
  
			  vec4 touched = texture2D(tBreak, screenUV);
			  vec2 touchPos = touched.rg/ 2. + 0.5;
			  float breakProgress = uBreakProgress;
			  float progress = touched.b;

			  if(uIsIntroIn){
				progress = uBreakProgress;
				// progress = uMouse.x * 0.5 + 0.5;
				touchPos = vec2(0.5);
				breakProgress = 0.;
			  }
  
			  vec2 toMouse = normalize(screenUV.xy - touchPos );
			  float dist = distance(screenUV.xy, touchPos );
			  
			  progress = smoothstep(0., random(worldCentroid.xy * 100.) * 0.35 + 0.6 + random(mPos.xy * 100.) * 0.05, progress);
			  float vertexProgress = progress;
			  progress = cubicIn(progress);
  
			  mCentroid.z = 0.;
			  vec3 control0 = mCentroid.xyz;
			  vec3 control1 = mCentroid.xyz;
  
			  control0.xy += toMouse.xy * 3.;
			  control1 = control0;
  
  
			  mPos.xyz += -(mCentroid.xyz) ;
			  mPos.xyz *= 1. - breakProgress;
  
			  vec2 uvToMouse = normalize(screenUV.xy - (uMouse*0.5+0.5) );
  
  
			  mPos.xy *= 1.-cubicIn(smoothstep(0.95,1.,vertexProgress));
			  mPos.xy += uvToMouse.xy * 1.2 * breakProgress ;
  
			  mPos.xyz += cubicBezier(mCentroid.xyz, control0, control1, worldMouse, progress);
			  // mPos.xy += (mCentroid.xy);
  
			  gl_Position = projectionMatrix * viewMatrix * mPos;
		  }
	  `,
      uniforms: {
        uTime: { value: 0 },
        tBreak: this.gpuBreakCurrent.gpupu.uniform,
        uMouse: this.gpuBreakCurrent.uMouse,
        uColor: this.uColor,
        uColorTarget: this.uColorTarget,
        uColorProgress: this.uColorProgress,
        uIsIntroIn: { value: false },
        uBreakProgress: { value: 0 },
        uViewSize: this.core.uViewSize,
      },
      fragment: `
		precision lowp float;
		uniform vec3 uColor;
		uniform vec3 uColorTarget;
		uniform float uColorProgress;
					  void main() {
						  vec3 color = mix(uColor, uColorTarget, uColorProgress);
						  gl_FragColor = vec4(color,1.0);
					  }
				  `,
    });

    return program;
  }
  init() {
    let gl = this.core.gl;
    this.core.disposeDraco();

    this.gpuBreakCurrent.init();
    // let debugTex = new DebugTexture(gl, this.gpuBreakCurrent.gpupu.uniform);
    // debugTex.setParent(this);
    let program = this.createProgram();
    this.program = program;
    this.meshes = new Map();
    this.geometries.forEach((geometry, key, i) => {
      geometry.computeBoundingBox();
      let mesh = new Mesh(gl, {
        geometry: geometry,
        program: this.createProgram(),
      });
      this.setMeshViewSize(mesh);
      //   geometry.computeBoundingBox();
      //   let geoWidth = geometry.bounds.max[0] - geometry.bounds.min[0];
      //   let geoHeight = geometry.bounds.max[2] - geometry.bounds.min[2];
      //   let eleRect = this.ele.getBoundingClientRect()
      //   let targetWidth = eleRect.width;
      //   let targetHeight = eleRect.height;
      //   let targetTop = eleRect.top;

      //   let targetWorldWidth = (targetWidth / window.innerWidth) * this.core.viewSize.width;
      //   let targetWorldHeight = (targetHeight / window.innerHeight) * this.core.viewSize.height;
      //   let targetWorldTop = (targetTop / window.innerHeight) * this.core.viewSize.height;

      //   let widthScale = targetWorldWidth / geoWidth;
      //   let heightScale = targetWorldHeight / geoHeight;
      //   let scale = Math.min(widthScale, heightScale)
      //   mesh.scale.set(scale, scale, scale);

      //   mesh.position.set(
      //     -geometry.bounds.center[0],
      //      -(this.core.viewSize.height/2 ) * -1  - targetWorldTop - targetWorldHeight  /2  ,
      //     0
      //   );

      mesh.rotation.set(-Math.PI / 2, 0, 0);
      mesh.setParent(this);

      if (key !== this.order[this.index]) {
        mesh.visible = false;
      }
      this.meshes.set(key, mesh);
    });
    let box = new Box(gl)
    let program1= new BasicProgram(gl)
    let mesh = new Mesh(gl, {program: program1, geometry: box})
    mesh.setParent(gl.scene)
    let texDebug = new TextureDebug();
    texDebug.init(gl);
    texDebug.visible = false;
    texDebug.add(this.gpuBreakCurrent.gpupu.uniform, "rgb");
    // texDebug.add(this.gpuBreakCurrent.gpupu.uniform, "b");
    texDebug.setParent(this.core.scene);

    this.texDebug = texDebug;

    this.addEvents();
  }

  setMeshViewSize(mesh) {
    let geometry = mesh.geometry;

    let geoWidth = geometry.bounds.max[0] - geometry.bounds.min[0];
    let geoHeight = geometry.bounds.max[2] - geometry.bounds.min[2];
    let eleRect = this.ele.getBoundingClientRect();
    let targetWidth = eleRect.width;
    let targetHeight = eleRect.height;
    let targetTop = eleRect.top;
    

    let targetWorldWidth =
      (targetWidth / this.core.vp.width) * this.core.viewSize.width;
    let targetWorldHeight =
      (targetHeight / this.core.vp.height) * this.core.viewSize.height;
    let targetWorldTop =
      (( targetTop + window.scrollY  ) / this.core.vp.height) * this.core.viewSize.height;
    
    let widthScale = targetWorldWidth / geoWidth;
    let heightScale = targetWorldHeight / geoHeight;
    let scale = Math.min(widthScale, heightScale);
    mesh.scale.set(scale, scale, scale);
    mesh.position.set(
      -geometry.bounds.center[0] * scale,
      -(this.core.viewSize.height / 2) * -1 -
        targetWorldTop -
        targetWorldHeight + scale,
      0
    );

    mesh.staticY = mesh.position.y;
  }
  resizeMeshes() {
    this.geometries.forEach((geo, key) => {
      let mesh = this.meshes.get(key);
      this.setMeshViewSize(mesh);
    });
  }
  onResize = () => {
    this.resizeMeshes();
    //
  };
  update() {
    if (this.disposed) return;
    this.gpuBreakCurrent.render();
    if(this.meshes)
    this.meshes.forEach(mesh =>{
      mesh.position.y = mesh.staticY
      // mesh.position.y += ((  window.scrollY ) / this.core.vp.height) * this.core.viewSize.height;
    })

  }
  onRestore = () => {
    let nextIndex = (this.index + 1) % this.order.length;
    let currentMesh = this.meshes.get(this.order[this.index]);
    let nextMesh = this.meshes.get(this.order[nextIndex]);

    this.gpuBreakCurrent.isInputDisabled = true;
    let timeline = gsap.timeline();
    timeline.fromTo(
      currentMesh.program.uniforms.uBreakProgress,
      { value: 0 },
      {
        value: 1,
        ease: "power3.out",
        duration: 0.5,
        onComplete: () => {
          currentMesh.visible = false;
          this.gpuBreakCurrent.forceReset();
          //   currentMesh.program.uniforms.tTouchMap.value = null;
          //   this.updateNextCompute = false;
        },
      }
    );
    nextMesh.visible = true;
    nextMesh.program.uniforms.uIsIntroIn.value = true;
    timeline.fromTo(
      nextMesh.program.uniforms.uBreakProgress,
      { value: 1 },
      {
        value: 0,
        ease: "power1.inOut",
        duration: 1,
        onComplete: () => {
          nextMesh.program.uniforms.uIsIntroIn.value = false;
          this.gpuBreakCurrent.isInputDisabled = false;

          // currentMesh.visible = false;
          //   currentMesh.program.uniforms.tTouchMap.value = null;
          //   this.updateNextCompute = false;
        },
      },
      -0.1
    );

    paletteChanger.swapNext();

    this.index = nextIndex;
  };
  animateIn() {
    let currentMesh = this.meshes.get(this.order[this.index]);

    currentMesh.program.uniforms.uIsIntroIn.value = true;
    this.gpuBreakCurrent.isInputDisabled = true;
    // currentMesh.program.uniforms.uMouse = { value: new Vec2(0, 0) };
    gsap.fromTo(
      currentMesh.program.uniforms.uBreakProgress,
      { value: 1 },
      {
        value: 0,
        ease: "power1.inOut",
        duration: 1,
        onComplete: () => {
          currentMesh.program.uniforms.uIsIntroIn.value = false;
          this.gpuBreakCurrent.isInputDisabled = false;
          //   this.gpuBreakCurrent.forceReset();
          //   currentMesh.program.uniforms.tTouchMap.value = null;
          //   this.updateNextCompute = false;
        },
      }
    );
  }
  animateOut() {
    if (this.isAnimatingOut || this.disposed) return;
    this.isAnimatingOut = true;
    let currentMesh = this.meshes.get(this.order[this.index]);

    this.gpuBreakCurrent.isInputDisabled = true;
    currentMesh.program.uniforms.uMouse = { value: new Vec2(0, 0) };
    gsap.fromTo(
      currentMesh.program.uniforms.uBreakProgress,
      { value: 0 },
      {
        value: 1,
        ease: "power3.inOut",
        duration: 0.5,
        onComplete: () => {
          this.isAnimatingOut = false;
          currentMesh.visible = false;
          if (this.shouldRemove) {
            this.remove();
          }
          //   this.gpuBreakCurrent.forceReset();
          //   currentMesh.program.uniforms.tTouchMap.value = null;
          //   this.updateNextCompute = false;
        },
      }
    );
  }
  addEvents() {
    evt.on("PALLETE_CHANGE", this.onPaletteChange);
    evt.on("text-restore", this.onRestore);

    evt.on("resize", this.onResize);
  }
  removeEvents() {
    evt.off("PALLETE_CHANGE", this.onPaletteChange);
    evt.off("text-restore", this.onRestore);

    evt.off("resize", this.onResize);
  }
  remove() {
    if (this.isAnimatingOut) {
      this.shouldRemove = true;
      return;
    }
    this.disposed = true;
    // blackhole remove
    this.removeEvents();

    // this.program.remove();
    this.texDebug.remove();

    this.ele = null;
    this.core = null;
    this.gpuBreakCurrent.remove();
    this.gpuBreakCurrent = null;

    this.uColor = null;
    this.uColorTarget = null;
    this.uColorProgress = null;

    this.meshes.forEach((mesh, key) => {
      //   mesh.geometry.remove();
      mesh.program.remove();
      mesh.setParent(null);
    });
    this.meshes.clear();
    // this.geometries.clear();
    this.meshes = null;
    this.geometries = null;
  }
}
