/**
 * Hero backdrop in raw WebGL: a soapy "wash" transition between photos, water ripples
 * under the pointer and slow rising steam. No libraries.
 */

const MAX_RIPPLES = 10;
const RIPPLE_LIFE = 2.2;
const TRANSITION_S = 1.7;
const MAX_DPR = 1.4;

const VERTEX = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAGMENT = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 vUv;
uniform sampler2D uTexA, uTexB;
uniform vec4 uShapeA, uShapeB;   /* image aspect, focus x, focus y, mirrored */
uniform float uZoomA, uZoomB, uProgress, uTime, uAspect, uHover;
uniform vec2 uPointer, uDrift;
uniform vec3 uRipples[${MAX_RIPPLES}];  /* x, y, age in seconds */

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 17.3; a *= 0.5; }
  return v;
}

/* Round soap bubbles scattered over a grid, for the foam on the wash front. */
float suds(vec2 p) {
  vec2 cell = floor(p), f = fract(p) - 0.5;
  vec2 jitter = vec2(hash(cell), hash(cell + 31.7)) - 0.5;
  float r = 0.12 + 0.3 * hash(cell + 7.3);
  float len = length(f - jitter * 0.3);
  float disc = 1.0 - smoothstep(r - 0.05, r, len);
  return disc * (0.2 + 0.8 * smoothstep(r * 0.45, r, len));
}

vec2 cover(vec2 uv, vec4 shape, float zoom) {
  vec2 scale = uAspect > shape.x ? vec2(1.0, shape.x / uAspect) : vec2(uAspect / shape.x, 1.0);
  scale /= zoom;
  /* On wide screens, spare width is spent pushing the subject right, away from the copy. */
  vec2 focus = vec2(uAspect > shape.x ? 0.08 : shape.y, shape.z);
  vec2 t = uv * scale + (1.0 - scale) * focus;
  if (shape.w > 0.5) t.x = 1.0 - t.x;
  return t;
}

/* Sample with a slight colour split along the displacement. */
vec3 photo(sampler2D tex, vec4 shape, float zoom, vec2 uv, vec2 split) {
  return vec3(
    texture2D(tex, cover(uv + split, shape, zoom)).r,
    texture2D(tex, cover(uv, shape, zoom)).g,
    texture2D(tex, cover(uv - split, shape, zoom)).b);
}

