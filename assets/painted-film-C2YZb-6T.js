import"./fonts-xqtMfOYU.js";/* empty css              */const B=7,K=.66,ye=[{scaleFrom:1,scaleTo:1.08,focusFromX:.5,focusFromY:.55,focusToX:.5,focusToY:.62},{scaleFrom:1.04,scaleTo:1.12,focusFromX:.5,focusFromY:.45,focusToX:.6,focusToY:.38},{scaleFrom:1.02,scaleTo:1.14,focusFromX:.5,focusFromY:.48,focusToX:.52,focusToY:.45},{scaleFrom:1.12,scaleTo:1,focusFromX:.5,focusFromY:.3,focusToX:.5,focusToY:.45},{scaleFrom:1,scaleTo:1.07,focusFromX:.45,focusFromY:.45,focusToX:.5,focusToY:.55},{scaleFrom:1.08,scaleTo:1,focusFromX:.55,focusFromY:.5,focusToX:.48,focusToY:.5},{scaleFrom:1,scaleTo:1.05,focusFromX:.5,focusFromY:.5,focusToX:.58,focusToY:.62}],Ae={2:{scaleFrom:1,scaleTo:1.05,focusFromX:.47,focusFromY:.48,focusToX:.47,focusToY:.46},4:{scaleFrom:1,scaleTo:1.04,focusFromX:.62,focusFromY:.5,focusToX:.95,focusToY:.58},6:{scaleFrom:1.14,scaleTo:1.2,focusFromX:.86,focusFromY:.62,focusToX:.9,focusToY:.66}};function q(e){return Math.min(1,Math.max(0,e))}function Ee(e){return Math.min(B-1,Math.max(0,Math.floor(e)))}function ee(e){const o=q(e)*B,r=Math.min(B-1,Math.floor(o)),n=q(o-r),t=r<B-1&&n>K,i=t?q((n-K)/(1-K)):0;return{index:r,t:n,smear:t,m:i,next:r<B-1?r+1:r}}function te(e,o,r){const n=Ee(e),t=(r?Ae[n]:void 0)??ye[n];if(!t)throw new RangeError(`Unknown frame index: ${e}`);const i=q(o);return{scale:t.scaleFrom+(t.scaleTo-t.scaleFrom)*i,focusX:t.focusFromX+(t.focusToX-t.focusFromX)*i,focusY:t.focusFromY+(t.focusToY-t.focusFromY)*i}}const Se=[{kind:"wash",topDesaturation:.12,bottomDesaturation:.03,topLift:.04},{kind:"wash",topDesaturation:.12,bottomDesaturation:.03,topLift:.04},{kind:"wash",topDesaturation:.12,bottomDesaturation:.03,topLift:.04},{kind:"depth",saturation:1.1,contrast:1.1,pivot:.72,vignette:.14},{kind:"depth",saturation:1.1,contrast:1.1,pivot:.72,vignette:.14},{kind:"depth",saturation:1.28,contrast:1.14,pivot:.72,vignette:.12},{kind:"depth",saturation:1.1,contrast:1.1,pivot:.72,vignette:.14}],re=new Map;function Fe(e,o){const r=`${e}x${o}`,n=re.get(r);if(n)return n;const t=new Float32Array(e*o),i=new Float32Array(e),a=e>1?1/(e-1):0,s=o>1?1/(o-1):0;for(let c=0;c<e;c++){const u=c*a*2-1;i[c]=u*u}for(let c=0;c<o;c++){const u=c*s*2-1,l=u*u,f=c*e;for(let h=0;h<e;h++){const x=Math.sqrt(((i[h]??0)+l)*.5);t[f+h]=x*x*(3-2*x)}}return re.set(r,t),t}function Me(e,o){const{data:r,width:n,height:t}=o,i=t>1?1/(t-1):0;for(let a=0;a<t;a++){const s=a*i,u=1-(e.topDesaturation+(e.bottomDesaturation-e.topDesaturation)*s),l=e.topLift*(1-s),f=u*(1-l),h=(1-u)*(1-l),x=l*255;let g=a*n*4;for(let m=0;m<n;m++,g+=4){const v=r[g]??0,p=r[g+1]??0,A=r[g+2]??0,w=Math.min(v,p,A),R=h*w+x;r[g]=f*v+R,r[g+1]=f*p+R,r[g+2]=f*A+R}}}function Re(e,o){const{data:r,width:n,height:t}=o,i=Fe(n,t),a=e.pivot*255,s=e.contrast,c=e.saturation,u=a*(1-s),l=e.vignette;for(let f=0;f<t;f++){let h=f*n*4;const x=f*n;for(let g=0;g<n;g++,h+=4){const m=r[h]??0,v=r[h+1]??0,p=r[h+2]??0,A=.2126*m+.7152*v+.0722*p,w=Math.max(m,v,p),R=.5*A+.5*w,E=l*(i[x+g]??0),L=1-E,S=L*s*c,b=L*(s*(1-c)*R+u);let y=S*m+b+E*215,F=S*v+b+E*205,d=S*p+b+E*235;A>200&&(y<120&&(y=120),F<120&&(F=120),d<120&&(d=120)),r[h]=y,r[h+1]=F,r[h+2]=d}}}function G(e,o){const r=Se[e];r&&(r.kind==="wash"?Me(r,o):Re(r,o))}function Le(){const e=new Uint8ClampedArray(262144);e.fill(200);const o={data:e,width:256,height:256};G(0,o),G(3,o),G(5,o)}Le();function oe(e){return Math.min(B-1,Math.max(0,Math.floor(e)))}function Pe(e,o){return`./frames/${o?"p":"l"}${e+1}.webp`}async function De(e){try{const o=await fetch(e);return o.ok?await createImageBitmap(await o.blob()):null}catch{return null}}function Ue(e){return new Promise(o=>{const r=new Image;r.decoding="async",r.onload=()=>o(r),r.onerror=()=>o(null),r.src=e})}function _e(e,o){if(typeof OffscreenCanvas=="function"){const t=new OffscreenCanvas(e,o),i=t.getContext("2d",{willReadFrequently:!0});return i?{canvas:t,context:i}:null}const r=document.createElement("canvas");r.width=e,r.height=o;const n=r.getContext("2d",{willReadFrequently:!0});return n?{canvas:r,context:n}:null}function ne(e,o,r,n){const t=_e(r,n);if(!t)return null;t.context.drawImage(o,0,0,r,n);const i=t.context.getImageData(0,0,r,n);return G(e,{data:i.data,width:r,height:n}),t.context.putImageData(i,0,0),t.canvas}async function Be(e,o){if(typeof createImageBitmap=="function"){const a=await De(o);if(a){const s=a.width,c=a.height,u=ne(e,a,s,c);return u?(a.close(),{image:u,bitmap:null,width:s,height:c}):{image:a,bitmap:a,width:s,height:c}}}const r=await Ue(o);if(!r||r.naturalWidth===0||r.naturalHeight===0)return null;const n=r.naturalWidth,t=r.naturalHeight,i=ne(e,r,n,t);return i?{image:i,bitmap:null,width:n,height:t}:{image:r,bitmap:null,width:n,height:t}}function H(e){e.bitmap&&e.bitmap.close()}function ae(){return window.innerHeight>window.innerWidth}function Ie({gl:e,onTexture:o}){const r=new Map,n=new Set;let t=ae(),i=0,a=0,s=!1;const c=()=>{for(const[m,v]of r)Math.abs(m-a)>2&&(e.deleteTexture(v.texture),r.delete(m))},u=m=>{if(s||m<0||m>=B||r.has(m)||n.has(m))return;n.add(m);const v=i;Be(m,Pe(m,t)).then(p=>{if(!p){v===i&&n.delete(m);return}if(v!==i||s){H(p);return}if(n.delete(m),Math.abs(m-a)>2||r.has(m)){H(p);return}const A=e.createTexture();if(!A){H(p);return}e.bindTexture(e.TEXTURE_2D,A),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,p.image),e.bindTexture(e.TEXTURE_2D,null);const w={texture:A,width:p.width,height:p.height};H(p),r.set(m,w),o()})},l=()=>{for(const m of r.values())e.deleteTexture(m.texture);r.clear(),n.clear(),i+=1},f=m=>{s||(a=oe(m),c(),u(a),u(a-1),u(a+1),u(a+2))},h=()=>{if(s)return;const m=ae();m!==t&&(t=m,l(),f(a))},x=m=>r.get(oe(m))??null,g=()=>{s||(s=!0,l(),window.removeEventListener("resize",h),window.removeEventListener("orientationchange",h))};return window.addEventListener("resize",h,{passive:!0}),window.addEventListener("orientationchange",h,{passive:!0}),f(0),{ensure:f,get:x,release:g}}const Xe=`
float petalHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec3 petalDrift(vec3 color, vec2 uv, vec2 viewport, vec3 life) {
  if (uDebugMask > 0.5 || life.z <= 0.0) return color;
  float t = life.x;
  float beat = life.y;
  if (beat < 3.5 || t <= 0.0 || t >= 0.66) return color;
  float envelope = smoothstep(0.0, 0.08, t) * (1.0 - smoothstep(0.58, 0.66, t));
  if (envelope <= 0.0) return color;
  float u = clamp(t / 0.66, 0.0, 1.0);
  float longer = max(viewport.x, viewport.y);
  vec2 s = (uv - 0.5) * viewport / longer;
  float px = 1.0 / longer;
  vec2 dir = normalize(vec2(0.76, 0.65));
  vec2 perp = vec2(-dir.y, dir.x);
  vec3 petalBase = vec3(1.0, 0.74, 0.82);
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float travel = mix(0.18, 0.35, petalHash(vec2(fi, beat + 1.7)));
    float halfLen = mix(0.007, 0.012, petalHash(vec2(fi, beat + 3.1)));
    vec2 baseUv = vec2(
      mix(0.14, 0.86, petalHash(vec2(fi, beat + 5.3))),
      mix(0.16, 0.84, petalHash(vec2(fi, beat + 7.9)))
    );
    vec2 mid = (baseUv - 0.5) * viewport / longer;
    float swayAmp = mix(0.004, 0.009, petalHash(vec2(fi, beat + 11.3)));
    float swayPhase = petalHash(vec2(fi, beat + 13.7)) * 6.2831853;
    float swayTurns = mix(0.8, 1.5, petalHash(vec2(fi, beat + 17.1)));
    float sway = sin(u * 6.2831853 * swayTurns + swayPhase) * swayAmp;
    vec2 center = mid + dir * (travel * (u - 0.5)) + perp * sway;
    vec2 rel = s - center;
    float reach = halfLen + 2.0 * px;
    if (dot(rel, rel) > reach * reach) continue;
    float angle =
      petalHash(vec2(fi, beat + 19.9)) * 6.2831853 +
      mix(0.6, 1.6, petalHash(vec2(fi, beat + 23.3))) * u;
    float c = cos(angle);
    float sn = sin(angle);
    vec2 q = vec2(c * rel.x + sn * rel.y, -sn * rel.x + c * rel.y);
    vec2 semi = vec2(halfLen, halfLen * 0.5);
    float r = length(q / semi);
    float grad = length(q / (semi * semi)) / max(r, 1e-5);
    float sd = (r - 1.0) / max(grad, 1e-5);
    float aa = 0.75 * px;
    float mask = 1.0 - smoothstep(-aa, aa, sd);
    if (mask <= 0.0) continue;
    float rim = smoothstep(0.68, 0.98, r);
    vec3 petalColor = petalBase * mix(1.0, 0.92, rim);
    color = mix(color, petalColor, 0.85 * envelope * mask);
  }
  return color;
}
`,Ne=`
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
  vec2 cell = floor(p);
  vec2 local = fract(p);
  vec2 blend = local * local * (3.0 - 2.0 * local);
  float a = hash12(cell);
  float b = hash12(cell + vec2(1.0, 0.0));
  float c = hash12(cell + vec2(0.0, 1.0));
  float d = hash12(cell + vec2(1.0, 1.0));
  return mix(mix(a, b, blend.x), mix(c, d, blend.x), blend.y);
}

vec3 smearFrame(vec2 baseUv) {
  float longer = max(uViewport.x, uViewport.y);
  vec2 s = (vUv - 0.5) * uViewport / longer;
  vec2 halfS = 0.5 * uViewport / longer;
  vec2 sToUv = longer / uViewport;
  float seedA = uSeed * 1.37;
  float seedB = uSeed * 2.91;
  float phase = uSeed * 0.83 + 0.7;

  float along;
  float across;
  float dist;
  float radialR = 0.0;
  vec2 dloc;

  if (uKind < 0.5) {
    vec2 travel = normalize(uTravel);
    vec2 perp = vec2(-travel.y, travel.x);
    along = dot(s, travel);
    across = dot(s, perp);
    float halfSpan =
      0.5 * (abs(travel.x) * uViewport.x + abs(travel.y) * uViewport.y) / longer;
    float reach = halfSpan + 0.052 + abs(uCurveAmp) + 0.006;
    float edgePos = mix(-reach, reach, uM);
    float curve = uCurveAmp * sin(across * uCurveFreq + phase);
    dist = edgePos - along + curve;
    dloc = travel;
  } else {
    vec2 originS = (uOrigin - 0.5) * uViewport / longer;
    vec2 rel = s - originS;
    float radius = length(rel);
    float angle = radius < 1e-5 ? 0.0 : atan(rel.y, rel.x);
    dloc = radius < 1e-5 ? vec2(1.0, 0.0) : rel / radius;
    along = radius;
    across = angle * 0.35;
    float far = 0.0;
    far = max(far, length(vec2(-halfS.x, -halfS.y) - originS));
    far = max(far, length(vec2(halfS.x, -halfS.y) - originS));
    far = max(far, length(vec2(-halfS.x, halfS.y) - originS));
    far = max(far, length(vec2(halfS.x, halfS.y) - originS));
    float rMax =
      (far + 0.052 + abs(uCurveAmp)) / max(1.0 - uPetalAmp, 0.05) + 0.006;
    radialR = mix(0.0, rMax, uM);
    float petal = 1.0 + uPetalAmp * cos(uPetals * angle + phase);
    float curve = uCurveAmp * sin(across * uCurveFreq + phase);
    dist = radialR * petal - radius + curve;
  }

  // Keep the new picture inside a young radial smear readable: fade the B-side stretch
  // and fingers as the disc grows, with a floor so the edge keeps its bristles.
  float radialFade = uKind > 0.5 ? smoothstep(0.04, 0.40, radialR) : 1.0;
  float fingerScale = max(radialFade, 0.25);

  // Long comb fingers: 20 cycles across, stretched 40x along dloc, up to 5 percent of
  // the longer side deep. Fine bristles: stretched 34x, capped at 0.2 percent.
  float fingerN = vnoise(
    vec2(across * 20.0 + seedA * 11.3, along * 0.5 + seedB * 6.7)
  );
  float bristleN = vnoise(
    vec2(across * 120.0 + seedB * 23.1, along * (120.0 / 34.0) + seedA * 13.9)
  );
  float finger = fingerN - 0.5;
  float bristle = bristleN - 0.5;
  float fingerDisp = finger * 0.10 * fingerScale;
  float bristleDisp = bristle * 0.004;
  dist += fingerDisp + bristleDisp;

  float fw = max(fwidth(dist), 1e-6);
  float maskB = smoothstep(-2.5 * fw, 2.5 * fw, dist);
  if (uDebugMask > 0.5) return vec3(maskB);

  float ahead = max(-dist, 0.0);
  float behind = max(dist, 0.0);
  float lengthNoise =
    vnoise(vec2(across * 4.0 + seedB * 7.7, along * 0.1 + seedA * 2.1));
  float lengthFactor = mix(0.85, 1.25, clamp(lengthNoise, 0.0, 1.0));
  float zoneA = mix(0.07, 0.08, uPushA);
  float zoneB = 0.09 * lengthFactor;
  float shiftA = mix(0.035, 0.05, uPushA) * (1.0 - smoothstep(0.0, zoneA, ahead));
  float shiftB =
    min((1.0 - smoothstep(0.0, zoneB, behind)) * behind * 1.5, 0.045) * radialFade;
  vec2 dragA = -dloc * shiftA * sToUv;
  vec2 dragB = -dloc * shiftB * sToUv;

  vec3 colorA = vec3(0.0);
  vec3 colorB = vec3(0.0);
  if (dist < 2.5 * fw) {
    colorA = sampleFrame(uFrameA, uImageSizeA, uFocusA, uScaleA, baseUv + dragA);
  }
  if (dist > -2.5 * fw) {
    colorB = sampleFrame(uFrameB, uImageSizeB, uFocusB, uScaleB, baseUv + dragB);
  }
  vec3 color = mix(colorA, colorB, maskB);

  float pxd = dist / fw;
  vec2 lightDir = normalize(vec2(-0.6, -0.8));
  bool bLit = dot(-dloc, lightDir) > 0.0;
  float litPx = bLit ? pxd : -pxd;

  // Short combed drag tail on the B side: darken the stretched streaks within 1.5
  // percent of the longer side behind the edge, following the bristle noise.
  float tailZone =
    smoothstep(0.0, 0.8, pxd) * (1.0 - smoothstep(0.0, 0.015, dist));
  float comb = smoothstep(0.15, 0.85, bristleN);
  color *= 1.0 - 0.06 * tailZone * comb;

  if (uSatin > 0.5) {
    float halfBand = mix(6.0, 8.0, clamp(fingerN, 0.0, 1.0));
    float band = 1.0 - smoothstep(halfBand - 1.2, halfBand, abs(pxd));
    color = mix(color, uLip, 0.85 * band);
    float stripe = (1.0 - smoothstep(0.7, 1.3, abs(pxd))) * band;
    color = mix(color, mix(uLip, vec3(1.0), 0.5), 0.75 * stripe);
  } else {
    float fingerVary = clamp(fingerN, 0.0, 1.0);
    float bristleVary = clamp(bristleN, 0.0, 1.0);
    float strength = mix(0.25, 1.0, smoothstep(0.25, 0.75, fingerN));
    float widthNoise = clamp(mix(fingerVary, bristleVary, 0.35), 0.0, 1.0);
    float litWidth = mix(3.0, 6.0, widthNoise);
    float shadeWidth = mix(8.0, 10.0, fingerVary);
    float lit =
      smoothstep(0.0, 0.8, litPx) *
      (1.0 - smoothstep(litWidth - 0.7, litWidth + 0.3, litPx));
    float shadeGate = smoothstep(0.0, 0.8, -litPx);
    float shadeFall = smoothstep(0.0, shadeWidth, max(-litPx, 0.0));
    color *= mix(1.0, mix(0.88, 1.0, shadeFall), shadeGate);
    vec3 hiColor = mix(color * 1.14, uLip, 0.25);
    color = mix(color, hiColor, lit * strength);
  }
  return color;
}
`,ke=`#version 300 es
out vec2 vUv;

void main() {
  vec2 corner = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
  vUv = vec2(corner.x, 1.0 - corner.y);
}
`,Ce=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uFrameA;
uniform sampler2D uFrameB;
uniform sampler2D uTrail;
uniform vec2 uViewport;
uniform vec2 uImageSizeA;
uniform vec2 uImageSizeB;
uniform vec2 uFocusA;
uniform vec2 uFocusB;
uniform float uScaleA;
uniform float uScaleB;
uniform float uM;
uniform float uKind;
uniform vec2 uTravel;
uniform vec2 uOrigin;
uniform float uCurveAmp;
uniform float uCurveFreq;
uniform float uPetals;
uniform float uPetalAmp;
uniform vec3 uLip;
uniform float uSatin;
uniform float uPushA;
uniform float uDebugMask;
uniform float uSeed;
uniform float uTrailStrength;
uniform vec3 uLife;

