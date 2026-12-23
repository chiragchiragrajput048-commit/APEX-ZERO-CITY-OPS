(function(){
  const force = /[?&]mobile=1/.test(location.search);
  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  const uaMob = /Android|iPhone|iPad|iPod|Mobile|Tablet/i.test(navigator.userAgent || '');
  window.__IS_MOBILE_APEX__ = !!(force || ('ontouchstart' in window && (coarse || uaMob)) || uaMob);
  if (window.__IS_MOBILE_APEX__) document.documentElement.classList.add('apex-mobile');
})();
const EMBED_GLOCK_VIEWER_HTML = "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\" />\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n<title>Glock 19 Gen 4 \u2014 3D Model Viewer</title>\n<style>\n  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }\n  html, body {\n    width: 100%;\n    height: 100%;\n    overflow: hidden;\n    background: #101216;\n    color: #e2e8f0;\n    font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Inter, sans-serif;\n    -webkit-font-smoothing: antialiased;\n    user-select: none;\n  }\n  #glCanvas {\n    display: block;\n    width: 100%;\n    height: 100%;\n    touch-action: none;\n    cursor: grab;\n  }\n  #glCanvas:active { cursor: grabbing; }\n\n  .title-badge {\n    position: fixed;\n    top: 18px;\n    left: 20px;\n    pointer-events: none;\n    z-index: 10;\n  }\n  .title-badge h1 {\n    font-size: 14px;\n    font-weight: 600;\n    letter-spacing: 0.08em;\n    color: rgba(241, 245, 249, 0.92);\n    text-transform: uppercase;\n  }\n  .title-badge p {\n    margin-top: 3px;\n    font-size: 11px;\n    letter-spacing: 0.04em;\n    color: rgba(148, 163, 184, 0.80);\n  }\n\n  .hint-badge {\n    position: fixed;\n    top: 18px;\n    right: 20px;\n    pointer-events: none;\n    font-size: 11px;\n    letter-spacing: 0.03em;\n    color: rgba(148, 163, 184, 0.72);\n    text-align: right;\n    z-index: 10;\n  }\n\n  .toolbar {\n    position: fixed;\n    left: 50%;\n    bottom: 20px;\n    transform: translateX(-50%);\n    display: flex;\n    flex-wrap: nowrap;\n    align-items: center;\n    gap: 8px;\n    padding: 8px 12px;\n    border-radius: 999px;\n    background: rgba(17, 20, 26, 0.76);\n    border: 1px solid rgba(148, 163, 184, 0.20);\n    backdrop-filter: blur(12px);\n    -webkit-backdrop-filter: blur(12px);\n    box-shadow: 0 12px 36px rgba(0, 0, 0, 0.45);\n    max-width: calc(100vw - 24px);\n    overflow-x: auto;\n    z-index: 10;\n  }\n  .toolbar::-webkit-scrollbar { display: none; }\n\n  .slider-wrap {\n    display: flex;\n    align-items: center;\n    gap: 7px;\n    padding: 0 6px;\n    font-size: 12px;\n    color: #94a3b8;\n    white-space: nowrap;\n  }\n  .slider-wrap input[type=\"range\"] {\n    width: 82px;\n    accent-color: #d99b42;\n    cursor: pointer;\n  }\n  .divider {\n    width: 1px;\n    height: 18px;\n    background: rgba(148, 163, 184, 0.20);\n    flex-shrink: 0;\n  }\n  button.ctrl {\n    appearance: none;\n    background: transparent;\n    color: #cbd5e1;\n    border: 1px solid rgba(148, 163, 184, 0.20);\n    border-radius: 999px;\n    padding: 5px 11px;\n    font-size: 12px;\n    font-weight: 500;\n    cursor: pointer;\n    white-space: nowrap;\n    transition: background 140ms ease, border-color 140ms ease, color 140ms ease;\n  }\n  button.ctrl:hover {\n    background: rgba(148, 163, 184, 0.14);\n    color: #f8fafc;\n  }\n  button.ctrl.active {\n    background: rgba(217, 155, 66, 0.20);\n    border-color: rgba(217, 155, 66, 0.72);\n    color: #fde68a;\n  }\n  button.ctrl.export {\n    background: rgba(217, 155, 66, 0.90);\n    border-color: rgba(217, 155, 66, 1.0);\n    color: #111318;\n    font-weight: 600;\n  }\n  button.ctrl.export:hover {\n    background: #eab354;\n  }\n\n  #errBox {\n    display: none;\n    position: fixed;\n    inset: 0;\n    align-items: center;\n    justify-content: center;\n    padding: 24px;\n    font-size: 14px;\n    color: #fca5a5;\n    background: #101216;\n    text-align: center;\n    z-index: 20;\n  }\n\n  @media (max-width: 640px) {\n    .title-badge { top: 12px; left: 14px; }\n    .hint-badge { display: none; }\n    .toolbar { bottom: 14px; gap: 6px; padding: 7px 10px; }\n    .slider-wrap input[type=\"range\"] { width: 64px; }\n  }\n</style>\n</head>\n<body>\n  <canvas id=\"glCanvas\"></canvas>\n\n  <div class=\"title-badge\">\n    <h1>Glock 19 Gen 4</h1>\n    <p>9\u00d719mm Parabellum \u00b7 Real-time 3D Model</p>\n  </div>\n\n  <div class=\"hint-badge\">Drag to orbit \u00b7 Scroll to zoom \u00b7 Double-click to reset</div>\n\n  <div class=\"toolbar\" role=\"toolbar\" aria-label=\"3D model controls\">\n    <label class=\"slider-wrap\">\n      Explode\n      <input id=\"explode\" type=\"range\" min=\"0\" max=\"100\" value=\"0\" />\n    </label>\n    <div class=\"divider\"></div>\n    <button id=\"camBtn\" class=\"ctrl\">Muzzle View</button>\n    <button id=\"smokeBtn\" class=\"ctrl active\">Smoke</button>\n    <button id=\"wireBtn\" class=\"ctrl\">Wireframe</button>\n    <button id=\"spinBtn\" class=\"ctrl active\">Spin</button>\n    <button id=\"resetBtn\" class=\"ctrl\">Reset</button>\n    <div class=\"divider\"></div>\n    <button id=\"exportBtn\" class=\"ctrl export\" title=\"Download assembled 3D mesh as Wavefront OBJ\">Export .OBJ</button>\n  </div>\n\n  <div id=\"errBox\">WebGL is not available in this browser. Please enable hardware acceleration or use a modern browser.</div>\n\n<script>\n(() => {\n  'use strict';\n\n  const canvas = document.getElementById('glCanvas');\n  const errBox = document.getElementById('errBox');\n  const explodeInput = document.getElementById('explode');\n  const camBtn = document.getElementById('camBtn');\n  const smokeBtn = document.getElementById('smokeBtn');\n  const wireBtn = document.getElementById('wireBtn');\n  const spinBtn = document.getElementById('spinBtn');\n  const resetBtn = document.getElementById('resetBtn');\n  const exportBtn = document.getElementById('exportBtn');\n\n  const gl = canvas.getContext('webgl', { antialias: true, alpha: false, preserveDrawingBuffer: false });\n  if (!gl) {\n    errBox.style.display = 'flex';\n    return;\n  }\n\n  // ---- Viewer State ----\n  let explodeAmt = 0.0;\n  let showWire = false;\n  let showSmoke = true;\n  let autoSpin = true;\n  let camMode = 'hero';\n\n  // Orbit camera (WebGL Y-up: +x muzzle/forward, +y up, +z right flank)\n  const HERO_CAM = { yaw: 0.44, pitch: 0.14, dist: 0.40, target: [0.014, -0.024, 0.0] };\n  const MUZZLE_CAM = { yaw: 0.62, pitch: 0.14, dist: 0.132, target: [0.106, 0.0125, 0.0] };\n\n  let yaw = HERO_CAM.yaw;\n  let pitch = HERO_CAM.pitch;\n  let dist = HERO_CAM.dist;\n  let target = [...HERO_CAM.target];\n  let dragging = false, lastX = 0, lastY = 0;\n\n  // ---- Vector & Matrix Math ----\n  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];\n  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];\n  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];\n  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];\n  const norm = (a) => {\n    const l = Math.hypot(a[0], a[1], a[2]) || 1;\n    return [a[0] / l, a[1] / l, a[2] / l];\n  };\n\n  function mat4Identity() {\n    return new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]);\n  }\n  function mat4Perspective(fovy, aspect, near, far) {\n    const f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);\n    return new Float32Array([f/aspect,0,0,0, 0,f,0,0, 0,0,(far+near)*nf,-1, 0,0,2*far*near*nf,0]);\n  }\n  function mat4LookAt(eye, tgt, up) {\n    const z = norm(sub(eye, tgt));\n    const x = norm(cross(up, z));\n    const y = cross(z, x);\n    return new Float32Array([\n      x[0],y[0],z[0],0, x[1],y[1],z[1],0, x[2],y[2],z[2],0,\n      -dot(x, eye), -dot(y, eye), -dot(z, eye), 1\n    ]);\n  }\n  function mat4TRS(t, rx = 0, ry = 0, rz = 0, s = [1, 1, 1]) {\n    const cx = Math.cos(rx), sx = Math.sin(rx);\n    const cy = Math.cos(ry), sy = Math.sin(ry);\n    const cz = Math.cos(rz), sz = Math.sin(rz);\n    const m00 = (cy * cz + sy * sx * sz) * s[0], m01 = (cz * sy * sx - cy * sz) * s[1], m02 = (cx * sy) * s[2];\n    const m10 = (cx * sz) * s[0],                m11 = (cx * cz) * s[1],                m12 = (-sx) * s[2];\n    const m20 = (cy * sx * sz - cz * sy) * s[0], m21 = (sy * sz + cy * cz * sx) * s[1], m22 = (cy * cx) * s[2];\n    return new Float32Array([m00,m10,m20,0, m01,m11,m21,0, m02,m12,m22,0, t[0],t[1],t[2],1]);\n  }\n  function transformPoint(m, p) {\n    return [\n      m[0] * p[0] + m[4] * p[1] + m[8]  * p[2] + m[12],\n      m[1] * p[0] + m[5] * p[1] + m[9]  * p[2] + m[13],\n      m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14],\n    ];\n  }\n  function transformNormal(m, n) {\n    return norm([\n      m[0] * n[0] + m[4] * n[1] + m[8]  * n[2],\n      m[1] * n[0] + m[5] * n[1] + m[9]  * n[2],\n      m[2] * n[0] + m[6] * n[1] + m[10] * n[2],\n    ]);\n  }\n\n  // ---- PBR Shaders ----\n  const VS = `\n    attribute vec3 aPos;\n    attribute vec3 aNor;\n    attribute vec2 aUv;\n    uniform mat4 uProj, uView, uModel;\n    varying vec3 vWPos, vWNor;\n    varying vec2 vUv;\n    void main() {\n      vec4 wp = uModel * vec4(aPos, 1.0);\n      vWPos = wp.xyz;\n      vWNor = normalize(mat3(uModel) * aNor);\n      vUv = aUv;\n      gl_Position = uProj * uView * wp;\n    }\n  `;\n\n  const FS = `\n    precision mediump float;\n    varying vec3 vWPos, vWNor;\n    varying vec2 vUv;\n    uniform vec3 uCamPos, uBaseColor, uFlashPos;\n    uniform float uMetal, uRough, uFlashStr, uUseTex, uAlpha, uWireMode, uEdgeHint, uUnlitDecal;\n    uniform sampler2D uTex;\n\n    vec3 evalLight(vec3 N, vec3 V, vec3 L, vec3 col, float specScale, vec3 F0, vec3 baseCol, float rough) {\n      float ndl = max(dot(N, L), 0.0);\n      if (ndl <= 0.0) return vec3(0.0);\n      vec3 H = normalize(L + V);\n      float ndh = max(dot(N, H), 0.0);\n      float ndv = max(dot(N, V), 0.001);\n      float a = max(rough * rough, 0.018);\n      float a2 = a * a;\n      float denom = ndh * ndh * (a2 - 1.0) + 1.0;\n      float D = a2 / (3.14159265 * denom * denom + 0.0001);\n      float k = (rough + 1.0) * (rough + 1.0) / 8.0;\n      float G = (ndv / (ndv * (1.0 - k) + k)) * (ndl / (ndl * (1.0 - k) + k));\n      vec3 F = F0 + (1.0 - F0) * pow(1.0 - max(dot(H, V), 0.0), 5.0);\n      vec3 spec = (D * G * F) / (4.0 * ndv * ndl + 0.001) * specScale;\n      vec3 kd = (1.0 - F) * (1.0 - uMetal);\n      return (kd * baseCol / 3.14159265 + spec) * col * ndl;\n    }\n\n    void main() {\n      if (uWireMode > 0.5) {\n        gl_FragColor = vec4(uBaseColor, uAlpha);\n        return;\n      }\n\n      vec3 baseCol = uBaseColor;\n      float rough = uRough;\n      float outAlpha = uAlpha;\n\n      if (uUseTex > 0.5) {\n        vec4 t = texture2D(uTex, vUv);\n        outAlpha = uAlpha * t.a;\n        if (outAlpha < 0.015) discard;\n        baseCol = t.rgb;\n        if (uUnlitDecal > 0.5) {\n          gl_FragColor = vec4(t.rgb, outAlpha);\n          return;\n        }\n        rough = clamp(rough + (0.5 - (t.r + t.g + t.b) / 3.0) * 0.25, 0.14, 0.88);\n      }\n\n      vec3 N = normalize(vWNor);\n      vec3 V = normalize(uCamPos - vWPos);\n      vec3 F0 = mix(vec3(0.04), baseCol, uMetal);\n\n      // 3-point softbox studio rig (warm key, cool fill, crisp cool rim + subtle under-bounce)\n      vec3 col = vec3(0.0);\n      col += evalLight(N, V, normalize(vec3(0.45, 0.55, 0.55)), vec3(3.25, 2.98, 2.68), 1.05, F0, baseCol, rough);\n      col += evalLight(N, V, normalize(vec3(-0.55, 0.22, 0.52)), vec3(1.10, 1.22, 1.42), 0.80, F0, baseCol, rough);\n      col += evalLight(N, V, normalize(vec3(0.18, 0.62, -0.76)), vec3(2.45, 2.82, 3.35), 1.20, F0, baseCol, rough);\n      col += evalLight(N, V, normalize(vec3(0.15, -0.85, 0.48)), vec3(0.34, 0.37, 0.42), 0.30, F0, baseCol, rough);\n\n      // Procedural studio softbox dome reflection for metallic realism\n      vec3 R = reflect(-V, N);\n      float band = smoothstep(0.18, 0.52, R.y) * smoothstep(0.95, 0.58, R.y);\n      float sideBand = smoothstep(0.10, 0.80, abs(R.z)) * smoothstep(-0.22, 0.32, R.y);\n      vec3 env = vec3(0.09, 0.10, 0.12) + band * vec3(1.12, 1.08, 1.00) + sideBand * vec3(0.30, 0.34, 0.42);\n      vec3 envF = F0 + (max(vec3(1.0 - rough), F0) - F0) * pow(1.0 - max(dot(N, V), 0.0), 5.0);\n      col += env * envF * (1.0 - rough * 0.52);\n      col += baseCol * (1.0 - uMetal) * 0.20;\n\n      // Subtle warm amber muzzle flash rim kiss near barrel tip\n      if (uFlashStr > 0.001) {\n        vec3 fv = uFlashPos - vWPos;\n        float fd = length(fv);\n        float att = uFlashStr / (1.0 + 900.0 * fd * fd);\n        col += evalLight(N, V, fv / max(fd, 0.0001), vec3(1.0, 0.52, 0.18) * att * 4.8, 1.2, F0, baseCol, rough);\n      }\n\n      // Subtle Tenifer / gunmetal edge highlight\n      float fres = pow(1.0 - max(dot(N, V), 0.0), 4.0);\n      col += vec3(uEdgeHint * fres);\n\n      // Soft filmic tone map (AgX-like shoulder) + sRGB gamma\n      col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);\n      col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));\n      gl_FragColor = vec4(col, outAlpha);\n    }\n  `;\n\n  function compile(type, src) {\n    const s = gl.createShader(type);\n    gl.shaderSource(s, src);\n    gl.compileShader(s);\n    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));\n    return s;\n  }\n\n  const prog = gl.createProgram();\n  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));\n  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));\n  gl.linkProgram(prog);\n  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));\n  gl.useProgram(prog);\n\n  const loc = {\n    aPos: gl.getAttribLocation(prog, 'aPos'),\n    aNor: gl.getAttribLocation(prog, 'aNor'),\n    aUv: gl.getAttribLocation(prog, 'aUv'),\n    uProj: gl.getUniformLocation(prog, 'uProj'),\n    uView: gl.getUniformLocation(prog, 'uView'),\n    uModel: gl.getUniformLocation(prog, 'uModel'),\n    uCamPos: gl.getUniformLocation(prog, 'uCamPos'),\n    uBaseColor: gl.getUniformLocation(prog, 'uBaseColor'),\n    uMetal: gl.getUniformLocation(prog, 'uMetal'),\n    uRough: gl.getUniformLocation(prog, 'uRough'),\n    uFlashPos: gl.getUniformLocation(prog, 'uFlashPos'),\n    uFlashStr: gl.getUniformLocation(prog, 'uFlashStr'),\n    uUseTex: gl.getUniformLocation(prog, 'uUseTex'),\n    uTex: gl.getUniformLocation(prog, 'uTex'),\n    uAlpha: gl.getUniformLocation(prog, 'uAlpha'),\n    uWireMode: gl.getUniformLocation(prog, 'uWireMode'),\n    uEdgeHint: gl.getUniformLocation(prog, 'uEdgeHint'),\n    uUnlitDecal: gl.getUniformLocation(prog, 'uUnlitDecal'),\n  };\n\n  // ---- Coordinate Helper (Blender x=right, y=forward, z=up -> WebGL x=forward, y=up, z=right) ----\n  const B = (bx, by, bz) => [by, bz, bx];\n\n  function createMeshBuilder() {\n    const pos = [], nor = [], uv = [], wire = [];\n    function pushTri(a, b, c, ua = [0,0], ub = [1,0], uc = [1,1], customN = null) {\n      const n = customN || norm(cross(sub(b, a), sub(c, a)));\n      const na = Array.isArray(n[0]) ? n[0] : n;\n      const nb = Array.isArray(n[0]) ? n[1] : n;\n      const nc = Array.isArray(n[0]) ? n[2] : n;\n      pos.push(...a, ...b, ...c);\n      nor.push(...na, ...nb, ...nc);\n      uv.push(...ua, ...ub, ...uc);\n    }\n    function pushQuad(a, b, c, d, ua = [0,0], ub = [1,0], uc = [1,1], ud = [0,1], smoothN = null) {\n      if (smoothN) {\n        pos.push(...a, ...b, ...c, ...a, ...c, ...d);\n        nor.push(...smoothN[0], ...smoothN[1], ...smoothN[2], ...smoothN[0], ...smoothN[2], ...smoothN[3]);\n        uv.push(...ua, ...ub, ...uc, ...ua, ...uc, ...ud);\n      } else {\n        const fn = norm(cross(sub(b, a), sub(c, a)));\n        pushTri(a, b, c, ua, ub, uc, [fn, fn, fn]);\n        pushTri(a, c, d, ua, uc, ud, [fn, fn, fn]);\n      }\n      wire.push(...a, ...b, ...b, ...c, ...c, ...d, ...d, ...a);\n    }\n    function addBox(x0, x1, y0, y1, z0, z1) {\n      const p000 = B(z0,x0,y0), p100 = B(z1,x0,y0), p110 = B(z1,x1,y0), p010 = B(z0,x1,y0);\n      const p001 = B(z0,x0,y1), p101 = B(z1,x0,y1), p111 = B(z1,x1,y1), p011 = B(z0,x1,y1);\n      pushQuad(p100, p110, p111, p101); // Right (+z)\n      pushQuad(p010, p000, p001, p011); // Left (-z)\n      pushQuad(p110, p010, p011, p111); // Front (+x)\n      pushQuad(p000, p100, p101, p001); // Rear (-x)\n      pushQuad(p001, p101, p111, p011); // Top (+y)\n      pushQuad(p010, p110, p100, p000); // Bottom (-y)\n    }\n    function upload() {\n      const makeBuf = (arr) => {\n        const b = gl.createBuffer();\n        gl.bindBuffer(gl.ARRAY_BUFFER, b);\n        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(arr), gl.STATIC_DRAW);\n        return b;\n      };\n      return {\n        pos: makeBuf(pos),\n        nor: makeBuf(nor),\n        uv: makeBuf(uv),\n        wire: makeBuf(wire),\n        count: pos.length / 3,\n        wireCount: wire.length / 3,\n        rawPos: pos,\n        rawNor: nor,\n        rawUv: uv,\n      };\n    }\n    return { pushTri, pushQuad, addBox, upload };\n  }\n\n  // ---- Procedural Textures ----\n  function makeTexture(canvasEl, clamp = true) {\n    const tex = gl.createTexture();\n    gl.bindTexture(gl.TEXTURE_2D, tex);\n    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);\n    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvasEl);\n    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);\n    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);\n    const wrap = clamp ? gl.CLAMP_TO_EDGE : gl.REPEAT;\n    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);\n    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);\n    return tex;\n  }\n\n  const slideTex = (() => {\n    const c = document.createElement('canvas'); c.width = 1024; c.height = 256;\n    const ctx = c.getContext('2d');\n    ctx.clearRect(0, 0, c.width, c.height);\n    ctx.fillStyle = 'rgba(205, 212, 224, 0.88)';\n    ctx.font = 'bold 92px sans-serif';\n    ctx.fillText('19   Gen4', 48, 106);\n    ctx.font = 'bold 52px sans-serif';\n    ctx.fillText('AUSTRIA   9x19', 52, 196);\n    ctx.strokeStyle = 'rgba(195, 203, 216, 0.82)';\n    ctx.lineWidth = 7;\n    ctx.beginPath(); ctx.arc(776, 174, 26, 0, Math.PI * 2); ctx.stroke();\n    ctx.beginPath(); ctx.arc(776, 174, 9, 0, Math.PI * 2); ctx.fill();\n    ctx.beginPath(); ctx.moveTo(836, 148); ctx.lineTo(888, 148); ctx.lineTo(888, 178); ctx.lineTo(862, 200); ctx.lineTo(836, 178); ctx.closePath(); ctx.stroke();\n    ctx.beginPath(); ctx.moveTo(940, 146); ctx.lineTo(966, 172); ctx.lineTo(940, 198); ctx.lineTo(914, 172); ctx.closePath(); ctx.stroke();\n    return makeTexture(c, true);\n  })();\n\n  const hoodTex = (() => {\n    const c = document.createElement('canvas'); c.width = 512; c.height = 256;\n    const ctx = c.getContext('2d');\n    ctx.clearRect(0, 0, c.width, c.height);\n    ctx.fillStyle = 'rgba(215, 222, 232, 0.88)';\n    ctx.font = 'bold 148px sans-serif';\n    ctx.textAlign = 'center';\n    ctx.textBaseline = 'middle';\n    ctx.fillText('9x19', 256, 132);\n    return makeTexture(c, true);\n  })();\n\n  const headstampTex = (() => {\n    const c = document.createElement('canvas'); c.width = 512; c.height = 512;\n    const ctx = c.getContext('2d');\n    ctx.clearRect(0, 0, 512, 512);\n    const cx = 256, cy = 256, r = 178;\n    ctx.fillStyle = 'rgba(65, 42, 16, 0.85)';\n    ctx.font = 'bold 34px sans-serif';\n    ctx.textAlign = 'center';\n    ctx.textBaseline = 'middle';\n    const drawArc = (text, startDeg, stepDeg, bottom) => {\n      for (let i = 0; i < text.length; i++) {\n        const ch = text[i];\n        if (ch === ' ') continue;\n        const deg = bottom\n          ? startDeg - (i - (text.length - 1) / 2) * stepDeg\n          : startDeg + (i - (text.length - 1) / 2) * stepDeg;\n        const rad = deg * Math.PI / 180;\n        ctx.save();\n        ctx.translate(cx + Math.cos(rad) * r, cy + Math.sin(rad) * r);\n        ctx.rotate(bottom ? (rad - Math.PI / 2) : (rad + Math.PI / 2));\n        ctx.fillText(ch, 0, 0);\n        ctx.restore();\n      }\n    };\n    drawArc('9MM LUGER', -90, 13, false);\n    drawArc('G  9x19', 90, 13.5, true);\n    ctx.beginPath(); ctx.arc(cx + r, cy, 8, 0, Math.PI * 2); ctx.fill();\n    ctx.beginPath(); ctx.arc(cx - r, cy, 8, 0, Math.PI * 2); ctx.fill();\n    return makeTexture(c, true);\n  })();\n\n  const stippleTex = (() => {\n    const c = document.createElement('canvas'); c.width = 128; c.height = 128;\n    const ctx = c.getContext('2d');\n    ctx.fillStyle = '#0c0d10';\n    ctx.fillRect(0, 0, 128, 128);\n    for (let y = 0; y < 8; y++) {\n      for (let x = 0; x < 8; x++) {\n        const gx = x * 16 + 2, gy = y * 16 + 2;\n        const g = ctx.createLinearGradient(gx, gy, gx + 12, gy + 12);\n        g.addColorStop(0, '#4f545c');\n        g.addColorStop(0.45, '#2b2e33');\n        g.addColorStop(1, '#101215');\n        ctx.fillStyle = g;\n        ctx.fillRect(gx, gy, 12, 12);\n      }\n    }\n    return makeTexture(c, false);\n  })();\n\n  const smokeTex = (() => {\n    const c = document.createElement('canvas'); c.width = 128; c.height = 128;\n    const ctx = c.getContext('2d');\n    const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);\n    g.addColorStop(0.0, 'rgba(225, 214, 200, 0.45)');\n    g.addColorStop(0.45, 'rgba(188, 182, 176, 0.18)');\n    g.addColorStop(1.0, 'rgba(140, 140, 140, 0.0)');\n    ctx.fillStyle = g;\n    ctx.fillRect(0, 0, 128, 128);\n    return makeTexture(c, true);\n  })();\n\n  // ---- High-Detail Glock 19 Gen 4 & 9x19mm Geometry (meters, exact real-world specs) ----\n  function buildSlide() {\n    const mb = createMeshBuilder();\n    const hl = 0.087, hw = 0.01275, h = 0.0225, ch = 0.0018;\n    function addChamferedBar(y0, y1, z0, z1, hTop, doL, doR) {\n      const lc = doL ? ch : 0, rc = doR ? ch : 0;\n      const prof = [[z0, 0], [z1, 0], [z1, hTop - rc], [z1 - rc, hTop], [z0 + lc, hTop], [z0, hTop - lc]];\n      const rA = prof.map(([z, yy]) => B(z, y0, yy));\n      const rB = prof.map(([z, yy]) => B(z, y1, yy));\n      for (let i = 0; i < prof.length; i++) {\n        const j = (i + 1) % prof.length;\n        mb.pushQuad(rA[i], rB[i], rB[j], rA[j]);\n      }\n      mb.pushQuad(rA[0], rA[1], rA[2], rA[5]);\n      mb.pushQuad(rA[2], rA[3], rA[4], rA[5]);\n      mb.pushQuad(rB[5], rB[2], rB[1], rB[0]);\n      mb.pushQuad(rB[5], rB[4], rB[3], rB[2]);\n    }\n    addChamferedBar(-hl, -0.022, -hw, hw, h, true, true);\n    addChamferedBar(-0.022, 0.008, -hw, 0.0020, h, true, false);\n    addChamferedBar(-0.022, 0.008, 0.0020, hw, 0.0105, false, false);\n    addChamferedBar(0.008, hl, -hw, hw, h, true, true);\n    return mb.upload();\n  }\n\n  function buildSlideSerrations() {\n    const mb = createMeshBuilder();\n    const hw = 0.01275;\n    for (let s = -1; s <= 1; s += 2) {\n      for (let i = 0; i < 7; i++) {\n        const yc = -0.0780 + i * 0.00315;\n        const z0 = s > 0 ? hw - 0.0001 : -hw - 0.00045;\n        const z1 = s > 0 ? hw + 0.00045 : -hw + 0.0001;\n        mb.addBox(yc - 0.00072, yc + 0.00072, 0.0014, 0.0196, z0, z1);\n      }\n    }\n    return mb.upload();\n  }\n\n  function buildDecalQuad(y0, y1, z0, z1, x) {\n    const mb = createMeshBuilder();\n    mb.pushQuad(B(x, y0, z0), B(x, y1, z0), B(x, y1, z1), B(x, y0, z1), [0,0], [1,0], [1,1], [0,1]);\n    return mb.upload();\n  }\n\n  function buildHeadstampDisc(yBase, r) {\n    const mb = createMeshBuilder();\n    const segs = 32;\n    for (let i = 0; i < segs; i++) {\n      const a0 = (i / segs) * Math.PI * 2;\n      const a1 = ((i + 1) / segs) * Math.PI * 2;\n      const c = B(0, yBase, 0);\n      const p0 = B(Math.cos(a0) * r, yBase, Math.sin(a0) * r);\n      const p1 = B(Math.cos(a1) * r, yBase, Math.sin(a1) * r);\n      const u0 = 0.5 + Math.cos(a0) * 0.48;\n      const v0 = 0.5 + Math.sin(a0) * 0.48;\n      const u1 = 0.5 + Math.cos(a1) * 0.48;\n      const v1 = 0.5 + Math.sin(a1) * 0.48;\n      mb.pushTri(c, p0, p1, [0.5, 0.5], [u0, v0], [u1, v1]);\n    }\n    return mb.upload();\n  }\n\n  function buildFrameRail() {\n    const mb = createMeshBuilder();\n    const hw = 0.0140, yr = -0.087, yf = 0.083, h = -0.014;\n    mb.addBox(yr, 0.058, h, 0, -hw, hw);\n    mb.addBox(0.058, 0.064, h + 0.0024, 0, -hw, hw);\n    mb.addBox(0.064, yf, h, 0, -hw, hw);\n    return mb.upload();\n  }\n\n  function buildGrip() {\n    const mb = createMeshBuilder();\n    const zTop = -0.014, zBot = -0.105, drop = zTop - zBot;\n    const yShift = -drop * Math.tan(22 * Math.PI / 180);\n    const stations = [\n      [0.000, -0.0068,  0.0010, 0.94],\n      [0.025, -0.0060,  0.0006, 0.96],\n      [0.075, -0.0040, -0.0014, 0.97],\n      [0.140, -0.0016, -0.0020, 0.98],\n      [0.240, -0.0008,  0.0018, 1.00],\n      [0.360, -0.0022, -0.0024, 1.00],\n      [0.480, -0.0034,  0.0021, 1.00],\n      [0.600, -0.0038, -0.0024, 0.99],\n      [0.720, -0.0034,  0.0019, 0.98],\n      [0.830, -0.0022,  0.0004, 0.97],\n      [0.910, -0.0005, -0.0004, 0.96],\n      [0.968,  0.0012, -0.0008, 0.95],\n      [1.000,  0.0016, -0.0010, 0.94],\n    ];\n    const rings = [], centers = [];\n    stations.forEach(([t, dyb, dyf, ws]) => {\n      const z = zTop - t * drop;\n      const yc = -0.055 + t * yShift;\n      const depth = 0.054 + t * (0.048 - 0.054);\n      const yr = yc - depth / 2 + dyb, yf = yc + depth / 2 + dyf;\n      const hw = 0.015 * ws, rb = 0.007, rf = 0.006;\n      const half = [\n        [0, yr], [hw*0.52, yr+rb*0.08], [hw*0.86, yr+rb*0.44], [hw*0.99, yr+rb+0.002],\n        [hw, yf-rf-0.002], [hw*0.84, yf-rf*0.42], [hw*0.48, yf-rf*0.08], [0, yf]\n      ];\n      const full = [...half];\n      for (let i = half.length - 2; i >= 1; i--) full.push([-half[i][0], half[i][1]]);\n      rings.push(full.map(([x, y]) => B(x, y, z)));\n      centers.push(B(0, 0.5 * (yr + yf), z));\n    });\n    const smoothN = rings.map((r, ri) => r.map(p => norm(sub(p, centers[ri]))));\n    for (let r = 0; r < rings.length - 1; r++) {\n      const A = rings[r], C = rings[r+1], n = A.length;\n      for (let i = 0; i < n; i++) {\n        const j = (i + 1) % n;\n        mb.pushQuad(C[i], C[j], A[j], A[i], [0,0],[1,0],[1,1],[0,1], [\n          smoothN[r+1][i], smoothN[r+1][j], smoothN[r][j], smoothN[r][i]\n        ]);\n      }\n    }\n    const tc = centers[0], bc = centers[centers.length - 1];\n    for (let i = 0; i < rings[0].length; i++) {\n      const j = (i + 1) % rings[0].length;\n      mb.pushTri(tc, rings[0][i], rings[0][j]);\n      mb.pushTri(bc, rings[rings.length - 1][j], rings[rings.length - 1][i]);\n    }\n    return mb.upload();\n  }\n\n  function buildGripStipplePanel() {\n    const mb = createMeshBuilder();\n    const zTop = -0.014, drop = 0.091, yShift = -drop * Math.tan(22 * Math.PI / 180);\n    for (let side = -1; side <= 1; side += 2) {\n      const x0 = side * 0.01512;\n      const tA = 0.25, tB = 0.85;\n      const zA = zTop - tA * drop, zB = zTop - tB * drop;\n      const ycA = -0.055 + tA * yShift, ycB = -0.055 + tB * yShift;\n      const p0 = B(x0, ycB - 0.0152, zB), p1 = B(x0, ycB + 0.0152, zB);\n      const p2 = B(x0, ycA + 0.0162, zA), p3 = B(x0, ycA - 0.0162, zA);\n      if (side > 0) mb.pushQuad(p0, p1, p2, p3, [0,0], [2.2,0], [2.2,4.4], [0,4.4]);\n      else mb.pushQuad(p1, p0, p3, p2, [0,0], [2.2,0], [2.2,4.4], [0,4.4]);\n    }\n    return mb.upload();\n  }\n\n  function buildTriggerGuard() {\n    const mb = createMeshBuilder();\n    const hw = 0.0068, y0 = -0.032, y1 = 0.022, z0 = -0.048, z1 = -0.015, t = 0.0065;\n    mb.addBox(y0, y1, z1 - t, z1, -hw, hw);\n    mb.addBox(y0, y1, z0, z0 + t, -hw, hw);\n    mb.addBox(y0, y0 + t, z0 + t, z1 - t, -hw, hw);\n    mb.addBox(y1 - t, y1, z0 + t, z1 - t, -hw, hw);\n    for (let i = 0; i < 7; i++) {\n      const zc = -0.0424 + i * 0.0028;\n      mb.addBox(y1 - 0.0001, y1 + 0.00048, zc - 0.00055, zc + 0.00055, -hw + 0.0003, hw - 0.0003);\n    }\n    return mb.upload();\n  }\n\n  function buildBarrel() {\n    const mb = createMeshBuilder();\n    const segs = 32, rOut = 0.0070, rCham = 0.0077, rIn = 0.0045;\n    const yRear = -0.015, yFront = 0.087, zc = 0.0125;\n    const stations = [[yRear, rCham], [yRear + 0.024, rCham], [yRear + 0.027, rOut], [yFront - 0.001, rOut], [yFront, rOut - 0.00045]];\n    const ring = (y, r) => Array.from({ length: segs }, (_, i) => {\n      const a = (i / segs) * Math.PI * 2;\n      return { p: B(Math.cos(a) * r, y, zc + Math.sin(a) * r), n: B(Math.cos(a), 0, Math.sin(a)) };\n    });\n    const outRings = stations.map(([y, r]) => ring(y, r));\n    for (let s = 0; s < outRings.length - 1; s++) {\n      for (let i = 0; i < segs; i++) {\n        const j = (i + 1) % segs;\n        mb.pushQuad(outRings[s][j].p, outRings[s][i].p, outRings[s+1][i].p, outRings[s+1][j].p,\n          [0,0],[1,0],[1,1],[0,1], [outRings[s][j].n, outRings[s][i].n, outRings[s+1][i].n, outRings[s+1][j].n]);\n      }\n    }\n    const mOut = outRings[outRings.length - 1];\n    const mIn = ring(yFront, rIn);\n    const bDeep = ring(yFront - 0.044, rIn);\n    for (let i = 0; i < segs; i++) {\n      const j = (i + 1) % segs;\n      mb.pushQuad(mOut[i].p, mOut[j].p, mIn[j].p, mIn[i].p);\n      const nI = mIn[i].n.map(v => -v), nJ = mIn[j].n.map(v => -v);\n      mb.pushQuad(mIn[i].p, mIn[j].p, bDeep[j].p, bDeep[i].p, [0,0],[1,0],[1,1],[0,1], [nI, nJ, nJ, nI]);\n    }\n    const rc = B(0, yRear, zc), bc = B(0, yFront - 0.044, zc);\n    for (let i = 0; i < segs; i++) {\n      const j = (i + 1) % segs;\n      mb.pushTri(rc, outRings[0][i].p, outRings[0][j].p);\n      mb.pushTri(bc, bDeep[j].p, bDeep[i].p);\n    }\n    return mb.upload();\n  }\n\n  function buildRifling() {\n    const mb = createMeshBuilder();\n    const lands = 6, steps = 18, y0 = 0.043, len = 0.0425, twist = 68 * Math.PI / 180;\n    const rOut = 0.00452, rIn = 0.00418, zc = 0.0125;\n    for (let l = 0; l < lands; l++) {\n      const a0 = (l / lands) * Math.PI * 2 + 0.4;\n      for (let s = 0; s < steps; s++) {\n        const t0 = s / steps, t1 = (s + 1) / steps;\n        const ya = y0 + t0 * len, yb = y0 + t1 * len;\n        const aa = a0 + t0 * twist, ab = a0 + t1 * twist;\n        const w = 0.09;\n        const p0 = B(Math.cos(aa - w) * rIn, ya, zc + Math.sin(aa - w) * rIn);\n        const p1 = B(Math.cos(aa + w) * rIn, ya, zc + Math.sin(aa + w) * rIn);\n        const p2 = B(Math.cos(ab + w) * rIn, yb, zc + Math.sin(ab + w) * rIn);\n        const p3 = B(Math.cos(ab - w) * rIn, yb, zc + Math.sin(ab - w) * rIn);\n        mb.pushQuad(p0, p3, p2, p1);\n        const o1 = B(Math.cos(aa + w * 1.3) * rOut, ya, zc + Math.sin(aa + w * 1.3) * rOut);\n        const o2 = B(Math.cos(ab + w * 1.3) * rOut, yb, zc + Math.sin(ab + w * 1.3) * rOut);\n        mb.pushQuad(p1, p2, o2, o1);\n      }\n    }\n    return mb.upload();\n  }\n\n  function buildFrontSight() {\n    const mb = createMeshBuilder();\n    const z0 = 0.0225, z1 = 0.0269;\n    const bR = [B(-0.0023,0.0758,z0), B(0.0023,0.0758,z0), B(0.0023,0.0835,z0), B(-0.0023,0.0835,z0)];\n    const tR = [B(-0.0018,0.0762,z1), B(0.0018,0.0762,z1), B(0.0018,0.0812,z1), B(-0.0018,0.0812,z1)];\n    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; mb.pushQuad(bR[i], bR[j], tR[j], tR[i]); }\n    mb.pushQuad(tR[0], tR[1], tR[2], tR[3]);\n    mb.pushQuad(bR[3], bR[2], bR[1], bR[0]);\n    return mb.upload();\n  }\n\n  function buildRearSight() {\n    const mb = createMeshBuilder();\n    const z0 = 0.0225;\n    mb.addBox(-0.0835, -0.0705, z0, z0 + 0.0019, -0.0096, 0.0096);\n    for (const s of [-1, 1]) {\n      const xa = s > 0 ? 0.0020 : -0.0090, xb = s > 0 ? 0.0090 : -0.0020;\n      const bR = [B(xa,-0.0835,z0+0.0019), B(xb,-0.0835,z0+0.0019), B(xb,-0.0705,z0+0.0019), B(xa,-0.0705,z0+0.0019)];\n      const tR = [B(xa,-0.0835,z0+0.0050), B(xb*0.95,-0.0835,z0+0.0050), B(xb*0.95,-0.0732,z0+0.0050), B(xa,-0.0732,z0+0.0050)];\n      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; mb.pushQuad(bR[i], bR[j], tR[j], tR[i]); }\n      mb.pushQuad(tR[0], tR[1], tR[2], tR[3]);\n    }\n    return mb.upload();\n  }\n\n  function buildTrigger() {\n    const mb = createMeshBuilder();\n    const pts = [[-0.020,-0.014,-0.0195],[-0.018,-0.011,-0.0235],[-0.015,-0.0075,-0.0285],[-0.0138,-0.0066,-0.033],[-0.0155,-0.0084,-0.0398]];\n    for (let i = 0; i < pts.length - 1; i++) {\n      const [yb0, yf0, z0] = pts[i], [yb1, yf1, z1] = pts[i+1];\n      mb.addBox(Math.min(yb0, yb1), Math.max(yf0, yf1), z1, z0, -0.00385, 0.00385);\n    }\n    return mb.upload();\n  }\n\n  function buildTriggerSafety() {\n    const mb = createMeshBuilder();\n    mb.addBox(-0.0086, -0.0042, -0.0372, -0.0235, -0.0010, 0.0010);\n    return mb.upload();\n  }\n\n  function buildTakedown() {\n    const mb = createMeshBuilder();\n    for (const s of [-1, 1]) {\n      const z0 = s > 0 ? 0.0135 : -0.0158, z1 = s > 0 ? 0.0158 : -0.0135;\n      mb.addBox(0.0055, 0.0145, -0.0078, -0.0036, z0, z1);\n      for (let k = 0; k < 3; k++) {\n        const y = 0.0066 + k * 0.0028;\n        mb.addBox(y, y + 0.0013, -0.0075, -0.0039, s > 0 ? z1 - 0.0001 : z0 - 0.00045, s > 0 ? z1 + 0.00045 : z0 + 0.0001);\n      }\n    }\n    return mb.upload();\n  }\n\n  function buildSlideStop() {\n    const mb = createMeshBuilder();\n    for (const s of [-1, 1]) {\n      const z0 = s > 0 ? 0.0135 : -0.0160, z1 = s > 0 ? 0.0160 : -0.0135;\n      mb.addBox(-0.014, -0.0025, -0.0068, -0.0040, z0, z1);\n      mb.addBox(-0.0255, -0.0138, -0.0065, -0.0018, z0, z1);\n      for (let k = 0; k < 3; k++) {\n        const y = -0.0242 + k * 0.0030;\n        mb.addBox(y, y + 0.0012, -0.0060, -0.0022, s > 0 ? z1 - 0.0001 : z0 - 0.00045, s > 0 ? z1 + 0.00045 : z0 + 0.0001);\n      }\n    }\n    return mb.upload();\n  }\n\n  function buildMagRelease() {\n    const mb = createMeshBuilder();\n    for (const s of [-1, 1]) {\n      const z0 = s > 0 ? 0.0142 : -0.0166, z1 = s > 0 ? 0.0166 : -0.0142;\n      mb.addBox(-0.0445, -0.0340, -0.0305, -0.0215, z0, z1);\n      for (let k = 0; k < 4; k++) {\n        const y = -0.0432 + k * 0.0022;\n        mb.addBox(y, y + 0.0010, -0.0295, -0.0225, s > 0 ? z1 - 0.0001 : z0 - 0.0005, s > 0 ? z1 + 0.0005 : z0 + 0.0001);\n      }\n    }\n    return mb.upload();\n  }\n\n  function buildMagFloorPlate() {\n    const mb = createMeshBuilder();\n    mb.addBox(-0.1142, -0.0672, -0.1122, -0.1052, -0.0142, 0.0142);\n    mb.addBox(-0.110, -0.072, -0.1052, -0.1005, -0.0114, 0.0114);\n    return mb.upload();\n  }\n\n  // Smooth SAAMI 9x19mm Parabellum cartridge centered at local (0,0,0), pointing +x (Blender +Y)\n  function buildBulletPart(part) {\n    const mb = createMeshBuilder();\n    const segs = 32, oal = 0.02969, hc = oal / 2;\n    const ring = (yRel, r, slopeY = 0) => Array.from({ length: segs }, (_, i) => {\n      const a = (i / segs) * Math.PI * 2;\n      return {\n        p: B(Math.cos(a) * r, yRel - hc, Math.sin(a) * r),\n        n: norm(B(Math.cos(a), slopeY, Math.sin(a))),\n      };\n    });\n    let prof = [];\n    if (part === 'case') {\n      prof = [\n        [0.00000, 0.00456, 0.0], [0.00038, 0.00498, 0.0], [0.00105, 0.00498, 0.0],\n        [0.00128, 0.00480, 0.0], [0.00142, 0.00402, 0.0], [0.00255, 0.00402, 0.0],\n        [0.00338, 0.00490, 0.0], [0.00358, 0.004965, 0.0], [0.01915, 0.004825, 0.0],\n        [0.01915, 0.00451, 0.0],\n      ];\n    } else if (part === 'head') {\n      prof = [[0.01915, 0.00451, 0.0], [0.02075, 0.00451, 0.0]];\n      const ogLen = oal - 0.02075;\n      for (let s = 1; s <= 9; s++) {\n        const u = s / 10;\n        const r = 0.00451 * Math.sqrt(Math.max(0.0, 1 - u * u));\n        const slope = (u / Math.sqrt(Math.max(0.02, 1 - u * u))) * (0.00451 / ogLen);\n        prof.push([0.02075 + u * ogLen, r, slope]);\n      }\n      prof.push([oal, 0.00006, 1.0]);\n    } else {\n      prof = [[0.00018, 0.00218, 0.0], [0.00040, 0.00220, 0.0]];\n    }\n    const rings = prof.map(([y, r, sl]) => ring(y, r, sl));\n    for (let s = 0; s < rings.length - 1; s++) {\n      for (let i = 0; i < segs; i++) {\n        const j = (i + 1) % segs;\n        const hardStep = Math.abs(prof[s+1][0] - prof[s][0]) < 0.00025 && Math.abs(prof[s+1][1] - prof[s][1]) > 0.0002;\n        if (hardStep) {\n          mb.pushQuad(rings[s][j].p, rings[s][i].p, rings[s+1][i].p, rings[s+1][j].p);\n        } else {\n          mb.pushQuad(rings[s][j].p, rings[s][i].p, rings[s+1][i].p, rings[s+1][j].p,\n            [0,0],[1,0],[1,1],[0,1], [rings[s][j].n, rings[s][i].n, rings[s+1][i].n, rings[s+1][j].n]);\n        }\n      }\n    }\n    if (part === 'case' || part === 'primer') {\n      const c0 = B(0, prof[0][0] - hc, 0);\n      for (let i = 0; i < segs; i++) { const j = (i + 1) % segs; mb.pushTri(c0, rings[0][i].p, rings[0][j].p); }\n    }\n    if (part === 'head') {\n      const c1 = B(0, oal - hc, 0);\n      const last = rings[rings.length - 1];\n      for (let i = 0; i < segs; i++) { const j = (i + 1) % segs; mb.pushTri(c1, last[j].p, last[i].p); }\n    }\n    return mb.upload();\n  }\n\n  function buildFloorPlane() {\n    const mb = createMeshBuilder();\n    const y = -0.1122;\n    mb.pushQuad([-0.90, y, -0.90], [0.90, y, -0.90], [0.90, y, 0.90], [-0.90, y, 0.90]);\n    return mb.upload();\n  }\n\n  function buildGridLines() {\n    const arr = [];\n    const y = -0.155;\n    for (let i = -10; i <= 10; i++) {\n      const c = i * 0.03;\n      arr.push(-0.30, y, c, 0.30, y, c);\n      arr.push(c, y, -0.30, c, y, 0.30);\n    }\n    const b = gl.createBuffer();\n    gl.bindBuffer(gl.ARRAY_BUFFER, b);\n    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(arr), gl.STATIC_DRAW);\n    return { buf: b, count: arr.length / 3 };\n  }\n\n  function buildSmokeCard() {\n    const mb = createMeshBuilder();\n    mb.pushQuad([-0.04, -0.025, 0], [0.04, -0.025, 0], [0.04, 0.025, 0], [-0.04, 0.025, 0], [0,0],[1,0],[1,1],[0,1]);\n    return mb.upload();\n  }\n\n  // Build final Glock 19 Gen 4 model buffers\n  const M = {\n    slide: buildSlide(),\n    serr: buildSlideSerrations(),\n    slideDecal: buildDecalQuad(0.016, 0.074, 0.0035, 0.0180, 0.01286),\n    hoodDecal: buildDecalQuad(-0.010, 0.005, 0.0110, 0.0165, 0.00786),\n    frame: buildFrameRail(),\n    grip: buildGrip(),\n    stipple: buildGripStipplePanel(),\n    guard: buildTriggerGuard(),\n    barrel: buildBarrel(),\n    rifling: buildRifling(),\n    frontSight: buildFrontSight(),\n    rearSight: buildRearSight(),\n    trigger: buildTrigger(),\n    safety: buildTriggerSafety(),\n    takedown: buildTakedown(),\n    slideStop: buildSlideStop(),\n    magRel: buildMagRelease(),\n    magPlate: buildMagFloorPlate(),\n    bCase: buildBulletPart('case'),\n    bHead: buildBulletPart('head'),\n    primer: buildBulletPart('primer'),\n    headstamp: buildHeadstampDisc(-0.014845 - 0.00004, 0.00490),\n    floor: buildFloorPlane(),\n    grid: buildGridLines(),\n    smoke: buildSmokeCard(),\n  };\n\n  // PBR Material Palette\n  const PAL = {\n    slide:  { color: [0.075, 0.080, 0.088], metal: 0.85, rough: 0.36, edge: 0.14 },\n    frame:  { color: [0.055, 0.058, 0.064], metal: 0.00, rough: 0.58, edge: 0.03 },\n    grip:   { color: [0.052, 0.054, 0.060], metal: 0.00, rough: 0.60, edge: 0.03 },\n    guard:  { color: [0.055, 0.058, 0.064], metal: 0.00, rough: 0.58, edge: 0.03 },\n    barrel: { color: [0.060, 0.064, 0.072], metal: 0.90, rough: 0.28, edge: 0.16 },\n    rifling:{ color: [0.22,  0.24,  0.28],  metal: 0.90, rough: 0.24, edge: 0.12 },\n    sight:  { color: [0.050, 0.054, 0.060], metal: 0.88, rough: 0.38, edge: 0.10 },\n    ctrl:   { color: [0.062, 0.066, 0.074], metal: 0.90, rough: 0.29, edge: 0.14 },\n    trig:   { color: [0.065, 0.068, 0.074], metal: 0.00, rough: 0.55, edge: 0.03 },\n    safe:   { color: [0.038, 0.040, 0.044], metal: 0.00, rough: 0.48, edge: 0.03 },\n    bCase:  { color: [0.88,  0.66,  0.26],  metal: 0.95, rough: 0.24, edge: 0.10 },\n    bHead:  { color: [0.88,  0.42,  0.22],  metal: 0.95, rough: 0.20, edge: 0.08 },\n    primer: { color: [0.78,  0.77,  0.74],  metal: 0.90, rough: 0.32, edge: 0.08 },\n  };\n\n  function drawMesh(mesh, modelMat, opts) {\n    gl.uniformMatrix4fv(loc.uModel, false, modelMat);\n    gl.uniform3fv(loc.uBaseColor, opts.color);\n    gl.uniform1f(loc.uMetal, opts.metal ?? 0.0);\n    gl.uniform1f(loc.uRough, opts.rough ?? 0.55);\n    gl.uniform1f(loc.uAlpha, opts.alpha ?? 1.0);\n    gl.uniform1f(loc.uEdgeHint, opts.edge ?? 0.0);\n    gl.uniform1f(loc.uUnlitDecal, opts.unlit ? 1.0 : 0.0);\n    gl.uniform1f(loc.uWireMode, 0.0);\n\n    if (opts.tex) {\n      gl.activeTexture(gl.TEXTURE0);\n      gl.bindTexture(gl.TEXTURE_2D, opts.tex);\n      gl.uniform1i(loc.uTex, 0);\n      gl.uniform1f(loc.uUseTex, 1.0);\n    } else {\n      gl.uniform1f(loc.uUseTex, 0.0);\n    }\n\n    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.pos);\n    gl.enableVertexAttribArray(loc.aPos);\n    gl.vertexAttribPointer(loc.aPos, 3, gl.FLOAT, false, 0, 0);\n\n    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.nor);\n    gl.enableVertexAttribArray(loc.aNor);\n    gl.vertexAttribPointer(loc.aNor, 3, gl.FLOAT, false, 0, 0);\n\n    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.uv);\n    gl.enableVertexAttribArray(loc.aUv);\n    gl.vertexAttribPointer(loc.aUv, 2, gl.FLOAT, false, 0, 0);\n\n    gl.drawArrays(gl.TRIANGLES, 0, mesh.count);\n\n    if (opts.wire && mesh.wireCount > 0) {\n      gl.uniform1f(loc.uWireMode, 1.0);\n      gl.uniform3fv(loc.uBaseColor, [0.42, 0.48, 0.56]);\n      gl.uniform1f(loc.uAlpha, 0.65);\n      gl.bindBuffer(gl.ARRAY_BUFFER, mesh.wire);\n      gl.vertexAttribPointer(loc.aPos, 3, gl.FLOAT, false, 0, 0);\n      gl.disableVertexAttribArray(loc.aNor);\n      gl.disableVertexAttribArray(loc.aUv);\n      gl.drawArrays(gl.LINES, 0, mesh.wireCount);\n    }\n  }\n\n  function resize() {\n    const dpr = Math.min(window.devicePixelRatio || 1, 2);\n    const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));\n    const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));\n    if (canvas.width !== w || canvas.height !== h) {\n      canvas.width = w;\n      canvas.height = h;\n    }\n    gl.viewport(0, 0, w, h);\n  }\n\n  function render(t) {\n    resize();\n    if (autoSpin && !dragging) yaw += 0.0042;\n\n    gl.clearColor(0.068, 0.074, 0.088, 1.0);\n    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);\n    gl.enable(gl.DEPTH_TEST);\n    gl.enable(gl.BLEND);\n    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);\n\n    const aspect = canvas.width / Math.max(1, canvas.height);\n    const fov = camMode === 'muzzle' ? 0.54 : 0.60;\n    const proj = mat4Perspective(fov, aspect, 0.005, 6.0);\n    const eye = [\n      target[0] + dist * Math.cos(pitch) * Math.sin(yaw),\n      target[1] + dist * Math.sin(pitch),\n      target[2] + dist * Math.cos(pitch) * Math.cos(yaw),\n    ];\n    const view = mat4LookAt(eye, target, [0, 1, 0]);\n\n    gl.uniformMatrix4fv(loc.uProj, false, proj);\n    gl.uniformMatrix4fv(loc.uView, false, view);\n    gl.uniform3fv(loc.uCamPos, eye);\n    gl.uniform3fv(loc.uFlashPos, B(0, 0.098, 0.0125));\n    gl.uniform1f(loc.uFlashStr, (showSmoke && explodeAmt < 0.25) ? (0.95 + 0.08 * Math.sin(t * 0.01)) : 0.0);\n\n    const e = explodeAmt;\n\n    // Seamless matte charcoal floor (assembled) or subtle grid (exploded)\n    if (e < 0.2) {\n      drawMesh(M.floor, mat4Identity(), { color: [0.045, 0.048, 0.055], metal: 0.0, rough: 0.85 });\n    } else {\n      gl.uniformMatrix4fv(loc.uModel, false, mat4Identity());\n      gl.uniform1f(loc.uWireMode, 1.0);\n      gl.uniform1f(loc.uAlpha, 0.45);\n      gl.uniform3fv(loc.uBaseColor, [0.36, 0.39, 0.44]);\n      gl.bindBuffer(gl.ARRAY_BUFFER, M.grid.buf);\n      gl.enableVertexAttribArray(loc.aPos);\n      gl.vertexAttribPointer(loc.aPos, 3, gl.FLOAT, false, 0, 0);\n      gl.disableVertexAttribArray(loc.aNor);\n      gl.disableVertexAttribArray(loc.aUv);\n      gl.drawArrays(gl.LINES, 0, M.grid.count);\n    }\n\n    // Component transforms (0 = assembled, 1 = exploded)\n    const mSlide  = mat4TRS(B(0, 0, 0.024 * e));\n    const mBarrel = mat4TRS(B(0, 0.002 + 0.016 * e, 0.024 * e));\n    const mFrame  = mat4TRS(B(0, 0, 0.002 * e));\n    const mGrip   = mat4TRS(B(0, -0.014 * e, -0.018 * e));\n    const mGuard  = mat4TRS(B(0,  0.010 * e, -0.022 * e));\n    const mSight  = mat4TRS(B(0, 0, 0.033 * e));\n    const mPlate  = mat4TRS(B(0, -0.014 * e, -0.030 * e));\n    const ctrlScale = [1, 1, 1 + 0.14 * e];\n\n    drawMesh(M.slide, mSlide, { ...PAL.slide, wire: showWire });\n    drawMesh(M.serr, mSlide, { color: [0.014, 0.015, 0.018], metal: 0.75, rough: 0.55 });\n    drawMesh(M.slideDecal, mSlide, { color: [1,1,1], tex: slideTex, alpha: 0.94, unlit: true });\n\n    drawMesh(M.barrel, mBarrel, { ...PAL.barrel, wire: showWire });\n    drawMesh(M.hoodDecal, mBarrel, { color: [1,1,1], tex: hoodTex, alpha: 0.92, unlit: true });\n    drawMesh(M.rifling, mBarrel, { ...PAL.rifling, wire: showWire });\n\n    drawMesh(M.frame, mFrame, { ...PAL.frame, wire: showWire });\n    drawMesh(M.grip, mGrip, { ...PAL.grip, wire: showWire });\n    drawMesh(M.stipple, mGrip, { color: [0.05,0.052,0.058], metal: 0.0, rough: 0.68, tex: stippleTex, alpha: 0.95 });\n    drawMesh(M.guard, mGuard, { ...PAL.guard, wire: showWire });\n\n    drawMesh(M.frontSight, mSight, { ...PAL.sight, wire: showWire });\n    drawMesh(M.rearSight, mSight, { ...PAL.sight, wire: showWire });\n    drawMesh(M.trigger, mGuard, { ...PAL.trig, wire: showWire });\n    drawMesh(M.safety, mGuard, { ...PAL.safe, wire: showWire });\n    drawMesh(M.takedown, mat4TRS(B(0, 0, 0.002 * e), 0, 0, 0, ctrlScale), { ...PAL.ctrl, wire: showWire });\n    drawMesh(M.slideStop, mat4TRS(B(0, 0, 0.002 * e), 0, 0, 0, ctrlScale), { ...PAL.ctrl, wire: showWire });\n    drawMesh(M.magRel, mat4TRS(B(0, -0.014 * e, -0.018 * e), 0, 0, 0, ctrlScale), { ...PAL.ctrl, wire: showWire });\n    drawMesh(M.magPlate, mPlate, { ...PAL.sight, wire: showWire });\n\n    // Exiting mid-air 9x19mm cartridge (gentle gyro spin)\n    const bY = 0.1258 + 0.044 * e;\n    const bZ = 0.0125 + 0.024 * e;\n    const spin = e < 0.2 ? (t * 0.0022) : 0.0;\n    const mBullet = mat4TRS(B(0, bY, bZ), spin, 0.012 * (1 - e), -0.010 * (1 - e));\n    drawMesh(M.bCase, mBullet, { ...PAL.bCase, wire: showWire });\n    drawMesh(M.bHead, mBullet, { ...PAL.bHead, wire: showWire });\n    drawMesh(M.primer, mBullet, { ...PAL.primer, wire: showWire });\n    drawMesh(M.headstamp, mBullet, { color: [1,1,1], tex: headstampTex, alpha: 0.90, unlit: true });\n\n    // Spare upright 9x19mm bullet on floor beside grip\n    if (e < 0.2) {\n      const mSpare = mat4TRS(B(0.044, -0.056, -0.1122 + 0.014845), 0, -0.5, Math.PI / 2);\n      drawMesh(M.bCase, mSpare, { ...PAL.bCase, wire: showWire });\n      drawMesh(M.bHead, mSpare, { ...PAL.bHead, wire: showWire });\n      drawMesh(M.primer, mSpare, { ...PAL.primer, wire: showWire });\n    }\n\n    // Subtle wispy muzzle smoke puff\n    if (showSmoke && e < 0.2) {\n      gl.depthMask(false);\n      for (let i = 0; i < 4; i++) {\n        const sx = 0.103 + i * 0.015;\n        const sc = 0.72 + i * 0.26;\n        const drift = Math.sin(t * 0.001 + i) * 0.002;\n        const mS = mat4TRS([sx, 0.0125 + i * 0.002 + drift, (i - 1.5) * 0.002], 0, yaw, 0, [sc, sc, 1]);\n        drawMesh(M.smoke, mS, { color: [1,1,1], tex: smokeTex, alpha: 0.30 - i * 0.04, unlit: true });\n      }\n      gl.depthMask(true);\n    }\n\n    requestAnimationFrame(render);\n  }\n\n  // ---- Pure Client-Side Wavefront .OBJ Exporter (Blender/Unity/Unreal ready, meters scale) ----\n  function exportAsOBJ() {\n    const parts = [\n      ['Slide', M.slide, mat4Identity()],\n      ['Slide_Serrations', M.serr, mat4Identity()],\n      ['Barrel', M.barrel, mat4TRS(B(0, 0.002, 0))],\n      ['Barrel_Rifling', M.rifling, mat4TRS(B(0, 0.002, 0))],\n      ['Frame_Rail', M.frame, mat4Identity()],\n      ['Grip', M.grip, mat4Identity()],\n      ['Trigger_Guard', M.guard, mat4Identity()],\n      ['Front_Sight', M.frontSight, mat4Identity()],\n      ['Rear_Sight', M.rearSight, mat4Identity()],\n      ['Trigger', M.trigger, mat4Identity()],\n      ['Trigger_Safety', M.safety, mat4Identity()],\n      ['Takedown_Lever', M.takedown, mat4Identity()],\n      ['Slide_Stop_Lever', M.slideStop, mat4Identity()],\n      ['Mag_Release', M.magRel, mat4Identity()],\n      ['Mag_Floor_Plate', M.magPlate, mat4Identity()],\n      ['Bullet_9mm_Exit_Case', M.bCase, mat4TRS(B(0, 0.1258, 0.0125), 0.38, 0.012, -0.010)],\n      ['Bullet_9mm_Exit_FMJ', M.bHead, mat4TRS(B(0, 0.1258, 0.0125), 0.38, 0.012, -0.010)],\n      ['Bullet_9mm_Exit_Primer', M.primer, mat4TRS(B(0, 0.1258, 0.0125), 0.38, 0.012, -0.010)],\n      ['Bullet_9mm_Spare_Case', M.bCase, mat4TRS(B(0.044, -0.056, -0.1122 + 0.014845), 0, -0.5, Math.PI / 2)],\n      ['Bullet_9mm_Spare_FMJ', M.bHead, mat4TRS(B(0.044, -0.056, -0.1122 + 0.014845), 0, -0.5, Math.PI / 2)],\n      ['Bullet_9mm_Spare_Primer', M.primer, mat4TRS(B(0.044, -0.056, -0.1122 + 0.014845), 0, -0.5, Math.PI / 2)],\n    ];\n\n    const lines = ['# Glock 19 Gen 4 & 9x19mm Parabellum \u2014 Exported OBJ (units: meters, Y-up)'];\n    let vOffset = 1;\n    for (const [name, mesh, mat] of parts) {\n      lines.push(`\\no ${name}`);\n      const p = mesh.rawPos, n = mesh.rawNor;\n      for (let i = 0; i < p.length; i += 3) {\n        const tp = transformPoint(mat, [p[i], p[i+1], p[i+2]]);\n        lines.push(`v ${tp[0].toFixed(6)} ${tp[1].toFixed(6)} ${tp[2].toFixed(6)}`);\n      }\n      for (let i = 0; i < n.length; i += 3) {\n        const tn = transformNormal(mat, [n[i], n[i+1], n[i+2]]);\n        lines.push(`vn ${tn[0].toFixed(5)} ${tn[1].toFixed(5)} ${tn[2].toFixed(5)}`);\n      }\n      const triCount = mesh.count / 3;\n      for (let t = 0; t < triCount; t++) {\n        const a = vOffset + t * 3, b = a + 1, c = a + 2;\n        lines.push(`f ${a}//${a} ${b}//${b} ${c}//${c}`);\n      }\n      vOffset += mesh.count;\n    }\n\n    const blob = new Blob([lines.join('\\n') + '\\n'], { type: 'text/plain;charset=utf-8' });\n    const url = URL.createObjectURL(blob);\n    const a = document.createElement('a');\n    a.href = url;\n    a.download = 'glock_19_gen4.obj';\n    document.body.appendChild(a);\n    a.click();\n    document.body.removeChild(a);\n    setTimeout(() => URL.revokeObjectURL(url), 1000);\n  }\n\n  // ---- UI Wiring ----\n  function syncUI() {\n    camBtn.textContent = camMode === 'hero' ? 'Muzzle View' : 'Hero View';\n    camBtn.classList.toggle('active', camMode === 'muzzle');\n    smokeBtn.classList.toggle('active', showSmoke);\n    wireBtn.classList.toggle('active', showWire);\n    spinBtn.classList.toggle('active', autoSpin);\n  }\n\n  function resetHero() {\n    camMode = 'hero';\n    yaw = HERO_CAM.yaw; pitch = HERO_CAM.pitch; dist = HERO_CAM.dist;\n    target = [...HERO_CAM.target];\n    explodeAmt = 0.0;\n    explodeInput.value = '0';\n    syncUI();\n  }\n\n  explodeInput.addEventListener('input', () => { explodeAmt = Number(explodeInput.value) / 100; });\n  smokeBtn.addEventListener('click', () => { showSmoke = !showSmoke; syncUI(); });\n  wireBtn.addEventListener('click', () => { showWire = !showWire; syncUI(); });\n  spinBtn.addEventListener('click', () => { autoSpin = !autoSpin; syncUI(); });\n  resetBtn.addEventListener('click', resetHero);\n  camBtn.addEventListener('click', () => {\n    if (camMode === 'hero') {\n      camMode = 'muzzle';\n      autoSpin = false;\n      yaw = MUZZLE_CAM.yaw; pitch = MUZZLE_CAM.pitch; dist = MUZZLE_CAM.dist;\n      target = [MUZZLE_CAM.target[0], MUZZLE_CAM.target[1] + 0.024 * explodeAmt, MUZZLE_CAM.target[2]];\n    } else {\n      camMode = 'hero';\n      yaw = HERO_CAM.yaw; pitch = HERO_CAM.pitch; dist = HERO_CAM.dist;\n      target = [...HERO_CAM.target];\n    }\n    syncUI();\n  });\n  exportBtn.addEventListener('click', exportAsOBJ);\n\n  // Pointer Orbit & Zoom\n  canvas.addEventListener('pointerdown', (e) => {\n    dragging = true;\n    autoSpin = false;\n    lastX = e.clientX;\n    lastY = e.clientY;\n    canvas.setPointerCapture(e.pointerId);\n    syncUI();\n  });\n  canvas.addEventListener('pointermove', (e) => {\n    if (!dragging) return;\n    yaw -= (e.clientX - lastX) * 0.008;\n    pitch = Math.max(-1.25, Math.min(1.25, pitch + (e.clientY - lastY) * 0.008));\n    lastX = e.clientX;\n    lastY = e.clientY;\n  });\n  const endDrag = () => { dragging = false; };\n  canvas.addEventListener('pointerup', endDrag);\n  canvas.addEventListener('pointercancel', endDrag);\n  canvas.addEventListener('dblclick', resetHero);\n  canvas.addEventListener('wheel', (e) => {\n    e.preventDefault();\n    dist = Math.max(0.08, Math.min(1.15, dist * (1 + e.deltaY * 0.001)));\n  }, { passive: false });\n\n  syncUI();\n  requestAnimationFrame(render);\n})();\n</script>\n</body>\n</html>\n";


