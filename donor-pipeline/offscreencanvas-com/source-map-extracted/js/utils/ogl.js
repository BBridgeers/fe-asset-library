export function deleteFrameBuffer(gl, fb) {
  fb.textures.forEach((tex) => {
    gl.deleteTexture(tex.texture);
  });
  gl.deleteFramebuffer(fb.buffer);
}

export function deleteGPGPU(gl, gpgpu) {
  deleteFrameBuffer(gl, gpgpu.fbo.read);
  deleteFrameBuffer(gl, gpgpu.fbo.write);
  // TODO: NEED to remove initial texutre
  gpgpu.geometry.remove();
  gpgpu.passes.forEach((pass) => {
    pass.program.remove();
  });
}