vec3 sampleFrame(sampler2D frame, vec2 imageSize, vec2 focus, float scale, vec2 uv) {
  float coverScale = max(uViewport.x / imageSize.x, uViewport.y / imageSize.y);
  vec2 displayed = imageSize * coverScale * scale;
  vec2 imageUv = focus + (uv - focus) * uViewport / displayed;
  return texture(frame, imageUv).rgb;
}

float lifeHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float lifeNoise(vec2 p) {
  vec2 cell = floor(p);
  vec2 local = fract(p);
  vec2 blend = local * local * (3.0 - 2.0 * local);
  float a = lifeHash(cell);
  float b = lifeHash(cell + vec2(1.0, 0.0));
  float c = lifeHash(cell + vec2(0.0, 1.0));
  float d = lifeHash(cell + vec2(1.0, 1.0));
  return mix(mix(a, b, blend.x), mix(c, d, blend.x), blend.y);
}

vec2 lifeUvWarp(vec2 uv, vec2 viewport, vec3 life) {
  float t = life.x;
  float beat = life.y;
  if (life.z <= 0.0) return uv;
  float u = clamp(t / 0.66, 0.0, 1.0);
  if (u <= 0.0 || u >= 1.0) return uv;
  float envelope = sin(3.14159265359 * u);
  float longer = max(viewport.x, viewport.y);
  vec2 screen = (uv - 0.5) * viewport / longer;
  vec2 coord = screen * 4.0;
  vec2 phase = vec2(t * 5.0, -t * 3.7) + vec2(beat * 13.7, beat * 7.3);
  float nx = lifeNoise(coord + phase);
  float ny = lifeNoise(coord + phase + vec2(17.3, 5.1));
  vec2 warp = (vec2(nx, ny) - 0.5) * 2.0;
  return uv + warp * envelope * 0.005 * longer / viewport;
}