const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,damp=(a,b,l,dt)=>lerp(a,b,1-Math.exp(-l*dt)),rand=(a,b)=>a+Math.random()*(b-a),randInt=(a,b)=>Math.floor(rand(a,b+1));
function boxMesh(w,h,d,mat,c=true,r=true){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.castShadow=c;m.receiveShadow=r;return m;}
function cylMesh(rt,rb,h,seg,mat,c=true,r=true){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),mat);m.castShadow=c;m.receiveShadow=r;return m;}
function seededRand(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
class TextureFactory{
  constructor(aniso=8){this.aniso=Math.min(8,aniso||4);this.grass=this._grass();this.asphalt=this._asph(false);this.asphaltCross=this._asph(true);this.concrete=this._conc();this.glass=this._glass();this.metalCrate=this._metal();this.woodCrate=this._wood(true);this.woodPlank=this._wood(false);this.padGlow=this._pad();this.hazard=this._haz();}
  _fin(cv,rx=1,ry=1){const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=this.aniso;t.encoding=THREE.sRGBEncoding;return t;}
  _cv(s=512){const c=document.createElement('canvas');c.width=c.height=s;return[c,c.getContext('2d')];}
  _grass(){const[c,g]=this._cv(),r=seededRand(11);g.fillStyle='#536038';g.fillRect(0,0,512,512);for(let i=0;i<220;i++){const x=r()*512,y=r()*512,rd=14+r()*46,gr=g.createRadialGradient(x,y,2,x,y,rd),cl=r()<0.35?'rgba(116,98,64,':'rgba(72,88,46,';gr.addColorStop(0,cl+'0.26)');gr.addColorStop(1,cl+'0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,rd,0,6.28);g.fill();}for(let i=0;i<3200;i++){const x=r()*512,y=r()*512;g.strokeStyle=r()<0.5?'rgba(82,102,48,0.5)':'rgba(112,108,58,0.45)';g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-0.5)*6,y-5-r()*7);g.stroke();}return this._fin(c,54,54);}
  _asph(cr){const[c,g]=this._cv(),r=seededRand(cr?23:22);g.fillStyle='#2d3134';g.fillRect(0,0,512,512);for(let i=0;i<6000;i++){const v=32+Math.floor(r()*32);g.fillStyle=`rgba(${v},${v+2},${v+4},0.45)`;g.fillRect(r()*512,r()*512,2,2);}if(cr){g.fillStyle='rgba(226,222,208,0.72)';for(let i=0;i<6;i++){const o=76+i*64;g.fillRect(o,14,34,52);g.fillRect(o,446,34,52);g.fillRect(14,o,52,34);g.fillRect(446,o,52,34);}}else{g.fillStyle='rgba(222,218,202,0.68)';g.fillRect(26,0,12,512);g.fillRect(474,0,12,512);g.fillStyle='rgba(218,176,68,0.85)';for(let y=18;y<512;y+=116)g.fillRect(249,y,14,68);}return this._fin(c,1,1);}
  _conc(){const[c,g]=this._cv(),r=seededRand(33);g.fillStyle='#8b897f';g.fillRect(0,0,512,512);for(let i=0;i<150;i++){const v=112+Math.floor(r()*42);g.fillStyle=`rgba(${v},${v-2},${v-6},0.16)`;g.beginPath();g.arc(r()*512,r()*512,18+r()*55,0,6.28);g.fill();}g.strokeStyle='rgba(54,52,48,0.55)';g.lineWidth=3;for(let x=0;x<=512;x+=128){g.beginPath();g.moveTo(x,0);g.lineTo(x,512);g.stroke();}for(let y=0;y<=512;y+=256){g.beginPath();g.moveTo(0,y);g.lineTo(512,y);g.stroke();}g.fillStyle='rgba(84,96,64,0.45)';g.fillRect(0,444,512,18);return this._fin(c,1,1);}
  _glass(){const[c,g]=this._cv();const gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#5d7e99');gr.addColorStop(1,'#1e2c38');g.fillStyle=gr;g.fillRect(0,0,512,512);g.fillStyle='rgba(255,244,218,0.14)';g.beginPath();g.moveTo(40,0);g.lineTo(175,0);g.lineTo(50,512);g.lineTo(-20,512);g.closePath();g.fill();g.strokeStyle='#20262b';g.lineWidth=20;g.strokeRect(10,10,492,492);g.beginPath();g.moveTo(256,0);g.lineTo(256,512);g.moveTo(0,256);g.lineTo(512,256);g.stroke();return this._fin(c,1,1);}
  _metal(){const[c,g]=this._cv();g.fillStyle='#475145';g.fillRect(0,0,512,512);for(let y=44;y<468;y+=52){g.fillStyle='rgba(255,255,255,0.08)';g.fillRect(36,y,440,12);g.fillStyle='rgba(0,0,0,0.22)';g.fillRect(36,y+12,440,10);}g.strokeStyle='#2d332d';g.lineWidth=34;g.strokeRect(17,17,478,478);g.fillStyle='rgba(218,176,68,0.85)';g.fillRect(36,224,440,38);g.fillStyle='#1c201b';g.font='bold 26px sans-serif';g.textAlign='center';g.fillText('SUPPLY • APEX-0',256,252);return this._fin(c,1,1);}
  _wood(fr){const[c,g]=this._cv(),r=seededRand(fr?55:56);g.fillStyle='#7c5938';g.fillRect(0,0,512,512);for(let py=0;py<6;py++){const y=py*86;g.fillStyle=`rgb(${112+Math.floor(r()*22)},${80+Math.floor(r()*16)},${50+Math.floor(r()*12)})`;g.fillRect(0,y,512,83);g.fillStyle='rgba(28,18,10,0.6)';g.fillRect(0,y+83,512,3);}if(fr){g.strokeStyle='#5a3d24';g.lineWidth=42;g.strokeRect(21,21,470,470);g.lineWidth=32;g.beginPath();g.moveTo(42,42);g.lineTo(470,470);g.stroke();}return this._fin(c,1,1);}
  _pad(){const[c,g]=this._cv();g.fillStyle='#1f2830';g.fillRect(0,0,512,512);const gr=g.createRadialGradient(256,256,12,256,256,238);gr.addColorStop(0,'#7dd3fc');gr.addColorStop(0.3,'#0ea5e9');gr.addColorStop(0.6,'rgba(14,165,233,0.18)');gr.addColorStop(1,'#1e2730');g.fillStyle=gr;g.beginPath();g.arc(256,256,246,0,6.28);g.fill();g.strokeStyle='#bae6fd';g.lineWidth=10;g.beginPath();g.arc(256,256,170,0,6.28);g.stroke();return this._fin(c,1,1);}
  _haz(){const[c,g]=this._cv(256);g.fillStyle='#c9a233';g.fillRect(0,0,256,256);g.fillStyle='#232628';for(let x=-256;x<512;x+=64){g.beginPath();g.moveTo(x,0);g.lineTo(x+32,0);g.lineTo(x-96,256);g.lineTo(x-128,256);g.closePath();g.fill();}return this._fin(c,2,1);}
}
class AudioFX{
  constructor(){this.ctx=null;this.nb=null;this.comp=null;this.master=null;this.zgG=null;this.eG=null;this.eO=null;const u=()=>this.unlock();['pointerdown','mousedown','keydown','touchstart','click'].forEach(ev=>window.addEventListener(ev,u,{capture:true,passive:true}));}
  unlock(){try{if(!this.ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;this.ctx=new AC();this.comp=this.ctx.createDynamicsCompressor();this.comp.threshold.value=-14;this.comp.knee.value=12;this.comp.ratio.value=8;this.comp.attack.value=0.002;this.comp.release.value=0.14;this.master=this.ctx.createGain();this.master.gain.value=1.35;this.comp.connect(this.master);this.master.connect(this.ctx.destination);const l=this.ctx.sampleRate;this.nb=this.ctx.createBuffer(1,l,l);const d=this.nb.getChannelData(0);for(let i=0;i<l;i++)d[i]=Math.random()*2-1;this.eG=this.ctx.createGain();this.eG.gain.value=0;this.eO=this.ctx.createOscillator();this.eO.type='sawtooth';this.eO.frequency.value=48;const fl=this.ctx.createBiquadFilter();fl.type='lowpass';fl.frequency.value=210;this.eO.connect(fl);fl.connect(this.eG);this.eG.connect(this.comp);this.eO.start();this.zgG=this.ctx.createGain();this.zgG.gain.value=0;const zo=this.ctx.createOscillator();zo.frequency.value=58;zo.connect(this.zgG);this.zgG.connect(this.comp);zo.start();}if(this.ctx.state!=='running')this.ctx.resume().catch(()=>{});}catch{}}
  _ready(){if(!this.ctx||!this.comp)this.unlock();if(this.ctx&&this.ctx.state!=='running')this.ctx.resume().catch(()=>{});return !!(this.ctx&&this.comp&&this.nb);}
  _n(dur,f,gv,tp='bandpass',q=0.9,off=0){if(!this._ready())return;const t=this.ctx.currentTime+off,s=this.ctx.createBufferSource(),fl=this.ctx.createBiquadFilter(),gn=this.ctx.createGain();s.buffer=this.nb;fl.type=tp;fl.frequency.value=f;fl.Q.value=q;gn.gain.setValueAtTime(Math.max(0.001,gv),t);gn.gain.exponentialRampToValueAtTime(0.001,t+dur);s.connect(fl);fl.connect(gn);gn.connect(this.comp);s.start(t);s.stop(t+dur+0.025);}
  _t(tp,f1,f2,dur,gv,off=0){if(!this._ready())return;const t=this.ctx.currentTime+off,o=this.ctx.createOscillator(),gn=this.ctx.createGain();o.type=tp;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+dur);gn.gain.setValueAtTime(Math.max(0.001,gv),t);gn.gain.exponentialRampToValueAtTime(0.001,t+dur);o.connect(gn);gn.connect(this.comp);o.start(t);o.stop(t+dur+0.025);}
  playShot(){this._n(0.095,2150+Math.random()*420,0.85,'bandpass',0.7);this._n(0.032,4800,0.55,'highpass',0.65);this._t('triangle',245,48,0.09,0.72);this._n(0.038,1650,0.28,'bandpass',2.4,0.042);}
  playEnemyShot(){this._n(0.08,1550+Math.random()*250,0.26,'bandpass',0.8);this._t('triangle',180,52,0.075,0.22);}
  playShellClink(){const f=4200+Math.random()*1400;this._t('sine',f,f*0.92,0.045,0.12);this._t('sine',f*1.58,f*1.45,0.032,0.07,0.014);}
  playReload(){this._t('square',520,260,0.045,0.22,0.05);this._t('triangle',380,620,0.06,0.24,0.48);this._n(0.08,2600,0.34,'bandpass',2.2,0.92);this._t('square',920,1450,0.055,0.26,1.02);}
  playHitMarker(k){this._t('sine',k?1320:1850,k?1760:900,0.065,k?0.28:0.18);if(k)this._t('triangle',880,1320,0.14,0.26,0.06);}
  playZeroGToggle(on){if(!this._ready()||!this.zgG)return;const t=this.ctx.currentTime;this.zgG.gain.cancelScheduledValues(t);this._t('sine',on?240:65,on?44:190,0.45,0.38);this.zgG.gain.linearRampToValueAtTime(on?0.09:0,t+0.3);}
  playShockwave(){this._t('sine',190,28,0.55,0.58);this._n(0.38,400,0.44,'lowpass');}
  playBuildPlace(){this._t('triangle',180,75,0.1,0.36);this._t('sine',520,680,0.06,0.16,0.07);}
  playBuildDemolish(){this._n(0.24,360,0.36,'lowpass');}
  playLaunchPad(){this._t('sine',160,780,0.38,0.30);}
  playLootPickup(){this._t('sine',1046,1568,0.12,0.22);}
  playFootstep(){this._n(0.05,320,0.10,'lowpass');}
  playZoneTick(){this._t('sawtooth',160,120,0.09,0.14);}
  playVehicleImpact(){this._t('triangle',95,28,0.2,0.44);}
  updateEngine(r,on){if(!this._ready()||!this.eG)return;const t=this.ctx.currentTime;this.eG.gain.setTargetAtTime(on?0.09+Math.abs(r)*0.08:0,t,0.08);this.eO.frequency.setTargetAtTime(42+Math.abs(r)*82,t,0.06);}
}


class CollisionWorld{
  constructor(fn){this.boxes=[];this.terrainFn=fn;}
  addBox(owner,cx,cy,cz,sx,sy,sz,kind='wall',walkable=true,solid=true){const b={owner,kind,walkable,solid,minX:cx-sx*0.5,maxX:cx+sx*0.5,minY:cy-sy*0.5,maxY:cy+sy*0.5,minZ:cz-sz*0.5,maxZ:cz+sz*0.5};this.boxes.push(b);return b;}
  removeByOwner(o){this.boxes=this.boxes.filter(b=>b.owner!==o);}
  getGroundY(x,z,fy=0,ms=1.1){let gy=this.terrainFn(x,z);for(const b of this.boxes){if(!b.walkable)continue;if(x>=b.minX-0.15&&x<=b.maxX+0.15&&z>=b.minZ-0.15&&z<=b.maxZ+0.15&&b.maxY<=fy+ms&&b.maxY>gy)gy=b.maxY;}return gy;}
  resolveXZ(pos,rad=0.42,h=1.75){const mnY=pos.y+0.45,mxY=pos.y+h;for(const b of this.boxes){if(!b.solid||b.kind==='road'||b.kind==='pad'||b.maxY<=mnY||b.minY>=mxY)continue;const cx=clamp(pos.x,b.minX,b.maxX),cz=clamp(pos.z,b.minZ,b.maxZ),dx=pos.x-cx,dz=pos.z-cz,d2=dx*dx+dz*dz;if(d2<rad*rad){if(d2>1e-6){const d=Math.sqrt(d2),p=rad-d;pos.x+=(dx/d)*p;pos.z+=(dz/d)*p;}else pos.x=b.maxX+rad;}}pos.x=clamp(pos.x,-335,335);pos.z=clamp(pos.z,-335,335);}
  boxOverlaps(cx,cz,sx,sz){const x0=cx-sx*0.48,x1=cx+sx*0.48,z0=cz-sz*0.48,z1=cz+sz*0.48;for(const b of this.boxes){if(b.kind==='prop'||b.minY>3.5)continue;if(x0<b.maxX&&x1>b.minX&&z0<b.maxZ&&z1>b.minZ)return true;}return false;}
  raycast(o,dir,md=220,flt=null){let bt=md,bb=null;const ix=Math.abs(dir.x)>1e-8?1/dir.x:1e9,iy=Math.abs(dir.y)>1e-8?1/dir.y:1e9,iz=Math.abs(dir.z)>1e-8?1/dir.z:1e9;for(const b of this.boxes){if(!b.solid||(flt&&!flt(b)))continue;const t1=(b.minX-o.x)*ix,t2=(b.maxX-o.x)*ix,t3=(b.minY-o.y)*iy,t4=(b.maxY-o.y)*iy,t5=(b.minZ-o.z)*iz,t6=(b.maxZ-o.z)*iz;const tmin=Math.max(Math.min(t1,t2),Math.min(t3,t4),Math.min(t5,t6)),tmax=Math.min(Math.max(t1,t2),Math.max(t3,t4),Math.max(t5,t6));if(tmax>=0&&tmin<=tmax&&tmin>=0&&tmin<bt){bt=tmin;bb=b;}}return bb?{dist:bt,point:o.clone().addScaledVector(dir,bt),box:bb}:null;}
}
class World{
  constructor(scene,tex){this.scene=scene;this.tex=tex;this.mapSize=720;this.cities=[{id:'central',name:'CENTRAL OPS HUB',x:0,z:0,r:48},{id:'north',name:'NORTH RIDGE TOWN',x:0,z:-165,r:44},{id:'east',name:'EAST MILITARY BASE',x:175,z:-10,r:48},{id:'south',name:'SOUTH TECH DISTRICT',x:-10,z:175,r:44},{id:'west',name:'WEST VALLEY VILLAGE',x:-175,z:-20,r:42}];this.collision=new CollisionWorld((x,z)=>this.terrainHeight(x,z));this.dustVel=[];this._sky();this._terrain();this._props();this._zone();this._dust();}
  terrainHeight(x,z){let m=1;for(const c of this.cities)m=Math.min(m,clamp((Math.hypot(x-c.x,z-c.z)-c.r)/26,0,1));if(Math.abs(x)<190&&Math.abs(z)<190){const hw=Math.min(Math.abs(x),Math.abs(z));if(hw<14)m=Math.min(m,clamp((hw-6)/8,0,1));}const sm=m*m*(3-2*m),h=(Math.sin(x*0.022)*Math.cos(z*0.019)*9.5+Math.sin((x+z)*0.014)*6+8)*sm,rd=Math.hypot(x,z),rim=clamp((rd-295)/60,0,1);return h+rim*rim*24;}
  _sky(){this.scene.background=new THREE.Color(0x9fb2c2);this.scene.fog=new THREE.FogExp2(0xc4b79e,0.0021);const sm=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{uZ:{value:new THREE.Color(0x3a6491)},uM:{value:new THREE.Color(0x88a4be)},uH:{value:new THREE.Color(0xdcc29e)},uS:{value:new THREE.Vector3(0.58,0.36,-0.72).normalize()}},vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader:'uniform vec3 uZ,uM,uH,uS;varying vec3 vP;void main(){vec3 d=normalize(vP);float h=clamp(d.y,0.0,1.0);vec3 c=mix(uH,uM,smoothstep(0.0,0.24,h));c=mix(c,uZ,smoothstep(0.22,0.9,h));float s=max(dot(d,uS),0.0);c+=vec3(1.0,0.86,0.62)*(pow(s,64.0)*0.9+pow(s,6.0)*0.22);gl_FragColor=vec4(c,1.0);}'});this.scene.add(new THREE.Mesh(new THREE.SphereGeometry(860,28,16),sm));this.scene.add(new THREE.HemisphereLight(0x9ac1e6,0x5c4c38,0.78));this.sun=new THREE.DirectionalLight(0xffe0b2,1.9);this.sun.position.set(58,42,-72);this.sun.castShadow=true;this.sun.shadow.mapSize.set((window.__IS_MOBILE_APEX__?1024:2048),(window.__IS_MOBILE_APEX__?1024:2048));const sc=this.sun.shadow.camera;sc.near=10;sc.far=210;sc.left=-58;sc.right=58;sc.top=58;sc.bottom=-58;this.scene.add(this.sun);this.scene.add(this.sun.target);const rim=new THREE.DirectionalLight(0x88b8e6,0.5);rim.position.set(-55,28,60);this.scene.add(rim);}
  _terrain(){const geo=new THREE.PlaneGeometry(this.mapSize,this.mapSize,136,136);geo.rotateX(-Math.PI/2);const p=geo.attributes.position,cols=new Float32Array(p.count*3),c=new THREE.Color();for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=this.terrainHeight(x,z);p.setY(i,h);if(h>12)c.setRGB(0.56,0.52,0.45);else if(h>4)c.setRGB(0.68,0.65,0.52);else c.setRGB(0.84,0.87,0.76);cols[i*3]=c.r;cols[i*3+1]=c.g;cols[i*3+2]=c.b;}geo.setAttribute('color',new THREE.BufferAttribute(cols,3));geo.computeVertexNormals();const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:this.tex.grass,roughness:0.94,vertexColors:true}));m.receiveShadow=true;this.scene.add(m);}
  _props(){const r=seededRand(777),tm=new THREE.MeshStandardMaterial({color:0x543c27,roughness:0.95}),p1=new THREE.MeshStandardMaterial({color:0x385032,roughness:0.92}),p2=new THREE.MeshStandardMaterial({color:0x456039,roughness:0.92}),rm=new THREE.MeshStandardMaterial({color:0x6f6e67,roughness:0.9});for(let i=0;i<220;i++){const a=r()*6.28,d=38+r()*260,x=Math.cos(a)*d,z=Math.sin(a)*d;if(this.cities.some(c=>Math.hypot(x-c.x,z-c.z)<c.r+4))continue;if(Math.abs(x)<195&&Math.abs(z)<195&&Math.min(Math.abs(x),Math.abs(z))<9)continue;const y=this.terrainHeight(x,z),s=0.9+r()*0.75,g=new THREE.Group();g.position.set(x,y,z);const tr=cylMesh(0.2*s,0.34*s,3.5*s,6,tm);tr.position.y=1.75*s;g.add(tr);for(let k=0;k<3;k++){const cn=new THREE.Mesh(new THREE.ConeGeometry((2.3-k*0.48)*s,(3.2-k*0.4)*s,7),k%2?p2:p1);cn.position.y=(3.4+k*1.65)*s;cn.castShadow=true;g.add(cn);}this.scene.add(g);this.collision.addBox(g,x,y+1.8*s,z,0.7*s,3.6*s,0.7*s,'prop',false,true);}for(let i=0;i<85;i++){const a=r()*6.28,d=42+r()*255,x=Math.cos(a)*d,z=Math.sin(a)*d;if(this.cities.some(c=>Math.hypot(x-c.x,z-c.z)<c.r+3))continue;const y=this.terrainHeight(x,z),s=1.2+r()*2.5,rk=new THREE.Mesh(new THREE.DodecahedronGeometry(s,0),rm);rk.scale.set(1.2,0.7,1.2);rk.position.set(x,y+s*0.35,z);rk.castShadow=true;this.scene.add(rk);this.collision.addBox(rk,x,y+s*0.4,z,s*1.5,s*1.1,s*1.5,'prop',true,true);}}
  _zone(){this.zonePhases=[{wait:48,shrink:38,targetR:185,dps:2},{wait:36,shrink:30,targetR:105,dps:4.5},{wait:28,shrink:25,targetR:52,dps:8},{wait:20,shrink:20,targetR:18,dps:13}];this.resetZone();this.zoneMat=new THREE.ShaderMaterial({transparent:true,side:THREE.DoubleSide,depthWrite:false,uniforms:{uT:{value:0},uC:{value:new THREE.Color(0x1f8fff)}},vertexShader:'varying vec2 vU;varying vec3 vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.0);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:'uniform float uT;uniform vec3 uC;varying vec2 vU;varying vec3 vW;void main(){float w=0.5+0.5*sin(vW.y*1.1-uT*3.0);float a=(0.14+w*0.1)*smoothstep(0.0,0.14,vU.y)*(1.0-smoothstep(0.7,1.0,vU.y))+0.05;gl_FragColor=vec4(uC+vec3(0.2,0.3,0.4)*w,a);}'});this.zoneMesh=new THREE.Mesh(new THREE.CylinderGeometry(1,1,90,64,1,true),this.zoneMat);this.zoneMesh.position.y=36;this.scene.add(this.zoneMesh);this.nextRing=new THREE.Mesh(new THREE.RingGeometry(0.985,1,64),new THREE.MeshBasicMaterial({color:0xf8fafc,side:THREE.DoubleSide,transparent:true,opacity:0.65,depthWrite:false}));this.nextRing.rotation.x=-Math.PI/2;this.nextRing.position.y=0.22;this.scene.add(this.nextRing);this._syncZ();}
  resetZone(){this.zone={cx:0,cz:0,radius:315,startCx:0,startCz:0,startR:315,targetCx:rand(-95,95),targetCz:rand(-95,95),targetR:185,phase:0,timer:48,shrinking:false,dps:2,finished:false};if(this.zoneMesh)this._syncZ();}
  _syncZ(){this.zoneMesh.position.set(this.zone.cx,36,this.zone.cz);this.zoneMesh.scale.set(Math.max(1,this.zone.radius),1,Math.max(1,this.zone.radius));this.nextRing.position.set(this.zone.targetCx,0.22,this.zone.targetCz);this.nextRing.scale.set(Math.max(1,this.zone.targetR),Math.max(1,this.zone.targetR),1);}
  _dust(){const n=360,pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=rand(-65,65);pos[i*3+1]=rand(0.6,26);pos[i*3+2]=rand(-65,65);this.dustVel.push(rand(0.2,0.65));}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));this.dustMat=new THREE.PointsMaterial({color:0xf7e7c4,size:0.25,transparent:true,opacity:0.5,depthWrite:false});this.dust=new THREE.Points(g,this.dustMat);this.scene.add(this.dust);}
  update(dt,pp,zg,toast){this.sun.position.set(pp.x+54,pp.y+42,pp.z-64);this.sun.target.position.copy(pp);const at=this.dust.geometry.attributes.position,ml=zg?4.8:0.45;this.dustMat.color.setHex(zg?0x7dd3fc:0xf7e7c4);for(let i=0;i<this.dustVel.length;i++){let y=at.getY(i)+this.dustVel[i]*ml*dt;if(y>28)y=0.6;at.setY(i,y);}at.needsUpdate=true;this.dust.position.set(pp.x*0.5,0,pp.z*0.5);this.zoneMat.uniforms.uT.value+=dt;const z=this.zone;if(z.finished)return;z.timer-=dt;if(z.shrinking){const p=this.zonePhases[z.phase],t=clamp(1-z.timer/p.shrink,0,1);z.cx=lerp(z.startCx,z.targetCx,t);z.cz=lerp(z.startCz,z.targetCz,t);z.radius=lerp(z.startR,z.targetR,t);if(z.timer<=0){z.phase++;if(z.phase>=4){z.shrinking=false;z.finished=true;z.timer=0;}else{const np=this.zonePhases[z.phase];z.shrinking=false;z.timer=np.wait;z.dps=np.dps;z.startCx=z.cx;z.startCz=z.cz;z.startR=z.radius;z.targetCx=clamp(z.cx+rand(-40,40),-160,160);z.targetCz=clamp(z.cz+rand(-40,40),-160,160);z.targetR=np.targetR;}}}else if(z.timer<=0){z.shrinking=true;z.timer=this.zonePhases[z.phase].shrink;z.startCx=z.cx;z.startCz=z.cz;z.startR=z.radius;if(toast)toast(`SAFE ZONE PHASE ${z.phase+1} SHRINKING`,'cyan');}this._syncZ();}
  isOutsideZone(x,z){return Math.hypot(x-this.zone.cx,z-this.zone.cz)>this.zone.radius;}
}
const BUILD_CATALOG=[{id:'apartment',key:'1',icon:'🏢',name:'Apartment',cost:100,cw:2,cd:2},{id:'watchtower',key:'2',icon:'🗼',name:'Watchtower',cost:120,cw:1,cd:1},{id:'bunker',key:'3',icon:'🛡️',name:'Bunker',cost:150,cw:2,cd:1},{id:'launchpad',key:'4',icon:'🚀',name:'Zero-G Pad',cost:80,cw:1,cd:1},{id:'barricade',key:'5',icon:'🧱',name:'Barricade',cost:30,cw:1,cd:1},{id:'road',key:'6',icon:'🛣️',name:'Road Tile',cost:20,cw:1,cd:1},{id:'streetlamp',key:'7',icon:'💡',name:'Streetlamp',cost:25,cw:1,cd:1}];
class CityBuilder{
  constructor(scene,world,tex,audio){this.scene=scene;this.world=world;this.tex=tex;this.audio=audio;this.gridSize=4;this.placed=[];this.nextId=1;this.active=false;this.selIdx=0;this.rotStep=0;this.canPlace=false;this.ghostGX=0;this.ghostGZ=0;this.bunkerCD=0;this.padCD=new WeakMap();this.mats={conc:new THREE.MeshStandardMaterial({map:tex.concrete,roughness:0.88}),dark:new THREE.MeshStandardMaterial({color:0x555650,roughness:0.9}),wood:new THREE.MeshStandardMaterial({map:tex.woodPlank,roughness:0.88}),steel:new THREE.MeshStandardMaterial({color:0x3b4248,roughness:0.45,metalness:0.78}),glass:new THREE.MeshStandardMaterial({map:tex.glass,roughness:0.14,metalness:0.55}),asph:new THREE.MeshStandardMaterial({map:tex.asphalt,roughness:0.9}),asphX:new THREE.MeshStandardMaterial({map:tex.asphaltCross,roughness:0.9}),pad:new THREE.MeshStandardMaterial({map:tex.padGlow,emissive:0x0ea5e9,emissiveIntensity:0.7,roughness:0.25}),hz:new THREE.MeshStandardMaterial({map:tex.hazard,roughness:0.8}),bulb:new THREE.MeshStandardMaterial({color:0xfff3c4,emissive:0xffd27a,emissiveIntensity:2}),cg:new THREE.MeshStandardMaterial({map:tex.metalCrate,emissive:0x16a34a,emissiveIntensity:0.35})};this.grid=new THREE.GridHelper(96,24,0x4ade80,0xdbeafe);this.grid.material.transparent=true;this.grid.material.opacity=0.28;this.grid.position.y=0.09;this.grid.visible=false;scene.add(this.grid);this.gOk=new THREE.MeshBasicMaterial({color:0x22c55e,transparent:true,opacity:0.36});this.gNo=new THREE.MeshBasicMaterial({color:0xef4444,transparent:true,opacity:0.38});this.ghost=new THREE.Group();this.ghost.visible=false;scene.add(this.ghost);this._rg();this.resetToStarter();}
  _dims(s,r){return{sx:(r%2?s.cd:s.cw)*4,sz:(r%2?s.cw:s.cd)*4};}
  _rg(){while(this.ghost.children.length)this.ghost.remove(this.ghost.children[0]);const m=this._model(BUILD_CATALOG[this.selIdx].id,false);m.traverse(o=>{if(o.isMesh){o.material=this.gOk;o.castShadow=false;}});this.ghost.add(m);}
  setActive(on){this.active=on;this.grid.visible=on;this.ghost.visible=on;if(on)this._rg();}
  selectIndex(i){this.selIdx=clamp(i,0,6);if(this.active)this._rg();}
  rotate(){this.rotStep=(this.rotStep+1)%4;}
  _model(t,cr){const g=new THREE.Group(),M=this.mats;if(t==='apartment'){const fl=boxMesh(7.6,0.28,7.6,M.dark);fl.position.y=0.14;g.add(fl);const bw=boxMesh(7.6,6.2,0.36,M.conc);bw.position.set(0,3.24,-3.62);g.add(bw);const lw=boxMesh(0.36,6.2,7.6,M.conc);lw.position.set(-3.62,3.24,0);g.add(lw);const rw=boxMesh(0.36,6.2,7.6,M.conc);rw.position.set(3.62,3.24,0);g.add(rw);const fl1=boxMesh(2.6,6.2,0.36,M.conc);fl1.position.set(-2.5,3.24,3.62);g.add(fl1);const fr1=boxMesh(2.6,6.2,0.36,M.conc);fr1.position.set(2.5,3.24,3.62);g.add(fr1);const rf=boxMesh(7.9,0.32,7.9,M.dark);rf.position.y=6.45;g.add(rf);const p1=boxMesh(7.9,0.9,0.3,M.conc);p1.position.set(0,7.05,-3.8);g.add(p1);const p2=boxMesh(7.9,0.9,0.3,M.conc);p2.position.set(0,7.05,3.8);g.add(p2);for(const x of[-2.45,2.45]){const w=boxMesh(1.3,1.15,0.42,M.glass,false);w.position.set(x,4.85,3.64);g.add(w);}const rmp=boxMesh(1.35,0.25,8.2,M.steel);rmp.position.set(4.5,3.3,0.2);rmp.rotation.x=0.65;g.add(rmp);}else if(t==='watchtower'){for(const x of[-1.5,1.5])for(const z of[-1.5,1.5]){const l=cylMesh(0.13,0.16,5.1,8,M.steel);l.position.set(x,2.55,z);g.add(l);}const dk=boxMesh(3.8,0.28,3.8,M.wood);dk.position.y=5.05;g.add(dk);const rf=boxMesh(4.1,0.22,4.1,M.steel);rf.position.y=7.45;g.add(rf);const rmp=boxMesh(1.1,0.18,6.2,M.wood);rmp.position.set(1.2,2.5,4);rmp.rotation.x=-0.92;g.add(rmp);}else if(t==='bunker'){const bk=boxMesh(7.6,2.9,0.45,M.conc);bk.position.set(0,1.55,-1.68);g.add(bk);const lf=boxMesh(0.45,2.9,3.8,M.conc);lf.position.set(-3.58,1.55,0);g.add(lf);const rt=boxMesh(0.45,2.9,3.8,M.conc);rt.position.set(3.58,1.55,0);g.add(rt);const rf=boxMesh(7.9,0.42,4.2,M.dark);rf.position.y=3.15;g.add(rf);const hz=boxMesh(7.6,0.25,0.12,M.hz);hz.position.set(0,2.86,2.08);g.add(hz);const cr=boxMesh(1.3,1,1,M.cg);cr.position.set(0,0.78,-0.35);cr.name='bunkerCrate';g.add(cr);}else if(t==='launchpad'){const b=cylMesh(1.85,2.05,0.26,20,M.steel);b.position.y=0.13;g.add(b);const c=cylMesh(1.48,1.48,0.08,24,M.pad,false);c.position.y=0.28;c.name='padCore';g.add(c);const rg=new THREE.Mesh(new THREE.TorusGeometry(1.55,0.07,8,28),M.pad);rg.rotation.x=Math.PI/2;rg.position.y=0.42;rg.name='padRing';g.add(rg);}else if(t==='barricade'){const b=boxMesh(3.4,1.1,0.7,M.conc);b.position.y=0.55;g.add(b);const hz=boxMesh(3.44,0.22,0.74,M.hz);hz.position.y=0.98;g.add(hz);}else if(t==='road'){const tl=boxMesh(4.02,0.08,4.02,cr?M.asphX:M.asph,false,true);tl.position.y=0.04;g.add(tl);}else if(t==='streetlamp'){const p=cylMesh(0.08,0.13,6.2,8,M.steel);p.position.set(1.25,3.1,1.25);g.add(p);const b=boxMesh(0.5,0.18,0.34,M.bulb,false);b.position.set(0.3,6.1,1.25);g.add(b);}return g;}
  _reg(e){const{type,gx,gz,rot}=e,col=this.world.collision,a=rot*Math.PI*0.5,c=Math.cos(a),s=Math.sin(a),add=(lx,ly,lz,sx,sy,sz,k='wall',wk=true,so=true)=>{col.addBox(e,gx+lx*c+lz*s,ly,gz-lx*s+lz*c,rot%2?sz:sx,sy,rot%2?sx:sz,k,wk,so);};if(type==='apartment'){add(0,3.24,-3.62,7.6,6.2,0.36);add(-3.62,3.24,0,0.36,6.2,7.6);add(3.62,3.24,0,0.36,6.2,7.6);add(-2.5,3.24,3.62,2.6,6.2,0.36);add(2.5,3.24,3.62,2.6,6.2,0.36);add(0,6.45,0,7.9,0.32,7.9,'floor',true,true);for(let i=0;i<10;i++)add(4.5,0.35+i*0.64,3.2-i*0.64,1.35,0.65,0.85,'stairs',true,false);}else if(type==='watchtower'){add(0,5.05,0,3.8,0.28,3.8,'floor',true,true);for(let i=0;i<8;i++)add(1.2,0.3+i*0.62,6.2-i*0.62,1.25,0.62,0.8,'stairs',true,false);}else if(type==='bunker'){add(0,1.55,-1.68,7.6,2.9,0.45);add(-3.58,1.55,0,0.45,2.9,3.8);add(3.58,1.55,0,0.45,2.9,3.8);add(0,3.15,0,7.9,0.42,4.2,'floor',true,true);}else if(type==='barricade')add(0,0.55,0,3.4,1.1,0.7);else if(type==='road')add(0,0.04,0,4,0.08,4,'road',true,false);else if(type==='launchpad')add(0,0.13,0,3.6,0.26,3.6,'pad',true,false);}
  place(t,gx,gz,rot=0,cr=false){const g=this._model(t,cr);g.position.set(gx,0,gz);g.rotation.y=rot*Math.PI*0.5;this.scene.add(g);const e={id:this.nextId++,type:t,gx,gz,rot,isCross:cr,group:g,coinTimer:5};this._reg(e);this.placed.push(e);return e;}
  updatePreview(pp,cd,coins){if(!this.active)return;const sp=BUILD_CATALOG[this.selIdx];let px=pp.x+cd.x*12,pz=pp.z+cd.z*12;if(cd.y<-0.06){const t=clamp(-(pp.y+1.8)/cd.y,4,28);px=pp.x+cd.x*t;pz=pp.z+cd.z*t;}this.ghostGX=clamp(Math.round(px/4)*4,-260,260);this.ghostGZ=clamp(Math.round(pz/4)*4,-260,260);this.ghost.position.set(this.ghostGX,0,this.ghostGZ);this.ghost.rotation.y=this.rotStep*Math.PI*0.5;this.grid.position.set(Math.round(pp.x/16)*16,0.09,Math.round(pp.z/16)*16);const{sx,sz}=this._dims(sp,this.rotStep),blk=sp.id!=='road'&&this.world.collision.boxOverlaps(this.ghostGX,this.ghostGZ,sx,sz);this.canPlace=!blk&&coins>=sp.cost;const gm=this.canPlace?this.gOk:this.gNo;this.ghost.traverse(o=>{if(o.isMesh)o.material=gm;});}
  tryPlace(game){const sp=BUILD_CATALOG[this.selIdx];if(!this.canPlace){game.ui.toast(game.coins<sp.cost?'INSUFFICIENT COINS':'BLOCKED','red');return;}game.coins-=sp.cost;this.place(sp.id,this.ghostGX,this.ghostGZ,this.rotStep);this.audio.playBuildPlace();game.physics.spawnBurst(new THREE.Vector3(this.ghostGX,0.8,this.ghostGZ),0xd8cdb2,14);game.ui.toast(`PLACED ${sp.name.toUpperCase()}`,'gold');this.saveCity(true);}
  tryDemolish(o,d,game){const h=this.world.collision.raycast(o,d,32,b=>b.owner&&b.owner.type);if(!h){game.ui.toast('LOOK AT A BUILDING','red');return;}const e=h.box.owner,i=this.placed.indexOf(e);if(i<0)return;const sp=BUILD_CATALOG.find(c=>c.id===e.type),rf=sp?Math.round(sp.cost*0.6):15;this.world.collision.removeByOwner(e);this.scene.remove(e.group);this.placed.splice(i,1);game.coins+=rf;this.audio.playBuildDemolish();game.ui.toast(`REFUND +${rf} COINS`,'gold');this.saveCity(true);}
  update(dt,tm,game){this.bunkerCD=Math.max(0,this.bunkerCD-dt);for(let i=0;i<this.placed.length;i++){const e=this.placed[i];if(e.type==='launchpad'){const rg=e.group.getObjectByName('padRing');if(rg)rg.position.y=0.42+Math.sin(tm*4.5+i)*0.14;if(!game.player.inVehicle&&Math.abs(game.player.pos.x-e.gx)<1.9&&Math.abs(game.player.pos.z-e.gz)<1.9&&game.player.pos.y<1.1&&(this.padCD.get(game.player)||0)<tm){this.padCD.set(game.player,tm+0.8);game.player.vy=25;game.player.grounded=false;game.player.jumpsLeft=1;this.audio.playLaunchPad();}}else if(e.type==='bunker'){e.coinTimer-=dt;if(e.coinTimer<=0){e.coinTimer=5;game.coins+=15;game.ui.toast('+15 COINS FROM BUNKER','gold');}if(this.bunkerCD<=0&&Math.hypot(game.player.pos.x-e.gx,game.player.pos.z-e.gz)<5&&game.player.reserveAmmo<180){game.player.reserveAmmo=Math.min(180,game.player.reserveAmmo+30);this.bunkerCD=4;game.ui.toast('BUNKER AMMO +30','cyan');}}}}
  clearAll(){for(const e of this.placed){this.world.collision.removeByOwner(e);this.scene.remove(e.group);}this.placed=[];}
  resetToStarter(){this.clearAll();this.place('road',0,0,0,true);for(let i=-5;i<=5;i++)if(i){this.place('road',i*4,0,1);this.place('road',0,i*4,0);}this.place('apartment',-12,-12,0);this.place('watchtower',12,-12,0);this.place('bunker',-12,12,2);this.place('launchpad',8,8,0);this.place('barricade',4,-8,1);this.place('barricade',-8,4,0);this.place('streetlamp',-4,-4,0);this.place('streetlamp',4,4,2);}
  saveCity(){try{localStorage.setItem('apex_zero_city_v2',JSON.stringify(this.placed.map(e=>({type:e.type,gx:e.gx,gz:e.gz,rot:e.rot,isCross:!!e.isCross}))));return true;}catch{return false;}}
  loadCity(){try{const raw=localStorage.getItem('apex_zero_city_v2');if(!raw)return false;const d=JSON.parse(raw);if(!d.length)return false;this.clearAll();d.forEach(x=>this.place(x.type,x.gx,x.gz,x.rot||0,!!x.isCross));return true;}catch{return false;}}
}
class MegaCities{
  constructor(scene,world,tex){this.scene=scene;this.world=world;this.tex=tex;this.footprints=[];this.radars=[];this.pads=[];const mC=new THREE.MeshStandardMaterial({map:tex.concrete,roughness:0.88}),mD=new THREE.MeshStandardMaterial({color:0x4d4e4a,roughness:0.9}),mS=new THREE.MeshStandardMaterial({color:0x3b434b,roughness:0.42,metalness:0.78}),mO=new THREE.MeshStandardMaterial({color:0x464e39,roughness:0.82}),mG=new THREE.MeshStandardMaterial({map:tex.glass,roughness:0.14,metalness:0.62}),mW=new THREE.MeshStandardMaterial({map:tex.woodPlank,roughness:0.88}),mR=new THREE.MeshStandardMaterial({color:0x624433,roughness:0.88}),mRd=new THREE.MeshStandardMaterial({map:tex.asphalt,roughness:0.92}),mP=new THREE.MeshStandardMaterial({map:tex.padGlow,emissive:0x0ea5e9,emissiveIntensity:0.7});const rd=(x,z,w,d)=>{const m=boxMesh(w,0.09,d,mRd,false,true);m.position.set(x,0.045,z);scene.add(m);this.footprints.push({x,z,w,d,kind:'road'});};const blk=(x,z,w,h,d,mt,tp='parapet')=>{const g=new THREE.Group();g.position.set(x,0,z);const b=boxMesh(w,h,d,mt);b.position.y=h*0.5;g.add(b);const wf=boxMesh(w*0.7,Math.min(1.5,h*0.25),0.2,mG,false);wf.position.set(0,h*0.62,d*0.5+0.04);g.add(wf);const wb=wf.clone();wb.position.z=-d*0.5-0.04;g.add(wb);if(tp==='gable'){const rf=new THREE.Mesh(new THREE.ConeGeometry(Math.max(w,d)*0.72,2.8,4),mR);rf.rotation.y=Math.PI/4;rf.position.y=h+1.4;rf.castShadow=true;g.add(rf);}else if(tp==='tower'){const mast=cylMesh(0.08,0.14,5,6,mS);mast.position.y=h+2.5;g.add(mast);}else{const cap=boxMesh(w+0.5,0.45,d+0.5,mD);cap.position.y=h+0.22;g.add(cap);}scene.add(g);world.collision.addBox(g,x,h*0.5,z,w,h,d,'wall',true,true);this.footprints.push({x,z,w,d,kind:tp==='tower'?'tower':'bldg'});};const pd=(x,z)=>{const g=new THREE.Group();g.position.set(x,0,z);const bs=cylMesh(2.1,2.3,0.28,18,mS);bs.position.y=0.14;g.add(bs);const cr=cylMesh(1.65,1.65,0.08,20,mP,false);cr.position.y=0.3;g.add(cr);const rg=new THREE.Mesh(new THREE.TorusGeometry(1.75,0.08,8,24),mP);rg.rotation.x=Math.PI/2;rg.position.y=0.48;g.add(rg);scene.add(g);this.pads.push({x,z,rg,cr,cd:new WeakMap()});this.footprints.push({x,z,w:4.4,d:4.4,kind:'pad'});};rd(0,-92,9,138);rd(0,92,9,138);rd(96,0,146,9);rd(-96,0,146,9);rd(0,-165,76,10);rd(0,-165,10,68);rd(175,-10,82,11);rd(175,-10,11,78);rd(-10,175,74,11);rd(-10,175,11,68);rd(-175,-20,68,9.5);rd(-175,-20,9.5,62);blk(-18,-183,12,7.5,10,mC);blk(18,-183,14,9.5,11,mC);blk(-20,-149,11,6.5,12,mC,'gable');blk(18,-147,10,6.8,10,mC);pd(30,-137);const radG=new THREE.Group();radG.position.set(175,0,-48);radG.add(boxMesh(6,4,6,mC));const mst=cylMesh(0.75,1.35,15,8,mS);mst.position.y=11.5;radG.add(mst);const dish=boxMesh(8.4,1.2,0.5,mC);dish.position.y=20.5;radG.add(dish);this.radars.push(dish);scene.add(radG);this.footprints.push({x:175,z:-48,w:6,d:6,kind:'hangar'});blk(157,-30,16,8.5,24,mS);blk(193,-30,16,8.5,24,mS);blk(151,10,22,5.2,8,mO);blk(197,10,18,5.2,8,mO);pd(175,16);blk(-32,159,14,15.5,14,mC,'tower');blk(12,159,14,18,14,mS,'tower');blk(-30,197,16,13,12,mC,'tower');blk(12,197,12,11.5,12,mG);pd(-12,173);blk(-191,-34,10,5.8,9,mW,'gable');blk(-159,-36,11,6.2,10,mC,'gable');blk(-193,-4,12,6.5,10,mC);blk(-159,-6,14,5.6,8,mO,'gable');pd(-147,-46);}
  update(dt,tm,game){for(const r of this.radars)r.rotation.y+=dt*0.85;for(let i=0;i<this.pads.length;i++){const p=this.pads[i];p.rg.position.y=0.48+Math.sin(tm*4.5+i)*0.15;if(!game.player.inVehicle&&Math.abs(game.player.pos.x-p.x)<2.1&&Math.abs(game.player.pos.z-p.z)<2.1&&game.player.pos.y<1.2&&(p.cd.get(game.player)||0)<tm){p.cd.set(game.player,tm+0.9);game.player.vy=28;game.player.grounded=false;game.player.jumpsLeft=1;game.audio.playLaunchPad();}}}
}