void main() {
  vec2 asp = vec2(uAspect, 1.0);
  vec2 uv = vUv + uDrift * 0.012;

  vec2 disp = vec2(0.0);
  float glint = 0.0;
  for (int i = 0; i < ${MAX_RIPPLES}; i++) {
    vec3 r = uRipples[i];
    if (r.z >= ${RIPPLE_LIFE.toFixed(1)}) continue;
    vec2 d = (vUv - r.xy) * asp;
    float len = length(d) + 0.0001;
    float ring = len - r.z * 0.34;
    float wave = sin(ring * 55.0) * exp(-ring * ring * 260.0) * exp(-r.z * 2.1);
    disp += (d / len) / asp * wave * 0.022;
    glint += wave;
  }

  vec2 split = disp * 0.35;
  vec3 col;
  if (uProgress > 0.0) {
    /* Wash transition: a noisy foam front sweeping from right to left. */
    float n = fbm(vUv * asp * 3.2 + vec2(uTime * 0.05, 0.0));
    float front = n * 0.55 + (1.0 - vUv.x) * 0.45;
    float m = smoothstep(front - 0.1, front + 0.1, uProgress * 1.4 - 0.2);
    vec2 push = vec2(n - 0.5, noise(vUv * 5.0) - 0.5);
    vec3 a = photo(uTexA, uShapeA, uZoomA, uv + disp + push * uProgress * 0.16, split);
    vec3 b = photo(uTexB, uShapeB, uZoomB, uv + disp - push * (1.0 - uProgress) * 0.16, split);
    col = mix(a, b, m);
    float foam = pow(m * (1.0 - m) * 4.0, 2.0);
    if (foam > 0.01) {
      vec2 p = vUv * asp + vec2(0.0, uTime * 0.04);
      float bubbles = max(suds(p * 26.0), suds(p * 47.0 + 3.1) * 0.8);
      col += vec3(0.62, 0.82, 1.0) * foam * (0.2 + bubbles * 0.6);
    }
  } else {
    col = photo(uTexA, uShapeA, uZoomA, uv + disp, split);
  }

  /* Grade: deep navy behind the copy, lifted wherever the pointer is. */
  float wide = smoothstep(0.85, 1.25, uAspect);
  float side = smoothstep(0.88, 0.28, vUv.x);
  float shade = mix(0.76, side * 0.93, wide);
  shade = max(shade, smoothstep(0.55, 1.02, vUv.y) * 0.78);
  float lens = exp(-dot((vUv - uPointer) * asp, (vUv - uPointer) * asp) * 22.0) * uHover;
  shade *= 1.0 - lens * 0.34;
  vec3 navy = mix(vec3(0.022, 0.058, 0.115), vec3(0.05, 0.13, 0.3), smoothstep(1.0, 0.0, vUv.y));
  col = mix(col, navy, shade);
  col += vec3(0.22, 0.45, 1.0) * lens * 0.1;
  col += vec3(0.7, 0.85, 1.0) * glint * 0.11;

  /* Steam rising from the lower right. */
  float mask = smoothstep(0.3, 1.0, vUv.y) * smoothstep(0.25, 0.75, vUv.x);
  if (mask > 0.0) {
    vec2 sp = vUv * asp * vec2(2.4, 1.9) + vec2(sin(uTime * 0.13) * 0.4, uTime * 0.16);
    float steam = fbm(sp + fbm(sp * 1.7 - uTime * 0.07));
    col += vec3(0.82, 0.89, 1.0) * smoothstep(0.42, 0.8, steam) * mask * 0.26;
  }

  gl_FragColor = vec4(col, 1.0);
}`;

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ src: string, focus: [number, number], mirrored: boolean }[]} slides
 * @param {{ onReady: () => void, onLost: () => void }} hooks
 * @returns {null | { show(i: number): void, setPaused(p: boolean): void, destroy(): void }}
 */
export function createLiquidRenderer(canvas, slides, { onReady, onLost }) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) return null;

  const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  if (!vs || !fs) return null;
  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const u = {};
  for (const name of ['uTexA', 'uTexB', 'uShapeA', 'uShapeB', 'uZoomA', 'uZoomB', 'uProgress', 'uTime', 'uAspect', 'uHover', 'uPointer', 'uDrift', 'uRipples']) {
    u[name] = gl.getUniformLocation(program, name);
  }
  gl.uniform1i(u.uTexA, 0);
  gl.uniform1i(u.uTexB, 1);

  const textures = slides.map(() => null);
  const images = slides.map((slide, i) => {
    const image = new Image();
    image.decoding = 'async';
    image.onload = () => {
      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      textures[i] = { texture, aspect: image.naturalWidth / image.naturalHeight };
    };
    image.src = slide.src;
    return image;
  });

  const ripples = new Float32Array(MAX_RIPPLES * 3).fill(RIPPLE_LIFE);
  let nextRipple = 0;
  const pointer = { x: 0.7, y: 0.4, hover: 0, over: false, lastX: 0, lastY: 0 };
  const smooth = { x: 0.7, y: 0.4 };

  let current = 0;
  let target = 0;
  let incoming = -1;
  let progress = 0;
  const born = slides.map(() => 0);
  let time = 0;
  let last = 0;
  let paused = false;
  let visible = true;
  let ready = false;
  let frame = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  const addRipple = (x, y) => {
    ripples.set([x, y, 0], nextRipple * 3);
    nextRipple = (nextRipple + 1) % MAX_RIPPLES;
  };

  const bind = (unit, index, shapeLoc, zoomLoc) => {
    const slide = slides[index];
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, textures[index].texture);
    gl.uniform4f(shapeLoc, textures[index].aspect, slide.focus[0], slide.focus[1], slide.mirrored ? 1 : 0);
    // Slow push-in for as long as the photo has been on screen.
    gl.uniform1f(zoomLoc, 1.04 + 0.12 * (1 - Math.exp(-(time - born[index]) / 7)));
  };

  const render = (now) => {
    frame = window.requestAnimationFrame(render);
    const elapsed = last ? (now - last) / 1000 : 0.016;
    const dt = Math.min(elapsed, 0.05);
    last = now;
    if (!textures[current]) return;
    if (!paused) time += dt;

    if (incoming < 0 && target !== current && textures[target]) {
      incoming = target;
      born[incoming] = time;
      progress = 0;
    }
    if (incoming >= 0) progress = Math.min(progress + Math.min(elapsed, 0.25) / TRANSITION_S, 1);

    for (let i = 2; i < ripples.length; i += 3) ripples[i] = Math.min(ripples[i] + dt, RIPPLE_LIFE);
    smooth.x += (pointer.x - smooth.x) * 0.08;
    smooth.y += (pointer.y - smooth.y) * 0.08;
    pointer.hover += ((pointer.over ? 1 : 0) - pointer.hover) * 0.05;

    bind(0, current, u.uShapeA, u.uZoomA);
    bind(1, incoming >= 0 ? incoming : current, u.uShapeB, u.uZoomB);
    const eased = progress * progress * (3 - 2 * progress);
    gl.uniform1f(u.uProgress, incoming >= 0 ? eased : 0);
    gl.uniform1f(u.uTime, time);
    gl.uniform1f(u.uAspect, canvas.width / canvas.height);
    gl.uniform1f(u.uHover, pointer.hover);
    gl.uniform2f(u.uPointer, smooth.x, smooth.y);
    gl.uniform2f(u.uDrift, (smooth.x - 0.5) * pointer.hover, (smooth.y - 0.5) * pointer.hover);
    gl.uniform3fv(u.uRipples, ripples);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    if (incoming >= 0 && progress >= 1) {
      current = incoming;
      incoming = -1;
      progress = 0;
    }
    if (!ready) {
      ready = true;
      onReady();
    }
  };

  const start = () => {
    if (!frame && visible) {
      last = 0;
      frame = window.requestAnimationFrame(render);
    }
  };
  const stop = () => {
    window.cancelAnimationFrame(frame);
    frame = 0;
  };

  // The copy sits above the canvas, so listen on the surrounding section.
  const surface = canvas.closest('section') ?? canvas;
  const toUv = (event) => {
    const box = canvas.getBoundingClientRect();
    return [(event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height];
  };
  const onMove = (event) => {
    const [x, y] = toUv(event);
    pointer.x = x;
    pointer.y = y;
    pointer.over = true;
    if (Math.hypot((x - pointer.lastX) * 2, y - pointer.lastY) > 0.09) {
      addRipple(x, y);
      pointer.lastX = x;
      pointer.lastY = y;
    }
  };
  const onDown = (event) => addRipple(...toUv(event));
  const onLeave = () => {
    pointer.over = false;
  };
  surface.addEventListener('pointermove', onMove, { passive: true });
  surface.addEventListener('pointerdown', onDown, { passive: true });
  surface.addEventListener('pointerleave', onLeave);

  const handleLost = (event) => {
    event.preventDefault();
    stop();
    onLost();
  };
  canvas.addEventListener('webglcontextlost', handleLost);

  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
    else stop();
  });
  sight.observe(canvas);

  resize();
  start();

  return {
    show(index) {
      target = index;
    },
    setPaused(value) {
      paused = value;
    },
    destroy() {
      stop();
      sizes.disconnect();
      sight.disconnect();
      surface.removeEventListener('pointermove', onMove);
      surface.removeEventListener('pointerdown', onDown);
      surface.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('webglcontextlost', handleLost);
      images.forEach((image) => {
        image.onload = null;
      });
      textures.forEach((entry) => entry && gl.deleteTexture(entry.texture));
      gl.deleteBuffer(quad);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    },
  };
}