vec3 lifeDaylight(vec2 uv, vec2 viewport, vec3 life) {
  float t = life.x;
  float beat = life.y;
  if (life.z <= 0.0 || beat < 2.5 || t <= 0.04 || t >= 0.62) return vec3(0.0);
  float envelope = smoothstep(0.04, 0.10, t) * (1.0 - smoothstep(0.56, 0.62, t));
  if (envelope <= 0.0) return vec3(0.0);
  float longer = max(viewport.x, viewport.y);
  vec2 screen = (uv - 0.5) * viewport / longer;
  vec2 axis = vec2(0.8660254, 0.5);
  float side = mod(beat, 2.0) < 0.5 ? 1.0 : -1.0;
  float along = dot(screen, axis) * side;
  float extent = 0.5 * (abs(axis.x) * viewport.x + abs(axis.y) * viewport.y) / longer;
  float halfWidth = 0.14 * axis.x * viewport.x / longer;
  float reach = max(0.0, extent - halfWidth);
  float k = clamp((t - 0.04) / 0.58, 0.0, 1.0);
  float center = mix(-reach, reach, k);
  float band = 1.0 - smoothstep(0.0, halfWidth, abs(along - center));
  float nearWhite = step(2.5, beat);
  float intensity = envelope * band * mix(1.0, 0.5, nearWhite);
  return vec3(1.0, 0.98, 0.93) * (0.11 * intensity);
}