function _alignLimb(m,a,b){const d=b.clone().sub(a),l=Math.max(0.001,d.length());m.position.copy(a).addScaledVector(d,0.5);m.scale.set(1,l,1);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());}
function buildCompactGun(isEn=false){
  const g=new THREE.Group(),blk=new THREE.MeshStandardMaterial({color:0x1b1f24,roughness:0.36,metalness:0.8}),st=new THREE.MeshStandardMaterial({color:0x3b4148,roughness:0.28,metalness:0.9}),fde=new THREE.MeshStandardMaterial({color:isEn?0x5c2b29:0x8d724c,roughness:0.6}),rb=new THREE.MeshStandardMaterial({color:0x16181a,roughness:0.9}),br=new THREE.MeshStandardMaterial({color:0xc9a64c,roughness:0.24,metalness:0.92}),lg=new THREE.MeshBasicMaterial({color:isEn?0xff4444:0xff6b2b}),gl=new THREE.MeshBasicMaterial({color:0x7dd3fc,transparent:true,opacity:0.22,side:THREE.DoubleSide});
  const up=boxMesh(0.048,0.056,0.24,blk);up.position.set(0,0.022,-0.09);g.add(up);const lo=boxMesh(0.046,0.048,0.2,st);lo.position.set(0,-0.026,-0.07);g.add(lo);const mw=boxMesh(0.052,0.052,0.068,blk);mw.position.set(0,-0.046,-0.14);g.add(mw);const blt=boxMesh(0.012,0.024,0.068,br);blt.position.set(0.024,0.022,-0.095);g.add(blt);const ch=boxMesh(0.054,0.012,0.02,st);ch.position.set(0,0.05,0.025);g.add(ch);
  const pg=boxMesh(0.036,0.115,0.044,fde);pg.position.set(0,-0.088,-0.015);pg.rotation.x=-0.32;g.add(pg);const tr=boxMesh(0.034,0.012,0.42,blk);tr.position.set(0,0.056,-0.19);g.add(tr);for(let i=0;i<10;i++){const t=boxMesh(0.036,0.006,0.012,st);t.position.set(0,0.064,-0.02-i*0.036);g.add(t);}
  const hb=boxMesh(0.044,0.016,0.088,blk);hb.position.set(0,0.072,-0.085);g.add(hb);const hL=boxMesh(0.006,0.044,0.068,fde);hL.position.set(-0.02,0.098,-0.085);g.add(hL);const hR=hL.clone();hR.position.x=0.02;g.add(hR);const hT=boxMesh(0.046,0.007,0.068,fde);hT.position.set(0,0.118,-0.085);g.add(hT);const hG=boxMesh(0.034,0.036,0.003,gl,false);hG.position.set(0,0.098,-0.098);g.add(hG);const hD=new THREE.Mesh(new THREE.TorusGeometry(0.009,0.0022,6,12),lg);hD.position.set(0,0.098,-0.095);g.add(hD);
  const m1=boxMesh(0.032,0.07,0.062,fde);m1.position.set(0,-0.088,-0.146);m1.rotation.x=0.06;g.add(m1);const m2=boxMesh(0.032,0.068,0.06,fde);m2.position.set(0,-0.146,-0.16);m2.rotation.x=0.24;g.add(m2);const m3=boxMesh(0.034,0.022,0.064,blk);m3.position.set(0,-0.184,-0.174);m3.rotation.x=0.34;g.add(m3);
  const hg=boxMesh(0.05,0.056,0.21,blk);hg.position.set(0,0.02,-0.295);g.add(hg);const afg=boxMesh(0.034,0.062,0.044,fde);afg.position.set(0,-0.048,-0.315);afg.rotation.x=0.26;g.add(afg);const peq=boxMesh(0.042,0.026,0.068,fde);peq.position.set(0.024,0.06,-0.305);g.add(peq);const flt=cylMesh(0.012,0.012,0.072,8,blk);flt.rotation.x=Math.PI/2;flt.position.set(-0.034,0.016,-0.34);g.add(flt);
  const brl=cylMesh(0.011,0.013,0.14,8,st);brl.rotation.x=Math.PI/2;brl.position.set(0,0.02,-0.43);g.add(brl);const sup=cylMesh(0.021,0.021,0.135,12,blk);sup.rotation.x=Math.PI/2;sup.position.set(0,0.02,-0.52);g.add(sup);const sb=cylMesh(0.0225,0.0225,0.014,12,fde);sb.rotation.x=Math.PI/2;sb.position.set(0,0.02,-0.468);g.add(sb);
  const bt=cylMesh(0.016,0.016,0.16,8,st);bt.rotation.x=Math.PI/2;bt.position.set(0,0.018,0.095);g.add(bt);const sk=boxMesh(0.04,0.068,0.105,fde);sk.position.set(0,-0.005,0.125);g.add(sk);const sp=boxMesh(0.044,0.102,0.02,rb);sp.position.set(0,-0.01,0.18);g.add(sp);
  const gm=new THREE.MeshStandardMaterial({color:isEn?0x201818:0x2a2722,roughness:0.78}),km=new THREE.MeshStandardMaterial({color:0x3b3d40,roughness:0.45,metalness:0.55});
  const rh=new THREE.Group();rh.position.set(0.006,-0.088,-0.008);rh.add(boxMesh(0.064,0.068,0.068,gm));const rk=boxMesh(0.068,0.02,0.022,km);rk.position.set(0.004,0.012,-0.028);rh.add(rk);g.add(rh);
  const lh=new THREE.Group();lh.position.set(-0.008,-0.05,-0.312);lh.add(boxMesh(0.068,0.058,0.072,gm));const lk=boxMesh(0.02,0.018,0.054,km);lk.position.set(-0.032,-0.004,0);lh.add(lk);g.add(lh);
  const muzzle=new THREE.Object3D();muzzle.position.set(0,0.02,-0.6);g.add(muzzle);const fm=new THREE.Mesh(new THREE.ConeGeometry(0.095,0.28,7),new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:0.92}));fm.rotation.x=-Math.PI/2;fm.position.set(0,0.02,-0.71);fm.visible=false;g.add(fm);const fl=new THREE.PointLight(0xffbe55,0,10,2);fl.position.set(0,0.04,-0.66);g.add(fl);const rW=new THREE.Object3D();rW.position.set(0.022,-0.095,0.018);g.add(rW);const lW=new THREE.Object3D();lW.position.set(-0.028,-0.058,-0.285);g.add(lW);
  return{gun:g,muzzle,flashMesh:fm,flashLight:fl,rWrist:rW,lWrist:lW};
}
function buildSoldierRig(isEn=false){
  const root=new THREE.Group(),ol=new THREE.MeshStandardMaterial({color:isEn?0x2c2f34:0x4b5539,roughness:0.84}),pa=new THREE.MeshStandardMaterial({color:isEn?0x22252a:0x3f4531,roughness:0.88}),ve=new THREE.MeshStandardMaterial({color:isEn?0x6b1d1d:0x2b2e28,roughness:0.6}),tn=new THREE.MeshStandardMaterial({color:isEn?0x3d1919:0x6e6147,roughness:0.82}),hm=new THREE.MeshStandardMaterial({color:isEn?0x1c1d20:0x2c302b,roughness:0.44,metalness:0.42}),vs=new THREE.MeshStandardMaterial({color:isEn?0x991b1b:0x10202b,roughness:0.12,metalness:0.92,emissive:isEn?0x450a0a:0}),sk=new THREE.MeshStandardMaterial({color:0xb98a69,roughness:0.72}),mk=new THREE.MeshStandardMaterial({color:0x232624,roughness:0.88}),st=new THREE.MeshStandardMaterial({color:0x333940,roughness:0.34,metalness:0.85}),bm=new THREE.MeshStandardMaterial({color:0x1d1a16,roughness:0.82}),gw=new THREE.MeshBasicMaterial({color:0x38bdf8,transparent:true,opacity:0.88});
  const body=new THREE.Group();body.position.y=0.92;root.add(body);body.add(boxMesh(0.36,0.19,0.23,pa));const bt=boxMesh(0.4,0.068,0.26,hm);bt.position.y=0.06;body.add(bt);const hl=boxMesh(0.075,0.18,0.11,tn);hl.position.set(0.22,-0.1,-0.02);body.add(hl);
  const torso=new THREE.Group();torso.position.y=0.1;body.add(torso);const ch=boxMesh(0.42,0.48,0.25,ol);ch.position.y=0.24;torso.add(ch);const pl=boxMesh(0.43,0.35,0.3,ve);pl.position.y=0.25;torso.add(pl);for(const x of[-0.115,0,0.115]){const po=boxMesh(0.088,0.135,0.065,tn);po.position.set(x,0.19,-0.175);torso.add(po);}
  const pk=boxMesh(0.31,0.42,0.19,tn);pk.position.set(0,0.27,0.22);torso.add(pk);const bd=cylMesh(0.062,0.062,0.34,10,ol);bd.rotation.z=Math.PI/2;bd.position.set(0,0.5,0.22);torso.add(bd);const thrusters=[];for(const tx of[-0.09,0.09]){const n=cylMesh(0.048,0.056,0.1,8,st);n.rotation.x=Math.PI/2;n.position.set(tx,0.22,0.32);torso.add(n);const c=cylMesh(0.032,0.032,0.03,8,gw,false);c.rotation.x=Math.PI/2;c.position.set(tx,0.22,0.37);c.visible=!isEn;torso.add(c);thrusters.push(c);}
  const hp=new THREE.Group();hp.position.y=0.53;torso.add(hp);const hd=new THREE.Mesh(new THREE.SphereGeometry(0.122,14,10),sk);hd.position.y=0.12;hd.castShadow=true;hp.add(hd);const msk=new THREE.Mesh(new THREE.CylinderGeometry(0.118,0.108,0.11,12),mk);msk.position.set(0,0.068,-0.012);hp.add(msk);const hlm=new THREE.Mesh(new THREE.SphereGeometry(0.146,16,10,0,6.28,0,Math.PI*0.64),hm);hlm.position.set(0,0.14,0.01);hlm.castShadow=true;hp.add(hlm);const nvg=boxMesh(0.062,0.052,0.036,st);nvg.position.set(0,0.215,-0.145);hp.add(nvg);const vis=boxMesh(0.215,0.072,0.048,vs);vis.position.set(0,0.14,-0.128);hp.add(vis);
  const mkA=sx=>{const sh=new THREE.Group();sh.position.set(sx*0.255,0.415,-0.015);torso.add(sh);sh.add(new THREE.Mesh(new THREE.SphereGeometry(0.078,10,8),ve));const up=cylMesh(0.054,0.047,1,8,ol);torso.add(up);const ep=new THREE.Mesh(new THREE.SphereGeometry(0.05,8,6),hm);torso.add(ep);const lo=cylMesh(0.046,0.036,1,8,ol);torso.add(lo);return{sh,up,ep,lo};};const armR=mkA(1),armL=mkA(-1);
  const mkL=sx=>{const h=new THREE.Group();h.position.set(sx*0.115,-0.06,0);body.add(h);const t=cylMesh(0.084,0.068,0.39,8,pa);t.position.y=-0.2;h.add(t);const k=new THREE.Group();k.position.y=-0.4;h.add(k);const kp=boxMesh(0.105,0.11,0.055,hm);kp.position.set(0,0.01,-0.072);k.add(kp);const s=cylMesh(0.066,0.054,0.36,8,pa);s.position.y=-0.18;k.add(s);const b=boxMesh(0.125,0.11,0.24,bm);b.position.set(0,-0.4,-0.045);k.add(b);const rg=new THREE.Mesh(new THREE.TorusGeometry(0.14,0.018,6,14),gw);rg.rotation.x=Math.PI/2;rg.position.set(0,-0.48,-0.02);rg.visible=false;k.add(rg);return{hip:h,kn:k,ring:rg};};const legR=mkL(1),legL=mkL(-1);
  const gunPivot=new THREE.Group();gunPivot.position.set(0.185,0.325,-0.2);torso.add(gunPivot);const go=buildCompactGun(isEn);gunPivot.add(go.gun);
  const updateArmIK=()=>{torso.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(torso.matrixWorld).invert(),rT=new THREE.Vector3(),lT=new THREE.Vector3();go.rWrist.getWorldPosition(rT);rT.applyMatrix4(inv);go.lWrist.getWorldPosition(lT);lT.applyMatrix4(inv);const rE=new THREE.Vector3(0.32,0.16,-0.12),lE=new THREE.Vector3(-0.1,0.17,-0.24);_alignLimb(armR.up,armR.sh.position,rE);armR.ep.position.copy(rE);_alignLimb(armR.lo,rE,rT);_alignLimb(armL.up,armL.sh.position,lE);armL.ep.position.copy(lE);_alignLimb(armL.lo,lE,lT);};updateArmIK();
  return{root,body,torso,headPivot:hp,armR,armL,legR,legL,gunPivot,muzzle:go.muzzle,flashMesh:go.flashMesh,flashLight:go.flashLight,thrusters,updateArmIK};
}
class Player{
  constructor(scene,cam,world,audio){this.scene=scene;this.camera=cam;this.world=world;this.audio=audio;this.rig=buildSoldierRig(false);scene.add(this.rig.root);this.pos=new THREE.Vector3(2.8,0,7.5);this.vel=new THREE.Vector3();this.vy=0;this.yaw=0;this.pitch=-0.05;this.grounded=true;this.jumpsLeft=2;this.gliding=false;this.hp=100;this.maxHp=100;this.ammo=17;this.magSize=17;this.reserveAmmo=180;this.reloading=false;this.reloadTime=1.35;this.reloadTimer=0;this.fireCD=0;this.recoil=0;this.flashTimer=0;this.walkCycle=0;this.stepCD=0;this.ads=false;this.adsBlend=0;this.camMode=0;this.inVehicle=null;this.camPosCur=new THREE.Vector3(3.5,2.2,11.5);this.camShake=0;this.dead=false;this.rig.root.position.copy(this.pos);}
  reset(){this.pos.set(2.8,this.world.terrainHeight(2.8,7.5),7.5);this.vel.set(0,0,0);this.vy=0;this.yaw=0;this.pitch=-0.05;this.grounded=true;this.jumpsLeft=2;this.gliding=false;this.hp=100;this.ammo=this.magSize;this.reserveAmmo=180;this.reloading=false;this.inVehicle=null;this.rig.root.visible=true;this.dead=false;this.camShake=0;this.camMode=0;this.rig.root.position.copy(this.pos);}
  cycleCamMode(ui){this.camMode=(this.camMode+1)%3;if(ui)ui.toast(['BGMI SHOULDER CAM','CLOSE GUN VIEW','FRONT 3/4 MODEL INSPECT'][this.camMode],'cyan');}
  getForward(){return new THREE.Vector3(-Math.sin(this.yaw),0,-Math.cos(this.yaw));}
  getRight(){return new THREE.Vector3(Math.cos(this.yaw),0,-Math.sin(this.yaw));}
  getCamDir(){const v=new THREE.Vector3();this.camera.getWorldDirection(v);return v;}
  onJumpPressed(zg){if(this.dead||this.inVehicle)return;if(this.grounded){this.vy=zg?12.8:9.6;this.grounded=false;this.jumpsLeft=1;this.gliding=false;this.audio.playFootstep();}else if(this.jumpsLeft>0){this.jumpsLeft=0;this.gliding=true;this.vy=Math.max(this.vy,6.2);this.audio.playLaunchPad();}else this.gliding=false;}
  startReload(){if(this.reloading||this.ammo>=this.magSize||this.reserveAmmo<=0||this.inVehicle)return;this.reloading=true;this.reloadTimer=this.reloadTime;this.audio.playReload();}
  takeDamage(a,ui,game){if(this.dead)return;this.hp=Math.max(0,this.hp-a);this.camShake=Math.min(0.4,this.camShake+0.12);ui.flashHitVignette();if(this.hp<=0){this.dead=true;game.triggerGameOver('Eliminated in combat.');}}
  tryShoot(game){if(this.dead||this.inVehicle||this.reloading||this.fireCD>0)return;if(this.ammo<=0){this.startReload();return;}this.ammo--;this.fireCD=0.1;this.recoil=Math.min(1,this.recoil+0.4);this.flashTimer=0.055;this.camShake=Math.min(0.3,this.camShake+0.04);this.audio.playShot();const o=this.camera.position.clone(),d=this.camMode===2?this.getForward():this.getCamDir(),wh=this.world.collision.raycast(o,d,220);let bt=wh?wh.dist:220,ht=wh?'w':'n',ho=null,hp=wh?wh.point:o.clone().addScaledVector(d,220);const eh=game.enemies.raycastHit(o,d,bt);if(eh){bt=eh.dist;ht='e';ho=eh;hp=eh.point;}const ph=game.physics.raycastProps(o,d,bt);if(ph){bt=ph.dist;ht='p';ho=ph;hp=ph.point;}const mp=new THREE.Vector3();this.rig.muzzle.getWorldPosition(mp);game.physics.spawnTracer(mp,hp,0xffe49e,0.075);if(ht==='e'){const dm=ho.head?64:randInt(25,32),kl=game.enemies.damageEnemy(ho.enemy,dm,d,game);game.ui.showHitMarker(kl);game.ui.spawnDamageNumber(hp,dm,ho.head?'crit':'norm');game.physics.spawnBurst(hp,0xdc2626,7);this.audio.playHitMarker(kl);}else if(ht==='p'){game.physics.damageProp(ho.prop,35,d,game);game.physics.spawnBurst(hp,0xfacc15,6);}else if(ht==='w')game.physics.spawnBurst(hp,0xe5d9bd,5);if(this.ammo===0&&this.reserveAmmo>0)this.startReload();}
  update(dt,tm,keys,game){const zg=game.physics.zeroGTimer>0;this.fireCD=Math.max(0,this.fireCD-dt);this.recoil=Math.max(0,this.recoil-dt*6.8);this.camShake=Math.max(0,this.camShake-dt*1.9);this.adsBlend=damp(this.adsBlend,(this.ads&&!this.inVehicle&&!game.cityBuilder.active)?1:0,12,dt);if(this.reloading){this.reloadTimer-=dt;if(this.reloadTimer<=0){const tk=Math.min(this.magSize-this.ammo,this.reserveAmmo);this.ammo+=tk;this.reserveAmmo-=tk;this.reloading=false;}}this.rig.flashMesh.visible=this.flashTimer>0;this.rig.flashLight.intensity=this.flashTimer>0?4.5:0;this.flashTimer=Math.max(0,this.flashTimer-dt);if(this.inVehicle){this.pos.copy(this.inVehicle.pos);this.rig.root.visible=false;this._cam(dt,true);return;}this.rig.root.visible=true;let ix=0,iz=0;if(keys.KeyW)iz++;if(keys.KeyS)iz--;if(keys.KeyD)ix++;if(keys.KeyA)ix--;const w=new THREE.Vector3().addScaledVector(this.getForward(),iz).addScaledVector(this.getRight(),ix);if(w.lengthSq())w.normalize();const spKey=keys.ShiftLeft||keys.ShiftRight,spd=this.ads?4.4:(this.gliding?14.2:(spKey?12.2:6.8));this.vel.x=damp(this.vel.x,w.x*spd,this.grounded?14:5,dt);this.vel.z=damp(this.vel.z,w.z*spd,this.grounded?14:5,dt);this.pos.x+=this.vel.x*dt;this.pos.z+=this.vel.z*dt;this.world.collision.resolveXZ(this.pos,0.42,1.75);if(this.gliding&&game.physics.energy>0){game.physics.energy=Math.max(0,game.physics.energy-dt*10);if(this.vy<-2.2)this.vy=-2.2;if(game.physics.energy<=0)this.gliding=false;}else this.vy+=(zg?-3.8:-22.5)*dt;this.pos.y+=this.vy*dt;const gy=this.world.collision.getGroundY(this.pos.x,this.pos.z,this.pos.y,1.1);if(this.pos.y<=gy){this.pos.y=gy;this.vy=0;this.grounded=true;this.jumpsLeft=2;this.gliding=false;}else this.grounded=false;this.rig.root.position.copy(this.pos);this.rig.root.rotation.y=this.yaw;const r=this.rig,hs=Math.hypot(this.vel.x,this.vel.z),mv=hs>0.4&&this.grounded;if(mv){this.walkCycle+=dt*(spKey?12.8:8.4);}const sw=mv?Math.sin(this.walkCycle):0,amp=mv?(spKey?0.72:0.46):0,gl=this.gliding||(!this.grounded&&zg);r.legL.ring.visible=gl;r.legR.ring.visible=gl;r.body.rotation.x=damp(r.body.rotation.x,gl?-0.5:(mv&&spKey?-0.16:0),10,dt);r.legL.hip.rotation.x=sw*amp;r.legR.hip.rotation.x=-sw*amp;r.legL.kn.rotation.x=Math.max(0,-sw)*amp;r.legR.kn.rotation.x=Math.max(0,sw)*amp;r.torso.rotation.x=damp(r.torso.rotation.x,this.pitch*0.34,14,dt);r.headPivot.rotation.x=this.pitch*0.45;r.gunPivot.rotation.set(this.pitch*0.32+this.recoil*0.14,0,0);r.gunPivot.position.set(lerp(0.185,0.125,this.adsBlend),lerp(0.325,0.365,this.adsBlend),-0.2+this.recoil*0.075);r.updateArmIK();this._cam(dt,false);}
  _cam(dt,drv){const tf=drv?74:(this.camMode===2?48:lerp(this.camMode===1?56:66,38,this.adsBlend));this.camera.fov=damp(this.camera.fov,tf,12,dt);this.camera.updateProjectionMatrix();const rt=this.getRight(),fw=this.getForward(),lk=new THREE.Vector3(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch));let pv,ds,lt;if(drv){pv=new THREE.Vector3(this.pos.x,this.pos.y+2.25,this.pos.z);ds=pv.clone().addScaledVector(lk,-8.8);lt=pv.clone().addScaledVector(lk,24);}else if(this.camMode===2){pv=new THREE.Vector3(this.pos.x,this.pos.y+1.28,this.pos.z);ds=pv.clone().addScaledVector(fw,2.35).addScaledVector(rt,1.45).add(new THREE.Vector3(0,0.28,0));lt=pv.clone();}else{const bk=lerp(this.camMode===1?2.45:3.95,1.85,this.adsBlend),sh=lerp(this.camMode===1?0.68:0.72,0.5,this.adsBlend);pv=new THREE.Vector3(this.pos.x,this.pos.y+1.6,this.pos.z).addScaledVector(rt,sh);ds=pv.clone().addScaledVector(lk,-bk);lt=pv.clone().addScaledVector(lk,28);}const mg=this.world.terrainHeight(ds.x,ds.z)+0.45;if(ds.y<mg)ds.y=mg;this.camPosCur.lerp(ds,1-Math.exp(-16*dt));const s=this.camShake;this.camera.position.set(this.camPosCur.x+rand(-s,s)*0.25,this.camPosCur.y+rand(-s,s)*0.25,this.camPosCur.z+rand(-s,s)*0.25);this.camera.lookAt(lt);}
}
class VehicleManager{
  constructor(scene,world,tex,audio){this.scene=scene;this.world=world;this.tex=tex;this.audio=audio;this.list=[];this.reset();}
  reset(){while(this.list.length)this.scene.remove(this.list.pop().mesh);this.spawn('jeep',-5.5,2.2,0.12);this.spawn('buggy',6.2,-2.5,-0.35);this.spawn('buggy',4,-155,0);this.spawn('jeep',162,6,1.57);this.spawn('buggy',-14,162,0.4);this.spawn('jeep',-164,-12,1.2);}
  spawn(k,x,z,yaw=0){const g=new THREE.Group(),wh=[],pv=[],rb=new THREE.MeshStandardMaterial({color:0x1a1c1d,roughness:0.92}),rm=new THREE.MeshStandardMaterial({color:0x5c636a,metalness:0.8}),mt=new THREE.MeshStandardMaterial({color:0x262a2e,metalness:0.78}),mk=new THREE.MeshStandardMaterial({color:k==='jeep'?0x434d36:0x9b8255,roughness:0.65}),hl=new THREE.MeshStandardMaterial({color:0xfff3cc,emissive:0xffe099,emissiveIntensity:1.8}),mkW=(wx,wy,wz,r,w,s)=>{const p=new THREE.Group();p.position.set(wx,wy,wz);g.add(p);const h=new THREE.Group();p.add(h);const t=cylMesh(r,r,w,12,rb);t.rotation.z=Math.PI/2;h.add(t);const hb=cylMesh(r*0.5,r*0.5,w+0.03,8,rm);hb.rotation.z=Math.PI/2;h.add(hb);wh.push(h);if(s)pv.push(p);};if(k==='jeep'){const c=boxMesh(1.92,0.66,3.95,mk);c.position.y=0.78;g.add(c);const hd=boxMesh(1.76,0.36,1.32,mk);hd.position.set(0,1.12,-1.24);g.add(hd);const rf=boxMesh(1.84,0.12,2.38,mk);rf.position.set(0,1.84,0.35);g.add(rf);for(const sx of[-0.84,0.84]){const p1=cylMesh(0.05,0.05,0.78,6,mt);p1.position.set(sx,1.46,-0.74);g.add(p1);const p2=p1.clone();p2.position.z=1.46;g.add(p2);const l=cylMesh(0.12,0.12,0.08,10,hl,false);l.rotation.x=Math.PI/2;l.position.set(sx*0.72,0.92,-1.98);g.add(l);}mkW(-0.98,0.44,-1.25,0.44,0.32,true);mkW(0.98,0.44,-1.25,0.44,0.32,true);mkW(-0.98,0.44,1.25,0.44,0.32,false);mkW(0.98,0.44,1.25,0.44,0.32,false);}else{const tb=boxMesh(1.48,0.32,3.15,mk);tb.position.y=0.6;g.add(tb);const en=boxMesh(0.84,0.46,0.84,rm);en.position.set(0,0.95,1.15);g.add(en);for(const sx of[-0.62,0.62]){const ct=cylMesh(0.04,0.04,1.95,6,mt);ct.rotation.x=Math.PI/2;ct.position.set(sx,1.52,0.1);g.add(ct);}mkW(-0.92,0.36,-1.18,0.36,0.28,true);mkW(0.92,0.36,-1.18,0.36,0.28,true);mkW(-0.99,0.48,1.18,0.48,0.44,false);mkW(0.99,0.48,1.18,0.48,0.44,false);}const y=this.world.terrainHeight(x,z);g.position.set(x,y,z);g.rotation.y=yaw;this.scene.add(g);this.list.push({kind:k,name:k==='jeep'?'UAZ 4X4 JEEP':'DESERT BUGGY',mesh:g,wheels:wh,pivots:pv,pos:new THREE.Vector3(x,y,z),yaw,pitch:0,roll:0,speed:0,vy:0,steer:0,angVel:new THREE.Vector3(),maxSpd:k==='jeep'?24:31,accel:k==='jeep'?15:22,turnRate:k==='jeep'?1.85:2.55,rcd:0});}
  findNearest(pos,md=4.6){let b=null,bd=md;for(const v of this.list){const d=pos.distanceTo(v.pos);if(d<bd){bd=d;b=v;}}return b;}
  update(dt,tm,keys,game){const zg=game.physics.zeroGTimer>0;let drv=false,ds=0;for(const v of this.list){const me=game.player.inVehicle===v;v.rcd=Math.max(0,v.rcd-dt);const gy=this.world.collision.getGroundY(v.pos.x,v.pos.z,v.pos.y,1.4),air=v.pos.y>gy+0.25;if(me){drv=true;const bst=keys.ShiftLeft||keys.ShiftRight?1.32:1,thr=(keys.KeyW?1:0)-(keys.KeyS?1:0),st=(keys.KeyA?1:0)-(keys.KeyD?1:0),hb=!!keys.Space;v.steer=damp(v.steer,st*0.45,9,dt);if(!air){v.speed=hb?damp(v.speed,0,5.5,dt):(thr?clamp(v.speed+thr*v.accel*bst*dt,-11,v.maxSpd*bst):damp(v.speed,0,2.6,dt));v.yaw+=st*v.turnRate*(hb?1.5:1)*clamp(Math.abs(v.speed)/6.5,0,1)*(v.speed>=-0.2?1:-1)*dt;}game.player.yaw=damp(game.player.yaw,v.yaw,5.5,dt);ds=Math.abs(v.speed)/v.maxSpd;}else v.speed=damp(v.speed,0,air?0.4:4,dt);const fx=-Math.sin(v.yaw),fz=-Math.cos(v.yaw);v.pos.x+=fx*v.speed*dt;v.pos.z+=fz*v.speed*dt;this.world.collision.resolveXZ(v.pos,1.45,1.8);if(zg&&v.pos.distanceTo(game.player.pos)<46){v.vy+=((v.pos.y<5.5?2.4:-0.45))*dt;v.pitch+=0.35*dt;v.roll+=0.25*dt;}else{v.vy-=21*dt;if(air){v.pitch+=v.angVel.x*dt;v.roll+=v.angVel.z*dt;}}v.pos.y+=v.vy*dt;if(v.pos.y<=gy){v.pos.y=gy;v.vy=0;v.pitch=damp(v.pitch,0,10,dt);v.roll=damp(v.roll,0,10,dt);}v.wheels.forEach(w=>w.rotation.x-=v.speed*dt*2.1);v.pivots.forEach(p=>p.rotation.y=v.steer);v.mesh.position.copy(v.pos);v.mesh.rotation.set(v.pitch,v.yaw,v.roll);if(Math.abs(v.speed)>6&&v.rcd<=0)for(const e of game.enemies.list){if(!e.dead&&e.pos.distanceTo(v.pos)<2.25){v.rcd=0.25;const dm=Math.round(clamp(Math.abs(v.speed)*4.5,35,110)),kl=game.enemies.damageEnemy(e,dm,new THREE.Vector3(fx,0.5,fz),game);e.vy=11;e.flailTimer=2;game.ui.showHitMarker(kl);game.ui.spawnDamageNumber(e.pos.clone().add(new THREE.Vector3(0,1.6,0)),dm,'veh');this.audio.playVehicleImpact();}}}this.audio.updateEngine(ds,drv&&!game.paused);}
}
class PhysicsSandbox{
  constructor(scene,world,tex,audio){this.scene=scene;this.world=world;this.tex=tex;this.audio=audio;this.energy=100;this.maxEnergy=100;this.zeroGTimer=0;this.zeroGRadius=45;this.props=[];this.pts=[];this.tr=[];this.rg=[];this.dome=new THREE.Mesh(new THREE.SphereGeometry(45,24,14),new THREE.MeshBasicMaterial({color:0x38bdf8,transparent:true,opacity:0.09,wireframe:true,depthWrite:false}));this.dome.visible=false;scene.add(this.dome);for(let i=0;i<100;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.16,0.16),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.9}));m.visible=false;scene.add(m);this.pts.push({m,v:new THREE.Vector3(),life:0,max:1});}for(let i=0;i<28;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(0.035,0.035,1),new THREE.MeshBasicMaterial({color:0xffe49e,transparent:true,opacity:0.9}));m.visible=false;scene.add(m);this.tr.push({m,life:0,max:0.08});}for(let i=0;i<6;i++){const m=new THREE.Mesh(new THREE.RingGeometry(0.75,1,32).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x38bdf8,side:THREE.DoubleSide,transparent:true,opacity:0.85,depthWrite:false}));m.visible=false;scene.add(m);this.rg.push({m,life:0,max:0.6,maxR:18});}this.pc=0;this.tc=0;this.rc=0;this.spawnProps();}
  reset(){this.energy=100;this.zeroGTimer=0;this.dome.visible=false;while(this.props.length)this.scene.remove(this.props.pop().mesh);this.spawnProps();}
  spawnProps(){const wm=new THREE.MeshStandardMaterial({map:this.tex.woodCrate,roughness:0.85}),mm=new THREE.MeshStandardMaterial({map:this.tex.metalCrate,metalness:0.6}),bm=new THREE.MeshStandardMaterial({color:0x8b2f24,metalness:0.5});const sp=[[-5.2,-6.5,'wood'],[-4.1,-6.7,'metal'],[6.5,4.2,'metal'],[-9.5,-4,'barrel'],[14.2,2.2,'wood'],[0,-152,'wood'],[8,-172,'barrel'],[-10,-160,'metal'],[160,-18,'metal'],[168,-8,'barrel'],[186,-4,'wood'],[-12,158,'metal'],[6,166,'barrel'],[-162,-26,'wood'],[-182,-12,'barrel'],[0,-88,'barrel'],[0,88,'wood'],[88,0,'barrel'],[-88,0,'metal']];for(const[x,z,k]of sp){const sz=k==='metal'?1.1:1,ms=k==='barrel'?cylMesh(0.38,0.38,1.12,10,bm):boxMesh(sz,sz,sz,k==='metal'?mm:wm);ms.position.set(x,this.world.terrainHeight(x,z)+0.6,z);this.scene.add(ms);this.props.push({kind:k,mesh:ms,pos:ms.position.clone(),vel:new THREE.Vector3(),av:new THREE.Vector3(),rad:0.6,hp:k==='metal'?85:55,dead:false});}}
  activateZeroG(pp,ui){if(this.zeroGTimer>0){this.zeroGTimer=0;this.dome.visible=false;this.audio.playZeroGToggle(false);ui.toast('GRAVITY RESTORED','cyan');return;}if(this.energy<25){ui.toast('LOW AG ENERGY','red');return;}this.energy-=25;this.zeroGTimer=8;this.dome.position.copy(pp);this.dome.visible=true;this.audio.playZeroGToggle(true);ui.toast('ANTI-GRAVITY ACTIVE (8S)','cyan');this.spawnRing(pp.clone().add(new THREE.Vector3(0,0.3,0)),0x38bdf8,26);for(const p of this.props)if(!p.dead&&p.pos.distanceTo(pp)<45){p.vel.y+=rand(2,4);p.av.set(rand(-1,1),rand(-1,1),rand(-1,1));}}
  shockwaveSlam(o,game){if(this.energy<30){game.ui.toast('NEED 30 ENERGY','red');return;}this.energy-=30;this.audio.playShockwave();this.spawnRing(o.clone().add(new THREE.Vector3(0,0.3,0)),0x7dd3fc,22);game.ui.toast('SHOCKWAVE SLAM!','cyan');for(const p of this.props){if(p.dead)continue;const d=p.pos.distanceTo(o);if(d<20&&d>0.1){const k=1-d/20,dr=p.pos.clone().sub(o).setY(0).normalize();p.vel.addScaledVector(dr,22*k);p.vel.y+=14*k;}}for(const e of game.enemies.list){if(e.dead)continue;const d=e.pos.distanceTo(o);if(d<20&&d>0.1){const k=1-d/20,dr=e.pos.clone().sub(o).setY(0).normalize();e.vel.addScaledVector(dr,18*k);e.vy=12*k+5;e.flailTimer=3;game.enemies.damageEnemy(e,Math.round(45*k+12),dr,game);}}}
  raycastProps(o,d,md){let bt=md,b=null;for(const p of this.props){if(p.dead)continue;const oc=p.pos.clone().sub(o),pr=oc.dot(d);if(pr>0&&pr<bt&&oc.lengthSq()-pr*pr<p.rad*p.rad){bt=pr;b={dist:pr,prop:p,point:o.clone().addScaledVector(d,pr)};}}return b;}
  damageProp(p,dm,d,game){p.hp-=dm;p.vel.addScaledVector(d,5);p.vel.y+=2;if(p.hp<=0&&!p.dead){p.dead=true;this.scene.remove(p.mesh);this.spawnBurst(p.pos,p.kind==='barrel'?0xf97316:0xa16207,18);if(p.kind==='barrel')this.audio.playShockwave();game.enemies.spawnLoot(p.pos,Math.random()<0.5?'coin':'med');}}
  spawnBurst(pos,hex,n=8){for(let i=0;i<n;i++){const p=this.pts[this.pc++%this.pts.length];p.m.visible=true;p.m.position.copy(pos);p.m.material.color.setHex(hex);p.v.set(rand(-5,5),rand(1.5,7),rand(-5,5));p.life=p.max=rand(0.3,0.65);}}
  spawnTracer(a,b,hex,dur=0.075){const t=this.tr[this.tc++%this.tr.length];t.m.visible=true;t.m.position.copy(a).add(b).multiplyScalar(0.5);t.m.scale.set(1,1,Math.max(0.2,a.distanceTo(b)));t.m.lookAt(b);t.m.material.color.setHex(hex);t.life=t.max=dur;}
  spawnRing(pos,hex,mr=16){const r=this.rg[this.rc++%this.rg.length];r.m.visible=true;r.m.position.copy(pos);r.m.material.color.setHex(hex);r.life=r.max=0.58;r.maxR=mr;}
  update(dt,tm,game){const zg=this.zeroGTimer>0;if(zg){this.zeroGTimer=Math.max(0,this.zeroGTimer-dt);this.dome.rotation.y=tm*0.14;this.dome.position.copy(game.player.pos);if(this.zeroGTimer<=0){this.dome.visible=false;this.audio.playZeroGToggle(false);}}else this.energy=Math.min(100,this.energy+dt*5.5);for(const p of this.props){if(p.dead)continue;if(zg&&p.pos.distanceTo(game.player.pos)<45){p.vel.y+=(p.pos.y<6?2.6:-0.45)*dt;p.vel.multiplyScalar(0.99);}else{p.vel.y-=18*dt;p.vel.x*=0.96;p.vel.z*=0.96;}p.pos.addScaledVector(p.vel,dt);const gy=this.world.collision.getGroundY(p.pos.x,p.pos.z,p.pos.y,1)+0.55;if(p.pos.y<gy){p.pos.y=gy;p.vel.y=0;}p.mesh.position.copy(p.pos);p.mesh.rotation.x+=p.av.x*dt;p.mesh.rotation.y+=p.av.y*dt;}for(const p of this.pts){if(p.life<=0)continue;p.life-=dt;if(p.life<=0)p.m.visible=false;else{p.v.y-=14*dt;p.m.position.addScaledVector(p.v,dt);p.m.material.opacity=p.life/p.max;}}for(const t of this.tr){if(t.life<=0)continue;t.life-=dt;if(t.life<=0)t.m.visible=false;else t.m.material.opacity=(t.life/t.max)*0.9;}for(const r of this.rg){if(r.life<=0)continue;r.life-=dt;if(r.life<=0)r.m.visible=false;else{const k=1-r.life/r.max;r.m.scale.setScalar(lerp(0.6,r.maxR,k));r.m.material.opacity=(1-k)*0.85;}}}
}


