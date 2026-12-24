/* The desk. A small WebGL painter that keeps every object of the picture on its own
   layer: the original painting, three paper cut-outs on the desk, the few strokes of paint, the book page.
   All positions below are in picture units (the picture is 1672 x 941). */
(function () {
  const PW = 1672, PH = 941;
  const LAYERS = {              // x, y, w, h in the picture
    robe: [770, 340, 901.7, 601.1], disc: [278, 398, 164, 136], cart1: [218, 350, 112, 190], cart2: [142, 402, 118, 150],
    face: [1142, 312, 178.3, 145.7], quill: [685, 314, 92.6, 260], title: [58, 74, 597, 252]
  };
  const WHITE_QUILL = [690.29, 345.14, 69.7, 186.9], LABEL = [385, 474, 19.8], GRIP = [718, 461], NIB = [696, 562], BOOK = [800, 569];
  const START = [.836, .853], DROP = [793, 712];                               // where the plan's route begins, and the end of the line on the table
  const PAGE = [[703, 561], [918, 561.5], [905, 577], [681, 574]];            // the white page: far-left, far-right, near-right, near-left


  const VS = 'attribute vec2 aP;attribute vec3 aU;uniform vec2 uRes;varying vec2 v;varying float vS;void main(){v=aU.xy;vS=aU.z;gl_Position=vec4(aP.x/uRes.x*2.-1.,1.-aP.y/uRes.y*2.,0.,1.);}';
  const NOISE = 'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}';
  const FS = {
    // the original painting; the light comes up from the window side during the opening
    base: 'precision highp float;varying vec2 v;varying float vS;uniform sampler2D t0;uniform float uDawn,uWarm,uGain,uEdge;uniform vec2 uPt,uView,uSun;void main(){vec3 c=texture2D(t0,v).rgb;float d=distance(v*uView,uSun);float a=smoothstep(d*.55,d*.55+.55,uDawn*1.75);c*=a*(.35+.65*smoothstep(0.,1.,uDawn));float w=exp(-dot((v-uPt)*uView,(v-uPt)*uView)*26.);c*=1.+uWarm*w*vec3(.50,.38,.24);if(uEdge>0.)c*=smoothstep(0.,uEdge,v.x);gl_FragColor=vec4(c*uGain,1.);}',
    // a paint layer: appears in the order the brush touched it, can recede and be painted again
    paint: 'precision highp float;varying vec2 v;varying float vS;uniform sampler2D t0,t1;uniform float uProg,uAlpha,uBoil,uSeed,uErode,uWet,uGain;uniform vec4 uWipe,uTint;uniform vec2 uAsp;' + NOISE +
      'void main(){vec2 u=v+uBoil*vec2(n2(v*uAsp*9.+uSeed*17.)-.5,n2(v*uAsp*9.+uSeed*31.+5.)-.5);vec4 c=texture2D(t0,u);float o=texture2D(t1,u).r*1.004;float r=1.-smoothstep(uProg-.012,uProg+.004,o);if(uProg>=1.05)r=1.;' +
      'float br=n2(vec2(dot(v*uAsp,vec2(.9,.44))*7.,dot(v*uAsp,vec2(-.44,.9))*90.))*.55+n2(v*uAsp*7.)*.45;float k=1.;if(uErode>0.)k=smoothstep(uErode-.07,uErode+.05,br);' +
      'if(uWipe.z>0.){vec2 q=(v-uWipe.xy)*uAsp;vec2 a=vec2(dot(q,vec2(.86,.5)),dot(q,vec2(-.5,.86)));float w=1.-smoothstep(.6,1.,length(a/vec2(uWipe.z*1.7,uWipe.z)));k*=1.-w*uWipe.w*smoothstep(.22,.42,br);}' +
      'if(uTint.a>0.&&c.a>.003){float l=dot(c.rgb,vec3(.2126,.7152,.0722))/c.a/uTint.a;vec3 q=uTint.rgb*min(l,1.);c.rgb=(q+(1.-q)*clamp((l-1.)*.9,0.,.45))*c.a;}float wet=uWet<0.?0.:exp(-pow((o-uWet)*13.,2.));c.rgb*=uGain*(1.+.30*wet);gl_FragColor=c*r*k*uAlpha;}',
    // a flat piece of paper: no light, no brushwork, so that it does not belong to the painting
    plain: 'precision highp float;varying vec2 v;varying float vS;uniform sampler2D t0;uniform float uGain,uAlpha;void main(){vec4 c=texture2D(t0,v);c.rgb*=uGain*vS;gl_FragColor=c*uAlpha;}',
    // the red line. v.y runs across it, vS is half its width in pixels
    line: 'precision highp float;varying vec2 v;varying float vS;uniform vec3 uInk;uniform float uAlpha;void main(){gl_FragColor=vec4(uInk,1.)*clamp((1.-abs(v.y*2.-1.))*vS+.2,0.,1.)*uAlpha;}',
    // the sheet on the book: paper, pencil plan, red route, then the frames that raise it
    sheet: 'precision highp float;varying vec2 v;varying float vS;uniform sampler2D t0,t1,t2,t3,t4;uniform float uInk,uRoute,uAlpha,uEdge,uLift,uBold;uniform vec3 uTone;' + NOISE +
      'void main(){vec3 c=texture2D(t0,v).rgb;c=mix(texture2D(t0,v*.36+.32).rgb,c,uLift);vec4 i=texture2D(t1,v);i*=min(uBold,1./max(i.a,.001));float io=texture2D(t2,v).r;if(uInk<1.)i*=1.-smoothstep(uInk*1.02-.02,uInk*1.02,io);vec4 r=texture2D(t3,v,(uBold-1.)*.9);r*=min(uBold*1.5-.5,1./max(r.a,.001));float ro=texture2D(t4,v).r;if(uRoute<1.)r*=1.-smoothstep(uRoute*1.01-.01,uRoute*1.01,ro);c=c*(1.-i.a)+i.rgb;c=c*(1.-r.a)+r.rgb;c*=vS*uTone;vec2 e=min(v,1.-v);float a=uEdge>0.?smoothstep(0.,uEdge,min(e.x*1.777,e.y)+(n2(v*vec2(60.,34.))-.5)*uEdge*.7):1.;gl_FragColor=vec4(c,1.)*a*uAlpha;}',
    frame: 'precision highp float;varying vec2 v;varying float vS;uniform sampler2D t0,t1;uniform float uMix,uAlpha;void main(){gl_FragColor=vec4(mix(texture2D(t0,v).rgb,texture2D(t1,v).rgb,uMix),1.)*uAlpha;}',
    leaf: 'precision highp float;varying vec2 v;varying float vS;uniform sampler2D t0;uniform float uAlpha;void main(){gl_FragColor=vec4(texture2D(t0,v*vec2(.5,.3)+.25).rgb*vS*vec3(1.08,1.02,.94),1.)*uAlpha;}'
  };

  const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  window.M = { clamp, mix, ss };

  function Scene(canvas) {
    const how = { alpha: true, antialias: true, premultipliedAlpha: true }, gl2 = canvas.getContext('webgl2', how), gl = gl2 || canvas.getContext('webgl', how); if (!gl) return null;
    const prog = {}, tex = {}, S = { gl, canvas, PW, PH, GRIP, BOOK, LAYERS, DROP, tex, tint: {}, red: [.855, .192, .141] };
    for (const k in FS) {
      const p = gl.createProgram(); for (const [t, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS[k]]]) { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(k, gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
      gl.bindAttribLocation(p, 0, 'aP'); gl.bindAttribLocation(p, 1, 'aU'); gl.linkProgram(p); prog[k] = { p, u: {} };
    }
    const vb = gl.createBuffer(), ib = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 20, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 20, 8);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    const aniso = gl.getExtension('EXT_texture_filter_anisotropic'), maxTex = gl.getParameter(gl.MAX_TEXTURE_SIZE);

    S.upload = (name, img, mip, rep) => {
      let src = img; const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
      if (Math.max(w, h) > maxTex) { const c = document.createElement('canvas'), k = maxTex / Math.max(w, h); c.width = w * k | 0; c.height = h * k | 0; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); src = c; }
      const t = tex[name] || (tex[name] = gl.createTexture()); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
      if (mip && gl2) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8); }
      if (rep) gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    };
    function draw(name, texs, uni, verts, idx) {
      const P = prog[name]; gl.useProgram(P.p);
      texs.forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[t] || null); const l = P.u['t' + i] === undefined ? (P.u['t' + i] = gl.getUniformLocation(P.p, 't' + i)) : P.u['t' + i]; gl.uniform1i(l, i); });
      uni.uRes = [S.vw, S.vh];
      for (const k in uni) { const l = P.u[k] === undefined ? (P.u[k] = gl.getUniformLocation(P.p, k)) : P.u[k], x = uni[k]; if (l === null) continue; if (typeof x === 'number') gl.uniform1f(l, x); else gl['uniform' + x.length + 'fv'](l, x); }
      gl.bufferData(gl.ARRAY_BUFFER, verts, gl.DYNAMIC_DRAW); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.DYNAMIC_DRAW); gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
    }
    const Q = new Uint16Array([0, 1, 2, 0, 2, 3]);
    const quad = q => new Float32Array([q[0][0], q[0][1], 0, 0, 1, q[1][0], q[1][1], 1, 0, 1, q[2][0], q[2][1], 1, 1, 1, q[3][0], q[3][1], 0, 1, 1]);
    // unit square -> quad, with perspective
    function homog(q) {
      const [a, b, c, d] = q, dx1 = b[0] - c[0], dx2 = d[0] - c[0], dx3 = a[0] - b[0] + c[0] - d[0], dy1 = b[1] - c[1], dy2 = d[1] - c[1], dy3 = a[1] - b[1] + c[1] - d[1], D = dx1 * dy2 - dx2 * dy1 || 1e-6, g = (dx3 * dy2 - dx2 * dy3) / D, h = (dx1 * dy3 - dx3 * dy1) / D;
      const m = [b[0] - a[0] + g * b[0], d[0] - a[0] + h * d[0], a[0], b[1] - a[1] + g * b[1], d[1] - a[1] + h * d[1], a[1], g, h];
      return (u, v) => { const w = m[6] * u + m[7] * v + 1; return [(m[0] * u + m[1] * v + m[2]) / w, (m[3] * u + m[4] * v + m[5]) / w]; };
    }
    const GN = 18, gridIdx = (() => { const o = []; for (let j = 0; j < GN; j++) for (let i = 0; i < GN; i++) { const a = j * (GN + 1) + i; o.push(a, a + 1, a + GN + 2, a, a + GN + 2, a + GN + 1); } return new Uint16Array(o); })();
    function grid(f) { const o = new Float32Array((GN + 1) * (GN + 1) * 5); let k = 0; for (let j = 0; j <= GN; j++) for (let i = 0; i <= GN; i++) { const u = i / GN, v = j / GN, p = f(u, v); o[k++] = p[0]; o[k++] = p[1]; o[k++] = u; o[k++] = v; o[k++] = p[2] == null ? 1 : p[2]; } return o; }

    S.resize = () => {
      const r = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, r.width < 700 ? 2 : 1.75); S.vw = r.width; S.vh = r.height;
      const w = Math.round(r.width * dpr), h = Math.round(r.height * dpr); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; } gl.viewport(0, 0, w, h);
      // fit: full width on landscape; the extra space above a tall window is simply more darkness
      const tall = S.vw < S.vh * .95; S.tall = tall; S.s = tall ? Math.max(S.vw / PW, S.vh * .66 / PH) : Math.max(S.vw / PW, S.vh * .86 / PH);
      const w1 = PW * S.s, h1 = PH * S.s; S.slack = Math.max(0, w1 - S.vw); S.oy = h1 < S.vh ? S.vh - h1 : 0; S.ox0 = -Math.min(S.slack * .5, Math.max(0, LAYERS.title[0] * S.s - 16)); if (tall) { S.slack = 0; S.fig.layout(); }
    };
    /* The camera. t = 0: the picture as painted, looking along the desk. t = 1: straight down on the page.
       The book lies on the desk the whole time. Only the eye moves: it rises, leans over the book and comes
       closer, so the page opens up towards the viewer from its far edge. Page units: half its width = 1. */
    S.cam = { k: 0, pan: 0, dim: 1 };
    const FAR = [810.5, 561.3], LOW = 6.6 * Math.PI / 180, ZH = .5625;
    let V = null, A = [0, 0], Z0 = 1;
    function eye(t, rect) {
      const e = mix(LOW, Math.PI / 2, t), D = mix(27, 4.4, ss(0, .5, t)), u0 = 110 * S.s, u = Math.exp(mix(Math.log(u0), Math.log(rect.w / 2), ss(.12, 1, t))), sn = Math.sin(e), cs = Math.cos(e);
      const f = (X, H, Z) => { const d = u * D / (D - H * sn - Z * cs); return [X * d, (Z * sn - H * cs) * d]; }; return { f, u };
    }
    S.look = (t, rect) => {
      if (S.tall) { S.cam.k = t; S.cam.dim = 1; V = { t, page: S.fig.look(t, rect) }; return; }
      const ox = clamp(S.ox0 + S.cam.pan, -S.slack, 0), rest = [ox + S.s * FAR[0], S.oy + S.s * FAR[1]], E = eye(t, rect), E0 = eye(0, rect), g = ss(.1, 1, t), far = E.f(0, 0, -ZH);
      A = [mix(rest[0], rect.x + rect.w / 2, g), mix(rest[1], rect.y, g)]; Z0 = E.f(1, 0, -ZH)[0] / E0.f(1, 0, -ZH)[0]; S.cam.k = t; S.cam.dim = 1 - ss(.24, .62, t);
      const f0 = E0.f(0, 0, -ZH), left = (1 - ss(0, .42, t)) * E.u / E0.u, at = (X, H, Z, pic) => { const p = E.f(X, H, Z), q = [A[0] + p[0] - far[0], A[1] + p[1] - far[1]]; if (pic && left > 0) { const o = E0.f(X, H, Z); q[0] += (S.s * (pic[0] - FAR[0]) - o[0] + f0[0]) * left; q[1] += (S.s * (pic[1] - FAR[1]) - o[1] + f0[1]) * left; } return q; };
      V = { at, t, page: [at(-1, 0, -ZH, PAGE[0]), at(1, 0, -ZH, PAGE[1]), at(1, 0, ZH, PAGE[2]), at(-1, 0, ZH, PAGE[3])] };
      const near = at(0, 0, ZH, [793, 575.5]), k = S.s * Z0; V.dx = near[0] - (A[0] + (793 - FAR[0]) * k); V.dy = near[1] - (A[1] + (575.5 - FAR[1]) * k); V.wide = Math.hypot(V.page[2][0] - V.page[3][0], V.page[2][1] - V.page[3][1]) / (224 * k);
    };
    // picture point -> screen. The picture stays joined to the far edge of the page.
    S.at = (x, y, depth) => { const k = S.s * Math.pow(Z0, 1 + (depth || 0) * .35); return [A[0] + (x - FAR[0]) * k, A[1] + (y - FAR[1]) * k, k]; };
    function box(r, depth, T) {     // picture rect -> screen quad, with an optional turn / lift
      const [x, y, w, h] = r, p = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
      return p.map(q => { if (T) q = T(q); const a = S.at(q[0], q[1], depth); return [a[0], a[1]]; });
    }
    const turn = (c, a, k, dx, dy) => { const C = Math.cos(a), N = Math.sin(a); return p => { const x = (p[0] - c[0]) * k, y = (p[1] - c[1]) * k; return [c[0] + x * C - y * N + (dx || 0), c[1] + x * N + y * C + (dy || 0)]; }; };
    // the picture itself: whatever stands nearer than the book's far edge slides down as the eye rises. The raised leaf bends
    // towards the hand, the table top keeps its corner (x 1136), the leg its edge (x 1082), and the robe stays where it is
    const DX = [0, 350, 700, 940, 1010, 1040, 1066, 1082, 1092, 1110, 1126, 1136, 1146, 1160, 1175, 1400, PW], DY = [0, 300, 561, 565, 569, 573, 577, 600, 622, 634, 650, 668, 695, 770, 820, PH];
    const deskIdx = (() => { const o = [], n = DX.length; for (let j = 0; j < DY.length - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i; o.push(a, a + 1, a + n + 1, a, a + n + 1, a + n); } return new Uint16Array(o); })();
    S.deskAt = (x, y) => { const w = clamp((y - 561) / 16, 0, 1) * (1 - (y < 630 ? ss(1010, 1170, x) : y < 700 ? ss(1136, 1146, x) : ss(1082, 1092, x))), a = S.at(x, y), m = S.at(793, y); return [a[0] + w * (V.dx + (a[0] - m[0]) * (V.wide - 1)), a[1] + w * V.dy, a[2]]; };
    function desk() { const o = []; for (const y of DY) for (const x of DX) { const p = S.deskAt(x, y); o.push(p[0], p[1], x / PW, y / PH, 1); } return new Float32Array(o); }
    // a line through points, drawn from `a` to `b` (0..1 of its length), with a constant width on screen
    function ribbon(P, a, b, w, alpha) {
      if (b - a < .002 || alpha < .004) return; const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const T = L[L.length - 1], at = d => { let i = 1; while (i < P.length - 1 && L[i] < d) i++; const k = clamp((d - L[i - 1]) / ((L[i] - L[i - 1]) || 1), 0, 1); return [mix(P[i - 1][0], P[i][0], k), mix(P[i - 1][1], P[i][1], k)]; };
      const R = [at(a * T), ...P.filter((p, i) => L[i] > a * T + .01 && L[i] < b * T - .01), at(b * T)], n = R.length, o = new Float32Array(n * 10), ix = new Uint16Array((n - 1) * 6), h = w / 2 + .5;
      for (let i = 0; i < n; i++) { const p = R[Math.max(0, i - 1)], q = R[Math.min(n - 1, i + 1)], d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = -(q[1] - p[1]) / d * h, ny = (q[0] - p[0]) / d * h; o.set([R[i][0] - nx, R[i][1] - ny, 0, 0, h, R[i][0] + nx, R[i][1] + ny, 0, 1, h], i * 10); if (i < n - 1) ix.set([i * 2, i * 2 + 1, i * 2 + 3, i * 2, i * 2 + 3, i * 2 + 2], i * 6); }
      draw('line', [], { uInk: S.red, uAlpha: alpha }, o, ix);
    }
    const soft = (P, r) => { const o = [P[0]]; for (let i = 1; i < P.length - 1; i++) { const a = P[i - 1], b = P[i], c = P[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, m = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1, q = Math.min(r, l / 2, m / 2), A = [b[0] - (b[0] - a[0]) / l * q, b[1] - (b[1] - a[1]) / l * q], C = [b[0] + (c[0] - b[0]) / m * q, b[1] + (c[1] - b[1]) / m * q]; for (let k = 0; k <= 6; k++) { const t = k / 6, u = 1 - t; o.push([u * u * A[0] + 2 * t * u * b[0] + t * t * C[0], u * u * A[1] + 2 * t * u * b[1] + t * t * C[1]]); } } o.push(P[P.length - 1]); return o; };
    // ---------- the red as a liquid: blood on the sword, ink under the pen ----------
    // a way for it: points on screen, with the length along them
    const way = P => { const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const all = L[L.length - 1]; return { all, at: s => { s = clamp(s, 0, all); let i = 1; while (i < P.length - 1 && L[i] < s) i++; const k = (s - L[i - 1]) / ((L[i] - L[i - 1]) || 1), dx = P[i][0] - P[i - 1][0], dy = P[i][1] - P[i - 1][1], l = Math.hypot(dx, dy) || 1; return [mix(P[i - 1][0], P[i][0], k), mix(P[i - 1][1], P[i][1], k), dx / l, dy / l]; } }; };
    const curve = P => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let j = 0; j < 9; j++) { const t = j / 9, f = k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t); o.push([f(0), f(1)]); } } o.push(P[P.length - 1]); return o; };
    const hash = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); }, wob = (x, s) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return mix(hash(i + s * 57), hash(i + 1 + s * 57), u) * 2 - 1; };
    const DEEP = [.58, .085, .055], SHINE = [.96, .55, .46];
    const strip = (E, col, alpha) => { const n = E.length; if (n < 2) return; const o = new Float32Array(n * 10), ix = new Uint16Array((n - 1) * 6); E.forEach(([x, y, nx, ny, h], i) => { h += .5; o.set([x - nx * h, y - ny * h, 0, 0, h, x + nx * h, y + ny * h, 0, 1, h], i * 10); if (i < n - 1) ix.set([i * 2, i * 2 + 1, i * 2 + 3, i * 2, i * 2 + 3, i * 2 + 2], i * 6); }); draw('line', [], { uInk: col, uAlpha: alpha }, o, ix); };
    const fan = (c, R, col, alpha) => { const n = R.length, o = new Float32Array((n + 1) * 5), ix = new Uint16Array(n * 3); o.set([c[0], c[1], 0, .5, 8], 0); R.forEach((p, i) => { o.set([p[0], p[1], 0, 0, 8], (i + 1) * 5); ix.set([0, i + 1, (i + 1) % n + 1], i * 3); }); draw('line', [], { uInk: col, uAlpha: alpha }, o, ix); };
    const disc = (x, y, a, b, col, alpha) => { if (a > .2) fan([x, y], Array.from({ length: 36 }, (_, i) => [x + Math.cos(i / 18 * Math.PI) * (a + .4), y + Math.sin(i / 18 * Math.PI) * (b + .4)]), col, alpha == null ? 1 : alpha); };
    // Liquid from s0 to s1 along a way. n: half its width (a number, or by length). r: the drop at its head, pointed above and round below, `long` times as long as r.
    // rough: how uneven its edge is; point: it begins from nothing over this length; bead: a small one on its way down the line
    function pour(W, s0, s1, n, o) {
      o = o || {}; if (s1 - s0 < .3) return; const r = o.r || 0, len = r * (o.long || 3.6), N = Math.min(300, Math.max(8, Math.ceil((s1 - s0) / .9))), E = [];
      const half = s => { let h = typeof n === 'function' ? n(s) : n; const e = s1 - s; h *= 1 + (o.rough || 0) * wob(s * .13, o.seed || 1); if (o.point) h *= ss(-.3, o.point, s - s0); if (o.bead != null) h += o.size * Math.exp(-Math.pow((s - o.bead) / (s > o.bead ? 3.2 : 6.5), 2)); if (r > h) { if (e < r) return r * Math.sqrt(Math.max(0, 1 - Math.pow((r - e) / r, 2))); const q = (e - r) / (len - r); if (q < 1) return h + (r - h) * Math.pow((1 + Math.cos(Math.PI * q)) / 2, 1.08); } else if (e < h) h *= Math.sqrt(Math.max(0, 1 - Math.pow((h - e) / h, 2))); return h; };
      for (let i = 0; i <= N; i++) { let s = mix(s0, s1, i / N); const p = W.at(s); E.push([p[0], p[1], -p[3], p[2], half(s)]); } strip(E, S.red, o.alpha == null ? 1 : o.alpha);
      if (r > 2.4 && !o.flat) { const p = W.at(s1 - r), k = ss(2.4, 4, r); wet(p[0], p[1], r, k); }
    }
    // Light on a drop: the side away from the lamp is darker, and one thin light runs down the other side, following its shape up to the point
    function wet(x, y, r, a) {
      const D = [], G_ = []; for (let i = 0; i <= 14; i++) { const q = i / 14, t = mix(-.5, 2.5, q), w = r * .20 * Math.sin(Math.PI * q); D.push([x + Math.cos(t) * (r - w - .3), y + Math.sin(t) * (r - w - .3), Math.cos(t), Math.sin(t), Math.max(0, w)]); } strip(D, DEEP, .8 * a);
      for (let i = 0; i <= 9; i++) { const q = i / 9, yy = mix(.28, -1.15, q), xx = -mix(.56, .20, Math.pow(q, 1.4)) + .10 * (1 - q) * (1 - q); G_.push([x + xx * r, y + yy * r, .95, .3, r * .075 * Math.sin(Math.PI * Math.min(1, q * .9 + .08))]); } strip(G_, SHINE, .85 * a);
    }
    // a drop has landed and opens into the ring of the button. t: seconds since then
    function land(x, y, t, r, soft) { const q = soft ? 0 : Math.exp(-t * 8) * Math.cos(t * 26), R = mix(r, 9, ss(0, soft ? .34 : .12, t)), hole = 5.5 * (soft ? ss(.22, .62, t) : ss(.14, .44, t)); disc(x, y + q * 1.4, R * (1 + .36 * q), R * (1 - .32 * q), S.red); if (hole > .3) disc(x, y, hole - .4, hole - .4, [0, 0, 0]); }
    function splash(x, y, t, n) { t -= .03; if (t < 0 || t > .6) return; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i % 2 ? 1 : -1) * (.35 + .95 * hash(i * 3 + 2)), v = 48 + 92 * hash(i * 7 + 1), r = (.6 + 1.1 * hash(i * 5 + 2)) * (1 - ss(.3, .6, t)); disc(x + Math.cos(a) * (8 + v * t), y + Math.sin(a) * (5 + v * t) + 260 * t * t, r, r * 1.3, S.red); } }
    const blot = (x, y, a, b, rag, seed) => { if (a > .5) fan([x, y], Array.from({ length: 64 }, (_, i) => { const q = i / 32 * Math.PI, C = Math.cos(q), N = Math.sin(q), k = 1 + rag * (.55 * wob(C * 1.7 + 5, seed) + .55 * wob(N * 1.7 + 9, seed + 1) + .25 * wob(C * 5 + N * 4 + 20, seed + 2)); return [x + C * a * k, y + N * b * k]; }), S.red, 1); };
    Object.assign(S, { liquid: { way, curve, pour, land, splash, blot, disc } });
    // The route starts at the nib. It runs round the page to the gate where the route of the plan begins.
    // At rest a second arm falls off the book and leads to the label on the table: that is the way into the work.
    function penLine(st, H, near) {
      const l = st.line, q = turn(GRIP, st.quill, 1)(NIB), w = Math.max(3.4, near * .0047), r = Math.max(5, near * .016), y = mix(.93, .975, ss(0, .4, V.t)), u = .5 + (S.deskAt(DROP[0], 600)[0] - H(.5, y)[0]) / (H(1, y)[0] - H(0, y)[0]), a = [S.at(q[0], q[1]), H(.05, .06), H(.05, y)], fall = [S.deskAt(DROP[0], 600), S.deskAt(DROP[0], 650), S.deskAt(DROP[0], DROP[1] - 9)];
      // Ink: it spreads under the nib, runs over the page to its edge, gathers there, and falls. As the book turns to the reader the short cut over the page moves out to the margin
      const m = ss(.04, .4, V.t), nib = a[0], on = [nib, H(.10, .40), H(.17, .66), H(.26, .82), H(.38, .91)], edge = H(u, y), c = curve([...on, H(mix(.38, u, .6), y)]), sheet = [...c, ...soft([c[c.length - 1], edge, [fall[0][0], edge[1] + 6]], 5).slice(1)], arm = way([[fall[0][0], edge[1] + 3], fall[1], S.deskAt(DROP[0], DROP[1])]), hw = w / 2;
      const T = l.t == null ? 99 : l.t, R = Math.min(8.8, w * 1.62 * Math.max(1, S.s / .86)), big = 3.7 * w * Math.pow(ss(0, .8, T), .7) * l.drop; if (l.drop > 0) blot(nib[0] + 1.2, nib[1] + 2.6, big, Math.max(big * .25, 1), .22, 4);
      if (l.a < 1) {
        const A = way(sheet), run = ss(.4, 1.2, T); pour(A, 0, A.all * run, s => hw * mix(.75, 1, ss(0, 20, s)), { r: run < 1 ? w * .85 : 0, rough: .24, seed: 6 });
        const full = ss(1.1, 1.72, T), q = R * Math.pow(full, .6), off = 1.75, hang = q * 3.1, d = T - off, all = arm.all, g = 8.2 * all, hit = off + Math.sqrt(2 * Math.max(0, all - R * 3.1) / g); if (full <= 0) return;
        if (T < hit) pour(arm, 0, d < 0 ? hang : Math.min(all, hang + g * d * d / 2), d < 0 ? mix(.4, .8, full) : .8, { r: q, long: d < 0 ? 3.1 : 3.1 + 1.5 * ss(0, .25, d) });
        else { const e = T - hit; pour(arm, 0, all, s => mix(.8, hw, ss(0, 1, (e * all * 2.6 - s * .8) / 50))); splash(arm.at(all)[0], arm.at(all)[1], e, 9); land(arm.at(all)[0], arm.at(all)[1], e, R); }
        return;
      }
      if (l.drop > 0) { if (l.drop < 1) ribbon(soft([H(u - .04, y), H(u, y), ...fall], r), 0, l.drop, w, S.cam.dim); else { pour(arm, 0, arm.all, hw, { bead: l.bead > 0 ? arm.all * l.bead : null, size: w * .42 }); } }
      { const G0 = curve([...on, H(mix(.38, START[0], .4), y), H(START[0] - .06, y)]), old = soft([...a, H(START[0], y), H(START[0], START[1])], r); let P = [...G0, ...soft([G0[G0.length - 1], H(START[0], y), H(START[0], START[1])], r).slice(1)];
        if (m >= 1) P = old; else if (m > 0) { const p = way(P), q = way(old), n = 90; P = Array.from({ length: n + 1 }, (_, i) => { const x = p.at(p.all * i / n), y1 = q.at(q.all * i / n); return [mix(x[0], y1[0], m), mix(x[1], y1[1], m)]; }); }
        const A = way(P); let s = 0; for (let i = 0, b = 1e9; i <= 60; i++) { const p = A.at(A.all * i / 60), e = Math.hypot(p[0] - edge[0], p[1] - edge[1]); if (e < b) { b = e; s = i / 60; } } ribbon(P, l.tail, mix(near < 1 ? 1 : s, 1, l.b), w, 1); }
    }
    S.titleQuad = () => {           // on a phone the title is placed on its own, across the width
      const L = LAYERS.title; if (!S.tall) { const lift = S.oy * .45; return box(L, .5).map(p => [p[0], p[1] - lift * (1 - ss(0, .3, S.cam.k))]); }
      return S.fig.title();
    };
    S.render = st => {
      gl.clearColor(0, 0, 0, st.clear ? 0 : 1); gl.clear(gl.COLOR_BUFFER_BIT);
      const dim = S.cam.dim;
      if (S.tall) { if (!st.clear) { S.fig.back(st); if (st.sheet.frame < .02) S.fig.line(st, false); } } else if (!st.clear && dim > .002) {
        const paint = (name, q, o) => draw('paint', [o.tex || name, name + 'O'], Object.assign({ uTint: S.tint[name] || [0, 0, 0, 0], uProg: 2, uAlpha: 1, uBoil: 0, uSeed: 0, uErode: 0, uWet: -1, uWipe: [0, 0, 0, 0], uAsp: [LAYERS[name][2] / 200, LAYERS[name][3] / 200] }, o, { uGain: (o.uGain == null ? 1 : o.uGain) * dim }), quad(q), Q);
        draw('base', ['painting'], { uGain: dim, uDawn: st.dawn, uWarm: st.warm, uPt: st.pt, uView: [1.777, 1], uSun: [1.35, .42], uEdge: 0 }, desk(), deskIdx);
        if (st.p.quill < 1) draw('plain', ['whitequill'], { uGain: dim, uAlpha: st.dawn * (1 - st.p.quill) }, quad(box(WHITE_QUILL)), Q);
        paint('robe', box(LAYERS.robe), { uProg: st.p.robe, uBoil: st.boil.robe, uSeed: st.seed });
        for (const n of ['cart1', 'cart2', 'disc']) {      // back to front: one group, where the skull stood. Each hops from its lower edge
          const k = st[n], L = LAYERS[n]; if (k.on < .01) continue; const T = turn([L[0] + L[2] * .5, L[1] + L[3] - 6], k.rot, k.size, 0, -k.y), q = box(L, 0, T);
          draw('plain', [n], { uGain: 0, uAlpha: .45 * dim }, quad(q.map(p => [p[0] + 5 * S.s, p[1] + 3 * S.s])), Q); draw('plain', [n], { uGain: dim, uAlpha: 1 }, quad(q), Q);
          if (n === 'disc') { const C = Math.cos(k.a), N = Math.sin(k.a), r = LABEL[2]; draw('plain', ['label'], { uGain: dim, uAlpha: 1 }, quad([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(c => { const p = T([LABEL[0] + (c[0] * C - c[1] * N) * r, LABEL[1] + (c[0] * N + c[1] * C) * r]), a = S.at(p[0], p[1]); return [a[0], a[1]]; })), Q); }
        }
        paint('quill', box(LAYERS.quill, 0, turn(GRIP, st.quill, 1)), { uProg: st.p.quill });
        paint('face', box(LAYERS.face), { uProg: st.p.face, uWipe: st.wipe, uBoil: st.boil.face, uSeed: st.seed });
      }
      const sh = st.sheet;
      if (sh.on > .01 && tex.paper) {
        const C = V.page, H = homog(C), t = V.t, open = 1 - ss(.72, .98, t), px = Math.max(120, Math.hypot(C[2][0] - C[3][0], C[2][1] - C[3][1]));
        const facing = S.tall ? 0 : Math.pow(1 - dim, 4) * (open > 0 ? 1 : 0);        // the facing page
        if (facing > 0) draw('leaf', ['paper'], { uAlpha: facing }, grid((u, v) => { const p = V.at(1.01 + 2.05 * u, 0, -ZH + 2 * ZH * v); return [p[0], p[1], mix(.34, .80, ss(0, .16, u)) * (1 - .38 * u)]; }), gridIdx);
        const verts = grid((u, v) => { const p = H(u, v); return [p[0], p[1], 1 - ss(.18, .5, t) * open * (.42 * ss(.80, 1, u) + .10 * (1 - u))]; }), tone = [mix(1.10, 1, sh.cover), mix(1.03, 1, sh.cover), mix(.93, 1, sh.cover)];
        if (sh.frame < .02 || !tex.fa) draw('sheet', ['paper', 'ink', 'inkO', 'route', 'routeO'], { uInk: sh.ink, uRoute: sh.route, uAlpha: Math.min(1, sh.on), uEdge: mix(.07, .006, ss(.10, .45, t)) * (1 - sh.cover), uTone: tone, uBold: clamp(980 / px, 1, 2.6), uLift: ss(.0, .9, sh.cover) }, verts, gridIdx);
        else draw('frame', ['fa', 'fb'], { uMix: sh.mix, uAlpha: 1 }, verts, gridIdx);
      }
      if (!st.clear && sh.frame < .02 && S.tall) S.fig.line(st, true); else if (!st.clear && sh.frame < .02 && st.line.a > 0) { const C = V.page; penLine(st, homog(C), Math.hypot(C[2][0] - C[3][0], C[2][1] - C[3][1])); }
      // loose leaves turning over the spine: hinged at the gutter, in the same space as the page
      if (!S.tall) for (const f of st.leaves) {
        const th = Math.PI * f, pos = [[0, 0]]; for (let i = 1; i <= GN; i++) { const a = th + .95 * Math.sin(th) * (.5 - i / GN) * (f < .5 ? 1 : -.6), q = pos[i - 1]; pos.push([q[0] + Math.cos(a) * 1.95 / GN, Math.max(0, q[1] + Math.sin(a) * 1.95 / GN)]); }
        draw('leaf', ['paper'], { uAlpha: 1 }, grid((u, v) => { const q = pos[Math.round(u * GN)], p = V.at(1.04 + q[0], q[1] + .02, -ZH + 2 * ZH * v); return [p[0], p[1], .50 + .42 * Math.abs(Math.sin(th * .5 + .6)) - .12 * u * (1 - v)]; }), gridIdx);
      }
      if (!st.clear && dim > .002) {
        const paint = (name, q, o) => draw('paint', [o.tex || name, name + 'O'], Object.assign({ uTint: S.tint[name] || [0, 0, 0, 0], uProg: 2, uAlpha: 1, uBoil: 0, uSeed: 0, uErode: 0, uWet: -1, uGain: 1, uWipe: [0, 0, 0, 0], uAsp: [LAYERS[name][2] / 200, LAYERS[name][3] / 200] }, o), quad(q), Q), front = sh.on > .01 && !S.tall ? dim : 0;      // the nib stays above the page it writes on
        if (front > 0) paint('quill', box(LAYERS.quill, 0, turn(GRIP, st.quill, 1)), { uProg: st.p.quill, uGain: dim });
        paint('title', S.titleQuad(), { uProg: st.p.title, uBoil: st.boil.title, uSeed: st.seed, uWet: st.wet, uGain: 1, uAlpha: S.tall ? 1 : 1 - ss(.26, .5, S.cam.k) });
      }
    };
    S.fig = window.David(S, { draw, quad, Q, ribbon, soft, homog });
    S.resize(); S.look(0, { x: 0, y: 0, w: S.vw, h: S.vw * 9 / 16 }); return S;
  }
  window.Scene = Scene;
})();