${Ne}
${Xe}
void main() {
  if (uDebugMask > 0.5) {
    vec3 maskColor = uM > 0.0 ? smearFrame(vUv) : vec3(0.0);
    fragColor = vec4(maskColor, 1.0);
    return;
  }
  vec2 baseUv = vUv;
  float wet = 0.0;
  if (uTrailStrength > 0.0) {
    vec2 trail = (texture(uTrail, vUv).rg - 0.5) * 2.0;
    baseUv += trail * 0.35 * 0.09 * uTrailStrength;
    wet = length(trail) * 0.04;
  }
  baseUv = lifeUvWarp(baseUv, uViewport, uLife);
  vec3 color;
  if (uM <= 0.0) {
    color = sampleFrame(uFrameA, uImageSizeA, uFocusA, uScaleA, baseUv);
  } else {
    color = smearFrame(baseUv);
  }
  color += lifeDaylight(baseUv, uViewport, uLife);
  color = petalDrift(color, vUv, uViewport, uLife);
  if (uTrailStrength > 0.0) {
    color += wet;
  }
  float grain = hash12(gl_FragCoord.xy) - 0.5;
  color += grain * 0.016;
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`,$={r:1,g:1,b:1},Ye={r:.8,g:.7,b:.93},ze={portrait:{x:.5,y:.47},landscape:{x:.64,y:.5}},He={portrait:{x:.62,y:.55},landscape:{x:.68,y:.52}};function V(e,o){const r=Math.hypot(e,o);return{x:e/r,y:o/r}}function ie(e,o){return o?{...e.portrait}:{...e.landscape}}function O(e,o,r,n,t,i=!1,a=!1){return{kind:0,travel:e,origin:{x:.5,y:.5},ease:o,curveAmp:r,curveFreq:n,petals:0,petalAmp:0,lip:{...t},satin:i,pushA:a}}function se(e,o,r,n,t=!1){return{kind:1,travel:{x:1,y:0},origin:e,ease:o,curveAmp:0,curveFreq:0,petals:r,petalAmp:n,lip:{...$},satin:!1,pushA:t}}function Ve(e,o){switch(e){case 1:return se(ie(ze,o),1,5,.16,!0);case 2:return O(V(.25,-.97),1.35,.02,7,$);case 3:return O(V(-.96,.28),1,.015,9,$);case 4:return O(V(-.78,-.62),.9,.12,5.5,Ye,!0);case 5:return se(ie(He,o),1.2,2,.1);default:return O(V(-.62,.78),.85,0,0,$,!1,!0)}}function ce(e,o,r){const n=e.createShader(o);if(!n)return null;if(e.shaderSource(n,r),e.compileShader(n),!e.getShaderParameter(n,e.COMPILE_STATUS)){const t=e.getShaderInfoLog(n);return t&&console.error(`Shader compile failed: ${t}`),e.deleteShader(n),null}return n}function Oe(e){const o=ce(e,e.VERTEX_SHADER,ke),r=ce(e,e.FRAGMENT_SHADER,Ce);if(!o||!r)return o&&e.deleteShader(o),r&&e.deleteShader(r),null;const n=e.createProgram();if(!n)return e.deleteShader(o),e.deleteShader(r),null;if(e.attachShader(n,o),e.attachShader(n,r),e.linkProgram(n),e.deleteShader(o),e.deleteShader(r),!e.getProgramParameter(n,e.LINK_STATUS)){const t=e.getProgramInfoLog(n);return t&&console.error(`Program link failed: ${t}`),e.deleteProgram(n),null}return n}function We(e){return Object.values(e).every(o=>o!==null)}function qe(e,o){const r=t=>e.getUniformLocation(o,t),n={frameA:r("uFrameA"),frameB:r("uFrameB"),trail:r("uTrail"),trailStrength:r("uTrailStrength"),viewport:r("uViewport"),imageSizeA:r("uImageSizeA"),imageSizeB:r("uImageSizeB"),focusA:r("uFocusA"),focusB:r("uFocusB"),scaleA:r("uScaleA"),scaleB:r("uScaleB"),m:r("uM"),kind:r("uKind"),travel:r("uTravel"),origin:r("uOrigin"),curveAmp:r("uCurveAmp"),curveFreq:r("uCurveFreq"),petals:r("uPetals"),petalAmp:r("uPetalAmp"),lip:r("uLip"),satin:r("uSatin"),pushA:r("uPushA"),debugMask:r("uDebugMask"),seed:r("uSeed"),life:r("uLife")};return We(n)?n:null}function Ge({stage:e,canvas:o,progress:r,trail:n=null}){const t=o.getContext("webgl2",{alpha:!1,antialias:!1,preserveDrawingBuffer:!0});if(!t)return!1;const i=Oe(t);if(!i)return!1;const a=qe(t,i);if(!a)return t.deleteProgram(i),!1;const s=t.createVertexArray();if(!s)return t.deleteProgram(i),!1;const c=t.createTexture();if(!c)return!1;t.bindTexture(t.TEXTURE_2D,c),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);const u=new Uint8Array([128,128]);t.texImage2D(t.TEXTURE_2D,0,t.RG8,1,1,0,t.RG,t.UNSIGNED_BYTE,u),t.bindTexture(t.TEXTURE_2D,null);let l=0,f=0,h=!1,x=!0,g=!1,m=-1,v=new Uint8Array(0),p=Number.NaN,A=Number.NaN,w=Number.NaN;const R=window.location.search.includes("debug=mask"),E=()=>{if(!n||n.version===m)return;const d=n.columns,X=n.rows,P=d*X*2;v.length!==P&&(v=new Uint8Array(P));const M=n.data;for(let D=0;D<P;D+=2){const U=Math.max(-1,Math.min(1,(M[D]??0)/.35)),_=Math.max(-1,Math.min(1,(M[D+1]??0)/.35));v[D]=Math.round(128+U*127),v[D+1]=Math.round(128+_*127)}t.bindTexture(t.TEXTURE_2D,c),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.texImage2D(t.TEXTURE_2D,0,t.RG8,d,X,0,t.RG,t.UNSIGNED_BYTE,v),m=n.version},L=()=>{if(l===0||f===0)return;const d=ee(r.getProgress()),X=d.smear&&d.m>0;y.ensure(d.index);const P=y.get(d.index);if(!P)return;let M=null;X&&(y.ensure(d.next),M=y.get(d.next));const D=M??P;(o.width!==l||o.height!==f)&&(o.width=l,o.height=f);const U=t.drawingBufferWidth,_=t.drawingBufferHeight;if(U===0||_===0)return;const N=_>U,I=te(d.index,d.t,N),k=M?te(d.next,0,N):I,T=Ve(d.index,N),z=M&&d.m>0?Math.pow(d.m,T.ease):0;t.viewport(0,0,U,_),t.useProgram(i),t.bindVertexArray(s),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,P.texture),t.uniform1i(a.frameA,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,D.texture),t.uniform1i(a.frameB,1),t.activeTexture(t.TEXTURE2),E(),t.bindTexture(t.TEXTURE_2D,c),t.uniform1i(a.trail,2),t.uniform1f(a.trailStrength,n&&n.isActive()?1:0),t.uniform2f(a.viewport,U,_),t.uniform2f(a.imageSizeA,P.width,P.height),t.uniform2f(a.imageSizeB,D.width,D.height),t.uniform2f(a.focusA,I.focusX,I.focusY),t.uniform2f(a.focusB,k.focusX,k.focusY),t.uniform1f(a.scaleA,I.scale),t.uniform1f(a.scaleB,k.scale),t.uniform1f(a.m,z),t.uniform1f(a.kind,T.kind),t.uniform2f(a.travel,T.travel.x,T.travel.y),t.uniform2f(a.origin,T.origin.x,T.origin.y),t.uniform1f(a.curveAmp,T.curveAmp),t.uniform1f(a.curveFreq,T.curveFreq),t.uniform1f(a.petals,T.petals),t.uniform1f(a.petalAmp,T.petalAmp),t.uniform3f(a.lip,T.lip.r,T.lip.g,T.lip.b),t.uniform1f(a.satin,T.satin?1:0),t.uniform1f(a.pushA,T.pushA?1:0),t.uniform1f(a.debugMask,R?1:0),t.uniform1f(a.seed,d.index*7.13);const C=1;(d.t!==p||d.index!==A||C!==w)&&(t.uniform3f(a.life,d.t,d.index,C),p=d.t,A=d.index,w=C),t.drawArrays(t.TRIANGLES,0,3),t.bindVertexArray(null),!h&&t.getError()===t.NO_ERROR&&(h=!0,e.classList.add("is-ready"))},S=()=>{g||(g=!0,requestAnimationFrame(()=>{g=!1,x&&(x=!1,L())}))},b=()=>{x=!0,S()};n?.setOnChange(b);const y=Ie({gl:t,onTexture:b}),F=()=>{const d=e.clientWidth,X=e.clientHeight;if(d===0||X===0)return;const P=window.innerWidth<700?1.5:2,M=Math.min(window.devicePixelRatio||1,P),D=Math.max(1,Math.round(d*M)),U=Math.max(1,Math.round(X*M));D===l&&U===f||(l=D,f=U,b())};return F(),typeof ResizeObserver=="function"?new ResizeObserver(F).observe(e):window.addEventListener("resize",F,{passive:!0}),r.subscribe(()=>{b()}),!0}function j(e){return Math.min(1,Math.max(0,e))}function le(e,o,r){const n=j((r-e)/(o-e));return n*n*(3-2*n)}function xe(e){return e.smear&&e.m>=.5?e.next:e.index}function $e(e){return xe(ee(e))}function Ke(e,o){if(!o.smear)return e===o.index?{opacity:1,lift:0,peel:0}:{opacity:0,lift:0,peel:0};if(e===o.index){const r=j(o.m/.3);return{opacity:1-le(0,.15,o.m),lift:-6*r,peel:2*r}}if(e===o.next){const r=j((o.m-.7)/.3);return{opacity:le(.85,1,o.m),lift:-6*(1-r),peel:2*(1-r)}}return{opacity:0,lift:0,peel:0}}function Ze(e,o){const r=ee(e),n=[];for(let t=0;t<o;t+=1)n.push(Ke(t,r));return{current:xe(r),labels:n}}function je(e,o){const r=Array.from(o.querySelectorAll(".label"));if(r.length===0)return;let n=-1;const t=a=>{a!==n&&(n=a,r.forEach((s,c)=>{c===a?(s.removeAttribute("inert"),s.removeAttribute("aria-hidden")):(s.setAttribute("inert",""),s.setAttribute("aria-hidden","true"))}))},i=a=>{const s=Ze(a,r.length);r.forEach((c,u)=>{const l=s.labels[u];if(!l)return;c.style.setProperty("--o",String(l.opacity)),c.style.setProperty("--lift",`${l.lift}px`),c.style.setProperty("--peel",`${l.peel}deg`);const f=l.opacity>0;c.dataset.visible==="true"!==f&&(c.dataset.visible=f?"true":"false")}),t(s.current)};i(e.getProgress()),e.subscribe(i)}const we=64,Je=.07,Z=2.5,ue=6,W=.35,Qe=.3,fe=.002;function J(){return Math.max(1,window.innerWidth)}function Q(){return Math.max(1,window.innerHeight)}function me(){return Math.max(1,Math.round(we*Q()/J()))}function et(e,o,r){const n=Math.min(1,Math.max(0,(r-e)/(o-e)));return n*n*(3-2*n)}function tt(){const e=we;let o=me(),r=new Float32Array(e*o*2),n=0,t=!1,i=0,a=0,s=null,c=null,u=null,l=!1;const f=()=>{u&&u()},h=()=>{i!==0&&(cancelAnimationFrame(i),i=0),a=0},x=w=>{if(i=0,l)return;a===0&&(a=w);const R=Math.max(0,(w-a)/1e3);a=w;const E=Math.exp(-R/Qe),L=fe*fe;let S=!1;for(let b=0;b<r.length;b+=2){let y=(r[b]??0)*E,F=(r[b+1]??0)*E;y*y+F*F<L?(y=0,F=0):S=!0,r[b]=y,r[b+1]=F}n+=1,S?(f(),i=requestAnimationFrame(x)):(t=!1,a=0,f())},g=()=>{l||i!==0||(a=0,i=requestAnimationFrame(x))},m=(w,R,E,L)=>{if(E===0&&L===0)return!1;const S=Q()/J(),b=E*ue,y=L*ue;let F=!1;for(let d=0;d<o;d+=1){const P=((d+.5)/o-R)*S;for(let M=0;M<e;M+=1){const U=(M+.5)/e-w,_=Math.sqrt(U*U+P*P)/Je;if(_>=Z)continue;const N=Math.exp(-.12*_*_)*(1-et(Z-.5,Z,_));if(N<=0)continue;const I=(d*e+M)*2,k=r[I]??0,T=r[I+1]??0,z=Math.max(-W,Math.min(W,k+b*N)),C=Math.max(-W,Math.min(W,T+y*N));(z!==k||C!==T)&&(r[I]=z,r[I+1]=C,F=!0)}}return F},v=w=>{if(l||w.pointerType!=="mouse")return;const R=J(),E=Q(),L=w.clientX,S=w.clientY;if(s===null||c===null){s=L,c=S;return}const b=(L-s)/R,y=(S-c)/E;s=L,c=S,m(L/R,S/E,b,y)&&(t=!0,n+=1,f(),g())},p=()=>{s=null,c=null},A=()=>{if(l)return;const w=me();w!==o&&(o=w,r=new Float32Array(e*o*2),t=!1,h(),p(),n+=1,f())};return window.addEventListener("pointermove",v,{passive:!0}),window.addEventListener("pointerleave",p,{passive:!0}),window.addEventListener("blur",p),window.addEventListener("resize",A,{passive:!0}),{get columns(){return e},get rows(){return o},get version(){return n},get data(){return r},isActive:()=>t,setOnChange(w){u=w},dispose(){l||(l=!0,h(),t=!1,window.removeEventListener("pointermove",v),window.removeEventListener("pointerleave",p),window.removeEventListener("blur",p),window.removeEventListener("resize",A),u=null)}}}function be(e,o){const r=[];for(const n of e.querySelectorAll(".mark")){const t=n.dataset.beat;if(t===void 0)continue;const i=Number.parseInt(t,10);!Number.isInteger(i)||i<0||i>=o||r.push({button:n,beat:i})}return r}function Te(e,o,r){const n=r.target;if(!(n instanceof Element))return null;const t=n.closest(".mark");if(!t||!e.contains(t))return null;let i=o.find(a=>a.button===t);if(!i)return null;if(r instanceof MouseEvent&&(r.clientX!==0||r.clientY!==0)){let a=i,s=Number.POSITIVE_INFINITY;for(const c of o){const u=c.button.getBoundingClientRect(),l=Math.abs(u.top+u.height/2-r.clientY);l<s&&(s=l,a=c)}i=a}return i}function rt(e,o){const r=window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";if(o===0){window.scrollTo({top:0,behavior:r});return}const n=e.getBoundingClientRect(),t=n.top+window.scrollY,i=n.height-window.innerHeight,a=t+(o+.33)/B*i;window.scrollTo({top:a,behavior:r})}function ot(e,o){const r=o.querySelector(".marks");if(!r)return;const n=be(r,B);if(n.length===0)return;let t=-1;const i=a=>{const s=$e(a);if(s!==t){t=s;for(const{button:c,beat:u}of n)u===s?(c.setAttribute("aria-current","step"),c.classList.add("is-current")):(c.removeAttribute("aria-current"),c.classList.remove("is-current"))}};r.addEventListener("click",a=>{const s=Te(r,n,a);s&&rt(o,s.beat)}),i(e.getProgress()),e.subscribe(i)}function nt(e){return Math.min(1,Math.max(0,e))}function de(e){const o=e.getBoundingClientRect();return{containerTop:o.top+window.scrollY,containerHeight:o.height,viewportHeight:window.innerHeight}}function pe(e){const o=e.containerHeight-e.viewportHeight;return o<=0?0:nt((window.scrollY-e.containerTop)/o)}function at(e){const o=new Set;let r=de(e),n=pe(r);const t=()=>{const a=pe(r);if(a!==n){n=a;for(const s of o)s(n)}},i=()=>{r=de(e),t()};return window.addEventListener("scroll",t,{passive:!0}),window.addEventListener("resize",i,{passive:!0}),window.addEventListener("orientationchange",i,{passive:!0}),{getProgress:()=>n,subscribe(a){return o.add(a),()=>{o.delete(a)}}}}const it=["버터크림으로 그린 하늘색 표면에 분홍과 연보라 팔레트 나이프 자국이 번진 그림","피핑 팁이 하늘색 표면에 분홍 꽃잎 한 장을 짜 올리는 그림","하늘색 표면 위에 완성된 분홍 장미 한 송이를 그린 그림","분홍 장미 왕관을 얹은 하늘색 케이크를 그린 그림","테이블 위의 케이크와 열린 상자, 상자에서 흘러나온 연보라 리본을 그린 그림","연보라 리본으로 묶은 흰 상자들을 위에서 내려다본 그림","케이크와 상자와 꽃과 빈 카드가 놓인 축하 테이블을 그린 그림"];function st(e,o){const r=e+1,n=document.createElement("figure");n.className="static-frame";const t=document.createElement("picture"),i=document.createElement("source");i.media="(orientation: landscape)",i.srcset=`./frames/l${r}.webp`,t.append(i);const a=document.createElement("img");return a.src=`./frames/p${r}.webp`,a.alt=it[e]??"",a.width=1024,a.height=1536,e>0&&(a.loading="lazy"),a.decoding="async",t.append(a),n.append(t),o&&n.append(o),n}function ct(e){e.dataset.visible="true",e.removeAttribute("inert"),e.removeAttribute("aria-hidden"),e.style.setProperty("--o","1"),e.style.setProperty("--lift","0px"),e.style.setProperty("--peel","0deg")}function ve(e){e.classList.add("is-static");const o=e.querySelector(".film-stage"),r=e.querySelector(".film-ui"),n=o??e,t=[];for(let u=0;u<B;u+=1){const l=e.querySelector(`.label[data-beat="${u}"]`);l&&ct(l);const f=st(u,l);r&&r.parentElement===n?n.insertBefore(f,r):n.append(f),t.push(f)}const i=e.querySelector(".marks");if(!i)return;const a=be(i,B);if(a.length===0)return;let s=-1;const c=u=>{if(u!==s){s=u;for(const{button:l,beat:f}of a)f===u?(l.classList.add("is-current"),l.setAttribute("aria-current","step")):(l.classList.remove("is-current"),l.removeAttribute("aria-current"))}};if(i.addEventListener("click",u=>{const l=Te(i,a,u);if(!l)return;const f=t[l.beat];f&&f.scrollIntoView({behavior:"auto",block:"start"})}),c(0),typeof IntersectionObserver=="function"){const u=new Map;t.forEach((x,g)=>u.set(x,g));const l=new Array(t.length).fill(0),f=Array.from({length:21},(x,g)=>g/20),h=new IntersectionObserver(x=>{for(const v of x){const p=u.get(v.target);p!==void 0&&(l[p]=v.isIntersecting?v.intersectionRatio:0)}let g=0,m=-1;for(let v=0;v<l.length;v+=1){const p=l[v]??0;p>m&&(m=p,g=v)}c(g)},{threshold:f});for(const x of t)h.observe(x)}}const Y=document.querySelector("#film"),he=document.querySelector(".film-stage"),ge=document.querySelector(".film-canvas");if(Y)if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&he&&ge){const o=at(Y),n=window.matchMedia("(hover: hover) and (pointer: fine)").matches?tt():null;Ge({stage:he,canvas:ge,progress:o,trail:n})?(je(o,Y),ot(o,Y)):(n&&n.dispose(),ve(Y))}else ve(Y);