// ====== GLOCK 19 GEN 4 (9x19mm) + BLOWBACK + SIDE-EJECTING BRASS CASINGS + ARMORY ======
function makeGlockDecals() {
  const mk = (w, h, draw, clampEdge = true) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding;
    t.wrapS = t.wrapT = clampEdge ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping; return t;
  };
  const slideTex = mk(1024, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h); ctx.fillStyle = 'rgba(218,226,238,0.92)'; ctx.font = 'bold 92px sans-serif'; ctx.fillText('19   Gen4', 48, 106);
    ctx.font = 'bold 52px sans-serif'; ctx.fillText('AUSTRIA   9x19', 52, 196);
    ctx.strokeStyle = 'rgba(210,218,230,0.88)'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(776, 174, 26, 0, 6.28); ctx.stroke();
    ctx.beginPath(); ctx.arc(776, 174, 9, 0, 6.28); ctx.fill();
    ctx.beginPath(); ctx.moveTo(836,148); ctx.lineTo(888,148); ctx.lineTo(888,178); ctx.lineTo(862,200); ctx.lineTo(836,178); ctx.closePath(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(940,146); ctx.lineTo(966,172); ctx.lineTo(940,198); ctx.lineTo(914,172); ctx.closePath(); ctx.stroke();
  });
  const hoodTex = mk(512, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h); ctx.fillStyle = 'rgba(226,232,240,0.95)'; ctx.font = 'bold 148px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('9x19', 256, 132);
  });
  const stippleTex = mk(128, 128, (ctx) => {
    ctx.fillStyle = '#0c0d10'; ctx.fillRect(0,0,128,128);
    for (let y=0;y<8;y++) for (let x=0;x<8;x++) { const gx=x*16+2,gy=y*16+2,g=ctx.createLinearGradient(gx,gy,gx+12,gy+12); g.addColorStop(0,'#4f545c'); g.addColorStop(0.5,'#26292e'); g.addColorStop(1,'#101215'); ctx.fillStyle=g; ctx.fillRect(gx,gy,12,12); }
  }, false);
  stippleTex.repeat.set(2, 4);
  return { slideTex, hoodTex, stippleTex };
}
function buildGlock19Fallback(decals, isEn = false) {
  const grp = new THREE.Group();
  const slideM = new THREE.MeshStandardMaterial({ color: isEn ? 0x2a2426 : 0x16191e, roughness: 0.34, metalness: 0.88 });
  const serrM = new THREE.MeshStandardMaterial({ color: 0x0b0c0e, roughness: 0.58, metalness: 0.7 });
  const polyM = new THREE.MeshStandardMaterial({ color: isEn ? 0x241d1e : 0x131518, roughness: 0.62, metalness: 0.04 });
  const stipM = new THREE.MeshStandardMaterial({ map: decals.stippleTex, roughness: 0.72, metalness: 0.04 });
  const brlM = new THREE.MeshStandardMaterial({ color: 0x1c2026, roughness: 0.25, metalness: 0.92 });
  const rifM = new THREE.MeshStandardMaterial({ color: 0x454c56, roughness: 0.22, metalness: 0.92 });
  const ctrlM = new THREE.MeshStandardMaterial({ color: 0x23272e, roughness: 0.30, metalness: 0.90 });
  const dMat = new THREE.MeshBasicMaterial({ map: decals.slideTex, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  const hMat = new THREE.MeshBasicMaterial({ map: decals.hoodTex, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  const slideGrp = new THREE.Group(); slideGrp.name = 'Glock_Slide'; grp.add(slideGrp);
  const sRear = boxMesh(0.0255, 0.0225, 0.065, slideM); sRear.position.set(0, 0.01125, 0.0545); slideGrp.add(sRear);
  const sPortL = boxMesh(0.0148, 0.0225, 0.030, slideM); sPortL.position.set(-0.0054, 0.01125, 0.007); slideGrp.add(sPortL);
  const sPortLow = boxMesh(0.0108, 0.0105, 0.030, slideM); sPortLow.position.set(0.0073, 0.00525, 0.007); slideGrp.add(sPortLow);
  const sFront = boxMesh(0.0255, 0.0225, 0.079, slideM); sFront.position.set(0, 0.01125, -0.0475); slideGrp.add(sFront);
  for (const sx of [-1, 1]) for (let i = 0; i < 7; i++) { const sr = boxMesh(0.0011, 0.0182, 0.0015, serrM); sr.position.set(sx*0.0129, 0.0105, 0.078 - i*0.00315); slideGrp.add(sr); }
  const decal = new THREE.Mesh(new THREE.PlaneGeometry(0.058, 0.0145), dMat); decal.position.set(-0.01295, 0.011, -0.045); decal.rotation.y = -Math.PI/2; slideGrp.add(decal);
  const decalR = decal.clone(); decalR.position.x = 0.01295; decalR.rotation.y = Math.PI/2; slideGrp.add(decalR);
  const fs = boxMesh(0.0045, 0.0044, 0.0076, ctrlM); fs.position.set(0, 0.0247, -0.0796); slideGrp.add(fs);
  const rsB = boxMesh(0.0192, 0.0019, 0.013, ctrlM); rsB.position.set(0, 0.0235, 0.077); slideGrp.add(rsB);
  for (const s of [-1, 1]) { const rw = boxMesh(0.0068, 0.0032, 0.013, ctrlM); rw.position.set(s*0.0055, 0.026, 0.077); slideGrp.add(rw); }
  const brl = cylMesh(0.0070, 0.0070, 0.102, 20, brlM); brl.rotation.x = Math.PI/2; brl.position.set(0, 0.0125, -0.036); grp.add(brl);
  const hood = boxMesh(0.0154, 0.014, 0.025, brlM); hood.position.set(0, 0.0128, 0.002); grp.add(hood);
  const hDec = new THREE.Mesh(new THREE.PlaneGeometry(0.015, 0.006), hMat); hDec.position.set(0.0081, 0.014, 0.002); hDec.rotation.y = Math.PI/2; grp.add(hDec);
  for (let l = 0; l < 6; l++) { const a = (l/6)*6.28; const rL = cylMesh(0.0005, 0.0005, 0.042, 6, rifM); rL.rotation.x = Math.PI/2; rL.rotation.z = 0.15; rL.position.set(Math.cos(a)*0.0042, 0.0125+Math.sin(a)*0.0042, -0.064); grp.add(rL); }
  const fr = boxMesh(0.028, 0.014, 0.170, polyM); fr.position.set(0, -0.007, 0.002); grp.add(fr);
  const grip = boxMesh(0.030, 0.098, 0.050, polyM); grip.position.set(0, -0.059, 0.072); grip.rotation.x = -0.38; grp.add(grip);
  for (const s of [-1, 1]) { const st = boxMesh(0.001, 0.058, 0.030, stipM); st.position.set(s*0.0154, -0.060, 0.072); st.rotation.x = -0.38; grp.add(st); }
  const gdB = boxMesh(0.0136, 0.0065, 0.054, polyM); gdB.position.set(0, -0.0448, 0.005); grp.add(gdB);
  const gdF = boxMesh(0.0136, 0.028, 0.0065, polyM); gdF.position.set(0, -0.029, -0.019); grp.add(gdF);
  const trig = boxMesh(0.0076, 0.020, 0.006, polyM); trig.position.set(0, -0.029, 0.011); trig.rotation.x = -0.25; grp.add(trig);
  const safe = boxMesh(0.002, 0.014, 0.004, ctrlM); safe.position.set(0, -0.030, 0.007); grp.add(safe);
  const magP = boxMesh(0.0284, 0.008, 0.047, ctrlM); magP.position.set(0, -0.107, 0.091); grp.add(magP);
  return { grp, slideGrp };
}

class ShellManager {
  constructor(scene, world, audio) {
    this.scene = scene; this.world = world; this.audio = audio; this.shells = []; this.cur = 0; this.tmpl = null;
    const brassM = new THREE.MeshStandardMaterial({ color: 0xe6ad3e, roughness: 0.20, metalness: 0.96 });
    const primM = new THREE.MeshStandardMaterial({ color: 0xcbc6be, roughness: 0.28, metalness: 0.92 });
    for (let i = 0; i < 40; i++) {
      const g = new THREE.Group();
      const c = cylMesh(0.014, 0.014, 0.056, 10, brassM, false); c.rotation.x = Math.PI/2; g.add(c);
      const rim = cylMesh(0.0155, 0.0155, 0.008, 10, brassM, false); rim.rotation.x = Math.PI/2; rim.position.z = 0.026; g.add(rim);
      const pr = cylMesh(0.007, 0.007, 0.004, 8, primM, false); pr.rotation.x = Math.PI/2; pr.position.z = 0.030; g.add(pr);
      g.visible = false; scene.add(g);
      this.shells.push({ g, v: new THREE.Vector3(), rv: new THREE.Vector3(), life: 0, bounces: 0 });
    }
  }
  setGLBTemplate(sc) {
    this.tmpl = sc;
    for (const s of this.shells) {
      while (s.g.children.length) s.g.remove(s.g.children[0]);
      const c = sc.clone(true); c.scale.setScalar(2.6); s.g.add(c);
    }
  }
  eject(portWorldPos, rightDir, fwdDir, upDir = new THREE.Vector3(0, 1, 0), quiet = false) {
    const s = this.shells[this.cur++ % this.shells.length];
    s.g.visible = true; s.g.position.copy(portWorldPos); s.life = 2.6; s.bounces = 0; s.quiet = quiet;
    s.v.copy(rightDir).multiplyScalar(rand(2.6, 4.0)).addScaledVector(upDir, rand(1.9, 2.9)).addScaledVector(fwdDir, rand(-1.0, -0.3));
    s.rv.set(rand(-22, 22), rand(-18, 18), rand(-26, 26));
  }
  update(dt, zeroG) {
    for (const s of this.shells) {
      if (s.life <= 0) continue; s.life -= dt;
      if (s.life <= 0) { s.g.visible = false; continue; }
      s.v.y -= (zeroG ? -1.8 : 13.5) * dt;
      s.g.position.addScaledVector(s.v, dt);
      s.g.rotation.x += s.rv.x * dt; s.g.rotation.y += s.rv.y * dt; s.g.rotation.z += s.rv.z * dt;
      const gy = this.world.collision.getGroundY(s.g.position.x, s.g.position.z, s.g.position.y, 0.8) + 0.03;
      if (s.g.position.y < gy) {
        s.g.position.y = gy;
        if (Math.abs(s.v.y) > 0.7 && s.bounces < 2) {
          s.v.y = -s.v.y * 0.42; s.v.x *= 0.62; s.v.z *= 0.62; s.rv.multiplyScalar(0.55); s.bounces++;
          if (!s.quiet && this.audio.playShellClink) this.audio.playShellClink();
        } else { s.v.set(0, 0, 0); s.rv.multiplyScalar(0.75); }
      }
    }
  }
}
function equipGlockOnSoldier(rig, decals, isEn, glbModel) {
  const pivot = rig.gunPivot;
  pivot.children.forEach(ch => { if (ch !== rig.muzzle && ch !== rig.flashMesh && ch !== rig.flashLight) ch.visible = false; });
  const wrap = new THREE.Group(); wrap.scale.setScalar(2.45);
  let slideNode = null;
  if (glbModel) {
    const m = glbModel.clone(true);
    m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; if (isEn && o.material && o.material.name === 'Tenifer') { o.material = o.material.clone(); o.material.color.setHex(0x3a2426); } } });
    slideNode = m.getObjectByName('Glock_Slide') || m;
    const dMat = new THREE.MeshBasicMaterial({ map: decals.slideTex, transparent: true, depthWrite: false, side: THREE.DoubleSide });
    const dL = new THREE.Mesh(new THREE.PlaneGeometry(0.058, 0.0145), dMat); dL.position.set(-0.0130, 0.011, -0.045); dL.rotation.y = -Math.PI/2; slideNode.add(dL);
    const dR = dL.clone(); dR.position.x = 0.0130; dR.rotation.y = Math.PI/2; slideNode.add(dR);
    const hDec = new THREE.Mesh(new THREE.PlaneGeometry(0.015, 0.006), new THREE.MeshBasicMaterial({ map: decals.hoodTex, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
    hDec.position.set(0.0082, 0.014, 0.002); hDec.rotation.y = Math.PI/2; m.add(hDec);
    wrap.add(m);
  } else {
    const fb = buildGlock19Fallback(decals, isEn); slideNode = fb.slideGrp; wrap.add(fb.grp);
  }
  const gM = new THREE.MeshStandardMaterial({ color: isEn ? 0x221717 : 0x26231e, roughness: 0.78 });
  const kM = new THREE.MeshStandardMaterial({ color: 0x3b3f44, roughness: 0.4, metalness: 0.6 });
  const rH = boxMesh(0.042, 0.052, 0.058, gM); rH.position.set(0.004, -0.056, 0.068); wrap.add(rH);
  const rK = boxMesh(0.044, 0.016, 0.018, kM); rK.position.set(0.006, -0.046, 0.042); wrap.add(rK);
  const lH = boxMesh(0.046, 0.046, 0.052, gM); lH.position.set(-0.012, -0.058, 0.052); wrap.add(lH);
  pivot.add(wrap);
  rig.muzzle.position.set(0, 0.032, -0.24);
  rig.flashMesh.position.set(0, 0.032, -0.34); rig.flashMesh.scale.setScalar(0.85);
  rig.flashLight.position.set(0, 0.04, -0.28);
  const ejPort = new THREE.Object3D(); ejPort.position.set(0.045, 0.048, 0.012); pivot.add(ejPort);
  rig._glockWrap = wrap; rig._glockSlide = slideNode; rig._slideKick = 0; rig._ejPort = ejPort;
  rig._baseSlideZ = slideNode ? slideNode.position.z : 0;
}

function initGlock19Integration(game) {
  const decals = makeGlockDecals(); game._glockDecals = decals;
  game.shells = new ShellManager(game.scene, game.world, game.audio);
  equipGlockOnSoldier(game.player.rig, decals, false, null);
  game.enemies.list.forEach(e => equipGlockOnSoldier(e.rig, decals, true, null));
  // Local standalone mode: uses built-in procedural Glock 19 Gen 4 + decals + rifling + brass shells cleanly.
  const origSpawn = game.enemies.spawnWave.bind(game.enemies);
  game.enemies.spawnWave = (wn, ui) => { origSpawn(wn, ui); game.enemies.list.forEach(e => { if (!e.rig._glockWrap) equipGlockOnSoldier(e.rig, decals, true, game._glockGLB || null); }); };
  game.armoryOpen = false;
  game.toggleArmory = () => {
    game.armoryOpen = !game.armoryOpen;
    const ov = document.getElementById('armory-overlay');
    if (ov) ov.classList.toggle('show', game.armoryOpen);
    const fr = document.getElementById('armory-frame');
    if (game.armoryOpen && fr && !fr.getAttribute('src')) fr.setAttribute('src', window.__GLOCK_BLOB_URL || (window.__GLOCK_BLOB_URL = URL.createObjectURL(new Blob([EMBED_GLOCK_VIEWER_HTML], { type: 'text/html;charset=utf-8' }))));
    if (game.armoryOpen) { game.mouseDown = false; game.player.ads = false; try { if (document.pointerLockElement) document.exitPointerLock(); } catch {} }
    game.ui.el('qc-armory')?.classList.toggle('active', game.armoryOpen);
  };
  document.getElementById('btn-armory')?.addEventListener('click', () => game.toggleArmory());
  document.getElementById('armory-close')?.addEventListener('click', () => game.toggleArmory());
  document.getElementById('qc-armory')?.addEventListener('click', () => game.toggleArmory());
  window.addEventListener('keydown', e => { if (e.code === 'KeyI' && !e.repeat) game.toggleArmory(); if (e.code === 'Escape' && game.armoryOpen) game.toggleArmory(); });
  const origPShoot = game.player.tryShoot.bind(game.player);
  game.player.tryShoot = (gm) => {
    const prevAmmo = game.player.ammo; origPShoot(gm);
    if (game.player.ammo < prevAmmo) {
      game.player.rig._slideKick = 1.0;
      const pp = new THREE.Vector3(); game.player.rig._ejPort.getWorldPosition(pp);
      game.shells.eject(pp, game.player.getRight(), game.player.getForward(), new THREE.Vector3(0,1,0), false);
    }
  };
  const origTakeDmgArm = game.player.takeDamage.bind(game.player);
  game.player.takeDamage = (a, ui, gm) => { if (game.armoryOpen) return; origTakeDmgArm(a, ui, gm); };
  const origLoop = game._loop.bind(game);
  const lastEnemyFlash = new WeakMap(); let lastT = performance.now();
  game._loop = (now) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000)); lastT = now;
    if (!game.paused && !game.armoryOpen) {
      const pr = game.player.rig;
      if (pr._glockSlide) {
        pr._slideKick = Math.max(0, pr._slideKick - dt * 11.5);
        const lockBack = game.player.reloading && game.player.reloadTimer > 0.25 ? 0.026 : 0;
        pr._glockSlide.position.z = pr._baseSlideZ + Math.max(pr._slideKick * 0.032, lockBack);
      }
      for (const e of game.enemies.list) {
        const er = e.rig; if (!er._glockSlide) continue;
        const fired = e.flt > 0.01 && !lastEnemyFlash.get(e); lastEnemyFlash.set(e, e.flt > 0.01);
        if (fired) { er._slideKick = 1.0; const pp = new THREE.Vector3(); er._ejPort.getWorldPosition(pp); game.shells.eject(pp, new THREE.Vector3(Math.cos(e.yaw),0,-Math.sin(e.yaw)), new THREE.Vector3(-Math.sin(e.yaw),0,-Math.cos(e.yaw)), new THREE.Vector3(0,1,0), true); }
        er._slideKick = Math.max(0, er._slideKick - dt * 11.5);
        er._glockSlide.position.z = er._baseSlideZ + er._slideKick * 0.030;
      }
      game.shells.update(dt, game.physics.zeroGTimer > 0);
    }
    origLoop(now);
  };
}


// ====== 5-WEAPON ARSENAL SYSTEM (GLOCK 19 GEN 4 + UMP45 + M416 + AKM + AWM) ======
const WEAPONS = [
  { id:'glock', key:1, name:'GLOCK 19', full:'GLOCK 19 GEN 4 • 9MM', dmg:28, head:62, mag:17, res:180, rate:0.145, reload:1.15, recoil:0.32, shake:0.032, fov:50, color:0xffe49e, muzzleZ:-0.26, snd:'glock' },
  { id:'ump45', key:2, name:'UMP45', full:'UMP45 SMG • .45 ACP', dmg:26, head:52, mag:25, res:180, rate:0.085, reload:1.4, recoil:0.28, shake:0.028, fov:44, color:0xfde68a, muzzleZ:-0.48, snd:'smg' },
  { id:'m416', key:3, name:'M416', full:'M416 AR • 5.56MM', dmg:32, head:68, mag:30, res:180, rate:0.105, reload:1.65, recoil:0.36, shake:0.038, fov:38, color:0xfff1b8, muzzleZ:-0.62, snd:'ar' },
  { id:'akm', key:4, name:'AKM', full:'AKM RIFLE • 7.62MM', dmg:44, head:88, mag:30, res:150, rate:0.135, reload:1.85, recoil:0.52, shake:0.056, fov:40, color:0xfdba74, muzzleZ:-0.66, snd:'akm' },
  { id:'awm', key:5, name:'AWM', full:'AWM SNIPER • .338 MAG', dmg:120, head:220, mag:5, res:35, rate:0.95, reload:2.25, recoil:0.9, shake:0.11, fov:22, color:0x7dd3fc, muzzleZ:-0.88, snd:'awm' }
];
function buildExtraGunMesh(id) {
  const g = new THREE.Group();
  const steel = new THREE.MeshStandardMaterial({ color: 0x1e2228, roughness: 0.34, metalness: 0.86 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x13161b, roughness: 0.62, metalness: 0.16 });
  const olive = new THREE.MeshStandardMaterial({ color: 0x455336, roughness: 0.66, metalness: 0.18 });
  const wood = new THREE.MeshStandardMaterial({ color: 0x6f4324, roughness: 0.72, metalness: 0.05 });
  const tan = new THREE.MeshStandardMaterial({ color: 0x8b7753, roughness: 0.64, metalness: 0.12 });
  const lens = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.15, metalness: 0.9, emissive: 0x0c4a6e, emissiveIntensity: 0.45 });
  if (id === 'ump45') {
    const body = boxMesh(0.065, 0.09, 0.34, dark); body.position.set(0, 0.02, -0.14); g.add(body);
    const mag = boxMesh(0.036, 0.17, 0.048, dark); mag.position.set(0, -0.09, -0.18); g.add(mag);
    const brl = cylMesh(0.017, 0.017, 0.20, 12, steel); brl.rotation.x = Math.PI/2; brl.position.set(0, 0.028, -0.37); g.add(brl);
    const grp = boxMesh(0.034, 0.085, 0.04, dark); grp.position.set(0, -0.055, -0.27); g.add(grp);
    const stk = boxMesh(0.03, 0.045, 0.18, steel); stk.position.set(0, 0.02, 0.10); g.add(stk);
    const sight = boxMesh(0.04, 0.038, 0.065, steel); sight.position.set(0, 0.08, -0.10); g.add(sight);
  } else if (id === 'm416') {
    const rec = boxMesh(0.068, 0.095, 0.30, steel); rec.position.set(0, 0.02, -0.10); g.add(rec);
    const hg = boxMesh(0.056, 0.062, 0.24, tan); hg.position.set(0, 0.024, -0.32); g.add(hg);
    const brl = cylMesh(0.013, 0.013, 0.26, 12, steel); brl.rotation.x = Math.PI/2; brl.position.set(0, 0.028, -0.49); g.add(brl);
    const mag = boxMesh(0.036, 0.15, 0.058, tan); mag.position.set(0, -0.08, -0.18); mag.rotation.x = 0.22; g.add(mag);
    const stk = boxMesh(0.05, 0.09, 0.21, dark); stk.position.set(0, 0.01, 0.15); g.add(stk);
    const holo = boxMesh(0.044, 0.046, 0.08, steel); holo.position.set(0, 0.09, -0.10); g.add(holo);
    const gl = boxMesh(0.036, 0.028, 0.008, lens, false); gl.position.set(0, 0.092, -0.142); g.add(gl);
    const fg = boxMesh(0.03, 0.08, 0.034, dark); fg.position.set(0, -0.042, -0.32); g.add(fg);
  } else if (id === 'akm') {
    const rec = boxMesh(0.068, 0.095, 0.30, steel); rec.position.set(0, 0.02, -0.10); g.add(rec);
    const hg = boxMesh(0.056, 0.064, 0.24, wood); hg.position.set(0, 0.018, -0.32); g.add(hg);
    const stk = boxMesh(0.048, 0.098, 0.24, wood); stk.position.set(0, -0.01, 0.16); stk.rotation.x = -0.12; g.add(stk);
    const brl = cylMesh(0.013, 0.013, 0.28, 12, steel); brl.rotation.x = Math.PI/2; brl.position.set(0, 0.032, -0.52); g.add(brl);
    const m1 = boxMesh(0.036, 0.11, 0.058, steel); m1.position.set(0, -0.06, -0.18); m1.rotation.x = 0.28; g.add(m1);
    const m2 = boxMesh(0.034, 0.11, 0.052, steel); m2.position.set(0, -0.14, -0.22); m2.rotation.x = 0.56; g.add(m2);
    const fs = boxMesh(0.016, 0.05, 0.022, steel); fs.position.set(0, 0.055, -0.58); g.add(fs);
  } else if (id === 'awm') {
    const ch = boxMesh(0.072, 0.09, 0.58, olive); ch.position.set(0, 0.01, -0.12); g.add(ch);
    const brl = cylMesh(0.016, 0.014, 0.56, 14, steel); brl.rotation.x = Math.PI/2; brl.position.set(0, 0.036, -0.58); g.add(brl);
    const mb = boxMesh(0.038, 0.038, 0.08, steel); mb.position.set(0, 0.036, -0.86); g.add(mb);
    const sc = cylMesh(0.032, 0.026, 0.30, 14, steel); sc.rotation.x = Math.PI/2; sc.position.set(0, 0.102, -0.14); g.add(sc);
    const sl = cylMesh(0.024, 0.024, 0.01, 12, lens, false); sl.rotation.x = Math.PI/2; sl.position.set(0, 0.102, -0.292); g.add(sl);
    const stk = boxMesh(0.052, 0.11, 0.24, olive); stk.position.set(0, -0.005, 0.24); g.add(stk);
    const mag = boxMesh(0.038, 0.09, 0.078, steel); mag.position.set(0, -0.06, -0.10); g.add(mag);
    const bp1 = cylMesh(0.008, 0.008, 0.16, 8, steel); bp1.position.set(-0.06, -0.09, -0.40); bp1.rotation.z = -0.35; g.add(bp1);
    const bp2 = bp1.clone(); bp2.position.x = 0.06; bp2.rotation.z = 0.35; g.add(bp2);
  }
  g.visible = false; return g;
}
class WeaponManager {
  constructor(game) {
    this.game = game; this.unlocked = new Set(['glock']); this.activeIdx = 0;
    this.state = {}; WEAPONS.forEach(w => { this.state[w.id] = { ammo: w.mag, reserve: w.res }; });
    this.meshes = {}; WEAPONS.forEach(w => { if (w.id !== 'glock') { const m = buildExtraGunMesh(w.id); game.player.rig.gunPivot.add(m); this.meshes[w.id] = m; } });
    this.pickups = []; this._spawnStarterPickup();
    this.select(0, true);
  }
  _spawnStarterPickup() {
    const g = new THREE.Group(); const y = this.game.world.terrainHeight(9, -15);
    const base = cylMesh(0.9, 1.0, 0.12, 16, new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.45 }), false); g.add(base);
    const gun = buildExtraGunMesh('ump45'); gun.visible = true; gun.scale.setScalar(2.4); gun.position.set(0, 0.9, 0.3); g.add(gun);
    g.position.set(9, y + 0.08, -15); this.game.scene.add(g);
    this.pickups.push({ g, gun, id: 'ump45', pos: new THREE.Vector3(9, y + 0.08, -15), collected: false });
  }
  cur() { return WEAPONS[this.activeIdx]; }
  syncGlockWrap() {
    const wr = this.game.player.rig._glockWrap;
    if (wr) { wr.scale.setScalar(2.05); wr.position.set(0, 0.015, -0.10); wr.visible = (this.cur().id === 'glock'); }
  }
  select(idx, silent = false) {
    const w = WEAPONS[idx]; if (!w || !this.unlocked.has(w.id)) { if (!silent) this.game.ui.toast(`${w ? w.name : 'GUN'} LOCKED • LOOT DROPS/GIFTS`, 'red'); return; }
    const prev = this.cur(); this.state[prev.id] = { ammo: this.game.player.ammo, reserve: this.game.player.reserveAmmo };
    this.activeIdx = idx; const st = this.state[w.id], p = this.game.player;
    p.magSize = w.mag; p.ammo = st.ammo; p.reserveAmmo = st.reserve; p.reloadTime = w.reload; p.reloading = false; p.reloadTimer = 0; p.fireCD = 0;
    this.syncGlockWrap();
    Object.keys(this.meshes).forEach(k => { this.meshes[k].visible = (k === w.id); });
    p.rig.muzzle.position.set(0, 0.032, w.muzzleZ); p.rig.flashMesh.position.set(0, 0.032, w.muzzleZ - 0.1);
    p.rig.flashLight.position.set(0, 0.04, w.muzzleZ - 0.05);
    const lbl = document.getElementById('ammo-sub'); if (lbl) lbl.textContent = w.full;
    if (!silent) { if (this.game.audio.playWeaponSwitch) this.game.audio.playWeaponSwitch(); this.game.ui.toast(`EQUIPPED ${w.name}`, 'gold'); }
    this.renderStrip();
  }
  cycle(dir = 1) {
    for (let s = 1; s <= WEAPONS.length; s++) { const i = (this.activeIdx + dir * s + WEAPONS.length) % WEAPONS.length; if (this.unlocked.has(WEAPONS[i].id)) { this.select(i); return; } }
  }
  unlock(id, autoEquip = true) {
    const idx = WEAPONS.findIndex(w => w.id === id); if (idx < 0) return false;
    const wasNew = !this.unlocked.has(id); this.unlocked.add(id);
    const w = WEAPONS[idx]; this.state[id].reserve = Math.min(360, this.state[id].reserve + w.mag * 3);
    if (this.cur().id === id) this.game.player.reserveAmmo = this.state[id].reserve;
    if (wasNew && autoEquip) this.select(idx, false); else this.renderStrip();
    return wasNew;
  }
  unlockNextRandom() {
    const locked = WEAPONS.filter(w => !this.unlocked.has(w.id));
    if (locked.length) { const pick = locked[0]; this.unlock(pick.id, true); return pick.name; }
    this.refillAll(); return null;
  }
  refillAll() {
    WEAPONS.forEach(w => { if (this.unlocked.has(w.id)) this.state[w.id].reserve = Math.min(360, this.state[w.id].reserve + w.mag * 2); });
    this.game.player.reserveAmmo = this.state[this.cur().id].reserve; this.renderStrip();
  }
  update(dt, tm) {
    this.state[this.cur().id] = { ammo: this.game.player.ammo, reserve: this.game.player.reserveAmmo };
    for (const pk of this.pickups) { if (pk.collected) continue; pk.gun.rotation.y = tm * 1.8; pk.gun.position.y = 0.9 + Math.sin(tm * 3) * 0.14; if (this.game.player.pos.distanceTo(pk.pos) < 2.6) { pk.collected = true; pk.g.visible = false; this.unlock(pk.id, true); this.game.audio.playLootPickup(); this.game.ui.toast('UNLOCKED UMP45 SMG!', 'gold'); } }
  }
  renderStrip() {
    const el = document.getElementById('weapon-strip'); if (!el) return;
    el.innerHTML = WEAPONS.map((w, i) => { const ul = this.unlocked.has(w.id), act = i === this.activeIdx, st = this.state[w.id]; return `<div class="wslot${act?' active':''}${ul?'':' locked'}" onclick="window.__APEX_GAME__&&window.__APEX_GAME__.weapons.select(${i})"><div class="wk">[${w.key}]</div><div class="wn">${w.name}</div><div class="wa">${ul ? `${st.ammo}/${st.reserve}` : 'LOCKED'}</div></div>`; }).join('');
  }
}


