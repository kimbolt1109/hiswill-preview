import"./fonts-xqtMfOYU.js";/* empty css              */const Je={petal:{portrait:{x:.455,y:.513,w:.3},landscape:{x:.661,y:.515,w:.2}},bud:{portrait:{x:.484,y:.428,w:.15},landscape:{x:.663,y:.443,w:.09}},rose:{portrait:{x:.516,y:.459,w:.62},landscape:{x:.675,y:.475,w:.34}},front:{portrait:{x:.44,y:.395,w:.24},landscape:{x:.665,y:.325,w:.13}},crown4:{portrait:{x:.493,y:.385,w:.69},landscape:{x:.669,y:.314,w:.4}},crown5:{portrait:{x:.43,y:.19,w:.44},landscape:{x:.65,y:.14,w:.23}}},Ze=[1,2,3],Qe=[null,{old:"petal",next:"bud",kind:"push"},{old:"rose",next:"front",kind:"pull"},{old:"crown4",next:"crown5",kind:"pull"},null,null,null],et=3;function tt(e){return Math.min(1,Math.max(0,e))}function le(e){return Ze.includes(e)?Qe[e]??null:null}function at(e){return le(e)!==null}function q(e){return e.height>e.width}function ue(e){return q(e)?{width:1024,height:1536}:{width:1536,height:1024}}function Le(e,a){return Math.max(e.width/a.width,e.height/a.height)}function ze(e,a){const t=Je[e];return q(a)?t.portrait:t.landscape}function ne(e,a,t){const o=ue(t),r=Le(t,o),s=o.width*r*e.scale,n=o.height*r*e.scale,c=t.width/s,i=t.height/n;return{x:e.focusX+(a.x-e.focusX)/c,y:e.focusY+(a.y-e.focusY)/i,width:a.w*s/t.width}}function se(e,a,t){return ne(t,ze(e,a),a)}function de(e,a,t){const o=1-1/t;if(Math.abs(o)<1e-6)return .5;const r=(e-a/t)/o;return tt(r)}function rt(e,a,t){const o=se(a.old,t,e),r=ze(a.next,t),s=ue(t),n=Le(t,s),c=o.width*t.width/(r.w*s.width*n),i=Math.min(et,c),l=s.width*n*i,u=s.height*n*i,d=t.width/l,m=t.height/u;return{scale:i,focusX:de(o.x,r.x,d),focusY:de(o.y,r.y,m)}}const ot={x:.756,y:.84,width:.32,height:.165,angle:-8},nt={x:.852,y:.849,width:.18,height:.085,angle:-7.7},st=.62,it=.3,ct=250/390,lt=136/844,ut=300/1440,ft=154/900,mt=3,dt=1.55;function vt(e){return Math.min(1,Math.max(0,e))}function ve(e,a,t){return Math.abs(t-1)<1e-6?.5:vt((e*t-a)/(t-1))}function Ie(e){return q(e)?ot:nt}function ht(e,a){const t=Ie(a),o=ne(e,{x:t.x,y:t.y,w:t.width},a),r=ne(e,{x:t.x,y:t.y,w:t.height},a);return{x:o.x,y:o.y,width:o.width*a.width,height:r.width*a.width,angle:t.angle}}function gt(e){const a=Ie(e),t=q(e),o=ue(e),r=Math.max(e.width/o.width,e.height/o.height),s=o.width*r,n=a.width*s/e.width,c=.8*a.width*s,i=.8*a.height*s,l=(t?st:it)/n,u=t?ct:ut,d=t?lt:ft,m=u*e.width/c,h=d*e.height/i,y=Math.min(t?dt:mt,Math.max(l,m,h)),w=o.width*r*y/e.width,f=o.height*r*y/e.height,x=t?.48:.62;return{scale:y,focusX:ve(a.x,x,w),focusY:ve(a.y,.62,f)}}const L=7,Y=.66,pt=[0,1,2,4,5],he={5:.25},xt=[{scaleFrom:1,scaleTo:1.08,focusFromX:.5,focusFromY:.55,focusToX:.5,focusToY:.62},{scaleFrom:1.04,scaleTo:1.12,focusFromX:.5,focusFromY:.45,focusToX:.6,focusToY:.38},{scaleFrom:1.14,scaleTo:1.06,focusFromX:.52,focusFromY:.45,focusToX:.52,focusToY:.46},{scaleFrom:1,scaleTo:1,focusFromX:.5,focusFromY:.45,focusToX:.5,focusToY:.45},{scaleFrom:1,scaleTo:1.07,focusFromX:.45,focusFromY:.45,focusToX:.5,focusToY:.55},{scaleFrom:1.08,scaleTo:1,focusFromX:.55,focusFromY:.5,focusToX:.48,focusToY:.5},{scaleFrom:1,scaleTo:1.05,focusFromX:.5,focusFromY:.5,focusToX:.58,focusToY:.62}],wt={2:{scaleFrom:1,scaleTo:1,focusFromX:.47,focusFromY:.46,focusToX:.5,focusToY:.46},4:{scaleFrom:1,scaleTo:1.04,focusFromX:.62,focusFromY:.5,focusToX:.95,focusToY:.58},6:{scaleFrom:1.14,scaleTo:1.2,focusFromX:.86,focusFromY:.62,focusToX:.9,focusToY:.66}};function G(e){return Math.min(1,Math.max(0,e))}function yt(e){return Math.min(L-1,Math.max(0,Math.floor(e)))}function Z(e){const a=G(e);return a*a*(3-2*a)}function j(e,a,t){return{scale:e.scale+(a.scale-e.scale)*t,focusX:e.focusX+(a.focusX-e.focusX)*t,focusY:e.focusY+(a.focusY-e.focusY)*t}}function St(e,a){const t=(a?wt[e]:void 0)??xt[e];if(!t)throw new RangeError(`Unknown frame index: ${e}`);const o={scale:t.scaleFrom,focusX:t.focusFromX,focusY:t.focusFromY},r={scale:t.scaleTo,focusX:t.focusToX,focusY:t.focusToY};return{start:o,view:o,end:r}}function $(e){const a=G(e)*L,t=Math.min(L-1,Math.floor(a)),o=G(a-t),r=t<L-1&&o>Y,s=r?G((o-Y)/(1-Y)):0;return{index:t,t:o,smear:r,m:s,next:t<L-1?t+1:t}}function At(e,a){if(e===0)return .42+.58*Z(a/.56);const t=G((a-.06)/.5);return t*t*(3-2*t)}function W(e,a,t){const o=yt(e),r=St(o,q(t)),s=G(a);if(o===6){if(s<=0)return r.start;const c=gt(t);return s>=.5?c:j(r.start,c,Z(s/.5))}const n=o>0?le(o-1):null;if(n){const c=rt(W(o-1,Y,t),n,t);return s<=.4?j(c,r.view,Z(s/.4)):j(r.view,r.end,Z((s-.4)/.6))}return j(r.start,r.end,s)}function Tt(e,a){const t=a.querySelector(".label-7");if(!t)return;const o=a.querySelector(".film-stage"),r={width:0,height:0},s=new URLSearchParams(window.location.search).get("debug")==="card",n=()=>{r.width=o?o.clientWidth:window.innerWidth,r.height=o?o.clientHeight:window.innerHeight},c=l=>{const u=$(l),d=W(6,u.t,r),m=ht(d,r),h=m.x*r.width,p=m.y*r.height;t.style.setProperty("--cx",`${h}px`),t.style.setProperty("--cy",`${p}px`),t.style.setProperty("--cw",`${m.width*.8}px`),t.style.setProperty("--ch",`${m.height*.8}px`),t.style.setProperty("--angle",`${m.angle}deg`),s&&(t.dataset.cardW=String(m.width),t.dataset.cardH=String(m.height),t.dataset.cardCx=String(h),t.dataset.cardCy=String(p))},i=()=>{n(),c(e.getProgress())};n(),t.classList.add("is-card"),s&&(t.style.outline="1px solid red"),window.addEventListener("resize",i,{passive:!0}),window.addEventListener("orientationchange",i,{passive:!0}),c(e.getProgress()),e.subscribe(c)}function Bt(e,a,t){e.uniform3f(a.anchorA,t?.anchorA.x??0,t?.anchorA.y??0,t?.anchorA.ratio??0),e.uniform3f(a.anchorB,t?.anchorB.x??0,t?.anchorB.y??0,t?.anchorB.ratio??0),e.uniform2f(a.pms,t?.pms.x??0,t?.pms.y??0),e.uniform1f(a.rhoMax,t?.rhoMax??0),e.uniform1f(a.rhoEnd,t?.rhoEnd??0),e.uniform1f(a.matchPush,t?.push??0)}const Et=[2];function Ut(e){const a=Math.min(1,Math.max(0,e));return a*a*(3-2*a)}function ge(e,a,t){return{x:(e.x-.5)*a.width/t,y:(e.y-.5)*a.height/t}}function Rt(e,a,t){const o=a.width/(2*t),r=a.height/(2*t);let s=0;for(const n of[-1,1])for(const c of[-1,1])s=Math.max(s,Math.hypot(n*o-e.x,c*r-e.y));return s}function bt(e,a,t,o,r){const s=le(e);if(!s)throw new RangeError(`Cut ${e} is not an enabled match cut`);const n=se(s.old,t,o),c=se(s.next,t,r),i=Ut(a),l=n.width,u=c.width,d=Math.exp((1-i)*Math.log(l)+i*Math.log(u)),m=Math.max(t.width,t.height),h=ge(n,t,m),p=ge(c,t,m),y={x:h.x+(p.x-h.x)*i,y:h.y+(p.y-h.y)*i};return{anchorA:{x:h.x,y:h.y,ratio:l/d},anchorB:{x:p.x,y:p.y,ratio:u/d},pms:y,rhoMax:Rt(y,t,m)+.02,rhoEnd:Et.includes(e)?.5*u*t.width/m:0,push:s.kind==="push"?1:0}}const kt=`
#ifndef DEBUG_BAND
#define DEBUG_BAND 0
#endif
#ifndef DEBUG_PLAIN
#define DEBUG_PLAIN 0
#endif
#ifndef DEBUG_MASK
#define DEBUG_MASK 0
#endif

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
  vec2 cell = floor(p);
  vec2 local = fract(p);
  vec2 blend = local * local * local * (local * (local * 6.0 - 15.0) + 10.0);
  float a = hash12(cell);
  float b = hash12(cell + vec2(1.0, 0.0));
  float c = hash12(cell + vec2(0.0, 1.0));
  float d = hash12(cell + vec2(1.0, 1.0));
  return mix(mix(a, b, blend.x), mix(c, d, blend.x), blend.y);
}

vec2 knifeHash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

vec2 knifeGrad(vec2 cell) {
  vec2 g = knifeHash22(cell) * 2.0 - 1.0;
  float len = length(g);
  return len > 1e-3 ? g / len : vec2(1.0, 0.0);
}

// Smooth gradient noise (no value-noise plateaus): rounded zeroes only at cell corners,
// continuous first derivative, so its contours read as paint fingers rather than square steps.
float knifeGnoise(vec2 p) {
  vec2 cell = floor(p);
  vec2 local = fract(p);
  vec2 blend = local * local * local * (local * (local * 6.0 - 15.0) + 10.0);
  float a = dot(knifeGrad(cell), local);
  float b = dot(knifeGrad(cell + vec2(1.0, 0.0)), local - vec2(1.0, 0.0));
  float c = dot(knifeGrad(cell + vec2(0.0, 1.0)), local - vec2(0.0, 1.0));
  float d = dot(knifeGrad(cell + vec2(1.0, 1.0)), local - vec2(1.0, 1.0));
  return mix(mix(a, b, blend.x), mix(c, d, blend.x), blend.y) * 1.4142;
}

float shiftLimit(
  vec2 imageSize,
  vec2 focus,
  float scale,
  vec2 screenUv,
  vec2 travel,
  float longer
) {
  float coverScale = max(uViewport.x / imageSize.x, uViewport.y / imageSize.y);
  vec2 displayed = imageSize * coverScale * scale;
  vec2 imageUv = frameImageUv(imageSize, focus, scale, screenUv);
  if (any(lessThan(imageUv, vec2(0.0))) || any(greaterThan(imageUv, vec2(1.0)))) {
    return 0.0;
  }
  vec2 perShift = -travel * longer / displayed;
  // Keep a small margin inside the texture so the dragged sample cannot round past the edge.
  float margin = 1e-4;
  float limit = 1e6;
  if (perShift.x > 0.0) {
    limit = min(limit, (1.0 - margin - imageUv.x) / perShift.x);
  } else if (perShift.x < 0.0) {
    limit = min(limit, (imageUv.x - margin) / -perShift.x);
  }
  if (perShift.y > 0.0) {
    limit = min(limit, (1.0 - margin - imageUv.y) / perShift.y);
  } else if (perShift.y < 0.0) {
    limit = min(limit, (imageUv.y - margin) / -perShift.y);
  }
  return max(limit, 0.0);
}

struct KnifeData {
  float maskB;
  float cssd;
  float streak;
  vec2 screenA;
  vec2 screenB;
};

KnifeData knifeData(vec2 baseUv) {
  float longer = max(uViewport.x, uViewport.y);
  vec2 s = (vUv - 0.5) * uViewport / longer;
  vec2 d = normalize(uTravel);
  vec2 perp = vec2(-d.y, d.x);
  float along = dot(s, d);
  float across = dot(s, perp);
  float extent = 0.5 * (abs(d.x) * uViewport.x + abs(d.y) * uViewport.y) / longer;
  float edgePos = (uEdge - 0.5) * 2.0 * extent;

  vec2 seedOffset3 = vec2(uSeed * 23.9 + 8.6, uSeed * 41.3 + 2.7);
  // Fingers: smooth gradient noise stretched along d (about 12x for the long octave, 3x for the
  // short one), so the boundary is a band of bristle strokes with no periodic steps.
  float g1 = knifeGnoise(vec2(across * 7.0, along * 0.6) + seedOffset3 * 0.37);
  float g2 = knifeGnoise(vec2(across * 24.0, along * 2.0) + seedOffset3 * 0.61);
  float g3 = knifeGnoise(vec2(across * 70.0, along * 23.0) + seedOffset3 * 0.83);
  float fingers = 0.052 * (0.55 * g1 + 0.32 * g2 + 0.13 * g3);
  float bristle = knifeGnoise(vec2(across * 34.0, along * 34.0 / 10.0) + seedOffset3);
  float dragMod = mix(0.4, 1.0, smoothstep(-0.35, 0.35, bristle));
  float streak = bristle;

  float dist = edgePos - along + fingers;
  float gradLen = length(vec2(dFdx(dist), dFdy(dist)));
  float pxd = dist / max(gradLen, 1e-7);
  float cssd = pxd / uPixelRatio;
  float maskB = smoothstep(-3.9, 3.9, cssd);

  vec2 panShiftA = d * uPanA * longer / uViewport;
  vec2 panShiftB = d * uPanB * longer / uViewport;
  vec2 baseA = baseUv - panShiftA;
  vec2 baseB = baseUv - panShiftB;

  float shift = 0.03 * dragMod * (1.0 - smoothstep(0.0, 0.08, abs(dist)));
  float limitA = shiftLimit(uImageSizeA, uFocusA, uScaleA, baseA, d, longer);
  float limitB = shiftLimit(uImageSizeB, uFocusB, uScaleB, baseB, d, longer);
  float shiftA = min(shift, limitA);
  float shiftB = min(shift, limitB);
  vec2 dragA = -d * shiftA * longer / uViewport;
  vec2 dragB = -d * shiftB * longer / uViewport;

  return KnifeData(maskB, cssd, streak, baseA + dragA, baseB + dragB);
}

vec3 knifeFrame(vec2 baseUv) {
  KnifeData data = knifeData(baseUv);
#if DEBUG_MASK
  return vec3(data.maskB);
#endif

  vec3 colorA = sampleFrame(uFrameA, uImageSizeA, uFocusA, uScaleA, data.screenA);
  vec3 colorB = sampleFrame(uFrameB, uImageSizeB, uFocusB, uScaleB, data.screenB);
  vec3 color = mix(colorA, colorB, data.maskB);
#if DEBUG_PLAIN
  return color;
#endif

  float fade = smoothstep(0.0, 0.06, uEdge) * (1.0 - smoothstep(0.94, 1.0, uEdge));
  float litX = (data.cssd - 1.6) / 1.5;
  float lit = exp(-litX * litX) * smoothstep(0.0, 0.8, data.cssd);
  float dkX = (data.cssd + 2.0) / 1.5;
  float dk = exp(-dkX * dkX) * smoothstep(0.0, 0.8, -data.cssd);

  vec3 shaded = mix(color, vec3(1.0), 0.17 * lit * fade);
  shaded = mix(shaded, vec3(0.725, 0.659, 0.878), 0.16 * dk * fade);
#if DEBUG_BAND
  const vec3 luma = vec3(0.2126, 0.7152, 0.0722);
  return vec3(dot(color, luma), clamp(0.5 + data.cssd / 256.0, 0.0, 1.0), data.streak);
#else
  return shaded;
#endif
}

float knifeOutside(vec2 baseUv) {
  KnifeData data = knifeData(baseUv);
  vec2 imageUvA = frameImageUv(uImageSizeA, uFocusA, uScaleA, data.screenA);
  vec2 imageUvB = frameImageUv(uImageSizeB, uFocusB, uScaleB, data.screenB);
  vec2 imageUv = data.maskB < 0.5 ? imageUvA : imageUvB;
  bool outside =
    imageUv.x < 0.0 ||
    imageUv.x > 1.0 ||
    imageUv.y < 0.0 ||
    imageUv.y > 1.0;
  return outside ? 1.0 : 0.0;
}
`,Mt=`
struct MatchData {
  float maskNew;
  float finalMask;
  float cssd;
  vec2 screenA;
  vec2 screenB;
  vec2 imageUvA;
  vec2 imageUvB;
};

float matchRectSd(vec2 imageUv, vec2 imageSize, float scale) {
  float coverScale = max(uViewport.x / imageSize.x, uViewport.y / imageSize.y);
  vec2 displayed = imageSize * coverScale * scale;
  vec2 q = abs((imageUv - 0.5) * displayed) - 0.5 * displayed;
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0);
}

vec2 matchClampToFrame(
  vec2 screenUv,
  vec2 imageSize,
  vec2 focus,
  float scale
) {
  float coverScale = max(uViewport.x / imageSize.x, uViewport.y / imageSize.y);
  vec2 displayed = imageSize * coverScale * scale;
  vec2 r = uViewport / displayed;
  vec2 imageUv = focus + (screenUv - focus) * r;
  if (any(lessThan(imageUv, vec2(0.0))) || any(greaterThan(imageUv, vec2(1.0)))) {
    vec2 clampedUv = clamp(imageUv, vec2(0.0), vec2(1.0));
    return focus + (clampedUv - focus) / r;
  }
  return screenUv;
}


// The new frame's rectangle must cover the whole screen: where the interpolated anchor mapping
// would leave a margin, slide the frame just enough to cover it (zero at both ends of the cut).
vec2 matchCoverShift(
  vec2 uvLow,
  vec2 uvHigh,
  vec2 imageSize,
  vec2 focus,
  float scale
) {
  float coverScale = max(uViewport.x / imageSize.x, uViewport.y / imageSize.y);
  vec2 displayed = imageSize * coverScale * scale;
  vec2 k = uViewport / displayed;
  vec2 lowNeed = focus * (1.0 - 1.0 / k);
  vec2 highNeed = focus + (1.0 - focus) / k;
  vec2 minShift = lowNeed - uvLow;
  vec2 maxShift = highNeed - uvHigh;
  return clamp(vec2(0.0), minShift, maxShift);
}

MatchData matchData(vec2 baseUv) {
  float longer = max(uViewport.x, uViewport.y);
  vec2 s = (vUv - 0.5) * uViewport / longer;
  vec2 delta = s - uPms;
  float r = length(delta);
  float theta = r > 1e-5 ? atan(delta.y, delta.x) : 0.0;
  vec2 radial = vec2(cos(theta), sin(theta));

  vec2 seedOffset = vec2(uSeed * 13.7, uSeed * 7.3);
  vec2 seedOffset2 = vec2(uSeed * 29.1 + 3.7, uSeed * 17.9 + 5.3);
  float n1 = vnoise(radial * 6.0 + vec2(r * 1.2, r * 0.8) + seedOffset);
  float n2 = vnoise(radial * 16.0 + vec2(r * 3.6, r * 2.4) + seedOffset2);
  float e = smoothstep(0.0, 1.0, uM);
  float mg = 0.06;
  // A pull without a landing circle closes sooner, so the old crown never lingers over the new one.
  float eRho = uRhoEnd > 0.0 || uMatchPush > 0.5 ? e : smoothstep(0.0, 0.8, uM);
  float rho = uMatchPush > 0.5
    ? (-mg + (uRhoMax + 2.0 * mg) * e)
    : (uRhoMax + mg - (uRhoMax + 2.0 * mg) * eRho);
  if (uRhoEnd > 0.0) {
    float shrink = smoothstep(0.0, 1.0, clamp(e / 0.85, 0.0, 1.0));
    float landed = mix(uRhoMax + mg, uRhoEnd, shrink);
    rho = mix(landed, -mg, smoothstep(0.85, 1.0, e));
  }
  float fingerScale = clamp(rho / 0.30, 0.0, 1.0);
  float fingers = ((n1 - 0.5) * 0.05 + (n2 - 0.5) * 0.02) * fingerScale;
  float dist = uMatchPush > 0.5 ? rho - r + fingers : r - rho + fingers;
  float gradLen = length(vec2(dFdx(dist), dFdy(dist)));
  float pxd = dist / max(gradLen, 1e-7);
  float cssd = pxd / uPixelRatio;
  float maskNew = smoothstep(-2.0, 2.0, cssd);

  vec2 travelDir = uMatchPush > 0.5 ? radial : -radial;
  vec2 sA = uAnchorA.xy + (s - uPms) * uAnchorA.z;
  vec2 sB = uAnchorB.xy + (s - uPms) * uAnchorB.z;
  vec2 trailOffset = baseUv - vUv;
  vec2 uvA = sA / (uViewport / longer) + 0.5 + trailOffset;
  vec2 uvB = sB / (uViewport / longer) + 0.5 + trailOffset;
  vec2 halfScreen = 0.5 * uViewport / longer;
  vec2 lowB = (uAnchorB.xy + (-halfScreen - uPms) * uAnchorB.z) / (uViewport / longer) + 0.5;
  vec2 highB = (uAnchorB.xy + (halfScreen - uPms) * uAnchorB.z) / (uViewport / longer) + 0.5;
  uvB += matchCoverShift(lowB, highB, uImageSizeB, uFocusB, uScaleB);
  float dragScale = smoothstep(0.0, 0.35, rho);
  float shift = 0.05 * dragScale * (1.0 - smoothstep(0.0, 0.10, abs(dist)));
  float limitA = shiftLimit(uImageSizeA, uFocusA, uScaleA, uvA, travelDir * uAnchorA.z, longer);
  float limitB = shiftLimit(uImageSizeB, uFocusB, uScaleB, uvB, travelDir * uAnchorB.z, longer);
  float shiftA = min(shift, limitA);
  float shiftB = min(shift, limitB);
  uvA -= travelDir * shiftA * uAnchorA.z * longer / uViewport;
  uvB -= travelDir * shiftB * uAnchorB.z * longer / uViewport;

  vec2 imageUvA = frameImageUv(uImageSizeA, uFocusA, uScaleA, uvA);
  vec2 imageUvB = frameImageUv(uImageSizeB, uFocusB, uScaleB, uvB);
  // The old frame is inset by 2 css px so its own border texels never show as a thin line where
  // it ends; the new frame keeps its full rectangle so the screen edge is never uncovered.
  vec2 cssPos = vUv * uViewport / uPixelRatio;
  vec2 cssFar = uViewport / uPixelRatio - cssPos;
  float borderGap = min(min(cssPos.x, cssFar.x), min(cssPos.y, cssFar.y));
  float rectA = matchRectSd(imageUvA, uImageSizeA, uScaleA) / uPixelRatio +
    2.0 * smoothstep(2.0, 6.0, borderGap);
  float rectB = matchRectSd(imageUvB, uImageSizeB, uScaleB) / uPixelRatio;
  float outA = smoothstep(-0.75, 0.75, rectA);
  float outB = smoothstep(-0.75, 0.75, rectB);
  float finalMask = (1.0 - outB) * mix(maskNew, 1.0, outA);

  vec2 clampedA = matchClampToFrame(uvA, uImageSizeA, uFocusA, uScaleA);
  vec2 clampedB = matchClampToFrame(uvB, uImageSizeB, uFocusB, uScaleB);
  return MatchData(maskNew, finalMask, cssd, clampedA, clampedB, imageUvA, imageUvB);
}

vec3 matchFrame(vec2 baseUv) {
  MatchData data = matchData(baseUv);
#if DEBUG_MASK
  return vec3(data.maskNew);
#endif
  vec3 colorA = smearSampleA(data.screenA);
  vec3 colorB = smearSampleB(data.screenB);
  // Inside a landing circle the old rose turns into the new one in place: both are drawn at the
  // same size on the same spot, so only that spot changes colour.
  float landBlend = uRhoEnd > 0.0 ? smoothstep(0.55, 0.95, uM) : 0.0;
  vec3 color = mix(colorA, colorB, max(data.finalMask, landBlend));
  float ridgeFade = uRhoEnd > 0.0 ? 1.0 - smoothstep(0.7, 1.0, uM) : 1.0;
  float litX = (data.cssd - 1.6) / 1.5;
  float lit = exp(-litX * litX) * smoothstep(0.0, 0.8, data.cssd);
  float dkX = (data.cssd + 2.0) / 1.5;
  float dk = exp(-dkX * dkX) * smoothstep(0.0, 0.8, -data.cssd);
  color = mix(color, vec3(1.0), 0.14 * lit * ridgeFade);
  color = mix(color, vec3(0.725, 0.659, 0.878), 0.14 * dk * ridgeFade);
  return color;
}

float matchOutside(vec2 baseUv) {
  MatchData data = matchData(baseUv);
  bool showB = data.finalMask >= 0.5;
  vec2 imageUv = showB ? data.imageUvB : data.imageUvA;
  vec2 imageSize = showB ? uImageSizeB : uImageSizeA;
  vec2 over = max(max(-imageUv, imageUv - 1.0), vec2(0.0)) * imageSize;
  return max(over.x, over.y) > 1.0 ? 1.0 : 0.0;
}
`,Dt=`
float revealHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float revealNoise(vec2 p) {
  vec2 cell = floor(p);
  vec2 local = fract(p);
  vec2 blend = local * local * (3.0 - 2.0 * local);
  float a = revealHash(cell);
  float b = revealHash(cell + vec2(1.0, 0.0));
  float c = revealHash(cell + vec2(0.0, 1.0));
  float d = revealHash(cell + vec2(1.0, 1.0));
  return mix(mix(a, b, blend.x), mix(c, d, blend.x), blend.y);
}

bool revealBeatOne() {
  return uRevealStyle < 0.5 && uSeed < 0.5;
}

float revealJitter() {
  return revealBeatOne() ? 0.13 : 0.075;
}

float revealEdgeHalfWidth() {
  return revealBeatOne() ? 4.0 : 2.4;
}

float revealShown(float s) {
  float w = revealEdgeHalfWidth();
  return smoothstep(-w, w, s);
}

float revealRidgeS(float s) {
  return revealBeatOne() ? s / 1.35 : s;
}

vec2 revealGrad(vec2 frameUv, sampler2D maskTex, vec2 imageSize, float scale) {
  float longer = max(uViewport.x, uViewport.y);
  float coverScale = max(uViewport.x / imageSize.x, uViewport.y / imageSize.y);
  vec2 displayed = imageSize * coverScale * scale;
  // Wider probe averages 8-bit mask quantisation so the local slope and travel direction are stable.
  float probe = revealBeatOne() ? 0.25 : 0.05;
  vec2 step = probe * longer / displayed;
  if (revealBeatOne()) {
    // 8-bit mask quantisation makes a two-tap gradient noisy; a 3x3 plane fit over the wider
    // patch averages it out while clamped edge samples still fit the same linear ramp.
    float spacing = 0.18;
    vec2 gridStep = spacing * longer / displayed;
    float sx = 0.0;
    float sy = 0.0;
    float sxx = 0.0;
    float syy = 0.0;
    float sxy = 0.0;
    float st = 0.0;
    float sxt = 0.0;
    float syt = 0.0;
    for (int i = -1; i <= 1; i++) {
      float fi = float(i);
      float cu = clamp(frameUv.x + fi * gridStep.x, 0.0, 1.0);
      float ox = (cu - frameUv.x) * spacing / gridStep.x;
      for (int j = -1; j <= 1; j++) {
        float fj = float(j);
        float cv = clamp(frameUv.y + fj * gridStep.y, 0.0, 1.0);
        float oy = (cv - frameUv.y) * spacing / gridStep.y;
        float t = textureLod(maskTex, vec2(cu, cv), 0.0).r;
        sx += ox;
        sy += oy;
        sxx += ox * ox;
        syy += oy * oy;
        sxy += ox * oy;
        st += t;
        sxt += ox * t;
        syt += oy * t;
      }
    }
    float a00 = 9.0;
    float det =
      a00 * (sxx * syy - sxy * sxy) -
      sx * (sx * syy - sxy * sy) +
      sy * (sx * sxy - sxx * sy);
    float gx =
      (a00 * (sxt * syy - sxy * syt) -
        st * (sx * syy - sxy * sy) +
        sy * (sx * syt - sxt * sy)) / det;
    float gy =
      (a00 * (sxx * syt - sxt * sxy) -
        sx * (sx * syt - sxt * sy) +
        st * (sx * sxy - sxx * sy)) / det;
    return vec2(gx, gy);
  }
  return vec2(
    texture(maskTex, frameUv + vec2(step.x, 0.0)).r -
      texture(maskTex, frameUv - vec2(step.x, 0.0)).r,
    texture(maskTex, frameUv + vec2(0.0, step.y)).r -
      texture(maskTex, frameUv - vec2(0.0, step.y)).r
  ) / (2.0 * probe);
}

float revealStreak(vec2 frameUv, vec2 imageSize, vec2 gdir) {
  float longer = max(imageSize.x, imageSize.y);
  // Centred aspect-corrected coordinates keep the rotated noise from aliasing near radial fronts.
  vec2 p = (frameUv - 0.5) * imageSize / longer;
  vec2 perp = vec2(-gdir.y, gdir.x);
  float along = dot(p, gdir);
  float across = dot(p, perp);
  float raw;
  if (revealBeatOne()) {
    // Stretched along the time map's travel direction: long bristle fingers across the front.
    float coarse = revealNoise(vec2(across * 30.0, along * 2.0) + vec2(4.7, 1.9));
    float fine = revealNoise(vec2(across * 75.0, along * 5.0) + vec2(9.3, 6.1));
    raw = 0.6 * coarse + 0.4 * fine;
  } else {
    float coarse = revealNoise(vec2(across * 18.0, along * 2.5) + vec2(2.3, 5.1));
    float fine = revealNoise(vec2(across * 58.0, along * 7.0) + vec2(7.9, 3.7));
    raw = 0.6 * coarse + 0.4 * fine;
  }
  // Value noise of two octaves clusters near 0.5; stretch it so fingers reach the full range.
  return clamp((raw - 0.5) * 2.3 + 0.5, 0.0, 1.0);
}

float revealSweep(vec2 frameUv, float sweepAmount) {
  return sweepAmount * dot(frameUv - 0.5, normalize(vec2(0.6, 0.8)));
}

float revealAngularNoise(float theta) {
  vec2 dir = vec2(cos(theta), sin(theta));
  float n = revealNoise(dir * 2.0 + vec2(7.1, 3.3));
  n += 0.5 * revealNoise(dir * 4.0 + vec2(1.7, 9.2));
  n += 0.25 * revealNoise(dir * 8.0 + vec2(5.4, 2.8));
  n += 0.125 * revealNoise(dir * 16.0 + vec2(8.6, 6.1));
  return (n / 1.875 - 0.5) * 2.0;
}

float revealBeatOneMask(
  vec2 frameUv,
  float maskR,
  sampler2D maskTex,
  vec2 imageSize,
  float scale
) {
  float longer = max(uViewport.x, uViewport.y);
  float coverScale = max(uViewport.x / imageSize.x, uViewport.y / imageSize.y);
  vec2 offset = (0.012 * longer) / (imageSize * coverScale * scale);
  float m = 0.4 * maskR;
  m += 0.15 * texture(maskTex, frameUv + vec2(offset.x, 0.0)).r;
  m += 0.15 * texture(maskTex, frameUv - vec2(offset.x, 0.0)).r;
  m += 0.15 * texture(maskTex, frameUv + vec2(0.0, offset.y)).r;
  m += 0.15 * texture(maskTex, frameUv - vec2(0.0, offset.y)).r;
  return m;
}

float revealWhen(
  vec2 frameUv,
  float maskR,
  vec2 imageSize,
  vec2 gdir,
  float gl,
  float sweepAmount,
  float scale
) {
  float streak = revealStreak(frameUv, imageSize, gdir);
  float when = maskR + revealSweep(frameUv, sweepAmount) + (streak - 0.5) * revealJitter() * max(gl, 1.5);
  if (uRevealStyle > 0.5 && uRevealStyle < 1.5) {
    float longer = max(imageSize.x, imageSize.y);
    vec2 rel = (frameUv - uRevealCenter) * imageSize / longer;
    float theta = atan(rel.y, rel.x);
    float lobe = 0.35 * cos(5.0 * theta + 0.9) + 0.2 * cos(3.0 * theta + 2.1) + 0.6 * revealAngularNoise(theta);
    when *= 1.0 + 0.25 * lobe;
  } else if (uRevealStyle > 1.5 && uRevealStyle < 2.5) {
    float longer = max(uViewport.x, uViewport.y);
    float coverScale = max(uViewport.x / imageSize.x, uViewport.y / imageSize.y);
    vec2 q = frameUv * imageSize * coverScale * scale / longer;
    float nLow = revealNoise(q / 0.15 + vec2(4.3, 7.9));
    float nHigh = revealNoise(q / 0.04 + vec2(9.1, 2.6));
    when += 0.29 * (nLow - 0.5) * 2.0 + 0.075 * (nHigh - 0.5) * 2.0;
  }
  return when;
}

float revealThreshold(float reveal, float sweepAmount) {
  // Frame 1's time map gradient stays below 1.5, so its jitter is bounded by 1.5 * jitter.
  float glBound = revealBeatOne() ? 1.5 : 4.0;
  float jitterMax = revealJitter() * glBound;
  float whenMin = -0.5 * jitterMax - 0.5 * abs(sweepAmount);
  float whenMax = 1.0 + 0.5 * jitterMax + 0.5 * abs(sweepAmount);
  return mix(whenMin - 0.03, whenMax + 0.03, reveal);
}

float revealSmoothMask(
  vec2 frameUv,
  sampler2D maskTex,
  vec2 imageSize,
  float scale,
  float maskR
) {
  float longer = max(uViewport.x, uViewport.y);
  float coverScale = max(uViewport.x / imageSize.x, uViewport.y / imageSize.y);
  vec2 offset = (0.02 * longer) / (imageSize * coverScale * scale);
  float m = 0.4 * maskR;
  m += 0.15 * texture(maskTex, frameUv + vec2(offset.x, 0.0)).r;
  m += 0.15 * texture(maskTex, frameUv - vec2(offset.x, 0.0)).r;
  m += 0.15 * texture(maskTex, frameUv + vec2(0.0, offset.y)).r;
  m += 0.15 * texture(maskTex, frameUv - vec2(0.0, offset.y)).r;
  return m;
}

float revealCssDistance(
  float x,
  vec2 frameUv,
  float when,
  float maskR,
  sampler2D maskTex,
  vec2 imageSize,
  float scale
) {
  if (revealBeatOne()) {
    return x / max(fwidth(x), 1e-6) / uPixelRatio;
  }
  float smoothMask = revealSmoothMask(frameUv, maskTex, imageSize, scale, maskR);
  float smoothX = x + maskR - smoothMask;
  return x / max(fwidth(smoothX), 1e-6) / uPixelRatio;
}

float revealLight(float s) {
  float q = revealRidgeS(s);
  return smoothstep(0.0, 1.0, 1.0 - abs(q - 1.5) / 1.68);
}

float revealDark(float s) {
  float q = revealRidgeS(s);
  return smoothstep(0.0, 1.0, 1.0 - abs(q + 1.5) / 1.5);
}

float revealRidge(float s) {
  float lum = mix(0.5, 1.0, 0.22 * revealLight(s));
  lum *= 1.0 - 0.07 * revealDark(s);
  return lum - 0.5;
}

float revealDebugValue(
  vec2 frameUv,
  sampler2D maskTex,
  float reveal,
  vec2 imageSize,
  float scale,
  float sweepAmount
) {
  vec2 grad = revealGrad(frameUv, maskTex, imageSize, scale);
  float gradLength = length(grad);
  vec2 gdir = gradLength > 1e-4 ? grad / gradLength : vec2(1.0, 0.0);
  float gl = min(gradLength, 4.0);
  float maskR = texture(maskTex, frameUv).r;
  float timeR = revealBeatOne()
    ? revealBeatOneMask(frameUv, maskR, maskTex, imageSize, scale)
    : maskR;
  float when = revealWhen(frameUv, timeR, imageSize, gdir, gl, sweepAmount, scale);
  float threshold = revealThreshold(reveal, sweepAmount);
  float s = revealCssDistance(
    threshold - when, frameUv, when, timeR, maskTex, imageSize, scale
  );
  return revealShown(s);
}

float revealRidgeDebug(
  vec2 frameUv,
  sampler2D maskTex,
  float reveal,
  vec2 imageSize,
  float scale,
  float sweepAmount
) {
  vec2 mk = texture(maskTex, frameUv).rg;
  vec2 grad = revealGrad(frameUv, maskTex, imageSize, scale);
  float gradLength = length(grad);
  vec2 gdir = gradLength > 1e-4 ? grad / gradLength : vec2(1.0, 0.0);
  float gl = min(gradLength, 4.0);
  float timeR = revealBeatOne()
    ? revealBeatOneMask(frameUv, mk.r, maskTex, imageSize, scale)
    : mk.r;
  float when = revealWhen(frameUv, timeR, imageSize, gdir, gl, sweepAmount, scale);
  float threshold = revealThreshold(reveal, sweepAmount);
  float s = revealCssDistance(
    threshold - when, frameUv, when, timeR, maskTex, imageSize, scale
  );
  return mk.g * revealRidge(s);
}

vec3 revealFrame(
  sampler2D afterTex,
  sampler2D beforeTex,
  sampler2D maskTex,
  vec2 imageSize,
  vec2 focus,
  float scale,
  vec2 screenUv,
  float reveal,
  float sweepAmount,
  float enabled
) {
  if (enabled < 0.5) {
    return sampleFrame(afterTex, imageSize, focus, scale, screenUv);
  }
  vec2 frameUv = frameImageUv(imageSize, focus, scale, screenUv);
  vec2 mk = texture(maskTex, frameUv).rg;
  vec2 grad = revealGrad(frameUv, maskTex, imageSize, scale);
  float gradLength = length(grad);
  vec2 gradDir = gradLength > 1e-4 ? grad / gradLength : vec2(1.0, 0.0);
  float gl = min(gradLength, 4.0);
  float timeR = revealBeatOne()
    ? revealBeatOneMask(frameUv, mk.r, maskTex, imageSize, scale)
    : mk.r;
  float when = revealWhen(frameUv, timeR, imageSize, gradDir, gl, sweepAmount, scale);
  float threshold = revealThreshold(reveal, sweepAmount);
  float s = revealCssDistance(
    threshold - when, frameUv, when, timeR, maskTex, imageSize, scale
  );
  float shown = revealShown(s);
  float band = 4.0 * shown * (1.0 - shown);
  float light = mk.g * revealLight(s);
  float dark = mk.g * revealDark(s);

  float longer = max(uViewport.x, uViewport.y);
  float coverScale = max(uViewport.x / imageSize.x, uViewport.y / imageSize.y);
  vec2 displayed = imageSize * coverScale * scale;
  vec2 behind = vec2(gradDir.x * longer / displayed.x, gradDir.y * longer / displayed.y);
  vec2 afterUv = frameUv - behind * (0.012 * band * mk.g);
  vec3 after = texture(afterTex, afterUv).rgb;
  vec3 beforeRaw = texture(beforeTex, frameUv).rgb;
  float gap = length(after - beforeRaw);
  // Where the two states agree (the plain background) show the finished frame exactly, so no
  // tone patch is left around the element that is still being painted.
  float gate = uRevealStyle > 0.5 ? smoothstep(0.05, 0.12, gap) : 1.0;
  vec3 before = mix(after, beforeRaw, gate);
  vec3 color = mix(after, before, mk.g * (1.0 - shown));
  // Wet-paint ridge only where laying paint actually changes the picture.
  float changed = revealBeatOne()
    ? smoothstep(0.012, 0.05, gap)
    : smoothstep(0.04, 0.12, gap);
  color = mix(color, vec3(1.0), 0.22 * light * changed);
  color *= mix(vec3(1.0), vec3(0.95, 0.93, 0.99), clamp(dark * changed * 0.7, 0.0, 1.0));
  return color;
}
`,Ft=`#version 300 es
out vec2 vUv;

void main() {
  vec2 corner = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
  vUv = vec2(corner.x, 1.0 - corner.y);
}
`,_t=kt.replace("sampleFrame(uFrameA, uImageSizeA, uFocusA, uScaleA, ","smearSampleA(").replace("sampleFrame(uFrameB, uImageSizeB, uFocusB, uScaleB, ","smearSampleB(");function Pt(e){const a=typeof window<"u"&&window.location.search.includes(`debug=${e}`);return`#define DEBUG_${e.toUpperCase()} ${a?1:0}`}const Lt=`#version 300 es
precision highp float;
${["band","plain","which","change","mask","reveal","ridge","outside"].map(Pt).join(`
`)}

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uFrameA;
uniform sampler2D uFrameB;
uniform sampler2D uTrail;
uniform sampler2D uBeforeA;
uniform sampler2D uMaskA;
uniform sampler2D uBeforeB;
uniform sampler2D uMaskB;
uniform vec2 uViewport;
uniform vec2 uImageSizeA;
uniform vec2 uImageSizeB;
uniform vec2 uFocusA;
uniform vec2 uFocusB;
uniform float uScaleA;
uniform float uScaleB;
uniform float uM;
uniform float uEdge;
uniform vec2 uTravel;
uniform float uPixelRatio;
uniform float uPanA;
uniform float uPanB;
uniform float uSeed;
uniform float uTrailStrength;
uniform float uRevealA;
uniform float uRevealB;
uniform float uRevealSweep;
uniform float uRevealSweepB;
uniform float uHasRevealA;
uniform float uHasRevealB;
uniform float uRevealStyle;
uniform vec2 uRevealCenter;
uniform float uMatch;
uniform vec3 uAnchorA;
uniform vec3 uAnchorB;
uniform vec2 uPms;
uniform float uRhoMax;
uniform float uRhoEnd;
uniform float uMatchPush;

vec2 frameImageUv(vec2 imageSize, vec2 focus, float scale, vec2 uv) {
  float coverScale = max(uViewport.x / imageSize.x, uViewport.y / imageSize.y);
  vec2 displayed = imageSize * coverScale * scale;
  return focus + (uv - focus) * uViewport / displayed;
}

vec3 sampleFrame(sampler2D frame, vec2 imageSize, vec2 focus, float scale, vec2 uv) {
  return texture(frame, frameImageUv(imageSize, focus, scale, uv)).rgb;
}

${Dt}
vec3 smearSampleA(vec2 uv) {
  return sampleFrame(uFrameA, uImageSizeA, uFocusA, uScaleA, uv);
}

vec3 smearSampleB(vec2 uv) {
  return revealFrame(
    uFrameB,
    uBeforeB,
    uMaskB,
    uImageSizeB,
    uFocusB,
    uScaleB,
    uv,
    uRevealB,
    uRevealSweepB,
    uHasRevealB
  );
}

${_t}
${Mt}
void main() {
#if DEBUG_MASK
  {
    vec3 maskColor = vec3(0.0);
    if (uM > 0.0) {
      maskColor = uMatch > 0.5 ? matchFrame(vUv) : knifeFrame(vUv);
    }
    fragColor = vec4(maskColor, 1.0);
    return;
  }
#endif
#if DEBUG_WHICH
  {
    vec3 whichColor = vec3(0.0);
    if (uM > 0.0) {
      float ownership = uMatch > 0.5 ? matchData(vUv).finalMask : knifeData(vUv).maskB;
      whichColor = ownership > 0.5 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    }
    fragColor = vec4(whichColor, 1.0);
    return;
  }
#endif
#if DEBUG_CHANGE
  {
    vec3 changeColor = vec3(0.0);
    if (uHasRevealA > 0.5) {
      vec2 frameUv = frameImageUv(uImageSizeA, uFocusA, uScaleA, vUv);
      changeColor = vec3(texture(uMaskA, frameUv).g);
    }
    fragColor = vec4(changeColor, 1.0);
    return;
  }
#endif
#if DEBUG_BAND
  {
    vec3 bandColor = vec3(0.0);
    if (uM > 0.0 && uMatch < 0.5) {
      bandColor = knifeFrame(vUv);
    }
    fragColor = vec4(bandColor, 1.0);
    return;
  }
#endif
#if DEBUG_REVEAL
  {
    vec3 revealColor = vec3(0.0);
    if (uHasRevealA > 0.5) {
      vec2 frameUv = frameImageUv(uImageSizeA, uFocusA, uScaleA, vUv);
      revealColor = vec3(
        revealDebugValue(
          frameUv,
          uMaskA,
          uRevealA,
          uImageSizeA,
          uScaleA,
          uRevealSweep
        )
      );
    }
    fragColor = vec4(revealColor, 1.0);
    return;
  }
#endif
#if DEBUG_RIDGE
  {
    float ridgeChange = 0.0;
    if (uHasRevealA > 0.5) {
      vec2 frameUv = frameImageUv(uImageSizeA, uFocusA, uScaleA, vUv);
      ridgeChange = revealRidgeDebug(
        frameUv,
        uMaskA,
        uRevealA,
        uImageSizeA,
        uScaleA,
        uRevealSweep
      );
    }
    fragColor = vec4(vec3(clamp(0.5 + ridgeChange * 4.0, 0.0, 1.0)), 1.0);
    return;
  }
#endif
  vec2 baseUv = vUv;
  float wet = 0.0;
  if (uTrailStrength > 0.0) {
    vec2 trail = (texture(uTrail, vUv).rg - 0.5) * 2.0;
    baseUv += trail * 0.35 * 0.09 * uTrailStrength;
    wet = length(trail) * 0.04;
  }
#if DEBUG_OUTSIDE
  {
    vec3 outsideColor = vec3(0.0);
    if (uM > 0.0) {
      outsideColor.r = uMatch > 0.5 ? matchOutside(baseUv) : knifeOutside(baseUv);
    }
    fragColor = vec4(outsideColor, 1.0);
    return;
  }
#endif
  vec3 color;
  if (uM <= 0.0) {
    color = revealFrame(
      uFrameA,
      uBeforeA,
      uMaskA,
      uImageSizeA,
      uFocusA,
      uScaleA,
      baseUv,
      uRevealA,
      uRevealSweep,
      uHasRevealA
    );
  } else {
    color = uMatch > 0.5 ? matchFrame(baseUv) : knifeFrame(baseUv);
  }
  if (uTrailStrength > 0.0) {
    color += wet;
  }
  float grain = hash12(gl_FragCoord.xy) - 0.5;
  color += grain * 0.016;
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;function pe(e,a,t){const o=e.createShader(a);return o?(e.shaderSource(o,t),e.compileShader(o),o):null}const zt=16;async function It(e){const a=pe(e,e.VERTEX_SHADER,Ft),t=pe(e,e.FRAGMENT_SHADER,Lt),o=e.createProgram();if(!a||!t||!o)return a&&e.deleteShader(a),t&&e.deleteShader(t),o&&e.deleteProgram(o),null;e.attachShader(o,a),e.attachShader(o,t),e.linkProgram(o);const r=e.getExtension("KHR_parallel_shader_compile");if(r)for(;!e.isContextLost()&&!e.getProgramParameter(o,r.COMPLETION_STATUS_KHR);)await new Promise(n=>window.setTimeout(n,zt));const s=e.getProgramParameter(o,e.LINK_STATUS)===!0;if(!s&&!e.isContextLost()){const n=e.getShaderInfoLog(t)||e.getShaderInfoLog(a)||e.getProgramInfoLog(o);n&&console.error(`Film program failed: ${n}`)}return e.deleteShader(a),e.deleteShader(t),s?o:(e.deleteProgram(o),null)}function Ct(e){return Object.values(e).every(a=>a!==null)}function Xt(e,a){const t=r=>e.getUniformLocation(a,r),o={frameA:t("uFrameA"),frameB:t("uFrameB"),trail:t("uTrail"),trailStrength:t("uTrailStrength"),viewport:t("uViewport"),imageSizeA:t("uImageSizeA"),imageSizeB:t("uImageSizeB"),focusA:t("uFocusA"),focusB:t("uFocusB"),scaleA:t("uScaleA"),scaleB:t("uScaleB"),m:t("uM"),edge:t("uEdge"),travel:t("uTravel"),pixelRatio:t("uPixelRatio"),panA:t("uPanA"),panB:t("uPanB"),seed:t("uSeed"),beforeA:t("uBeforeA"),maskA:t("uMaskA"),beforeB:t("uBeforeB"),maskB:t("uMaskB"),revealA:t("uRevealA"),revealB:t("uRevealB"),revealSweep:t("uRevealSweep"),revealSweepB:t("uRevealSweepB"),hasRevealA:t("uHasRevealA"),hasRevealB:t("uHasRevealB"),revealStyle:t("uRevealStyle"),revealCenter:t("uRevealCenter"),match:t("uMatch"),anchorA:t("uAnchorA"),anchorB:t("uAnchorB"),pms:t("uPms"),rhoMax:t("uRhoMax"),rhoEnd:t("uRhoEnd"),matchPush:t("uMatchPush")};return Ct(o)?o:null}const Nt=[{kind:"wash",topDesaturation:.12,bottomDesaturation:.03,topLift:.04},{kind:"wash",topDesaturation:.12,bottomDesaturation:.03,topLift:.04},{kind:"wash",topDesaturation:.12,bottomDesaturation:.03,topLift:.04},{kind:"depth",saturation:1.1,contrast:1.1,pivot:.72,vignette:.14},{kind:"depth",saturation:1.1,contrast:1.1,pivot:.72,vignette:.14},{kind:"depth",saturation:1.28,contrast:1.14,pivot:.72,vignette:.12},{kind:"depth",saturation:1.1,contrast:1.1,pivot:.72,vignette:.14}],xe=new Map;function Ot(e,a){const t=`${e}x${a}`,o=xe.get(t);if(o)return o;const r=new Float32Array(e*a),s=new Float32Array(e),n=e>1?1/(e-1):0,c=a>1?1/(a-1):0;for(let i=0;i<e;i++){const l=i*n*2-1;s[i]=l*l}for(let i=0;i<a;i++){const l=i*c*2-1,u=l*l,d=i*e;for(let m=0;m<e;m++){const h=Math.sqrt(((s[m]??0)+u)*.5);r[d+m]=h*h*(3-2*h)}}return xe.set(t,r),r}function Vt(e,a){const{data:t,width:o,height:r}=a,s=r>1?1/(r-1):0;for(let n=0;n<r;n++){const c=n*s,l=1-(e.topDesaturation+(e.bottomDesaturation-e.topDesaturation)*c),u=e.topLift*(1-c),d=l*(1-u),m=(1-l)*(1-u),h=u*255;let p=n*o*4;for(let y=0;y<o;y++,p+=4){const w=t[p]??0,f=t[p+1]??0,x=t[p+2]??0,g=Math.min(w,f,x),T=m*g+h;t[p]=d*w+T,t[p+1]=d*f+T,t[p+2]=d*x+T}}}function Gt(e,a){const{data:t,width:o,height:r}=a,s=Ot(o,r),n=e.pivot*255,c=e.contrast,i=e.saturation,l=n*(1-c),u=e.vignette;for(let d=0;d<r;d++){let m=d*o*4;const h=d*o;for(let p=0;p<o;p++,m+=4){const y=t[m]??0,w=t[m+1]??0,f=t[m+2]??0,x=.2126*y+.7152*w+.0722*f,g=Math.max(y,w,f),T=.5*x+.5*g,S=u*(s[h+p]??0),E=1-S,A=E*c*i,U=E*(c*(1-i)*T+l);let D=A*y+U+S*215,v=A*w+U+S*205,R=A*f+U+S*235;x>200&&(D<120&&(D=120),v<120&&(v=120),R<120&&(R=120)),t[m]=D,t[m+1]=v,t[m+2]=R}}}function Q(e,a){const t=Nt[e];t&&(t.kind==="wash"?Vt(t,a):Gt(t,a))}function Ht(){const e=new Uint8ClampedArray(262144);e.fill(200);const a={data:e,width:256,height:256};Q(0,a),Q(3,a),Q(5,a)}Ht();function we(e){return Math.min(L-1,Math.max(0,Math.floor(e)))}function ae(e,a,t="",o="webp"){return`./frames/${a?"p":"l"}${e+1}${t}.${o}`}async function Ce(e,a){try{const t=await fetch(e);return t.ok?await createImageBitmap(await t.blob(),a):null}catch{return null}}function Xe(e){return new Promise(a=>{const t=new Image;t.decoding="async",t.onload=()=>a(t),t.onerror=()=>a(null),t.src=e})}function Yt(e,a){if(typeof OffscreenCanvas=="function"){const r=new OffscreenCanvas(e,a),s=r.getContext("2d",{willReadFrequently:!0});return s?{canvas:r,context:s}:null}const t=document.createElement("canvas");t.width=e,t.height=a;const o=t.getContext("2d",{willReadFrequently:!0});return o?{canvas:t,context:o}:null}function ye(e,a,t,o){const r=Yt(t,o);if(!r)return null;r.context.drawImage(a,0,0,t,o);const s=r.context.getImageData(0,0,t,o);return Q(e,{data:s.data,width:t,height:o}),r.context.putImageData(s,0,0),r.canvas}async function Se(e,a){if(typeof createImageBitmap=="function"){const n=await Ce(a);if(n){const c=n.width,i=n.height,l=ye(e,n,c,i);return l?(n.close(),{image:l,bitmap:null,width:c,height:i}):{image:n,bitmap:n,width:c,height:i}}}const t=await Xe(a);if(!t||t.naturalWidth===0||t.naturalHeight===0)return null;const o=t.naturalWidth,r=t.naturalHeight,s=ye(e,t,o,r);return s?{image:s,bitmap:null,width:o,height:r}:{image:t,bitmap:null,width:o,height:r}}async function Wt(e){if(typeof createImageBitmap=="function"){const t=await Ce(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"});if(t)return{image:t,bitmap:t,width:t.width,height:t.height}}const a=await Xe(e);return!a||a.naturalWidth===0||a.naturalHeight===0?null:{image:a,bitmap:null,width:a.naturalWidth,height:a.naturalHeight}}function V(e){e.bitmap&&e.bitmap.close()}function Ae(e,a,t){const o=e.createTexture();return o?(e.bindTexture(e.TEXTURE_2D,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t?(e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.NONE),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,a),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)):e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,a),e.bindTexture(e.TEXTURE_2D,null),o):null}function Te(){return window.innerHeight>window.innerWidth}function qt({gl:e,onTexture:a}){const t=new Map,o=new Set;let r=Te(),s=0,n=0,c=!1;const i=f=>{e.deleteTexture(f.texture),f.before&&e.deleteTexture(f.before),f.mask&&e.deleteTexture(f.mask)},l=()=>{for(const[f,x]of t)Math.abs(f-n)>2&&(i(x),t.delete(f))},u=async(f,x,g,T,S)=>{const E=S?await Wt(T):await Se(f,T);if(!E)return;if(g!==s||c||t.get(f)!==x){V(E);return}const A=Ae(e,E.image,S);V(E),A&&(S?x.mask=A:x.before=A,a())},d=f=>{if(c||f<0||f>=L||t.has(f)||o.has(f))return;o.add(f);const x=s;Se(f,ae(f,r)).then(g=>{if(!g){x===s&&o.delete(f);return}if(x!==s||c){V(g);return}if(o.delete(f),Math.abs(f-n)>2||t.has(f)){V(g);return}const T=Ae(e,g.image,!1);if(!T){V(g);return}const S={texture:T,width:g.width,height:g.height};V(g),t.set(f,S),a(),pt.includes(f)&&(u(f,S,x,ae(f,r,"a"),!1),u(f,S,x,ae(f,r,"m","png"),!0))})},m=()=>{for(const f of t.values())i(f);t.clear(),o.clear(),s+=1},h=f=>{c||(n=we(f),l(),d(n),d(n-1),d(n+1),d(n+2))},p=()=>{if(c)return;const f=Te();f!==r&&(r=f,m(),h(n))},y=f=>t.get(we(f))??null,w=()=>{c||(c=!0,m(),window.removeEventListener("resize",p),window.removeEventListener("orientationchange",p))};return window.addEventListener("resize",p,{passive:!0}),window.addEventListener("orientationchange",p,{passive:!0}),h(0),{ensure:h,get:y,release:w}}function Be(e,a,t,o,r,s){const n=a*r*s,c=e/n;let i=1;const l=(o+t)*c;l>0&&(i=Math.max(i,l/t));const u=(1-o-t)*c;return u>0&&(i=Math.max(i,u/(1-t))),i}function Ee(e,a,t,o,r){const s=Math.max(e.x/a.x,e.y/a.y);return Math.max(Be(e.x,a.x,t.x,r.x,s,o),Be(e.y,a.y,t.y,r.y,s,o))}const $t={1:{mode:2,centerPortrait:[.455,.513],centerLandscape:[.661,.515]},2:{mode:1,centerPortrait:[.516,.459],centerLandscape:[.675,.475]}};function Kt(e,a){const t=$t[e];if(!t)return{mode:0,centerX:.5,centerY:.5};const o=a?t.centerPortrait:t.centerLandscape;return{mode:t.mode,centerX:o[0],centerY:o[1]}}function jt(e,a,t,o,r,s,n){const c=o.before&&o.mask?1:0,i=r?.before&&r.mask?1:0,l=Kt(t.index,n);e.uniform1f(a.revealA,s?1:At(t.index,t.t)),e.uniform1f(a.revealB,0),e.uniform1f(a.revealSweep,he[t.index]??0),e.uniform1f(a.revealSweepB,he[t.next]??0),e.uniform1f(a.hasRevealA,c),e.uniform1f(a.hasRevealB,i),e.uniform1f(a.revealStyle,l.mode),e.uniform2f(a.revealCenter,l.centerX,l.centerY)}const re=[{x:.86,y:.5},{x:-.86,y:.5},{x:.86,y:.5},{x:-.86,y:.5},{x:-.93,y:.37},{x:-.86,y:.5}],Jt=[0,0,0,0,.12,0];function Zt(e,a){const t=Math.hypot(e,a);return{x:e/t,y:a/t}}function Qt(e){const a=Math.min(1,Math.max(0,e)),t=.17;return-t+(1+2*t)*(a+.1007*Math.sin(2*Math.PI*a))}function Ne(e,a){const t=re[re.length-1]??{x:-.86,y:.5},o=re[e]??t,r=Jt[e]??0;return{kind:at(e)?"match":"knife",travel:Zt(o.x,o.y),pan:r}}function ea(e){const a=Math.min(1,Math.max(0,e));return a*a*(3-2*a)}async function ta({stage:e,canvas:a,progress:t,trail:o=null}){const r=a.getContext("webgl2",{alpha:!1,antialias:!1,preserveDrawingBuffer:!0});if(!r)return!1;const s=await It(r);if(!s||r.isContextLost())return!1;const n=Xt(r,s);if(!n)return r.deleteProgram(s),!1;const c=r.createVertexArray();if(!c)return r.deleteProgram(s),!1;const i=r.createTexture(),l=r.createTexture();if(!i||!l)return!1;const u=v=>{r.bindTexture(r.TEXTURE_2D,v),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)};u(i),r.texImage2D(r.TEXTURE_2D,0,r.RG8,1,1,0,r.RG,r.UNSIGNED_BYTE,new Uint8Array([128,128])),u(l),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,1,1,0,r.RGBA,r.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),r.bindTexture(r.TEXTURE_2D,null);let d=0,m=0,h=0,p=!1,y=!0,w=!1,f=-1,x=new Uint8Array(0);const g=(v,R)=>{r.activeTexture(r.TEXTURE0+v),r.bindTexture(r.TEXTURE_2D,R)},T=()=>{if(!o||o.version===f)return;const v=o.columns,R=o.rows,b=v*R*2;x.length!==b&&(x=new Uint8Array(b));const k=o.data;for(let B=0;B<b;B+=2){const M=Math.max(-1,Math.min(1,(k[B]??0)/.35)),F=Math.max(-1,Math.min(1,(k[B+1]??0)/.35));x[B]=Math.round(128+M*127),x[B+1]=Math.round(128+F*127)}r.bindTexture(r.TEXTURE_2D,i),r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.texImage2D(r.TEXTURE_2D,0,r.RG8,v,R,0,r.RG,r.UNSIGNED_BYTE,x),f=o.version},S=()=>{if(d===0||m===0)return;const v=$(t.getProgress()),R=v.smear&&v.m>0;U.ensure(v.index);const b=U.get(v.index);if(!b)return;let k=null;R&&(U.ensure(v.next),k=U.get(v.next));const B=k??b;(a.width!==d||a.height!==m)&&(a.width=d,a.height=m);const M=r.drawingBufferWidth,F=r.drawingBufferHeight;if(M===0||F===0)return;const N=F>M,I={width:M,height:F},_=Ne(v.index),C=k&&v.m>0?v.m:0,O=C>0&&_.kind==="match",P=O?W(v.index,Y,I):W(v.index,v.t,I),z=k?W(v.next,0,I):P,Ye=O?bt(v.index,C,I,P,z):null,fe=k&&C>0?_.pan:0,me=ea(C),K=Math.max(M,F),ee=fe*me,te=-fe*(1-me),We={x:_.travel.x*ee*K/M,y:_.travel.y*ee*K/F},qe={x:_.travel.x*te*K/M,y:_.travel.y*te*K/F},$e=Ee({x:M,y:F},{x:b.width,y:b.height},{x:P.focusX,y:P.focusY},P.scale,We),Ke=Ee({x:M,y:F},{x:B.width,y:B.height},{x:z.focusX,y:z.focusY},z.scale,qe),je=h>0?M/h:1;r.viewport(0,0,M,F),r.useProgram(s),r.bindVertexArray(c),g(0,b.texture),r.uniform1i(n.frameA,0),g(1,B.texture),r.uniform1i(n.frameB,1),r.activeTexture(r.TEXTURE2),T(),g(2,i),r.uniform1i(n.trail,2),g(3,b.before??l),r.uniform1i(n.beforeA,3),g(4,b.mask??l),r.uniform1i(n.maskA,4),g(5,k?.before??l),r.uniform1i(n.beforeB,5),g(6,k?.mask??l),r.uniform1i(n.maskB,6),r.uniform1f(n.trailStrength,o&&o.isActive()?1:0),r.uniform2f(n.viewport,M,F),r.uniform2f(n.imageSizeA,b.width,b.height),r.uniform2f(n.imageSizeB,B.width,B.height),r.uniform2f(n.focusA,P.focusX,P.focusY),r.uniform2f(n.focusB,z.focusX,z.focusY),r.uniform1f(n.scaleA,P.scale*$e),r.uniform1f(n.scaleB,z.scale*Ke),r.uniform1f(n.m,C),r.uniform1f(n.edge,Qt(v.m)),r.uniform2f(n.travel,_.travel.x,_.travel.y),r.uniform1f(n.panA,ee),r.uniform1f(n.panB,te),r.uniform1f(n.pixelRatio,je),r.uniform1f(n.seed,v.index*7.13),jt(r,n,v,b,k,R,N),r.uniform1f(n.match,O?1:0),Bt(r,n,Ye),r.drawArrays(r.TRIANGLES,0,3),r.bindVertexArray(null),!p&&r.getError()===r.NO_ERROR&&(p=!0,e.classList.add("is-ready"))},E=()=>{w||(w=!0,requestAnimationFrame(()=>{w=!1,y&&(y=!1,S())}))},A=()=>{y=!0,E()};o?.setOnChange(A);const U=qt({gl:r,onTexture:A}),D=()=>{const v=e.clientWidth,R=e.clientHeight;if(v===0||R===0)return;h=v;const b=window.innerWidth<700?1.5:2,k=Math.min(window.devicePixelRatio||1,b),B=Math.max(1,Math.round(v*k)),M=Math.max(1,Math.round(R*k));B===d&&M===m||(d=B,m=M,A())};return D(),typeof ResizeObserver=="function"?new ResizeObserver(D).observe(e):window.addEventListener("resize",D,{passive:!0}),t.subscribe(()=>{A()}),!0}const Ue=3,aa=.24,ra=.4;function oa(e){return Math.min(1,Math.max(0,e))}function H(e,a,t){const o=oa((t-e)/(a-e));return o*o*(3-2*o)}function Oe(e){return e.smear&&e.m>=.5?e.next:e.index}function na(e){return Oe($(e))}function sa(e){const a=$(e);return a.index===6?0:a.index===5&&a.smear?1-H(.12,.45,a.m):1}function ia(e,a,t){if(e===6){if(a.index!==6)return{opacity:0,dx:0,dy:0};const r=H(.45,.6,a.t);return{opacity:r<1e-5?0:r>1-1e-5?1:r,dx:0,dy:0}}if(!a.smear)return e!==a.index?{opacity:0,dx:0,dy:0}:e===Ue?{opacity:H(aa,ra,a.t),dx:0,dy:0}:{opacity:1,dx:0,dy:0};if(e===Ue&&e===a.next)return{opacity:0,dx:0,dy:0};const o=Ne(a.index).travel;if(e===a.index){const r=H(.12,.45,a.m);return{opacity:1-r,dx:o.x*10*r,dy:o.y*10*r}}if(e===a.next){const r=H(.55,1,a.m),s=1-r;return{opacity:r,dx:-o.x*10*s,dy:-o.y*10*s}}return{opacity:0,dx:0,dy:0}}function ca(e,a,t){const o=$(e),r=[];for(let s=0;s<a;s+=1)r.push(ia(s,o));return{current:Oe(o),labels:r}}function la(){return window.innerWidth<700&&window.innerHeight>window.innerWidth}function ua(e,a){const t=Array.from(a.querySelectorAll(".label"));if(t.length===0)return;const o=a.querySelector(".studio-mark");let r=-1;const s=i=>{i!==r&&(r=i,t.forEach((l,u)=>{u===i?(l.removeAttribute("inert"),l.removeAttribute("aria-hidden")):(l.setAttribute("inert",""),l.setAttribute("aria-hidden","true"))}))},n=i=>{const l=ca(i,t.length);if(t.forEach((u,d)=>{const m=l.labels[d];if(!m)return;u.style.setProperty("--o",String(m.opacity)),u.style.setProperty("--dx",`${m.dx}px`),u.style.setProperty("--dy",`${m.dy}px`);const h=m.opacity>0;u.dataset.visible==="true"!==h&&(u.dataset.visible=h?"true":"false")}),o){const u=la()?sa(i):1;o.style.setProperty("--mark-o",String(u)),o.style.visibility=u===0?"hidden":"visible"}s(l.current)},c=()=>n(e.getProgress());window.addEventListener("resize",c,{passive:!0}),window.addEventListener("orientationchange",c,{passive:!0}),n(e.getProgress()),e.subscribe(n)}const Ve=64,fa=.07,oe=2.5,Re=6,J=.35,ma=.3,be=.002;function ie(){return Math.max(1,window.innerWidth)}function ce(){return Math.max(1,window.innerHeight)}function ke(){return Math.max(1,Math.round(Ve*ce()/ie()))}function da(e,a,t){const o=Math.min(1,Math.max(0,(t-e)/(a-e)));return o*o*(3-2*o)}function va(){const e=Ve;let a=ke(),t=new Float32Array(e*a*2),o=0,r=!1,s=0,n=0,c=null,i=null,l=null,u=!1;const d=()=>{l&&l()},m=()=>{s!==0&&(cancelAnimationFrame(s),s=0),n=0},h=g=>{if(s=0,u)return;n===0&&(n=g);const T=Math.max(0,(g-n)/1e3);n=g;const S=Math.exp(-T/ma),E=be*be;let A=!1;for(let U=0;U<t.length;U+=2){let D=(t[U]??0)*S,v=(t[U+1]??0)*S;D*D+v*v<E?(D=0,v=0):A=!0,t[U]=D,t[U+1]=v}o+=1,A?(d(),s=requestAnimationFrame(h)):(r=!1,n=0,d())},p=()=>{u||s!==0||(n=0,s=requestAnimationFrame(h))},y=(g,T,S,E)=>{if(S===0&&E===0)return!1;const A=ce()/ie(),U=S*Re,D=E*Re;let v=!1;for(let R=0;R<a;R+=1){const k=((R+.5)/a-T)*A;for(let B=0;B<e;B+=1){const F=(B+.5)/e-g,N=Math.sqrt(F*F+k*k)/fa;if(N>=oe)continue;const I=Math.exp(-.12*N*N)*(1-da(oe-.5,oe,N));if(I<=0)continue;const _=(R*e+B)*2,C=t[_]??0,O=t[_+1]??0,P=Math.max(-J,Math.min(J,C+U*I)),z=Math.max(-J,Math.min(J,O+D*I));(P!==C||z!==O)&&(t[_]=P,t[_+1]=z,v=!0)}}return v},w=g=>{if(u||g.pointerType!=="mouse")return;const T=ie(),S=ce(),E=g.clientX,A=g.clientY;if(c===null||i===null){c=E,i=A;return}const U=(E-c)/T,D=(A-i)/S;c=E,i=A,y(E/T,A/S,U,D)&&(r=!0,o+=1,d(),p())},f=()=>{c=null,i=null},x=()=>{if(u)return;const g=ke();g!==a&&(a=g,t=new Float32Array(e*a*2),r=!1,m(),f(),o+=1,d())};return window.addEventListener("pointermove",w,{passive:!0}),window.addEventListener("pointerleave",f,{passive:!0}),window.addEventListener("blur",f),window.addEventListener("resize",x,{passive:!0}),{get columns(){return e},get rows(){return a},get version(){return o},get data(){return t},isActive:()=>r,setOnChange(g){l=g},dispose(){u||(u=!0,m(),r=!1,window.removeEventListener("pointermove",w),window.removeEventListener("pointerleave",f),window.removeEventListener("blur",f),window.removeEventListener("resize",x),l=null)}}}function Ge(e,a){const t=[];for(const o of e.querySelectorAll(".mark")){const r=o.dataset.beat;if(r===void 0)continue;const s=Number.parseInt(r,10);!Number.isInteger(s)||s<0||s>=a||t.push({button:o,beat:s})}return t}function He(e,a,t){const o=t.target;if(!(o instanceof Element))return null;const r=o.closest(".mark");if(!r||!e.contains(r))return null;let s=a.find(n=>n.button===r);if(!s)return null;if(t instanceof MouseEvent&&(t.clientX!==0||t.clientY!==0)){let n=s,c=Number.POSITIVE_INFINITY;for(const i of a){const l=i.button.getBoundingClientRect(),u=l.left+l.width/2-t.clientX,d=l.top+l.height/2-t.clientY,m=Math.hypot(u,d);m<c&&(c=m,n=i)}s=n}return s}function ha(e,a){const t=window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";if(a===0){window.scrollTo({top:0,behavior:t});return}const o=e.getBoundingClientRect(),r=o.top+window.scrollY,s=o.height-window.innerHeight,n=r+(a+.33)/L*s;window.scrollTo({top:n,behavior:t})}function ga(e,a){const t=a.querySelector(".marks");if(!t)return;const o=Ge(t,L);if(o.length===0)return;let r=-1;const s=n=>{const c=na(n);if(c!==r){r=c;for(const{button:i,beat:l}of o)l===c?(i.setAttribute("aria-current","step"),i.classList.add("is-current")):(i.removeAttribute("aria-current"),i.classList.remove("is-current"))}};t.addEventListener("click",n=>{const c=He(t,o,n);c&&ha(a,c.beat)}),s(e.getProgress()),e.subscribe(s)}function pa(e){return Math.min(1,Math.max(0,e))}function Me(e){const a=e.getBoundingClientRect();return{containerTop:a.top+window.scrollY,containerHeight:a.height,viewportHeight:window.innerHeight}}function De(e){const a=e.containerHeight-e.viewportHeight;return a<=0?0:pa((window.scrollY-e.containerTop)/a)}function xa(e){const a=new Set;let t=Me(e),o=De(t);const r=()=>{const n=De(t);if(n!==o){o=n;for(const c of a)c(o)}},s=()=>{t=Me(e),r()};return window.addEventListener("scroll",r,{passive:!0}),window.addEventListener("resize",s,{passive:!0}),window.addEventListener("orientationchange",s,{passive:!0}),{getProgress:()=>o,subscribe(n){return a.add(n),()=>{a.delete(n)}}}}const wa=["버터크림으로 그린 하늘색 표면에 분홍과 연보라 팔레트 나이프 자국이 번진 그림","피핑 팁이 하늘색 표면에 분홍 꽃잎 한 장을 짜 올리는 그림","하늘색 표면 위에 완성된 분홍 장미 한 송이를 그린 그림","분홍 장미 왕관을 얹은 하늘색 케이크를 그린 그림","테이블 위의 케이크와 열린 상자, 상자에서 흘러나온 연보라 리본을 그린 그림","연보라 리본으로 묶은 흰 상자들을 위에서 내려다본 그림","케이크와 상자와 꽃과 빈 카드가 놓인 축하 테이블을 그린 그림"];function ya(e,a){const t=e+1,o=document.createElement("figure");o.className="static-frame";const r=document.createElement("picture"),s=document.createElement("source");s.media="(orientation: landscape)",s.srcset=`./frames/l${t}.webp`,r.append(s);const n=document.createElement("img");return n.src=`./frames/p${t}.webp`,n.alt=wa[e]??"",n.width=1024,n.height=1536,e>0&&(n.loading="lazy"),n.decoding="async",r.append(n),o.append(r),a&&o.append(a),o}function Sa(e){e.dataset.visible="true",e.removeAttribute("inert"),e.removeAttribute("aria-hidden"),e.style.setProperty("--o","1"),e.style.setProperty("--dx","0px"),e.style.setProperty("--dy","0px")}function Fe(e){e.classList.add("is-static");const a=e.querySelector(".film-stage"),t=e.querySelector(".film-ui"),o=a??e,r=[];for(let l=0;l<L;l+=1){const u=e.querySelector(`.label[data-beat="${l}"]`);u&&Sa(u);const d=ya(l,u);t&&t.parentElement===o?o.insertBefore(d,t):o.append(d),r.push(d)}const s=e.querySelector(".marks");if(!s)return;const n=Ge(s,L);if(n.length===0)return;let c=-1;const i=l=>{if(l!==c){c=l;for(const{button:u,beat:d}of n)d===l?(u.classList.add("is-current"),u.setAttribute("aria-current","step")):(u.classList.remove("is-current"),u.removeAttribute("aria-current"))}};if(s.addEventListener("click",l=>{const u=He(s,n,l);if(!u)return;const d=r[u.beat];d&&d.scrollIntoView({behavior:"auto",block:"start"})}),i(0),typeof IntersectionObserver=="function"){const l=new Map;r.forEach((h,p)=>l.set(h,p));const u=new Array(r.length).fill(0),d=Array.from({length:21},(h,p)=>p/20),m=new IntersectionObserver(h=>{for(const w of h){const f=l.get(w.target);f!==void 0&&(u[f]=w.isIntersecting?w.intersectionRatio:0)}let p=0,y=-1;for(let w=0;w<u.length;w+=1){const f=u[w]??0;f>y&&(y=f,p=w)}i(p)},{threshold:d});for(const h of r)m.observe(h)}}const X=document.querySelector("#film"),_e=document.querySelector(".film-stage"),Pe=document.querySelector(".film-canvas");if(X)if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&_e&&Pe){const a=xa(X),o=window.matchMedia("(hover: hover) and (pointer: fine)").matches?va():null;ta({stage:_e,canvas:Pe,progress:a,trail:o}).then(r=>{r?(ua(a,X),Tt(a,X),ga(a,X)):(o&&o.dispose(),Fe(X))})}else Fe(X);
