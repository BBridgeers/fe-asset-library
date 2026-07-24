import { Color, Program } from "@ogl";

export class BasicProgram extends Program {
  constructor(gl, opts = {}, uniforms={}) {
    if (!(opts.color instanceof Color)) {
      if (opts.color == null) {
        opts.color = 0xffffff;
      }
      opts.color = new Color(opts.color);
    }
    if (opts.opacity == null) {
      opts.opacity = 1;
    }
    let vertex = `
			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;
			attribute vec3 position;
			void main() {
				vec3 transformed = position;
				gl_Position =  projectionMatrix * modelViewMatrix * vec4(transformed, 1.);
			}
		`;
    let fragment = `
			precision highp float;
			uniform vec3 uColor;
			uniform float uOpacity;
			void main() {
				vec3 color = uColor;
				color = min(vec3(1.), color) * uOpacity;
				gl_FragColor = vec4(color, uOpacity);
			}
		`;
    super(gl, {
      vertex,
      fragment,
      uniforms: {
        uColor: { value: opts.color },
        uOpacity: { value: opts.opacity },
		...uniforms
      },
      ...opts,
    });
  }
}