// ====== AIR DROPS (PARACHUTES + SMOKE FLARES) & 3D GIFT BOXES ======
const DROP_TIERS = [
  { id:'standard', name:'SUPPLY DROP', col:0x2563eb, smoke:0x60a5fa, coins:[90,140] },
  { id:'military', name:'MILITARY DROP', col:0xb91c1c, smoke:0xf87171, coins:[140,210] },
  { id:'weapon', name:'WEAPON DROP', col:0xd97706, smoke:0xfbbf24, coins:[160,240] },
  { id:'zerog', name:'ZERO-G CARE PKG', col:0x0891b2, smoke:0x67e8f9, coins:[150,220] }
];
class AirDropManager {
  constructor(game) {
    this.game = game; this.drops = []; this.timer = 28; this.lootedCount = 0;
    this.spawnDrop(16, -24, 2, true);
    this.spawnDrop(-52, -70, 1, false);
  }
  spawnDrop(x, z, tierIdx = -1, instantLand = false) {
    const t = DROP_TIERS[tierIdx >= 0 ? tierIdx : Math.floor(Math.random() * DROP_TIERS.length)];
    const gy = this.game.world.terrainHeight(x, z);
    const grp = new THREE.Group();
    const body = boxMesh(1.9, 1.5, 1.9, new THREE.MeshStandardMaterial({ color: t.col, roughness: 0.42, metalness: 0.55 })); body.position.y = 0.75; grp.add(body);
    const lid = boxMesh(2.02, 0.24, 2.02, new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.45, metalness: 0.8 })); lid.position.y = 1.58; grp.add(lid);
    const bandM = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: t.smoke, emissiveIntensity: 0.65, roughness: 0.3 });
    grp.add(boxMesh(2.0, 0.16, 2.0, bandM, false)).position.y = 0.75;
    const chute = new THREE.Group(); chute.position.y = 5.4;
    const canopy = new THREE.Mesh(new THREE.SphereGeometry(2.7, 14, 8, 0, Math.PI*2, 0, Math.PI*0.52), new THREE.MeshStandardMaterial({ color: 0xf8fafc, side: THREE.DoubleSide, roughness: 0.8 })); chute.add(canopy);
    for (const [cx, cz] of [[-1.6,-1.6],[1.6,-1.6],[1.6,1.6],[-1.6,1.6]]) { const rope = cylMesh(0.025, 0.025, 4.1, 4, new THREE.MeshBasicMaterial({ color: 0xe2e8f0 }), false); rope.position.set(cx*0.55, -2.0, cz*0.55); rope.rotation.z = cx*0.18; rope.rotation.x = -cz*0.18; chute.add(rope); }
    chute.visible = !instantLand; grp.add(chute);
    const beam = cylMesh(0.28, 0.85, 28, 10, new THREE.MeshBasicMaterial({ color: t.smoke, transparent: true, opacity: 0.16, depthWrite: false }), false); beam.position.y = 15; grp.add(beam);
    const startY = instantLand ? gy : gy + 44;
    grp.position.set(x, startY, z); this.game.scene.add(grp);
    this.drops.push({ grp, chute, beam, tier: t, x, z, y: startY, gy, landed: instantLand, looted: false, smokeCD: 0 });
    if (!instantLand) this.game.ui.toast(`INCOMING ${t.name}!`, 'gold');
  }
  nearest(pos, maxDist = 5.0) {
    let best = null, bd = maxDist;
    for (const d of this.drops) { if (d.looted || !d.landed) continue; const dist = pos.distanceTo(new THREE.Vector3(d.x, d.gy, d.z)); if (dist < bd) { bd = dist; best = d; } }
    return best;
  }
  loot(d) {
    if (!d || d.looted) return; d.looted = true; this.lootedCount++; d.beam.visible = false; d.chute.visible = false;
    d.grp.scale.set(1, 0.55, 1);
    const g = this.game, c = randInt(d.tier.coins[0], d.tier.coins[1]); g.coins += c;
    const newGun = g.weapons.unlockNextRandom(); g.weapons.refillAll();
    g.player.hp = Math.min(100, g.player.hp + 40); g.player.armor = Math.min(100, (g.player.armor || 0) + 35);
    g.physics.energy = Math.min(g.physics.maxEnergy, g.physics.energy + 60);
    g.gifts.addMysteryGift(1);
    if (g.audio.playDropOpen) g.audio.playDropOpen();
    g.physics.spawnBurst(new THREE.Vector3(d.x, d.gy + 1.2, d.z), d.tier.smoke, 22);
    g.missions.onEvent('drop', 1);
    g.gifts.showReveal(d.tier.name, newGun ? `UNLOCKED ${newGun}!` : `+${c} COINS & AMMO`, `+${c}C • +35 ARMOR • +1 GIFT [O]`);
    setTimeout(() => { d.grp.visible = false; }, 9000);
  }
  update(dt, tm) {
    this.timer -= dt;
    const active = this.drops.filter(d => !d.looted).length;
    if (this.timer <= 0 && active < 5) {
      this.timer = 34;
      const c = this.game.world.cities[randInt(0, this.game.world.cities.length - 1)];
      this.spawnDrop(c.x + rand(-34, 34), c.z + rand(-34, 34), -1, false);
    }
    for (const d of this.drops) {
      if (d.looted) continue;
      if (!d.landed) {
        d.y = Math.max(d.gy, d.y - dt * 9.5); d.grp.position.y = d.y; d.grp.rotation.z = Math.sin(tm * 2.2 + d.x) * 0.08;
        if (d.y <= d.gy + 0.05) { d.landed = true; d.grp.rotation.z = 0; d.chute.visible = false; this.game.physics.spawnBurst(new THREE.Vector3(d.x, d.gy + 0.6, d.z), d.tier.smoke, 14); }
      } else {
        d.smokeCD -= dt; d.beam.material.opacity = 0.10 + Math.sin(tm * 3 + d.z) * 0.06;
        if (d.smokeCD <= 0) { d.smokeCD = 0.45; this.game.physics.spawnBurst(new THREE.Vector3(d.x + rand(-0.4, 0.4), d.gy + 1.8, d.z + rand(-0.4, 0.4)), d.tier.smoke, 2); }
      }
    }
  }
}
const GIFT_COLORS = [0xe11d48, 0x059669, 0x7c3aed, 0xd97706, 0x0284c7];
class GiftManager {
  constructor(game) {
    this.game = game; this.worldGifts = []; this.inv = 1; this.opened = 0; this.revT = 0;
    [[-10, -10], [18, 12], [-22, 16], [6, -34]].forEach(([x, z], i) => this.spawnWorldGift(x, z, i));
    this.updateBadge();
  }
  _makeBox(col) {
    const g = new THREE.Group();
    g.add(boxMesh(0.95, 0.85, 0.95, new THREE.MeshStandardMaterial({ color: col, roughness: 0.35, metalness: 0.25 })));
    const rib = new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.25, metalness: 0.82, emissive: 0xd97706, emissiveIntensity: 0.3 });
    g.add(boxMesh(1.01, 0.91, 0.16, rib, false)); g.add(boxMesh(0.16, 0.91, 1.01, rib, false));
    const bow = boxMesh(0.45, 0.22, 0.16, rib, false); bow.position.y = 0.56; bow.rotation.z = 0.25; g.add(bow);
    const bow2 = bow.clone(); bow2.rotation.z = -0.25; bow2.rotation.y = Math.PI/2; g.add(bow2);
    return g;
  }
  spawnWorldGift(x, z, ci = -1) {
    const col = GIFT_COLORS[ci >= 0 ? ci % GIFT_COLORS.length : randInt(0, GIFT_COLORS.length - 1)];
    const gy = this.game.world.terrainHeight(x, z), grp = this._makeBox(col);
    grp.position.set(x, gy + 0.9, z); this.game.scene.add(grp);
    this.worldGifts.push({ grp, pos: new THREE.Vector3(x, gy + 0.9, z), baseY: gy + 0.9, col, collected: false });
  }
  addMysteryGift(n = 1) { this.inv += n; this.updateBadge(); }
  updateBadge() { const el = document.getElementById('hud-gifts'); if (el) el.textContent = String(this.inv); }
  showReveal(tag, title, sub) {
    const r = document.getElementById('gift-reveal'); if (!r) return;
    r.innerHTML = `<div class="gr-tag">${tag}</div><div class="gr-title">${title}</div><div class="gr-sub">${sub}</div>`;
    r.classList.add('show'); this.revT = 3.6;
  }
  openMysteryGift(free = false) {
    if (!free && this.inv <= 0) { this.game.ui.toast('NO GIFTS • COMPLETE MISSIONS/DROPS', 'red'); return; }
    if (!free) this.inv--; this.opened++; this.updateBadge();
    const g = this.game, roll = Math.random();
    if (g.audio.playGiftOpen) g.audio.playGiftOpen();
    if (roll < 0.28) { const ng = g.weapons.unlockNextRandom(); g.coins += 120; this.showReveal('🎁 WEAPON GIFT', ng ? `UNLOCKED ${ng}!` : '+120 COINS + AMMO', 'MYSTERY ARMORY REWARD'); }
    else if (roll < 0.50) { g.player.hp = 100; g.player.armor = Math.min(100, (g.player.armor || 0) + 60); this.showReveal('🎁 SHIELD & MED GIFT', 'FULL HP + 60 ARMOR', 'BALLISTIC PROTECTION ACTIVE'); }
    else if (roll < 0.72) { const c = randInt(180, 320); g.coins += c; this.showReveal('🎁 COIN CHEST GIFT', `+${c} COINS!`, 'CITY BUILDER BONUS'); }
    else if (roll < 0.88) { g.physics.energy = g.physics.maxEnergy; g.weapons.refillAll(); g.coins += 140; this.showReveal('🎁 ZERO-G CORE GIFT', 'MAX ENERGY + AMMO', '+140 COINS • ALL MAGS TOPPED'); }
    else { const ng = g.weapons.unlockNextRandom(); g.coins += 350; g.player.hp = 100; g.player.armor = 100; this.showReveal('👑 GOLDEN APEX GIFT', ng ? `${ng} + 350 COINS!` : '+350 COINS • FULL SHIELD', 'MYTHIC JACKPOT REWARD'); }
    g.missions.onEvent('gift', 1);
    g.physics.spawnBurst(g.player.pos.clone().add(new THREE.Vector3(0, 1.4, 0)), 0xfde047, 18);
  }
  nearest(pos, maxDist = 4.6) {
    let best = null, bd = maxDist;
    for (const wg of this.worldGifts) { if (wg.collected) continue; const dist = pos.distanceTo(wg.pos); if (dist < bd) { bd = dist; best = wg; } }
    return best;
  }
  collect(wg) { if (!wg || wg.collected) return; wg.collected = true; wg.grp.visible = false; this.openMysteryGift(true); }
  update(dt, tm) {
    if (this.revT > 0) { this.revT -= dt; if (this.revT <= 0) document.getElementById('gift-reveal')?.classList.remove('show'); }
    for (const wg of this.worldGifts) { if (wg.collected) continue; wg.grp.rotation.y = tm * 1.9; wg.grp.position.y = wg.baseY + Math.sin(tm * 3 + wg.pos.x) * 0.18; if (this.game.player.pos.distanceTo(wg.pos) < 2.3) this.collect(wg); }
  }
}


