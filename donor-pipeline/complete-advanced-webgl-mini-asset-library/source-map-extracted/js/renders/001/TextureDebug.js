import { Plane, Mesh, Program, Transform } from "@ogl";

export class TexturePlane extends Mesh {
  constructor(gl, tMap, component = "r") {
    super(gl);
    this.gl = gl;
    this.geometry = new Plane(gl, { width: 1, height: 1 });

    let fragColor = `vec4(vec3(t.${component}),1.0);`;

    switch (component.length) {
      case 2:
        fragColor = `vec4(t.${component},0., 1.0);`;
        break;
      case 3:
        fragColor = `vec4(t.${component},1.0);`;
        break;
    }

    this.program = new Program(gl, {
      vertex: `
				  precision lowp float;
				  attribute vec2 uv;
				  uniform mat4 modelMatrix;
				  attribute vec3 position;
				  varying vec2 vUv;
				  void main() {
					  vec3 transformed = position;
					//   transformed.x += 1. - 0.25/2.;
					//   transformed.y += uY;
					  vUv = uv;
					  gl_Position =  modelMatrix * vec4(transformed, 1.);
				  }
			  `,
      fragment: `
				  precision lowp float;
				  varying vec2 vUv;
				  uniform sampler2D tMap;
  const float PI = 3.1415926535897932384626433832795028841971693993751058209749;
  
				  void main() {
					  vec3 color = vec3(1.);
					  vec4 t = texture2D(tMap, vUv);
					  gl_FragColor = ${fragColor};
					//   gl_FragColor = vec4(vec3(t.a),1.0);
				  }
			  `,
      uniforms: {
        tMap,
      },
    });
  }
}

export default class TextureDebug extends Transform {
  constructor() {
    super();
  }
  init(gl) {
    this.gl = gl;
  }
  add(tMap, component = "r") {
    let mesh = new TexturePlane(this.gl, tMap, component);
    mesh.setParent(this);
    this.updateChildren();
  }
  updateChildren() {
    ///
    let len = this.children.length;
    this.children.forEach((mesh, i) => {
      let size = 0.5 / len;
      mesh.scale.set(size);
      mesh.position.x = 1 - size / 2;
      mesh.position.y = 0 + size * i - (size * (len - 1)) / 2;
    });
  }
  remove() {
    this.gl = null;

    this.children.slice().forEach((mesh) => {
      mesh.geometry.remove();
      mesh.program.remove();
      mesh.setParent(null);
    });
  }
}
