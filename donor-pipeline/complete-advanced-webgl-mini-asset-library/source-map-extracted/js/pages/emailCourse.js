import GL from "../gl";

import { Box, Program, Mesh, Camera, Orbit, Vec3, Plane, Color } from "@ogl";
import { evt, paletteChanger } from "../plugins";
import { gsap } from "gsap";
import store from "../store";
class EmailCourse {
  constructor(el) {
    this.el = el;

    this.init();
  }
  startPage() {
  }
  loadAssets() {

  }
  init = () => {
    this.uTime = {value: 0}
    this.uColor = {value: new Color(paletteChanger.currentPalette.BG)}

    let plane = new Plane(GL.gl)
    let vertex= `
      uniform mat4 modelViewMatrix;
      uniform mat4 projectionMatrix;
      attribute vec2 uv;
      attribute vec3 position;
      varying vec2 vUv;
      void main() {
        vec3 transformed = position;
        vUv = uv;
        gl_Position =  projectionMatrix * modelViewMatrix * vec4(transformed, 1.);
      }
      `;
    let fragment = `
precision highp float;

varying vec2 vUv;
uniform float uTime;
uniform vec3 uColor;

float normalSin(float val){
		return sin(val) * 0.5 + 0.5;
}

vec3 palette( in float t, in vec3 a, in vec3 b, in vec3 c, in vec3 d ){
  return a + b*cos( 6.28318*(c*t+d) );
}

float square(vec2 uv, float size){
	float halfSize = size/2.;
	float left   = step(0.5 - halfSize, uv.x);
	float right  = step(uv.x, 0.5 + halfSize);

	float top    = step(0.5 - halfSize, uv.y);
	float bottom = step(uv.y, 0.5 + halfSize );

  return left * right * top * bottom;
}

vec3 backgroundSketch(){

  vec2 uv = vUv;
  float gridSize = 20.;
  uv *= gridSize;
  uv = fract(uv);

  vec2 gridIndex = floor(vUv * gridSize + uTime);
  gridIndex = floor(vUv * gridSize );


	float distToCenter = distance(vec2(gridSize/2. - 0.5), gridIndex);
  float size =  0.3 + 0.3* sin(distToCenter - uTime * 4. );
  float sq = square(uv, size);
  
  float paletteOffset = vUv.x * 0.2 + uTime * 0.2;

  return sq * palette(paletteOffset, vec3(0.8,0.5,0.4),vec3(0.2,0.4,0.2),vec3(2.0,1.0,1.0),vec3(0.0,0.25,0.25));

}
// The most basic shader
void main(){
  vec3 color = vec3(1.);
  vec2 uv = vUv;
  float result = 0.;


  uv.x = normalSin(uv.x * 10.);
  uv.y = normalSin(uv.y * 10.);

  float gridSize = 10.;
  uv *= gridSize;
  uv = fract(uv);

  vec2 gridIndex = floor(vUv * gridSize + uTime);
   gridIndex = floor(vUv * gridSize );

  float angle = uTime + gridIndex.x + gridIndex.y;
  vec2 pos = vec2(cos(angle), sin(angle)) * 0.2;
  float sizeChange = sin(uTime * 4. + distance(vec2(gridSize / 2. - 0.5), gridIndex) * 1.) * 0.4;


  float circle = smoothstep( 0.2 + sizeChange, 0.4 + sizeChange,  distance(vec2(0.5), uv + pos));
  result += circle;

  float paletteOffset = distance(vec2(gridSize/2.-0.5), gridIndex) * 0.1+ uTime * 0.2;
  result = 1.-result;

  vec3 sketch1 = palette(paletteOffset ,vec3(0.8,0.5,0.4),vec3(0.2,0.4,0.2),vec3(2.0,1.0,1.0),vec3(0.0,0.25,0.25));


  // Masking

  color = mix(backgroundSketch(), sketch1, result);

  color = mix(uColor, color, 0.6);
  gl_FragColor = vec4(color, 1.0);
}
    `
    let program = new Program(GL.gl, {
      fragment,
      vertex, 
      uniforms: {
        uTime: this.uTime,
        uColor: this.uColor
      }
    })


    // Second sketch 
    let program2 = new Program(GL.gl, {
      fragment: `

precision highp float;

varying vec2 vUv;
uniform float uTime;
uniform vec3 uColor;


float square(vec2 uv, float size){
	float halfSize = size/2.;
	float left   = step(0.5 - halfSize, uv.x);
	float right  = step(uv.x, 0.5 + halfSize);

	float top    = step(0.5 - halfSize, uv.y);
	float bottom = step(uv.y, 0.5 + halfSize );

  return left * right * top * bottom;
}

float normalSin(float val){
		return sin(val) * 0.5 + 0.5;
}

vec3 palette( in float t, in vec3 a, in vec3 b, in vec3 c, in vec3 d ){
  return a + b*cos( 6.28318*(c*t+d) );
}
// The most basic shader
void main(){
  vec3 color = vec3(1.);
  vec2 uv = vUv;

  float repeat = normalSin(uTime);

  float dist = distance(vec2(0.5), uv);
  repeat = 0.;
  uv.x += mix(sin(dist * 40. - uTime * 8.) * 0.2, 0., repeat);
  uv.y += mix(cos(dist * 40. - uTime * 8.) * 0.2, 0., repeat);

  float squares = square(uv , 0.6 + sin(uTime) * 0.2);
  squares -= square(uv , 0.2 + cos(uTime) * 0.2);

  color = vec3(squares);

  float paletteOffset = dist - uTime * 0.2;

  
  vec3 firstPalette = palette(paletteOffset, vec3(0.5,0.5,0.5),vec3(0.5,0.5,0.5),vec3(2.0,1.0,0.0),vec3(0.5,0.20,0.25));

  vec3 secondPalette = palette(paletteOffset * 2., vec3(0.8,0.5,0.4),vec3(0.2,0.4,0.2),vec3(2.0,1.0,1.0),vec3(0.0,0.25,0.25));

  // Blend in the middle
  color = mix(firstPalette, secondPalette, smoothstep(0.4,.6, vUv.x));

  // fade corners 
  float cornerFade =  smoothstep(0.5, .2, dist);
  color = mix(vec3(0.), color, squares * cornerFade );


  color = mix(uColor, color, 0.6);
  gl_FragColor = vec4(color, 1.0);
}

`,
      vertex, 
      uniforms: {
        uTime: this.uTime,
        uColor: this.uColor
      }
    })

    GL.camera = new Camera(GL.gl, {
      aspect: GL.vp.width / GL.vp.height,
    });
    GL.camera.position.z = 3;

    let mesh = new Mesh(GL.gl, {
      geometry: plane,
      program,
    })

    let mesh2 = new Mesh(GL.gl, {
      geometry: plane,
      program: program2,
    })

    this.mesh = mesh;
    this.mesh2 = mesh2;

    this.setMeshesSize()

    mesh.setParent(GL.scene)
    mesh2.setParent(GL.scene)

    this.addEvents()
  };
  setMeshesSize = () => {
    let mesh = this.mesh;
    let mesh2 = this.mesh2;

    let viewSize = GL.getViewSizeAtDepth()
    let width = Math.min(viewSize.width, viewSize.height) * 0.6
    mesh.position.x = viewSize.width * 0.5 
    mesh2.position.x = -viewSize.width * 0.5 
    mesh.position.y = 0
    mesh2.position.y = 0
    if(store.width < 1000){

      width = Math.min(viewSize.width, viewSize.height) * 0.8
      mesh.position.x = viewSize.width * 0.4 
      mesh2.position.x = -viewSize.width * 0.4 
    } else if (store.width < 1400){

      mesh.position.x = viewSize.width * 0.62 
      mesh2.position.x = -viewSize.width * 0.62 
    }
    mesh.scale.x = width;
    mesh.scale.y = width;
    mesh2.scale.x = width;
    mesh2.scale.y = width;


    if(store.width < 1000){
      mesh.position.x += width/3
      mesh2.position.x -= width/3
      mesh.position.y += -1.
      mesh2.position.y += -1.
    }

    // mesh.rotation.z = -Math.PI * 0.15
    // mesh2.rotation.z = Math.PI * 0.15
  }

  removeEvents() {
    evt.off("gl-resize", this.setMeshesSize);
    gsap.ticker.remove(this.update);
  }
  addEvents() {
    evt.on("gl-resize", this.setMeshesSize);
    gsap.ticker.add(this.update);
  }
  update = (t) => {
    this.uTime.value = t;
  };
  stopPage() {
    this.el = null;
    this.removeEvents()

    this.mesh.setParent(null)
    this.mesh2.setParent(null)
    this.mesh.geometry.remove()
    this.mesh.program.remove()
    this.mesh2.program.remove()
    this.mesh2 = null
    this.mesh1 = null
    this.uTime = null
    this.uColor = null
  }
  onLeave() {}
}

export default EmailCourse;