// ====== MISSION MANAGER + AUDIO EXT + MAP MARKERS + EXPANSION INIT ======
const MISSIONS = [
  { title:'OP FIRST STRIKE', obj:'Eliminate 4 enemies', type:'kill', goal:4, rew:150, gun:'akm', gift:1 },
  { title:'SUPPLY RUN', obj:'Loot 1 Air Drop [E]', type:'drop', goal:1, rew:200, gift:1 },
  { title:'FORTIFY THE HUB', obj:'Build 2 structures [B]', type:'build', goal:2, rew:180, armor:50, gift:1 },
  { title:'ANTI-GRAV BREACH', obj:'Use Zero-G [G] / Slam [Q]', type:'zerog', goal:2, rew:220, gun:'m416' },
  { title:'CITY SWEEP', obj:'Visit another city (>110m)', type:'travel', goal:1, rew:250, gift:1 },
  { title:'DROP HUNTER', obj:'Loot 2 Air Drops [E]', type:'drop', goal:2, rew:300, gun:'awm' },
  { title:'GIFT COLLECTOR', obj:'Open 2 Gift Boxes [E/O]', type:'gift', goal:2, rew:260, gift:1 },
  { title:'APEX CHAMPION', obj:'Eliminate 6 enemies', type:'kill', goal:6, rew:500, gift:2 }
];
class MissionManager {
  constructor(game) { this.game = game; this.idx = 0; this.prog = 0; this.completed = 0; this.render(); }
  cur() { const b = MISSIONS[this.idx % MISSIONS.length], cyc = Math.floor(this.idx / MISSIONS.length); return { ...b, rew: b.rew + cyc * 120, num: this.idx + 1 }; }
  onEvent(type, amt = 1) {
    const m = this.cur(); if (m.type !== type) return;
    this.prog = Math.min(m.goal, this.prog + amt); this.render();
    if (this.prog >= m.goal) this._complete(m);
  }
  _complete(m) {
    const g = this.game; this.completed++; g.coins += m.rew;
    if (m.gun) g.weapons.unlock(m.gun, true);
    if (m.gift) g.gifts.addMysteryGift(m.gift);
    if (m.armor) g.player.armor = Math.min(100, (g.player.armor || 0) + m.armor);
    if (g.audio.playMissionComplete) g.audio.playMissionComplete();
    g.gifts.showReveal(`★ MISSION ${m.num} COMPLETE`, m.title, `+${m.rew}C${m.gun?' • '+m.gun.toUpperCase():''}${m.gift?' • +'+m.gift+' GIFT':''}`);
    const c = g.world.cities[randInt(0, g.world.cities.length - 1)];
    if (m.type === 'kill') g.drops.spawnDrop(c.x + rand(-24,24), c.z + rand(-24,24), 2, false);
    this.idx++; this.prog = 0; this.render();
  }
  update(dt, g) {
    if (this.cur().type === 'travel' && Math.hypot(g.player.pos.x, g.player.pos.z) > 110) this.onEvent('travel', 1);
  }
  render() {
    const m = this.cur(), el = id => document.getElementById(id);
    if (el('m-tag')) el('m-tag').textContent = `MISSION ${m.num} • DONE ${this.completed}`;
    if (el('m-title')) el('m-title').textContent = m.title;
    if (el('m-obj')) el('m-obj').textContent = `${m.obj} (${this.prog}/${m.goal})`;
    if (el('mission-fill')) el('mission-fill').style.width = `${Math.round((this.prog / m.goal) * 100)}%`;
    if (el('m-rew')) el('m-rew').textContent = `REWARD: +${m.rew}C${m.gun?' + '+m.gun.toUpperCase():''}${m.gift?' + GIFT':''}`;
  }
}
function patchExpansionAudio(a) {
  a.playWeaponShot = (snd) => {
    if (snd === 'glock') { a.playShot(); return; }
    if (snd === 'smg') { a._n(0.065,2400+Math.random()*300,0.62,'bandpass',0.9); a._t('triangle',260,72,0.06,0.45); }
    else if (snd === 'ar') { a._n(0.11,1550+Math.random()*220,0.82,'bandpass',0.75); a._t('triangle',175,45,0.10,0.68); a._n(0.04,4200,0.34,'highpass',0.7); }
    else if (snd === 'akm') { a._n(0.14,980+Math.random()*160,0.92,'bandpass',0.65); a._t('sawtooth',135,34,0.13,0.78); a._n(0.05,2900,0.35,'highpass',0.6); }
    else if (snd === 'awm') { a._n(0.32,780,1.0,'lowpass',0.55); a._t('triangle',110,22,0.34,0.92); a._n(0.08,3800,0.62,'highpass',0.6); a._n(0.26,520,0.36,'bandpass',0.7,0.14); }
  };
  a.playWeaponSwitch = () => { a._t('square',420,690,0.045,0.14); a._t('triangle',900,520,0.04,0.12,0.04); };
  a.playDropOpen = () => { a._t('triangle',280,540,0.14,0.3); a._t('sine',587,880,0.18,0.28,0.1); a._t('sine',880,1174,0.24,0.3,0.2); };
  a.playGiftOpen = () => { a._t('sine',523,784,0.12,0.24); a._t('sine',659,1046,0.16,0.26,0.08); a._t('sine',1046,1568,0.28,0.28,0.18); };
  a.playMissionComplete = () => { [523,659,784,1046].forEach((f,i)=>a._t('triangle',f,f*1.02,0.22,0.28,i*0.09)); };
}
function initApexExpansion(game) {
  patchExpansionAudio(game.audio);
  game.player.armor = 25;
  game.weapons = new WeaponManager(game);
  game.drops = new AirDropManager(game);
  game.gifts = new GiftManager(game);
  game.missions = new MissionManager(game);
  // Override tryShoot to apply active weapon stats, Glock blowback, shell ejection & SFX
  game.player.tryShoot = (gm) => {
    const p = gm.player, w = gm.weapons.cur();
    if (p.dead || p.inVehicle || p.reloading || p.fireCD > 0) return;
    if (p.ammo <= 0) { p.startReload(); return; }
    p.ammo--; p.fireCD = w.rate; p.recoil = Math.min(1, p.recoil + w.recoil); p.flashTimer = 0.055; p.camShake = Math.min(0.32, p.camShake + w.shake);
    gm.audio.playWeaponShot(w.snd);
    if (w.id === 'glock' && p.rig._glockSlide) p.rig._slideKick = 1.0;
    if (p.rig._ejPort && gm.shells) { const pp = new THREE.Vector3(); p.rig._ejPort.getWorldPosition(pp); gm.shells.eject(pp, p.getRight(), p.getForward(), new THREE.Vector3(0,1,0), false); }
    const o = p.camera.position.clone(), d = p.camMode === 2 ? p.getForward() : p.getCamDir(), wh = gm.world.collision.raycast(o, d, 260);
    let bt = wh ? wh.dist : 260, ht = wh ? 'w' : 'n', ho = null, hp = wh ? wh.point : o.clone().addScaledVector(d, 260);
    const eh = gm.enemies.raycastHit(o, d, bt); if (eh) { bt = eh.dist; ht = 'e'; ho = eh; hp = eh.point; }
    const ph = gm.physics.raycastProps(o, d, bt); if (ph) { bt = ph.dist; ht = 'p'; ho = ph; hp = ph.point; }
    const mp = new THREE.Vector3(); p.rig.muzzle.getWorldPosition(mp); gm.physics.spawnTracer(mp, hp, w.color, w.id === 'awm' ? 0.16 : 0.075);
    if (ht === 'e') { const dm = ho.head ? w.head : Math.round(w.dmg * rand(0.92, 1.12)), kl = gm.enemies.damageEnemy(ho.enemy, dm, d, gm); gm.ui.showHitMarker(kl); gm.ui.spawnDamageNumber(hp, dm, ho.head ? 'crit' : 'norm'); gm.physics.spawnBurst(hp, 0xdc2626, 7); p.audio.playHitMarker(kl); }
    else if (ht === 'p') { gm.physics.damageProp(ho.prop, w.dmg, d, gm); gm.physics.spawnBurst(hp, 0xfacc15, 6); }
    else if (ht === 'w') gm.physics.spawnBurst(hp, 0xe5d9bd, 5);
    gm.weapons.state[w.id] = { ammo: p.ammo, reserve: p.reserveAmmo }; gm.weapons.renderStrip();
    if (p.ammo === 0 && p.reserveAmmo > 0) p.startReload();
  };
  const origDmg = game.player.takeDamage.bind(game.player);
  game.player.takeDamage = (a, ui, gm) => { const ar = game.player.armor || 0; if (ar > 0) { const ab = Math.min(ar, a * 0.65); game.player.armor = Math.max(0, ar - ab); a -= ab; } origDmg(a, ui, gm); };
  const origED = game.enemies.damageEnemy.bind(game.enemies);
  game.enemies.damageEnemy = (e, amt, dir, gm) => { const k = origED(e, amt, dir, gm); if (k) { game.missions.onEvent('kill', 1); if (Math.random() < 0.45) game.gifts.spawnWorldGift(e.pos.x + rand(-1,1), e.pos.z + rand(-1,1)); } return k; };
  const origPlace = game.cityBuilder.tryPlace.bind(game.cityBuilder);
  game.cityBuilder.tryPlace = (gm) => { const c0 = game.coins; origPlace(gm); if (game.coins < c0) game.missions.onEvent('build', 1); };
  const origZG = game.physics.activateZeroG.bind(game.physics);
  game.physics.activateZeroG = (pp, ui) => { const t0 = game.physics.zeroGTimer; origZG(pp, ui); if (t0 <= 0 && game.physics.zeroGTimer > 0) game.missions.onEvent('zerog', 1); };
  ['triggerShockwave','shockwave'].forEach(fn => { if (typeof game.physics[fn] === 'function') { const oS = game.physics[fn].bind(game.physics); game.physics[fn] = (...ar) => { const e0 = game.physics.energy; oS(...ar); if (game.physics.energy < e0) game.missions.onEvent('zerog', 1); }; } });
  const origDM = game.ui._drawMap.bind(game.ui);
  game.ui._drawMap = (g, S, span, cx, cz, gm, lbl) => {
    origDM(g, S, span, cx, cz, gm, lbl); const H = S/2, sc = S/span, tx = x => H+(x-cx)*sc, ty = z => H+(z-cz)*sc;
    for (const d of game.drops.drops) { if (d.looted) continue; const px = tx(d.x), py = ty(d.z); g.fillStyle = '#' + d.tier.smoke.toString(16).padStart(6,'0'); g.fillRect(px-4, py-4, 8, 8); g.strokeStyle = '#fff'; g.lineWidth = 1.2; g.strokeRect(px-4, py-4, 8, 8); }
    for (const wg of game.gifts.worldGifts) { if (wg.collected) continue; g.fillStyle = '#f472b6'; g.beginPath(); g.arc(tx(wg.pos.x), ty(wg.pos.z), 3.4, 0, 6.28); g.fill(); }
    const m = game.missions.cur(); let wx = null, wz = null;
    if (m.type === 'drop') { const d = game.drops.drops.find(x => !x.looted); if (d) { wx = d.x; wz = d.z; } }
    else if (m.type === 'gift') { const wg = game.gifts.worldGifts.find(x => !x.collected); if (wg) { wx = wg.pos.x; wz = wg.pos.z; } }
    else if (m.type === 'travel') { wx = 0; wz = -165; }
    if (wx !== null) { g.strokeStyle = '#fde047'; g.lineWidth = 2; g.beginPath(); g.arc(tx(wx), ty(wz), 7, 0, 6.28); g.stroke(); }
  };
  document.getElementById('qc-gift')?.addEventListener('click', () => game.gifts.openMysteryGift(false));
  window.addEventListener('keydown', e => {
    if (game.paused || game.armoryOpen || e.repeat) return;
    if (!game.cityBuilder.active && /^Digit[1-5]$/.test(e.code)) game.weapons.select(parseInt(e.code[5],10) - 1);
    else if (e.code === 'Tab') { e.preventDefault(); game.weapons.cycle(1); }
    else if (e.code === 'KeyE') { const d = game.drops.nearest(game.player.pos); if (d) game.drops.loot(d); else { const wg = game.gifts.nearest(game.player.pos); if (wg) game.gifts.collect(wg); } }
    else if (e.code === 'KeyO') game.gifts.openMysteryGift(false);
  });
  window.addEventListener('wheel', e => { if (!game.paused && !game.armoryOpen && !game.cityBuilder.active && !game.ui.mapOpen) game.weapons.cycle(e.deltaY > 0 ? 1 : -1); }, { passive: true });
  const origL = game._loop.bind(game); let lt = performance.now();
  game._loop = (now) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - lt) / 1000)); lt = now;
    if (!game.paused && !game.armoryOpen && !game.ui.mapOpen) {
      game.weapons.syncGlockWrap(); game.weapons.update(dt, game.simTime); game.drops.update(dt, game.simTime); game.gifts.update(dt, game.simTime); game.missions.update(dt, game);
      // prompt rendered after origL so vehicle [F] prompt never clears Drop/Gift [E] prompt
      const af = document.getElementById('armor-fill'); if (af) af.style.width = `${Math.round(game.player.armor || 0)}%`;
      const ha = document.getElementById('hud-armor'); if (ha) ha.textContent = String(Math.round(game.player.armor || 0));
      const hd = document.getElementById('hud-drops'); if (hd) hd.textContent = String(game.drops.lootedCount);
      if (game.player.ads && !game.cityBuilder.active && !game.player.inVehicle) { const tg = game.weapons.cur().fov; game.camera.fov += (tg - game.camera.fov) * Math.min(1, dt * 8); game.camera.updateProjectionMatrix(); }
    }
    document.body.classList.toggle('building', !!game.cityBuilder.active);
    document.body.classList.toggle('map-open', !!game.ui.mapOpen);
    origL(now);
    if (!game.paused && !game.armoryOpen && !game.ui.mapOpen) {
      const pr = document.getElementById('interact-prompt');
      if (pr && !pr.textContent.startsWith('[F]')) {
        const nd = game.drops.nearest(game.player.pos), ng = game.gifts.nearest(game.player.pos);
        if (nd) { pr.textContent = `[E] LOOT ${nd.tier.name}`; pr.classList.add('show'); }
        else if (ng) { pr.textContent = '[E] OPEN 3D GIFT BOX'; pr.classList.add('show'); }
        else if (pr.textContent.startsWith('[E]')) pr.classList.remove('show');
      }
    }
  };
}


class EnemyManager{
  constructor(scene,world,audio){this.scene=scene;this.world=world;this.audio=audio;this.list=[];this.loot=[];this.wave=1;this.waveWait=0;this.lm={coin:new THREE.MeshStandardMaterial({color:0xfacc15,emissive:0xca8a04,emissiveIntensity:0.7,metalness:0.85}),med:new THREE.MeshStandardMaterial({color:0x22c55e,emissive:0x15803d,emissiveIntensity:0.6}),ammo:new THREE.MeshStandardMaterial({color:0xf97316,emissive:0x9a3412,emissiveIntensity:0.45}),energy:new THREE.MeshStandardMaterial({color:0x38bdf8,emissive:0x0284c7,emissiveIntensity:0.85})};}
  reset(){while(this.list.length)this.scene.remove(this.list.pop().rig.root);while(this.loot.length)this.scene.remove(this.loot.pop().mesh);this.wave=1;this.waveWait=0;}
  aliveCount(){let c=0;for(const e of this.list)if(!e.dead)c++;return c;}
  spawnWave(wn,ui){this.wave=wn;const n=Math.min(18,5+wn*3),pc=window.__APEX_GAME__?window.__APEX_GAME__.player.pos:{x:0,z:0};for(let i=0;i<n;i++){const a=(i/n)*6.28+rand(-0.3,0.3),d=rand(32,54),x=clamp(pc.x+Math.cos(a)*d,-260,260),z=clamp(pc.z+Math.sin(a)*d,-260,260),y=this.world.terrainHeight(x,z),rig=buildSoldierRig(true);rig.root.position.set(x,y,z);this.scene.add(rig.root);this.list.push({rig,pos:new THREE.Vector3(x,y,z),vel:new THREE.Vector3(),vy:0,yaw:0,hp:75+wn*12,dead:false,dt:0,st:'PATROL',pt:new THREE.Vector3(x+rand(-18,18),0,z+rand(-18,18)),sd:Math.random()<0.5?-1:1,stT:2,fcd:rand(0.8,1.6),flt:0,wc:rand(0,6),flailTimer:0});}if(ui)ui.toast(`WAVE ${wn} • ${n} HOSTILES`,'red');}
  raycastHit(o,d,md){let bt=md,b=null;for(const e of this.list){if(e.dead)continue;const oh=e.pos.clone().add(new THREE.Vector3(0,1.66,0)).sub(o),ph=oh.dot(d);if(ph>0&&ph<bt&&oh.lengthSq()-ph*ph<0.28*0.28){bt=ph;b={dist:ph,enemy:e,head:true,point:o.clone().addScaledVector(d,ph)};continue;}const ob=e.pos.clone().add(new THREE.Vector3(0,1,0)).sub(o),pb=ob.dot(d);if(pb>0&&pb<bt&&ob.lengthSq()-pb*pb<0.62*0.62){bt=pb;b={dist:pb,enemy:e,head:false,point:o.clone().addScaledVector(d,pb)};}}return b;}
  damageEnemy(e,dm,dir,game){if(e.dead)return false;e.hp-=dm;e.vel.addScaledVector(dir,3.2);if(e.hp<=0){e.dead=true;e.dt=2.6;e.vy=6;game.kills++;game.coins+=randInt(25,45);this.spawnLoot(e.pos.clone().add(new THREE.Vector3(0,0.4,0)),['coin','med','ammo','energy'][randInt(0,3)]);return true;}return false;}
  spawnLoot(pos,k){const ms=k==='coin'?cylMesh(0.28,0.28,0.08,10,this.lm.coin,false):k==='energy'?new THREE.Mesh(new THREE.OctahedronGeometry(0.28,0),this.lm.energy):boxMesh(0.42,0.3,0.38,this.lm[k],false);ms.position.set(pos.x,Math.max(pos.y,this.world.terrainHeight(pos.x,pos.z)+0.55),pos.z);this.scene.add(ms);this.loot.push({kind:k,mesh:ms,by:ms.position.y,life:30});}
  update(dt,tm,game){const p=game.player,zg=game.physics.zeroGTimer>0;if(this.aliveCount()===0){if(this.waveWait<=0){this.waveWait=4;game.ui.toast(`WAVE ${this.wave} CLEARED!`,'gold');}else{this.waveWait-=dt;if(this.waveWait<=0)this.spawnWave(this.wave+1,game.ui);}}for(let i=this.list.length-1;i>=0;i--){const e=this.list[i];if(e.dead){e.dt-=dt;e.vy-=18*dt;e.pos.addScaledVector(e.vel,dt);e.pos.y+=e.vy*dt;const gy=this.world.terrainHeight(e.pos.x,e.pos.z);if(e.pos.y<gy){e.pos.y=gy;e.vy=0;}e.rig.root.position.copy(e.pos);e.rig.root.rotation.x=damp(e.rig.root.rotation.x,1.5,7,dt);if(e.dt<=0){this.scene.remove(e.rig.root);this.list.splice(i,1);}continue;}const inZ=(zg&&e.pos.distanceTo(p.pos)<45)||e.flailTimer>0;e.flailTimer=Math.max(0,e.flailTimer-dt);e.rig.flashMesh.visible=e.flt>0;e.rig.flashLight.intensity=e.flt>0?2.5:0;e.flt=Math.max(0,e.flt-dt);const gy=this.world.collision.getGroundY(e.pos.x,e.pos.z,e.pos.y,1);if(inZ){e.vy+=(e.pos.y<gy+4.8?3.2:-0.6)*dt;e.pos.y+=e.vy*dt;if(e.pos.y<gy){e.pos.y=gy;e.vy=1.5;}e.rig.root.position.copy(e.pos);e.rig.root.rotation.x+=dt*1.6;e.rig.root.rotation.y+=dt*2;continue;}e.rig.root.rotation.x=damp(e.rig.root.rotation.x,0,8,dt);const toP=p.pos.clone().sub(e.pos),dist=Math.hypot(toP.x,toP.z),ty=Math.atan2(-toP.x,-toP.z),mv=new THREE.Vector3();if(dist<48){e.stT-=dt;if(e.stT<=0){e.sd*=-1;e.stT=rand(1.4,2.6);}const rt=new THREE.Vector3(Math.cos(ty),0,-Math.sin(ty)),fw=new THREE.Vector3(toP.x,0,toP.z).normalize();if(dist>18)mv.addScaledVector(fw,4.1);mv.addScaledVector(rt,e.sd*2.6);e.yaw=ty;e.fcd-=dt;if(e.fcd<=0&&dist<44&&!p.dead&&game.spawnShield<=0&&!game.ui.mapOpen){e.fcd=rand(0.75,1.45);e.flt=0.06;this.audio.playEnemyShot();const eye=e.pos.clone().add(new THREE.Vector3(0,1.45,0)),aim=p.pos.clone().add(new THREE.Vector3(rand(-1.2,1.2),rand(0.8,1.5),rand(-1.2,1.2))),dv=aim.sub(eye).normalize(),wh=this.world.collision.raycast(eye,dv,dist+4);game.physics.spawnTracer(eye,wh?wh.point:eye.clone().addScaledVector(dv,dist+2),0xff6b6b,0.08);if(!wh||wh.dist>dist-0.8){const pl=p.pos.clone().add(new THREE.Vector3(0,1.1,0)).sub(eye),pr=pl.dot(dv);if(pr>0&&pl.lengthSq()-pr*pr<(p.inVehicle?1.8:0.72)**2)p.takeDamage(p.inVehicle?3:randInt(4,7),game.ui,game);}}}else{const dp=e.pt.clone().sub(e.pos);if(Math.hypot(dp.x,dp.z)<2.5)e.pt.set(clamp(e.pos.x+rand(-22,22),-260,260),0,clamp(e.pos.z+rand(-22,22),-260,260));mv.set(dp.x,0,dp.z).normalize().multiplyScalar(2.6);e.yaw=Math.atan2(-mv.x,-mv.z);}e.vel.x=damp(e.vel.x,mv.x,8,dt);e.vel.z=damp(e.vel.z,mv.z,8,dt);e.pos.x+=e.vel.x*dt;e.pos.z+=e.vel.z*dt;this.world.collision.resolveXZ(e.pos,0.44,1.75);e.vy-=21*dt;e.pos.y+=e.vy*dt;if(e.pos.y<=gy){e.pos.y=gy;e.vy=0;}e.rig.root.position.copy(e.pos);e.rig.root.rotation.y=e.yaw;const sp=Math.hypot(e.vel.x,e.vel.z);e.wc+=dt*sp*1.4;const sw=sp>0.4?Math.sin(e.wc)*0.55:0;e.rig.legL.hip.rotation.x=sw;e.rig.legR.hip.rotation.x=-sw;if(e.rig.updateArmIK)e.rig.updateArmIK();}for(let i=this.loot.length-1;i>=0;i--){const l=this.loot[i];l.life-=dt;l.mesh.rotation.y+=dt*2.2;l.mesh.position.y=l.by+Math.sin(tm*3.5+i)*0.14;if(l.mesh.position.distanceTo(p.pos.clone().add(new THREE.Vector3(0,0.8,0)))<2.3){if(l.kind==='coin'){const c=randInt(25,50);game.coins+=c;game.ui.toast(`+${c} COINS`,'gold');}else if(l.kind==='med'){p.hp=Math.min(100,p.hp+35);game.ui.toast('+35 HP','gold');}else if(l.kind==='ammo'){p.reserveAmmo=Math.min(180,p.reserveAmmo+30);game.ui.toast('+30 AMMO','cyan');}else{game.physics.energy=Math.min(100,game.physics.energy+50);game.ui.toast('+50 AG ENERGY','cyan');}this.audio.playLootPickup();this.scene.remove(l.mesh);this.loot.splice(i,1);}else if(l.life<=0){this.scene.remove(l.mesh);this.loot.splice(i,1);}}}
}
class UIManager{
  constructor(cam){this.camera=cam;this.el=id=>document.getElementById(id);this.mmCtx=this.el('minimap').getContext('2d');this.fmCtx=this.el('fullmap').getContext('2d');this.hitT=0;this.vHit=0;this.mapOpen=false;const w=this.el('build-slots');w.innerHTML='';BUILD_CATALOG.forEach((b,i)=>{const d=document.createElement('div');d.className='bslot'+(i===0?' sel':'');d.id='bslot-'+i;d.innerHTML=`<div class="bk">[${b.key}]</div><div class="bi">${b.icon}</div><div class="bn">${b.name}</div><div class="bc">${b.cost} C</div>`;w.appendChild(d);});}
  toggleMap(){this.mapOpen=!this.mapOpen;this.el('fullmap-overlay').classList.toggle('show',this.mapOpen);}
  toast(m,t=''){const d=document.createElement('div');d.className='toast '+t;d.textContent=m;const b=this.el('toasts');b.appendChild(d);while(b.children.length>4)b.removeChild(b.firstChild);setTimeout(()=>d.remove(),2400);}
  showHitMarker(k){this.el('hitmarker').className=k?'active kill':'active';this.hitT=k?0.24:0.14;}
  flashHitVignette(){this.vHit=0.9;}
  spawnDamageNumber(wp,dm,cl='norm'){const p=wp.clone().project(this.camera);if(p.z>1)return;const d=document.createElement('div');d.className='dmg-num '+cl;d.textContent=dm;d.style.left=(p.x*0.5+0.5)*innerWidth+'px';d.style.top=(-p.y*0.5+0.5)*innerHeight+'px';this.el('dmg-layer').appendChild(d);setTimeout(()=>d.remove(),720);}
  _distName(game){const p=game.player.pos;for(const c of game.world.cities)if(Math.hypot(p.x-c.x,p.z-c.z)<c.r+12)return c.name;return Math.min(Math.abs(p.x),Math.abs(p.z))<10&&Math.max(Math.abs(p.x),Math.abs(p.z))<185?'MAIN HIGHWAY':'WILDERNESS';}
  update(dt,game){const p=game.player,cb=game.cityBuilder,ph=game.physics,z=game.world.zone;this.el('stat-coins').textContent=Math.floor(game.coins);this.el('stat-kills').textContent=game.kills;this.el('stat-wave').textContent=game.enemies.wave;this.el('stat-alive').textContent=game.enemies.aliveCount();this.el('zone-phase').textContent=z.finished?'FINAL':`P${z.phase+1}`;this.el('stat-zone').textContent=z.finished?'HOLD':Math.ceil(Math.max(0,z.timer))+'s';this.el('district-badge').textContent=this._distName(game);this.el('hp-fill').style.width=clamp(p.hp,0,100)+'%';this.el('hp-val').textContent=Math.ceil(p.hp);this.el('en-fill').style.width=clamp(ph.energy,0,100)+'%';this.el('en-val').textContent=Math.floor(ph.energy);this.el('ammo-main').innerHTML=`${p.ammo} <span>/ ${p.reserveAmmo}</span>`;this.el('reload-track').style.opacity=p.reloading?1:0;if(p.reloading)this.el('reload-fill').style.width=clamp((1-p.reloadTimer/p.reloadTime)*100,0,100)+'%';this.el('qc-build').classList.toggle('build-on',cb.active);this.el('qc-zerog').classList.toggle('active',ph.zeroGTimer>0);this.el('qc-map').classList.toggle('active',this.mapOpen);this.el('qc-cam').classList.toggle('active',p.camMode!==0);this.el('build-hud').classList.toggle('show',cb.active);if(cb.active)BUILD_CATALOG.forEach((_,i)=>{const s=this.el('bslot-'+i);if(s)s.classList.toggle('sel',i===cb.selIdx);});this.el('zerog-pill').classList.toggle('show',ph.zeroGTimer>0);if(ph.zeroGTimer>0)this.el('zerog-timer').textContent=ph.zeroGTimer.toFixed(1)+'s';this.vHit=Math.max(0,this.vHit-dt*2.4);this.el('vignette-hit').style.opacity=this.vHit;const oz=game.world.isOutsideZone(p.pos.x,p.pos.z);this.el('vignette-zone').style.opacity=oz?0.72:0;this.el('vignette-zerog').style.opacity=ph.zeroGTimer>0?0.65:0;this.el('map-coords').textContent=`${Math.round(p.pos.x)}, ${Math.round(p.pos.z)}`;this.el('map-zone').textContent=oz?'OUTSIDE!':'SAFE';this.el('crosshair').classList.toggle('build-mode',cb.active);this.el('ads-badge').classList.toggle('show',p.adsBlend>0.62);if(this.hitT>0){this.hitT-=dt;if(this.hitT<=0)this.el('hitmarker').className='';}this.el('veh-hud').classList.toggle('show',!!p.inVehicle);if(p.inVehicle){this.el('veh-name').textContent=p.inVehicle.name;this.el('veh-spd').innerHTML=`${Math.round(Math.abs(p.inVehicle.speed)*4.2)} <span>KM/H</span>`;}const ip=this.el('interact-prompt');const nv=(!p.inVehicle&&!cb.active)?game.vehicles.findNearest(p.pos,4.6):null;if(nv){ip.textContent=`[F] Drive ${nv.name}`;ip.classList.add('show');}else ip.classList.remove('show');this._drawMap(this.mmCtx,174,210,p.pos.x,p.pos.z,game,false);if(this.mapOpen)this._drawMap(this.fmCtx,440,680,0,0,game,true);}
  _drawMap(g,S,span,cx,cz,game,lbl){const H=S/2,sc=S/span,tx=x=>H+(x-cx)*sc,ty=z=>H+(z-cz)*sc;g.fillStyle='#243020';g.fillRect(0,0,S,S);g.fillStyle='#364430';for(const c of game.world.cities){g.beginPath();g.arc(tx(c.x),ty(c.z),c.r*sc,0,6.28);g.fill();}for(const f of game.mega.footprints){g.fillStyle=f.kind==='road'?'#4a5055':f.kind==='pad'?'#38bdf8':f.kind==='tower'?'#cbd5e1':'#9ca3af';g.fillRect(tx(f.x-f.w*0.5),ty(f.z-f.d*0.5),Math.max(1.5,f.w*sc),Math.max(1.5,f.d*sc));}for(const b of game.cityBuilder.placed){g.fillStyle=b.type==='road'?'#4a5055':b.type==='launchpad'?'#38bdf8':'#d1d5db';g.fillRect(tx(b.gx)-2,ty(b.gz)-2,4,4);}const z=game.world.zone;g.save();g.strokeStyle='#38bdf8';g.lineWidth=2;g.beginPath();g.arc(tx(z.cx),ty(z.cz),Math.max(2,z.radius*sc),0,6.28);g.stroke();g.setLineDash([5,4]);g.strokeStyle='#f8fafc';g.beginPath();g.arc(tx(z.targetCx),ty(z.targetCz),Math.max(2,z.targetR*sc),0,6.28);g.stroke();g.restore();g.fillStyle='#facc15';for(const v of game.vehicles.list)g.fillRect(tx(v.pos.x)-2.5,ty(v.pos.z)-2.5,5,5);g.fillStyle='#ef4444';for(const e of game.enemies.list)if(!e.dead){g.beginPath();g.arc(tx(e.pos.x),ty(e.pos.z),lbl?3.5:2.8,0,6.28);g.fill();}if(lbl){g.font='bold 11px sans-serif';g.textAlign='center';g.fillStyle='#fef08a';for(const c of game.world.cities)g.fillText(c.name,tx(c.x),ty(c.z)-c.r*sc*0.65);}const p=game.player;g.save();g.translate(tx(p.pos.x),ty(p.pos.z));g.rotate(-p.yaw);g.fillStyle='#f8fafc';g.beginPath();g.moveTo(0,-6);g.lineTo(4.5,5);g.lineTo(0,2.5);g.lineTo(-4.5,5);g.closePath();g.fill();g.restore();}
}
class GameEngine{
  constructor(){this.canvas=document.getElementById('game-canvas');const _isMob=window.__IS_MOBILE_APEX__||false;this.renderer=new THREE.WebGLRenderer({canvas:this.canvas,antialias:!_isMob,powerPreference:'high-performance'});this.renderer.setPixelRatio(_isMob?Math.min(devicePixelRatio||1,1.35):Math.min(devicePixelRatio||1,2));this.renderer.setSize(innerWidth,innerHeight);this.renderer.outputEncoding=THREE.sRGBEncoding;this.renderer.toneMapping=THREE.ACESFilmicToneMapping;this.renderer.toneMappingExposure=1.1;this.renderer.shadowMap.enabled=true;this.renderer.shadowMap.type=THREE.PCFSoftShadowMap;this.scene=new THREE.Scene();this.camera=new THREE.PerspectiveCamera(66,innerWidth/innerHeight,0.15,1050);this.tex=new TextureFactory(this.renderer.capabilities.getMaxAnisotropy());this.audio=new AudioFX();this.world=new World(this.scene,this.tex);this.cityBuilder=new CityBuilder(this.scene,this.world,this.tex,this.audio);this.mega=new MegaCities(this.scene,this.world,this.tex);this.physics=new PhysicsSandbox(this.scene,this.world,this.tex,this.audio);this.player=new Player(this.scene,this.camera,this.world,this.audio);this.vehicles=new VehicleManager(this.scene,this.world,this.tex,this.audio);this.enemies=new EnemyManager(this.scene,this.world,this.audio);this.ui=new UIManager(this.camera);this.coins=350;this.kills=0;this.started=false;this.paused=true;this.zoneTickCD=0;this.spawnShield=4.0;this._hadLock=false;this.keys={};this.mouseDown=false;this.dragLook=false;this.lastTime=performance.now();this.simTime=0;this.cityBuilder.loadCity();this.enemies.spawnWave(1,null);this._bind();this.player.update(0.016,0,{},this);initGlock19Integration(this);initApexExpansion(this);this.ui.update(0.016,this);requestAnimationFrame(t=>this._loop(t));}
  _lock(){if(window.__IS_MOBILE_APEX__)return;try{if(this.canvas.requestPointerLock){const r=this.canvas.requestPointerLock();if(r&&r.catch)r.catch(()=>{});}}catch{}}
  startOrResume(){this.audio.unlock();if(this.player.dead||this.player.hp<=0){this.restart();return;}this.ui.mapOpen=false;document.getElementById('fullmap-overlay').classList.remove('show');this.keys={};this.mouseDown=false;this.started=true;this.paused=false;this.spawnShield=Math.max(this.spawnShield,2.0);document.getElementById('overlay').classList.add('hidden');document.getElementById('gameover-overlay').classList.add('hidden');this.ui.update(0.016,this);this._lock();}
  pause(){if(!this.started||this.player.dead)return;this.paused=true;this.mouseDown=false;this.player.ads=false;document.getElementById('overlay-sub').textContent='Paused • Click PLAY NOW to resume.';document.getElementById('overlay').classList.remove('hidden');this.audio.updateEngine(0,false);}
  restart(){this.audio.unlock();this.coins=350;this.kills=0;this.zoneTickCD=0;this.spawnShield=4.0;this.keys={};this.mouseDown=false;this.ui.mapOpen=false;document.getElementById('fullmap-overlay').classList.remove('show');this.world.resetZone();this.physics.reset();this.vehicles.reset();this.enemies.reset();this.player.reset();this.player.armor=25;if(this.weapons){this.weapons.unlocked=new Set(['glock']);this.weapons.state.glock={ammo:17,reserve:180};this.weapons.select(0,true);this.weapons.renderStrip();}if(this.gifts){this.gifts.inv=1;this.gifts.updateBadge();}this.cityBuilder.setActive(false);this.enemies.spawnWave(1,this.ui);this.paused=false;this.started=true;document.getElementById('gameover-overlay').classList.add('hidden');document.getElementById('overlay').classList.add('hidden');this.ui.update(0.016,this);this._lock();}
  triggerGameOver(r){this.paused=true;this.mouseDown=false;this.ui.mapOpen=false;document.getElementById('fullmap-overlay').classList.remove('show');document.getElementById('overlay').classList.add('hidden');this.audio.updateEngine(0,false);try{if(document.pointerLockElement)document.exitPointerLock();}catch{}document.getElementById('go-reason').textContent=r;document.getElementById('go-wave').textContent=this.enemies.wave;document.getElementById('go-kills').textContent=this.kills;document.getElementById('go-coins').textContent=Math.floor(this.coins);document.getElementById('go-builds').textContent=this.cityBuilder.placed.length;document.getElementById('gameover-overlay').classList.remove('hidden');}
  _bind(){window.addEventListener('resize',()=>{this.camera.aspect=innerWidth/innerHeight;this.camera.updateProjectionMatrix();this.renderer.setSize(innerWidth,innerHeight);});document.getElementById('btn-play').onclick=()=>this.startOrResume();document.getElementById('btn-retry').onclick=()=>this.restart();const sv=()=>this.ui.toast(this.cityBuilder.saveCity()?'CITY SAVED':'SAVE FAILED','gold');document.getElementById('btn-save').onclick=sv;document.getElementById('btn-go-save').onclick=sv;document.getElementById('btn-load').onclick=()=>this.ui.toast(this.cityBuilder.loadCity()?'CITY LOADED':'NO SAVE','cyan');document.getElementById('btn-reset-city').onclick=()=>{this.cityBuilder.resetToStarter();this.cityBuilder.saveCity();this.ui.toast('OUTPOST RESET','gold');};this.canvas.addEventListener('mousedown',e=>{if(this.paused||this.ui.mapOpen)return;this.audio.unlock();if(!document.pointerLockElement)this._lock();if(this.armoryOpen)return;if(e.button===0){if(this.cityBuilder.active)this.cityBuilder.tryPlace(this);else{this.mouseDown=true;this.player.tryShoot(this);}}if(e.button===2)this.player.ads=true;if(e.button===1)this.dragLook=true;});window.addEventListener('mouseup',e=>{if(e.button===0)this.mouseDown=false;if(e.button===2)this.player.ads=false;if(e.button===1)this.dragLook=false;});window.addEventListener('contextmenu',e=>e.preventDefault());window.addEventListener('mousemove',e=>{if(this.paused||this.ui.mapOpen)return;if(!document.pointerLockElement&&!this.dragLook&&e.buttons===0)return;const s=this.player.ads?0.0014:0.0023;this.player.yaw-=e.movementX*s;this.player.pitch=clamp(this.player.pitch-e.movementY*s,-0.68,1.05);});document.addEventListener('pointerlockchange',()=>{if(document.pointerLockElement===this.canvas)this._hadLock=true;else if(this._hadLock&&this.started&&!this.paused&&!this.armoryOpen&&!this.player.dead&&!this.ui.mapOpen){this._hadLock=false;this.pause();}});window.addEventListener('keydown',e=>{if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();if(this.armoryOpen)return;if(e.repeat){this.keys[e.code]=true;return;}this.keys[e.code]=true;if(e.code==='Escape'){if(this.ui.mapOpen){this.ui.toggleMap();return;}if(!this.paused)this.pause();return;}if(this.paused)return;this.audio.unlock();if(e.code==='KeyM'){this.ui.toggleMap();return;}if(e.code==='Space')this.player.onJumpPressed(this.physics.zeroGTimer>0);else if(e.code==='KeyB'){const on=!this.cityBuilder.active;if(on&&this.player.inVehicle)this._exitV();this.cityBuilder.setActive(on);this.ui.toast(on?'BUILD MODE [1-7]':'COMBAT MODE','gold');}else if(e.code==='KeyR'){if(this.cityBuilder.active)this.cityBuilder.rotate();else this.player.startReload();}else if(e.code==='KeyX'&&this.cityBuilder.active)this.cityBuilder.tryDemolish(this.camera.position.clone(),this.player.getCamDir(),this);else if(e.code==='KeyG')this.physics.activateZeroG(this.player.pos,this.ui);else if(e.code==='KeyQ')this.physics.shockwaveSlam(this.player.pos,this);else if(e.code==='KeyF')this._toggleV();else if(e.code==='KeyV')this.player.cycleCamMode(this.ui);else if(e.code.startsWith('Digit')&&this.cityBuilder.active){const n=parseInt(e.code.slice(5),10);if(n>=1&&n<=7)this.cityBuilder.selectIndex(n-1);}});window.addEventListener('keyup',e=>this.keys[e.code]=false);}
  _exitV(){const v=this.player.inVehicle;if(!v)return;const s=new THREE.Vector3(Math.cos(v.yaw),0,-Math.sin(v.yaw));this.player.pos.copy(v.pos).addScaledVector(s,2.35);this.player.inVehicle=null;this.player.vy=0;this.audio.updateEngine(0,false);}
  _toggleV(){if(this.player.inVehicle){this._exitV();return;}const nv=this.vehicles.findNearest(this.player.pos,4.8);if(nv){this.cityBuilder.setActive(false);this.player.inVehicle=nv;this.ui.toast(`DRIVING ${nv.name}`,'gold');}}
  _loop(now){requestAnimationFrame(t=>this._loop(t));const dt=Math.min(0.05,Math.max(0.001,(now-this.lastTime)/1000));this.lastTime=now;if(!this.paused&&!this.armoryOpen){this.simTime+=dt;this.spawnShield=Math.max(0,this.spawnShield-dt);if(this.mouseDown&&!this.cityBuilder.active&&!this.ui.mapOpen)this.player.tryShoot(this);this.world.update(dt,this.player.pos,this.physics.zeroGTimer>0,(m,t)=>this.ui.toast(m,t));this.cityBuilder.update(dt,this.simTime,this);this.mega.update(dt,this.simTime,this);this.player.update(dt,this.simTime,this.keys,this);this.cityBuilder.updatePreview(this.player.pos,this.player.getCamDir(),this.coins);this.vehicles.update(dt,this.simTime,this.keys,this);this.physics.update(dt,this.simTime,this);this.enemies.update(dt,this.simTime,this);if(this.spawnShield<=0&&!this.ui.mapOpen&&this.world.isOutsideZone(this.player.pos.x,this.player.pos.z)){this.zoneTickCD-=dt;if(this.zoneTickCD<=0){this.zoneTickCD=1;this.player.takeDamage(this.world.zone.dps,this.ui,this);this.audio.playZoneTick();}}this.ui.update(dt,this);}else if(!this.started){this.simTime+=dt*0.16;this.camera.position.set(Math.sin(this.simTime)*42,19,Math.cos(this.simTime)*42);this.camera.lookAt(0,3,-12);}this.renderer.render(this.scene,this.camera);}
}
if(document.readyState==='loading')window.addEventListener('DOMContentLoaded',()=>{window.__APEX_GAME__=new GameEngine();});else window.__APEX_GAME__=new GameEngine();



// ====== FREE FIRE MOBILE TOUCH & LANDSCAPE ENGINE ======
(function initFreeFireMobileBootstrap() {
  function requestLandscape() {
    try {
      const el = document.documentElement;
      const rf = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
      if (rf && !document.fullscreenElement) {
        const p = rf.call(el);
        if (p && p.catch) p.catch(() => {});
      }
    } catch (e) {}
    try {
      if (screen.orientation && screen.orientation.lock) {
        screen.orientation.lock('landscape').catch(() => {});
      }
    } catch (e) {}
  }

  function updateOrientationClass() {
    const isPortrait = window.innerHeight > window.innerWidth;
    document.body.classList.toggle('is-portrait', isPortrait);
  }

  function bindTouchHold(el, onDown, onUp) {
    if (!el) return;
    let activeId = null;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (activeId !== null) return;
      activeId = e.pointerId;
      try { el.setPointerCapture(e.pointerId); } catch (err) {}
      el.classList.add('pressed');
      onDown(e);
    });
    const end = (e) => {
      if (activeId !== e.pointerId) return;
      activeId = null;
      el.classList.remove('pressed');
      onUp(e);
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('lostpointercapture', end);
  }

  function bindTouchTap(el, fn) {
    if (!el) return;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      fn(e);
    });
  }

  function wireMobileControls(game) {
    if (!window.__IS_MOBILE_APEX__ || game.__mobileWired) return;
    game.__mobileWired = true;
    document.body.classList.add('is-mobile');
    updateOrientationClass();
    window.addEventListener('resize', () => {
      updateOrientationClass();
      setTimeout(() => {
        if (game.renderer && game.camera) {
          game.camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
          game.camera.updateProjectionMatrix();
          game.renderer.setSize(window.innerWidth, window.innerHeight);
        }
      }, 60);
    });
    window.addEventListener('orientationchange', () => setTimeout(updateOrientationClass, 120));

    // Rotate overlay buttons
    document.getElementById('btn-go-landscape')?.addEventListener('click', () => {
      requestLandscape();
      document.body.classList.add('rot-dismissed');
    });
    document.getElementById('btn-rot-dismiss')?.addEventListener('click', () => {
      document.body.classList.add('rot-dismissed');
    });

    // Request fullscreen + landscape on PLAY NOW / DEPLOY AGAIN
    ['btn-play', 'btn-retry'].forEach(id => {
      document.getElementById(id)?.addEventListener('click', () => {
        if (game.audio && game.audio.unlock) game.audio.unlock();
        requestLandscape();
      });
    });

    // Make 7 build slots tappable on phone
    document.querySelectorAll('#build-slots .bslot').forEach((el, idx) => {
      bindTouchTap(el, () => {
        if (game.cityBuilder && game.cityBuilder.active) game.cityBuilder.selectIndex(idx);
      });
    });

    // Left Virtual Joystick (analog WASD + outer-ring auto-Sprint)
    const joyZone = document.getElementById('m-joy-zone');
    const joyBase = document.getElementById('m-joy-base');
    const joyKnob = document.getElementById('m-joy-knob');
    let joyId = null, joyCx = 0, joyCy = 0;
    const maxR = 44;

    function resetJoy() {
      joyId = null;
      if (joyKnob) joyKnob.style.transform = 'translate(-50%, -50%)';
      joyBase?.classList.remove('sprinting');
      game.keys.KeyW = game.keys.KeyS = game.keys.KeyA = game.keys.KeyD = false;
      game.keys.ShiftLeft = false;
    }

    function applyJoy(dx, dy) {
      const dist = Math.hypot(dx, dy);
      const cl = Math.min(dist, maxR);
      const ang = Math.atan2(dy, dx);
      const ox = dist > 0.01 ? Math.cos(ang) * cl : 0;
      const oy = dist > 0.01 ? Math.sin(ang) * cl : 0;
      if (joyKnob) joyKnob.style.transform = `translate(calc(-50% + ${ox}px), calc(-50% + ${oy}px))`;
      const nx = ox / maxR, ny = oy / maxR;
      const dz = 0.22;
      game.keys.KeyW = ny < -dz;
      game.keys.KeyS = ny > dz;
      game.keys.KeyA = nx < -dz;
      game.keys.KeyD = nx > dz;
      const sprinting = dist > maxR * 0.78 && ny < -0.35;
      game.keys.ShiftLeft = sprinting;
      joyBase?.classList.toggle('sprinting', sprinting);
    }

    if (joyZone && joyBase) {
      joyZone.addEventListener('pointerdown', (e) => {
        e.preventDefault(); e.stopPropagation();
        if (joyId !== null) return;
        game.audio.unlock();
        joyId = e.pointerId;
        const rc = joyBase.getBoundingClientRect();
        joyCx = rc.left + rc.width / 2;
        joyCy = rc.top + rc.height / 2;
        try { joyZone.setPointerCapture(e.pointerId); } catch (err) {}
        applyJoy(e.clientX - joyCx, e.clientY - joyCy);
      });
      joyZone.addEventListener('pointermove', (e) => {
        if (joyId !== e.pointerId) return;
        e.preventDefault();
        applyJoy(e.clientX - joyCx, e.clientY - joyCy);
      });
      const jEnd = (e) => { if (joyId === e.pointerId) resetJoy(); };
      joyZone.addEventListener('pointerup', jEnd);
      joyZone.addEventListener('pointercancel', jEnd);
      joyZone.addEventListener('lostpointercapture', jEnd);
    }

    // Right Touch-Drag Camera Look (multi-touch safe)
    const lookPad = document.getElementById('m-look-pad');
    let lookId = null, lx = 0, ly = 0;
    function applyLook(dx, dy) {
      const sens = game.player.ads ? 0.0028 : 0.0052;
      game.player.yaw -= dx * sens;
      game.player.pitch = clamp(game.player.pitch - dy * sens, -0.68, 1.05);
    }
    if (lookPad) {
      lookPad.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (lookId !== null) return;
        game.audio.unlock();
        lookId = e.pointerId;
        lx = e.clientX; ly = e.clientY;
        try { lookPad.setPointerCapture(e.pointerId); } catch (err) {}
      });
      lookPad.addEventListener('pointermove', (e) => {
        if (lookId !== e.pointerId) return;
        e.preventDefault();
        applyLook(e.clientX - lx, e.clientY - ly);
        lx = e.clientX; ly = e.clientY;
      });
      const lEnd = (e) => { if (lookId === e.pointerId) lookId = null; };
      lookPad.addEventListener('pointerup', lEnd);
      lookPad.addEventListener('pointercancel', lEnd);
      lookPad.addEventListener('lostpointercapture', lEnd);
    }

    // Primary & Secondary Fire Buttons (with Free Fire drag-aim on main fire button!)
    let fx = 0, fy = 0, fireDrag = false;
    const fireMain = document.getElementById('m-fire');
    bindTouchHold(
      fireMain,
      (e) => {
        game.audio.unlock();
        fx = e.clientX; fy = e.clientY; fireDrag = true;
        game.mouseDown = true;
        game.player.tryShoot(game);
      },
      () => { fireDrag = false; game.mouseDown = false; }
    );
    fireMain?.addEventListener('pointermove', (e) => {
      if (!fireDrag) return;
      applyLook(e.clientX - fx, e.clientY - fy);
      fx = e.clientX; fy = e.clientY;
    });

    bindTouchHold(
      document.getElementById('m-fire-l'),
      () => { game.audio.unlock(); game.mouseDown = true; game.player.tryShoot(game); },
      () => { game.mouseDown = false; }
    );

    // Combat Action Buttons
    const adsBtn = document.getElementById('m-ads');
    bindTouchTap(adsBtn, () => {
      game.audio.unlock();
      game.player.ads = !game.player.ads;
      adsBtn.classList.toggle('active', game.player.ads);
    });
    bindTouchTap(document.getElementById('m-jump'), () => {
      game.audio.unlock();
      game.player.onJumpPressed(game.physics.zeroGTimer > 0);
    });
    bindTouchTap(document.getElementById('m-reload'), () => {
      game.audio.unlock();
      game.player.startReload();
    });
    bindTouchTap(document.getElementById('m-zerog'), () => {
      game.audio.unlock();
      game.physics.activateZeroG(game.player.pos, game.ui);
    });
    bindTouchTap(document.getElementById('m-slam'), () => {
      game.audio.unlock();
      game.physics.shockwaveSlam(game.player.pos, game);
    });
    bindTouchTap(document.getElementById('m-veh'), () => {
      game.audio.unlock();
      game._toggleV();
    });
    bindTouchTap(document.getElementById('m-build'), () => {
      game.audio.unlock();
      const on = !game.cityBuilder.active;
      if (on && game.player.inVehicle) game._exitV();
      game.cityBuilder.setActive(on);
      game.ui.toast(on ? 'BUILD MODE [TAP SLOT]' : 'COMBAT MODE', 'gold');
    });
    bindTouchTap(document.getElementById('m-loot'), () => {
      game.audio.unlock();
      const d = game.drops?.nearest(game.player.pos);
      if (d) game.drops.loot(d);
      else {
        const wg = game.gifts?.nearest(game.player.pos);
        if (wg) game.gifts.collect(wg);
      }
    });

    // Top-right quick buttons
    bindTouchTap(document.getElementById('m-cam'), () => game.player.cycleCamMode(game.ui));
    bindTouchTap(document.getElementById('m-map'), () => game.ui.toggleMap());
    bindTouchTap(document.getElementById('m-armory'), () => game.toggleArmory && game.toggleArmory());
    bindTouchTap(document.getElementById('m-gift'), () => game.gifts && game.gifts.openMysteryGift(false));
    bindTouchTap(document.getElementById('m-pause'), () => game.pause());

    // Vehicle controls
    bindTouchHold(document.getElementById('m-steer-l'), () => game.keys.KeyA = true, () => game.keys.KeyA = false);
    bindTouchHold(document.getElementById('m-steer-r'), () => game.keys.KeyD = true, () => game.keys.KeyD = false);
    bindTouchHold(document.getElementById('m-v-gas'), () => game.keys.KeyW = true, () => game.keys.KeyW = false);
    bindTouchHold(document.getElementById('m-v-rev'), () => game.keys.KeyS = true, () => game.keys.KeyS = false);
    bindTouchHold(document.getElementById('m-v-nitro'), () => game.keys.ShiftLeft = true, () => game.keys.ShiftLeft = false);
    bindTouchHold(document.getElementById('m-v-drift'), () => game.keys.Space = true, () => game.keys.Space = false);
    bindTouchTap(document.getElementById('m-v-exit'), () => game._toggleV());

    // Build mode controls
    bindTouchTap(document.getElementById('m-b-place'), () => game.cityBuilder.tryPlace(game));
    bindTouchTap(document.getElementById('m-b-rot'), () => game.cityBuilder.rotate());
    bindTouchTap(document.getElementById('m-b-del'), () => game.cityBuilder.tryDemolish(game.camera.position.clone(), game.player.getCamDir(), game));
    bindTouchTap(document.getElementById('m-b-exit'), () => { game.cityBuilder.setActive(false); game.ui.toast('COMBAT MODE', 'gold'); });

    // Sync mobile UI body classes + Loot pill smoothly every frame
    const mLoot = document.getElementById('m-loot');
    function syncMobileState() {
      const active = game.started && !game.paused && !game.player.dead;
      document.body.classList.toggle('game-active', active);
      document.body.classList.toggle('in-vehicle', !!game.player.inVehicle);
      document.body.classList.toggle('armory-open', !!game.armoryOpen);
      if (adsBtn) adsBtn.classList.toggle('active', !!game.player.ads);
      if (mLoot) {
        const nd = game.drops?.nearest(game.player.pos);
        const ng = game.gifts?.nearest(game.player.pos);
        if (nd) { mLoot.textContent = 'DROP'; mLoot.classList.add('show'); }
        else if (ng) { mLoot.textContent = 'GIFT'; mLoot.classList.add('show'); }
        else mLoot.classList.remove('show');
      }
      if (!active && joyId !== null) resetJoy();
      requestAnimationFrame(syncMobileState);
    }
    requestAnimationFrame(syncMobileState);
  }

  function waitForGame() {
    if (window.__APEX_GAME__) wireMobileControls(window.__APEX_GAME__);
    else setTimeout(waitForGame, 60);
  }
  if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', waitForGame);
  else waitForGame();
})();
