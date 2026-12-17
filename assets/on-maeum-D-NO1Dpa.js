import"./fonts-xqtMfOYU.js";/* empty css              */function Lt(e){const t=new URLSearchParams(e).get("choice");return t==="mother"||t==="father"||t==="team"||t==="onMaeum"?t:"onMaeum"}function Dt(e){let t=e;const n=new Set;return{get:()=>t,set:o=>{if(o!==t){t=o;for(const r of[...n])r(o)}},subscribe:o=>(n.add(o),()=>{n.delete(o)})}}const M={cx:165,cy:170,r:118},P={x:770,y:330,width:160,height:140,radius:22},$={onMaeum:{label:"온 마음",strokes:["M165 52 A118 118 0 0 0 165 288 A118 118 0 0 0 165 52 A118 118 0 0 0 142 55","M165 328 V362","M58 362 H274","M76 404 V450 Q76 470 96 470 H270","M402 138 H504 Q524 138 524 158 V314 Q524 334 504 334 H402 Q382 334 382 314 V158 Q382 138 402 138 H416","M602 72 V440","M602 236 H664","M850 56 A70 70 0 0 0 850 196 A70 70 0 0 0 850 56 A70 70 0 0 0 836 58","M752 262 H948","M792 330 H908 Q930 330 930 352 V448 Q930 470 908 470 H792 Q770 470 770 448 V352 Q770 330 792 330 H806"]},mother:{label:"어머님",strokes:["M165 52 A118 118 0 0 0 165 288 A118 118 0 0 0 165 52 A118 118 0 0 0 142 55","M300 170 H346","M346 42 V432","M470 96 H572 Q592 96 592 116 V250 Q592 270 572 270 H470 Q450 270 450 250 V116 Q450 96 470 96 H484","M626 182 H672","M672 42 V432","M765 62 V196 Q765 216 785 216 H862","M925 42 V292","M792 330 H908 Q930 330 930 352 V448 Q930 470 908 470 H792 Q770 470 770 448 V352 Q770 330 792 330 H806"]},father:{label:"아버님",strokes:["M165 52 A118 118 0 0 0 165 288 A118 118 0 0 0 165 52 A118 118 0 0 0 142 55","M336 42 V432","M336 170 H392","M462 86 V258 Q462 276 480 276 H572 Q590 276 590 258 V86","M462 176 H590","M632 182 H680","M680 42 V432","M765 62 V196 Q765 216 785 216 H862","M925 42 V292","M792 330 H908 Q930 330 930 352 V448 Q930 470 908 470 H792 Q770 470 770 448 V352 Q770 330 792 330 H806"]},team:{label:"우리 팀",strokes:["M165 52 A118 118 0 0 0 165 288 A118 118 0 0 0 165 52 A118 118 0 0 0 142 55","M52 336 H278","M165 336 V462","M396 100 H502 Q522 100 522 120 V182 Q522 202 502 202 H416 Q396 202 396 222 V286 Q396 306 416 306 H530","M606 46 V440","M746 62 H852","M746 138 H846","M746 62 V196 Q746 216 766 216 H858","M925 42 V292","M792 330 H908 Q930 330 930 352 V448 Q930 470 908 470 H792 Q770 470 770 448 V352 Q770 330 792 330 H806"]}},ae={onMaeum:{url:"/hiswill-preview/spikes/assets/hero-cake.jpg",imageWidth:1182,imageHeight:1474,focusX:.5,focusY:.19,span:.5,restSpan:.62,restFocusY:.27,endFocusX:.5,endFocusY:.23},mother:{url:"/hiswill-preview/media/moments/moment-090-1600.webp",imageWidth:1600,imageHeight:1605,focusX:.5,focusY:.34,span:.6,restSpan:.6,restFocusY:.34,endFocusX:.5,endFocusY:.45},father:{url:"/hiswill-preview/media/moments/moment-080-900.webp",imageWidth:900,imageHeight:1005,focusX:.5,focusY:.4,span:.62,restSpan:.62,restFocusY:.4,endFocusX:.5,endFocusY:.46},team:{url:"/hiswill-preview/media/moments/moment-020-1600.webp",imageWidth:1600,imageHeight:1782,focusX:.5,focusY:.3,span:.4,restSpan:.4,restFocusY:.3,endFocusX:.5,endFocusY:.3}},B={url:"/hiswill-preview/spikes/assets/label.jpg",imageWidth:1308,imageHeight:1530,focusX:.385,focusY:.345,span:.39,restSpan:.39,restFocusY:.345,endFocusX:.385,endFocusY:.345},yn=1e3,vn=520,Re=900;function Se(e,t){const n=e>=Re,o=n?Math.min(e*.56,900):e*.94,r=t*(n?.44:.4),s=o/yn;return{s,ox:(e-o)/2,oy:r-.5*vn*s}}function Ot(e,t){const o=(e>=Re?.82:.78)*t,r=ae.onMaeum,s=r.imageWidth/r.imageHeight,i=Math.min(o,e/s),c=i*s;return{x:(e-c)/2,y:t-i,width:c,height:i}}function Ft(e,t){const n=Ot(e,t),o=ae.onMaeum,r=o.span*n.width/(2*M.r),s=n.x+.5*n.width,i=n.y+o.focusY*n.height;return{s:r,ox:s-M.cx*r,oy:i-M.cy*r}}function Nt(e,t){const r=(e>=Re?.34*t:.7*e)/(2*M.r),s=.5*e,i=.4*t;return{s:r,ox:s-M.cx*r,oy:i-M.cy*r}}function bn(e,t){const n=.8*Math.hypot(e,t)/M.r;return{s:n,ox:e/2-M.cx*n,oy:t/2-M.cy*n}}function Pe(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function Ce(e,t,n){const o=e.ox+M.cx*e.s,r=e.oy+M.cy*e.s,s=t.ox+M.cx*t.s,i=t.oy+M.cy*t.s,c=o+(s-o)*n,a=r+(i-r)*n,h=Math.exp(Math.log(e.s)+(Math.log(t.s)-Math.log(e.s))*n);return{s:h,ox:c-M.cx*h,oy:a-M.cy*h}}function _n(e,t,n){const o=()=>Ft(t,n),r=()=>Nt(t,n),s=()=>Se(t,n),i=()=>bn(t,n);if(e<=.08)return o();if(e<.24)return Ce(o(),r(),Pe((e-.08)/.16));if(e<=.38)return r();if(e<.52){const c=Pe((e-.38)/.14),a=Ce(r(),s(),c);return t<Re&&(a.ox-=13*Math.pow(Math.sin(Math.PI*c),1.5)),a}return e<=.7?s():e<.84?Ce(s(),i(),Pe((e-.7)/.14)):i()}const Ht={onMaeum:"한 송이씩 손으로 짜 올리는 버터크림 케이크",mother:"구순 생신, 민트빛 2단 케이크",father:"팔순 생신, 하늘색 2단 케이크",team:"창립 20주년, 붉은 장미 2단 케이크"},_e={onMaeum:{title:"그날의 케이크",small:"주문 제작, 최소 3일 전 예약"},mother:{title:"구순 생신",small:"2단, 민트 바탕에 살구빛 장미"},father:{title:"팔순 생신",small:"2단, 하늘색 바탕에 봄꽃"},team:{title:"창립 20주년 기념행사",small:"2단, 붉은 장미와 금색 문구"}},En=900,Rn=40,Sn=44,wn=12,Tn=32,Mn=12;function An(e){return e==="onMaeum"||e==="mother"||e==="father"||e==="team"}function Pn(e){const{chips:t,chipCaption:n,veil:o,fullCaption:r,fullCaptionTitle:s,fullCaptionSmall:i,choice:c}=e,a=Array.from(t.querySelectorAll('input[type="radio"]')),h=f=>{n.textContent=Ht[f],s.textContent=_e[f].title,i.textContent=_e[f].small;for(const d of a)d.checked=d.value===f};t.addEventListener("change",f=>{const d=f.target;d instanceof HTMLInputElement&&An(d.value)&&c.set(d.value)}),c.subscribe(h),h(c.get());let l=Number.NaN,u=Number.NaN;return{layout:(f,d)=>{const p=f>=En,m=p?Sn:Rn,g=p?Tn:wn,{s:v,oy:b}=Se(f,d),E=b+520*v+g;t.style.top=`${E}px`,n.style.top=`${E+m+Mn}px`},update:(f,d)=>{if(f!==l){l=f;const p=f<.5;t.style.opacity=String(f),t.style.pointerEvents=p?"none":"",t.inert=p,n.style.opacity=String(f)}d!==u&&(u=d,o.style.opacity=String(d),r.style.opacity=String(d),r.style.pointerEvents=d===0?"none":"")}}}function je(e,t,n){const o=e.createShader(t);if(!o)throw new Error("could not create shader");if(e.shaderSource(o,n),e.compileShader(o),!e.getShaderParameter(o,e.COMPILE_STATUS)){const r=e.getShaderInfoLog(o)??"unknown shader error";throw e.deleteShader(o),new Error(`shader compile failed: ${r}`)}return o}function Xt(e,t,n){const o=je(e,e.VERTEX_SHADER,t),r=je(e,e.FRAGMENT_SHADER,n),s=e.createProgram();if(!s)throw e.deleteShader(o),e.deleteShader(r),new Error("could not create program");if(e.attachShader(s,o),e.attachShader(s,r),e.linkProgram(s),e.deleteShader(o),e.deleteShader(r),!e.getProgramParameter(s,e.LINK_STATUS)){const i=e.getProgramInfoLog(s)??"unknown link error";throw e.deleteProgram(s),new Error(`program link failed: ${i}`)}return s}function Ke(e,t){const n=e.createTexture();if(!n)throw new Error("could not create texture");return e.bindTexture(e.TEXTURE_2D,n),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),n}function Cn(e,t){const n=e.createTexture();if(!n)throw new Error("could not create height texture");return e.bindTexture(e.TEXTURE_2D,n),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),n}function Bt(e){const t=e.createVertexArray();if(!t)throw new Error("could not create vertex array");const n=e.createBuffer();if(!n)throw new Error("could not create buffer");return e.bindVertexArray(t),e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),t}const kn=`#version 300 es
layout(location = 0) in vec2 a_pos;

void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`,In=`#version 300 es
precision highp float;

uniform sampler2D u_height;
uniform float u_s;
uniform vec2 u_o;
uniform vec2 u_cssSize;
uniform vec2 u_cssToDevice;

out vec4 outColor;

const vec2 BOX = vec2(1000.0, 520.0);
const float NORMAL_STRENGTH = 26.0;
const float STROKE_WIDTH = 34.0;
const float GRAIN_CELL_DEVICE_PX = 1.5;
const float DIMPLE_CELL_CSS_PX = 1.8;
const float SPECK_CELL_CSS_PX = 1.2;

float heightAt(vec2 uv) {
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    return 0.0;
  }
  return texture(u_height, uv).r;
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p) {
  vec2 cell = floor(p);
  vec2 local = fract(p);
  vec2 blend = local * local * (3.0 - 2.0 * local);
  float a = hash12(cell);
  float b = hash12(cell + vec2(1.0, 0.0));
  float c = hash12(cell + vec2(0.0, 1.0));
  float d = hash12(cell + vec2(1.0, 1.0));
  return mix(mix(a, b, blend.x), mix(c, d, blend.x), blend.y);
}

// Averaging four half-texel bilinear taps removes the kink that plain bilinear filtering puts at
// every raster texel, so the smoothed slope stays continuous between texels.
float heightSoft(vec2 uv) {
  vec2 t = 0.5 / vec2(textureSize(u_height, 0));
  return 0.25 * (
    heightAt(uv + vec2(-t.x, -t.y)) +
    heightAt(uv + vec2(t.x, -t.y)) +
    heightAt(uv + vec2(-t.x, t.y)) +
    heightAt(uv + vec2(t.x, t.y))
  );
}

float hs(vec2 uv, float spacing) {
  vec2 d = spacing / vec2(textureSize(u_height, 0));
  float h00 = heightSoft(uv + vec2(-d.x, -d.y));
  float h10 = heightSoft(uv + vec2(0.0, -d.y));
  float h20 = heightSoft(uv + vec2(d.x, -d.y));
  float h01 = heightSoft(uv + vec2(-d.x, 0.0));
  float h11 = heightSoft(uv);
  float h21 = heightSoft(uv + vec2(d.x, 0.0));
  float h02 = heightSoft(uv + vec2(-d.x, d.y));
  float h12 = heightSoft(uv + vec2(0.0, d.y));
  float h22 = heightSoft(uv + vec2(d.x, d.y));
  return (h00 + 2.0 * h10 + h20 + 2.0 * h01 + 4.0 * h11 + 2.0 * h21 + h02 + 2.0 * h12 + h22) / 16.0;
}

void main() {
  vec2 css = vec2(
    gl_FragCoord.x / u_cssToDevice.x,
    u_cssSize.y - gl_FragCoord.y / u_cssToDevice.y
  );
  vec2 units = (css - u_o) / u_s;
  if (units.x < -24.0 || units.x > BOX.x + 24.0 || units.y < -24.0 || units.y > BOX.y + 24.0) {
    outColor = vec4(0.0);
    return;
  }
  vec2 uv = units / BOX;
  vec2 texel = 1.0 / vec2(textureSize(u_height, 0));
  float strokePx = STROKE_WIDTH * u_s;
  float z = smoothstep(30.0, 100.0, strokePx);

  // 3x3 sub-pixel taps keep the thresholded edge soft at any zoom.
  vec2 uvPerDevicePixel = 1.0 / (u_s * u_cssToDevice * BOX);
  float coverage = 0.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 offset = vec2(float(i), float(j)) * uvPerDevicePixel * 0.3333333;
      coverage += smoothstep(0.10, 0.22, heightAt(uv + offset));
    }
  }
  coverage /= 9.0;

  // Shadow falls down-right: sample the height up-left of the pixel, blurred on a 10-unit disc.
  vec2 shadowCenter = uv - vec2(5.0, 8.0) / BOX;
  float shadowCoverage = 0.0;
  for (int k = 0; k < 16; k++) {
    float radius = 10.0 * sqrt((float(k) + 0.5) / 16.0);
    float angle = float(k) * 2.39996323;
    vec2 offset = vec2(cos(angle), sin(angle)) * radius;
    shadowCoverage += smoothstep(0.03, 0.12, heightAt(shadowCenter + offset / BOX));
  }
  shadowCoverage /= 16.0;

  if (coverage <= 0.0 && shadowCoverage <= 0.0) {
    outColor = vec4(0.0);
    return;
  }
  if (coverage <= 0.0) {
    vec3 shadowOnly = vec3(124.0, 100.0, 164.0) / 255.0;
    outColor = vec4(shadowOnly * 0.20 * shadowCoverage, 0.20 * shadowCoverage);
    return;
  }

  float dhdx;
  float dhdy;
  float smoothed;
  if (textureSize(u_height, 0).x > 2000) {
    if (z <= 0.0) {
      float hL = hs(uv - vec2(texel.x, 0.0), 2.0);
      float hR = hs(uv + vec2(texel.x, 0.0), 2.0);
      float hU = hs(uv - vec2(0.0, texel.y), 2.0);
      float hD = hs(uv + vec2(0.0, texel.y), 2.0);
      dhdx = (hR - hL) / (2.0 * texel.x * BOX.x);
      dhdy = (hD - hU) / (2.0 * texel.y * BOX.y);
      smoothed = (hL + hR + hU + hD) * 0.25;
    } else {
      // Wider separable blur and gradient at zoom: the fine height steps merge into one slope.
      vec2 stepZ = texel * 3.0;
      float hL = hs(uv - vec2(stepZ.x, 0.0), 4.0);
      float hR = hs(uv + vec2(stepZ.x, 0.0), 4.0);
      float hU = hs(uv - vec2(0.0, stepZ.y), 4.0);
      float hD = hs(uv + vec2(0.0, stepZ.y), 4.0);
      dhdx = (hR - hL) / (2.0 * stepZ.x * BOX.x);
      dhdy = (hD - hU) / (2.0 * stepZ.y * BOX.y);
      smoothed = (hL + hR + hU + hD) * 0.25;
    }
  } else {
    // Gradient of the twice-smoothed height field: 3x3 average at 2-texel spacing, central
    // differences at +/- 3 texels. The footprint spans the 12 height steps into one slope.
    vec2 step3 = texel * 3.0;
    float hL = hs(uv - vec2(step3.x, 0.0), 2.0);
    float hR = hs(uv + vec2(step3.x, 0.0), 2.0);
    float hU = hs(uv - vec2(0.0, step3.y), 2.0);
    float hD = hs(uv + vec2(0.0, step3.y), 2.0);
    dhdx = (hR - hL) / (2.0 * step3.x * BOX.x);
    dhdy = (hD - hU) / (2.0 * step3.y * BOX.y);
    smoothed = (hL + hR + hU + hD) * 0.25;
  }

  // Low-frequency handmade unevenness in the shading only. Max extra tilt is atan(0.5 * 0.05)
  // = 1.43 degrees, well inside the 4-degree budget.
  float noiseX = valueNoise(units * 0.045 + vec2(0.83, 0.99));
  float noiseY = valueNoise(units * 0.045 + vec2(4.33, 2.39));
  float normalStrength = NORMAL_STRENGTH * mix(1.0, 1.35, z);
  float gx = -dhdx * normalStrength + (noiseX - 0.5) * 0.05;
  float gy = -dhdy * normalStrength + (noiseY - 0.5) * 0.05;
  vec3 normal = normalize(vec3(gx, gy, 1.0));
  vec3 light = normalize(vec3(-0.45, -0.65, 0.61));
  vec3 halfVector = normalize(light + vec3(0.0, 0.0, 1.0));

  vec3 base = vec3(0.725490, 0.639216, 0.850980);
  float depth = clamp(smoothed, 0.0, 1.0);
  vec3 albedo = mix(
    base,
    base * vec3(0.80, 0.70, 0.90),
    (1.0 - smoothstep(0.1, 0.8, depth)) * mix(0.6, 0.85, z)
  );

  float ndl = clamp(dot(normal, light), 0.0, 1.0);
  float ndh = clamp(dot(normal, halfVector), 0.0, 1.0);
  vec3 color = albedo * (0.66 + 0.42 * ndl);
  color += vec3(0.16, 0.08, 0.06) * pow(1.0 - ndl, 3.0) * 0.14;
  float highlightMod = 0.85 + 0.3 * valueNoise(units * 0.06 + vec2(0.83, 10.79));
  color += vec3(1.0, 0.97, 0.91) *
    (pow(ndh, 18.0) * mix(0.08, 0.16, z) + pow(ndh, 6.0) * 0.03) * highlightMod;

  // Air-bubble grain, sparse dimples and fine sugar speckles. At zoom the surface features
  // settle onto the screen pixel grid instead of magnifying with the camera.
  float zoomFade = smoothstep(0.0, 0.05, z);
  float grainBlend = smoothstep(0.0, 0.06, z);
  vec2 grainCoord = mix(units * 3.0, gl_FragCoord.xy / GRAIN_CELL_DEVICE_PX, grainBlend);
  float grain = valueNoise(grainCoord + vec2(0.87, 498.46)) - 0.5;
  color *= 1.0 + grain * 0.10 * mix(1.0, 0.35, z) * mix(1.0, 0.10, zoomFade);
  vec2 dimpleCoord = mix(units * 1.15, css / DIMPLE_CELL_CSS_PX, z);
  float dimple = smoothstep(0.80, 0.95, valueNoise(dimpleCoord + vec2(37.2, 11.7)));
  color *= 1.0 - 0.04 * mix(1.0, 0.40, z) * mix(1.0, 0.10, zoomFade) * dimple;
  vec2 speckCoord = mix(units / 1.2, css / SPECK_CELL_CSS_PX, z);
  vec2 speckCell = floor(speckCoord);
  float speck = hash12(speckCell + vec2(91.7, 23.4));
  float darkSpeck = step(speck, 0.04);
  float lightSpeck = step(0.04, speck) * step(speck, 0.07);
  float speckStrength = mix(1.0, 0.25, z) * mix(1.0, 0.10, zoomFade);
  color *= 1.0 - 0.06 * speckStrength * darkSpeck + 0.04 * speckStrength * lightSpeck;
  vec3 lettering = clamp(color, 0.0, 1.0);

  float shadowAlpha = 0.20 * shadowCoverage;
  vec3 shadowColor = vec3(124.0, 100.0, 164.0) / 255.0;

  vec3 premultiplied = lettering * coverage + shadowColor * shadowAlpha * (1.0 - coverage);
  float alpha = coverage + shadowAlpha * (1.0 - coverage);
  outColor = vec4(premultiplied, alpha);
}
`,Ln=4*Math.PI/180;function Dn(e,t,n){return Math.min(n,Math.max(t,e))}function Ze(e,t,n,o){const r=e*n+t*o,s=Math.hypot(e,t)*Math.hypot(n,o);if(!(s>0))return 0;const i=Math.acos(Dn(r/s,-1,1));return e*o-t*n<0?-i:i}function On(e,t,n,o,r,s,i,c){if(t.x===c.x&&t.y===c.y)return;let a=Math.abs(n),h=Math.abs(o);if(a===0||h===0){const O=c.x-t.x,U=c.y-t.y,ee=Math.hypot(O,U),Y=Math.max(1,Math.ceil(ee/6));for(let te=1;te<=Y;te++)e.push({x:t.x+O*te/Y,y:t.y+U*te/Y});return}const l=r*Math.PI/180,u=Math.cos(l),f=Math.sin(l),d=(t.x-c.x)/2,p=(t.y-c.y)/2,m=u*d+f*p,g=-f*d+u*p,v=m*m/(a*a)+g*g/(h*h);if(v>1){const O=Math.sqrt(v);a*=O,h*=O}const b=a*a,E=h*h,x=m*m,R=g*g,_=b*E-b*R-E*x,A=b*R+E*x,C=s!==i?1:-1,k=A>0?C*Math.sqrt(Math.max(0,_/A)):0,y=k*(a*g/h),w=k*(-(h*m)/a),I=u*y-f*w+(t.x+c.x)/2,H=f*y+u*w+(t.y+c.y)/2,T=(m-y)/a,X=(g-w)/h,fe=(-m-y)/a,de=(-g-w)/h,pe=Ze(1,0,T,X);let W=Ze(T,X,fe,de);const le=Math.PI*2;!i&&W>0&&(W-=le),i&&W<0&&(W+=le);const se=Math.max(1,Math.ceil(Math.abs(W)/Ln));for(let O=1;O<=se;O++){if(O===se){e.push({x:c.x,y:c.y});break}const U=pe+W*O/se,ee=Math.cos(U),Y=Math.sin(U);e.push({x:I+u*a*ee-f*h*Y,y:H+f*a*ee+u*h*Y})}}const Fn=6,Je=4*Math.PI/180,Nn=new Set(["M","H","V","L","Q","A"]),Hn=/^[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/,ke=new Map;function K(e){for(;e.index<e.d.length;){const t=e.d.charAt(e.index);if(t===" "||t==="	"||t===`
`||t==="\r"||t===",")e.index++;else break}}function ie(e){return e==="+"||e==="-"||e==="."||e>="0"&&e<="9"}function L(e){K(e);const t=Hn.exec(e.d.slice(e.index));if(!t)throw new Error(`Expected a number at offset ${e.index} in path "${e.d}"`);return e.index+=t[0].length,Number(t[0])}function qt(e,t,n){return Math.min(n,Math.max(t,e))}function ge(e,t,n){const o=n.x-t.x,r=n.y-t.y,s=Math.hypot(o,r);if(s<=1e-9)return;const i=Math.max(1,Math.ceil(s/Fn));for(let c=1;c<=i;c++)c===i?e.push({x:n.x,y:n.y}):e.push({x:t.x+o*c/i,y:t.y+r*c/i})}function Oe(e,t,n,o){const r=1-o;return{x:r*r*e.x+2*r*o*t.x+o*o*n.x,y:r*r*e.y+2*r*o*t.y+o*o*n.y}}function Xn(e,t,n,o){let r=Oe(e,t,n,0),s=0,i=0,c=!1,a=0;for(let h=1;h<=o;h++){const l=Oe(e,t,n,h/o),u=l.x-r.x,f=l.y-r.y,d=Math.hypot(u,f);if(d>1e-9&&c){const p=Math.hypot(s,i);if(p>1e-9){const m=qt((s*u+i*f)/(p*d),-1,1);a=Math.max(a,Math.acos(m))}}d>1e-9&&(s=u,i=f,c=!0),r=l}return a}function Bn(e,t,n,o){const r=n.x-t.x,s=n.y-t.y,i=o.x-n.x,c=o.y-n.y,a=Math.hypot(r,s),h=Math.hypot(i,c);let l=0;if(a>1e-9&&h>1e-9){const f=qt((r*i+s*c)/(a*h),-1,1);l=Math.acos(f)}let u=Math.max(1,Math.ceil(l/Je));for(let f=0;f<8&&!(Xn(t,n,o,u)<=Je+1e-9);f++)u=Math.max(u+1,Math.ceil(u*1.25));for(let f=1;f<=u;f++)e.push(f===u?{x:o.x,y:o.y}:Oe(t,n,o,f/u))}function qn(e){const t={d:e,index:0},n=[];let o={x:0,y:0},r=!1;for(;K(t),!(t.index>=e.length);){const s=e.charAt(t.index);if(!Nn.has(s))throw new Error(`Unsupported SVG path command "${s}" in path "${e}"`);if(t.index++,s==="M"){if(r)throw new Error(`Multiple subpaths (repeated M) are not supported in path "${e}"`);const i=L(t),c=L(t);for(o={x:i,y:c},n.push({x:i,y:c}),r=!0;K(t),!!ie(e.charAt(t.index));){const a={x:L(t),y:L(t)};ge(n,o,a),o=a}continue}if(!r)throw new Error(`Path "${e}" must start with M`);if(s==="H"){for(;;){const i={x:L(t),y:o.y};if(ge(n,o,i),o=i,K(t),!ie(e.charAt(t.index)))break}continue}if(s==="V"){for(;;){const i={x:o.x,y:L(t)};if(ge(n,o,i),o=i,K(t),!ie(e.charAt(t.index)))break}continue}if(s==="L"){for(;;){const i={x:L(t),y:L(t)};if(ge(n,o,i),o=i,K(t),!ie(e.charAt(t.index)))break}continue}if(s==="Q"){for(;;){const i={x:L(t),y:L(t)},c={x:L(t),y:L(t)};if(Bn(n,o,i,c),o=c,K(t),!ie(e.charAt(t.index)))break}continue}for(;;){const i=L(t),c=L(t),a=L(t),h=L(t),l=L(t);if(h!==0&&h!==1||l!==0&&l!==1)throw new Error(`Invalid arc flag in path "${e}"`);const u={x:L(t),y:L(t)};if(On(n,o,i,c,a,h===1,l===1,u),o=u,K(t),!ie(e.charAt(t.index)))break}}return n}function Ut(e){const t=ke.get(e);if(t)return t;const n=qn(e),o=[];let r=0;if(!n[0]){const c={points:[],arcs:[],length:0};return ke.set(e,c),c}o.push(0);for(let c=1;c<n.length;c++){const a=n[c],h=n[c-1];a&&h&&(r+=Math.hypot(a.x-h.x,a.y-h.y)),o.push(r)}const i={points:n,arcs:o,length:r};return ke.set(e,i),i}function et(e,t,n){const o=Math.PI*2,r=Math.floor(e/o),s=e-r*o;return 2/n*Math.atan((Math.tan(s/2)+t)/n)+(s>Math.PI?o/n:0)+r*o/n}function tt(e,t,n){const o=Math.sqrt(1-t*t),r=et(2*Math.PI*n,t,o);return(et(2*Math.PI*(e+n),t,o)-r)/(2*Math.PI)*o}const Fe=34,nt=.5,Un=3,ot=Fe*.45,zn=.07,rt=.35,Wn=.08,Yn=.04,Gn=2,Vn=1,st=.09,it=22,$n=3,zt=.04,Qn=.96;function jn(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function ve(e,t,n){const o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)}function Kn(e,t,n,o,r,s){const i=r-n,c=s-o,a=i*i+c*c,h=a>0?Math.min(1,Math.max(0,((e-n)*i+(t-o)*c)/a)):0,l=n+i*h,u=o+c*h;return(e-l)*(e-l)+(t-u)*(t-u)}function Zn(e,t,n){const o=n.points;if(o.length===0)return Number.POSITIVE_INFINITY;if(o.length===1){const s=o[0];return s?Math.hypot(e-s.x,t-s.y):Number.POSITIVE_INFINITY}let r=Number.POSITIVE_INFINITY;for(let s=0;s+1<o.length;s++){const i=o[s],c=o[s+1];if(!i||!c)continue;const a=Kn(e,t,i.x,i.y,c.x,c.y);a<r&&(r=a)}return Math.sqrt(r)}function Wt(e){const t=e.length,n=e.points[0];if(!(t>0)||!n)return null;const o=t*.5;for(let r=1;r<e.points.length;r++){const s=e.points[r],i=e.arcs[r];if(!(!s||i===void 0||i<o)&&Math.hypot(s.x-n.x,s.y-n.y)<=$n)return i}return null}function Jn(e){const t=e.map(o=>Ut(o.d)),n=t.map(o=>Wt(o)!==null);return e.map((o,r)=>{if(n[r])return!1;const i=t[r]?.points,c=i?.[0],a=i?.[i.length-1];if(!c||!a)return!1;if(Math.hypot(a.x-c.x,a.y-c.y)<it)return!0;for(let h=0;h<t.length;h++){if(h===r)continue;const l=t[h];if(l&&Zn(a.x,a.y,l)<it)return!0}return!1})}function ct(e,t){const{points:n,arcs:o,length:r}=e,s=n[0]??{x:0,y:0};if(n.length<2||r<=0)return{x:s.x,y:s.y};if(t<=0)return{x:s.x,y:s.y};const i=n.length-1;if(t>=r){const p=n[i]??s;return{x:p.x,y:p.y}}let c=0,a=i;for(;c+1<a;){const p=c+a>>1,m=o[p];m!==void 0&&m<=t?c=p:a=p}const h=o[c]??0,l=o[a]??r,u=n[c]??s,f=n[a]??u,d=l>h?(t-h)/(l-h):0;return{x:u.x+(f.x-u.x)*d,y:u.y+(f.y-u.y)*d}}function at(e,t){const n=.5+.5*Math.sin(2*Math.PI*(e+t));return zn*(.5+.9*n)}function lt(e,t,n,o,r){return .6*Math.sin(2*Math.PI*(e*o+t))+.4*Math.sin(2*Math.PI*(e*r+n))}function eo(e,t){const n=e.closed?e.loopLength:e.length,o=n>0?t/n:0;return e.ridgeAmp*Math.sin(2*Math.PI*(o+e.ridgePhase))}function He(e,t){if(e.closed){const u=e.loopLength>0?t/e.loopLength:0,f=lt(u,e.phase1,e.phase2,2,3),d=Math.max(1,Math.round(e.loopLength/ot)),p=rt*Math.sin(2*Math.PI*(u*2+e.phase1)),m=d*tt(u,e.pitchAmp,e.pitchPhase),g=Math.sin(2*Math.PI*(m+e.beadPhase+p)),v=at(u*3,e.phase2);return Fe*(1+st*f)*(1+v*g)}const n=e.length>0?t/e.length:0,o=lt(n,e.phase1,e.phase2,1.7,3.1),r=rt*Math.sin(2*Math.PI*(n*2.3+e.phase1)),i=e.length/ot*tt(n,e.pitchAmp,e.pitchPhase),c=Math.sin(2*Math.PI*(i+e.beadPhase+r)),a=at(n*2.4,e.phase2),h=1.12-.12*ve(.03,.07,n),l=e.junctionEnd?1+.06*ve(.92,1,n):1-.6*ve(.94,1,n);return Fe*h*l*(1+st*o)*(1+a*c)}function Yt(e){return Math.round(e/nt)*nt}function Gt(e,t){const n=Math.min(1,Math.max(0,t));if(!(n>0))return 0;const o=e.length*n;if(!e.closed)return o;const r=ve(Qn,1,n)*zt*e.length;return o+r}function ut(e,t,n){if(!t.closed||n<=t.loopLength)return ct(e,n);const o=(n-t.loopLength)%t.loopLength;return ct(e,o>=0?o:o+t.loopLength)}function to(e,t,n){const o=Ut(e),r=o.length,s=Wt(o),i=jn(t),c=i(),a=i(),h=i(),l=i(),u=Wn+Yn*i(),f=i(),d=Gn+Vn*i(),p=s!==null,m={closed:p,junctionEnd:p?!1:n,phase1:c,phase2:a,beadPhase:h,pitchPhase:l,pitchAmp:u,ridgePhase:f,ridgeAmp:d,length:r,loopLength:s??r};if(!(r>0)||o.points.length<2)return{profile:m,segments:[]};const g=p?r*(1+zt):r,v=Math.max(1,Math.ceil(g/Un)),b=[];let E=ut(o,m,0),x=0;for(let R=1;R<=v;R++){const _=g*R/v,A=ut(o,m,_),C=(x+_)/2,k=Yt(He(m,C));b.push({x0:E.x,y0:E.y,x1:A.x,y1:A.y,startArc:x,endArc:_,width:k}),E=A,x=_}return{profile:m,segments:b}}const ht=8;function no(e,t){const n=[];for(let o=0;o<e.length;o++){const r=e[o],s=t[o];if(!r||s===void 0)continue;const i=Gt(r.profile,s);if(!(i>0))continue;const c=[],a=[],h=[],l=[];let u=!1;for(const f of r.segments){if(f.startArc>=i-1e-9)break;const d=f.endArc-f.startArc,p=d>0?Math.min(1,(i-f.startArc)/d):1,m=f.x0+(f.x1-f.x0)*p,g=f.y0+(f.y1-f.y0)*p;if(u||(c.push(f.x0),a.push(f.y0),h.push(f.startArc),u=!0),c.push(m),a.push(g),h.push(f.startArc+d*p),l.push(f.width),p<1)break}c.length>=2&&l.length===c.length-1&&n.push({xs:c,ys:a,arcs:h,segmentWidths:l,profile:r.profile})}return n}function oo(e,t){return no(e,t).map(n=>{const o=n.xs.length,r=Float64Array.from(n.xs),s=Float64Array.from(n.ys),i=Float64Array.from(n.arcs),c=new Float64Array(o),a=new Float64Array(o),h=new Float64Array(o);for(let l=0;l<o;l++){const u=r[l]??0,f=s[l]??0;let d,p;if(l===0)d=(r[1]??u)-u,p=(s[1]??f)-f;else if(l===o-1)d=u-(r[l-1]??u),p=f-(s[l-1]??f);else{const g=u-(r[l-1]??u),v=f-(s[l-1]??f),b=(r[l+1]??u)-u,E=(s[l+1]??f)-f,x=Math.hypot(g,v)||1,R=Math.hypot(b,E)||1;d=g/x+b/R,p=v/x+E/R}const m=Math.hypot(d,p)||1;c[l]=-p/m,a[l]=d/m,h[l]=He(n.profile,i[l]??0)*.5}return{profile:n.profile,xs:r,ys:s,arcs:i,normalsX:c,normalsY:a,radii:h,leftX:new Float64Array(o),leftY:new Float64Array(o),rightX:new Float64Array(o),rightY:new Float64Array(o)}})}function ro(e,t,n){const o=oo(n.geometry,n.progress);e.globalCompositeOperation="source-over",e.setTransform(1,0,0,1,0,0),e.fillStyle="#000000",e.fillRect(0,0,e.canvas.width,e.canvas.height),e.globalCompositeOperation="lighten",e.setTransform(t,0,0,t,0,0);for(let r=0;r<n.passes;r++){const s=Math.sqrt(1-(r/n.passes)**2),i=Math.round(255*(r+1)/n.passes);e.fillStyle=`rgb(${i},${i},${i})`;const c=new Path2D;for(const a of o)io(c,a,s);e.fill(c)}e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over"}function so(e,t){const{xs:n,ys:o,normalsX:r,normalsY:s,radii:i}=e,{leftX:c,leftY:a,rightX:h,rightY:l}=e;for(let u=0;u<n.length;u++){const f=n[u]??0,d=o[u]??0,p=r[u]??0,m=s[u]??0,g=(i[u]??0)*t;c[u]=f+p*g,a[u]=d+m*g,h[u]=f-p*g,l[u]=d-m*g}}function ft(e,t,n,o,r){const s=t.xs[o]??0,i=t.ys[o]??0,c=t.normalsX[o]??0,a=t.normalsY[o]??0,h=a,l=-c,u=(t.radii[o]??0)*n;for(let f=1;f<=ht;f++){const d=Math.PI*f/ht,p=r*Math.cos(d)*u,m=r*Math.sin(d)*u;e.lineTo(s+p*c+m*h,i+p*a+m*l)}}function io(e,t,n){const o=t.xs.length;if(o<2)return;so(t,n);const{leftX:r,leftY:s,rightX:i,rightY:c}=t;e.moveTo(r[0]??0,s[0]??0);for(let a=1;a<o;a++)e.lineTo(r[a]??0,s[a]??0);ft(e,t,n,o-1,1);for(let a=o-2;a>=0;a--)e.lineTo(i[a]??0,c[a]??0);ft(e,t,n,0,-1),e.closePath()}const dt=1e3,co=520,Ie=12,ao=64,lo=8,pt=3e3,uo=32;function ho(e,t){if(!e||e.length!==t.length)return!1;for(let n=0;n<t.length;n++){const o=e[n],r=t[n];if(!o||!r||o.d!==r.d||!Object.is(o.t,r.t)||o.seed!==r.seed)return!1}return!0}function fo(e){let t="";for(const n of e)t+=`${n.d}${n.seed}`;return t}function po(e){const t=Jn(e);return e.map((n,o)=>to(n.d,n.seed,t[o]??!1))}function Le(e,t,n,o,r,s){let i=e.get(t);i||(i=new Path2D,e.set(t,i)),i.moveTo(n,o),i.lineTo(r,s)}function Vt(e,t,n,o,r,s,i,c,a){if(Le(e,n,o,r,s,i),!t)return;const h=s-o,l=i-r,u=Math.hypot(h,l);if(!(u>1e-9)){Le(t,n,o,r,s,i);return}const f=eo(a.profile,c)/u,d=-l*f,p=h*f;Le(t,n,o+d,r+p,s+d,i+p)}function mo(e,t,n,o){Vt(e,t,n.width,n.x0,n.y0,n.x1,n.y1,(n.startArc+n.endArc)/2,o)}function go(e,t,n,o,r){const s=n.endArc-n.startArc;if(!(s>0)||o<=n.startArc+1e-9)return;const i=Math.min(1,(o-n.startArc)/s),c=n.x0+(n.x1-n.x0)*i,a=n.y0+(n.y1-n.y0)*i,h=(n.startArc+o)/2,l=Yt(He(r.profile,h));Vt(e,t,l,n.x0,n.y0,c,a,h,r)}function xo(e){const t=document.createElement("canvas"),n=t.getContext("2d",{alpha:!1});if(!n)throw new Error("2D context unavailable for the piping raster");let o=1,r=null,s=!1;const i=new Map,c=l=>{const u=Math.max(1,Math.round(l));t.width=u,t.height=Math.round(u*co/dt),o=u/dt,r=null};c(e);const a=l=>{const u=fo(l),f=i.get(u);if(f)return f;const d=po(l);return i.size>=uo&&i.clear(),i.set(u,d),d};return{canvas:t,draw:(l,u)=>{const f=u&&t.width>=pt;if(ho(r,l)&&s===f)return!1;r=l.map(g=>({d:g.d,t:g.t,seed:g.seed})),s=f;const d=a(l);if(f)return ro(n,o,{geometry:d,progress:l.map(g=>g.t),passes:ao}),!0;const p=new Map,m=t.width>=pt?new Map:null;for(let g=0;g<l.length;g++){const v=l[g],b=d[g];if(!v||!b)continue;const E=Gt(b.profile,v.t);if(E>0)for(const x of b.segments){if(x.endArc<=E+1e-9){mo(p,m,x,b);continue}x.startArc<E-1e-9&&go(p,m,x,E,b);break}}n.globalCompositeOperation="source-over",n.setTransform(1,0,0,1,0,0),n.fillStyle="#000000",n.fillRect(0,0,t.width,t.height),n.globalCompositeOperation="lighten",n.setTransform(o,0,0,o,0,0),n.lineCap="round",n.lineJoin="round";for(let g=0;g<Ie;g++){const v=Math.sqrt(1-(g/Ie)**2),b=Math.round(255*(g+1)/Ie);n.strokeStyle=`rgb(${b},${b},${b})`;const E=m&&g>=lo?m:p;for(const[x,R]of E)n.lineWidth=x*v,n.stroke(R)}return n.setTransform(1,0,0,1,0,0),n.globalCompositeOperation="source-over",!0},resize:c}}const yo=1e3,ue=1600,mt=3200,vo=1600,bo=1500;function Xe(e){const t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,preserveDrawingBuffer:!0});if(!t)return{setStrokes:()=>{},setPlacement:()=>{},resize:()=>{},render:()=>{}};const n=xo(ue),o=Xt(t,kn,In),r=Bt(t),s=t.getUniformLocation(o,"u_height"),i=t.getUniformLocation(o,"u_s"),c=t.getUniformLocation(o,"u_o"),a=t.getUniformLocation(o,"u_cssSize"),h=t.getUniformLocation(o,"u_cssToDevice");let l=null,u=0,f=ue,d=[],p={s:1,ox:0,oy:0},m=0,g=0,v=1,b=1;const E=window.matchMedia("(pointer: coarse)").matches?1.5:2,x=()=>{const y=e.clientWidth,w=e.clientHeight;if(y<=0||w<=0)return;const I=Math.min(window.devicePixelRatio||1,E),H=Math.max(1,Math.round(y*I)),T=Math.max(1,Math.round(w*I));(e.width!==H||e.height!==T)&&(e.width=H,e.height=T),m=y,g=w,v=e.width/y,b=e.height/w},R=()=>{if(!l){l=Cn(t,n.canvas),u=n.canvas.width;return}t.bindTexture(t.TEXTURE_2D,l),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),u!==n.canvas.width?(t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,n.canvas),u=n.canvas.width):t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,n.canvas)},_=()=>{const y=p.s*yo*v;return f===ue?y>vo?mt:ue:y<bo?ue:mt},A=y=>{d=y,e.dataset.strokes=String(y.length)},C=y=>{p={s:y.s,ox:y.ox,oy:y.oy}},k=()=>{if(m<=0||g<=0)return;const y=performance.now(),w=_();let I=!1;w!==f&&(n.resize(w),f=w,I=!0);const H=p.s*34>30;n.draw(d,H)&&(R(),I=!0),I&&(e.dataset.rasterMs=(performance.now()-y).toFixed(1),e.dataset.rasterWidth=String(f)),t.viewport(0,0,e.width,e.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),l&&(t.useProgram(o),t.bindVertexArray(r),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,l),t.uniform1i(s,0),t.uniform1f(i,p.s),t.uniform2f(c,p.ox,p.oy),t.uniform2f(a,m,g),t.uniform2f(h,v,b),t.drawArrays(t.TRIANGLES,0,3),t.bindVertexArray(null))};return x(),{setStrokes:A,setPlacement:C,resize:x,render:k}}const _o=`#version 300 es
layout(location = 0) in vec2 a_pos;

void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`,Eo=`#version 300 es
precision highp float;

uniform sampler2D u_ringPhoto;
uniform sampler2D u_ringBlur;
uniform sampler2D u_labelPhoto;
uniform sampler2D u_labelBlur;
uniform vec2 u_cssSize;
uniform vec2 u_cssToDevice;
uniform vec2 u_ringCenter;
uniform float u_ringRadius;
uniform vec2 u_squareCenter;
uniform vec2 u_squareHalf;
uniform float u_squareRadius;
uniform vec4 u_ringRect;
uniform vec4 u_backdropRect;
uniform vec4 u_labelRect;
uniform float u_paper;
uniform float u_whiten;
uniform float u_ringFeather;
uniform float u_squareOpen;
uniform float u_frost;

out vec4 outColor;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p) {
  vec2 cell = floor(p);
  vec2 local = fract(p);
  vec2 blend = local * local * (3.0 - 2.0 * local);
  float a = hash12(cell);
  float b = hash12(cell + vec2(1.0, 0.0));
  float c = hash12(cell + vec2(0.0, 1.0));
  float d = hash12(cell + vec2(1.0, 1.0));
  return mix(mix(a, b, blend.x), mix(c, d, blend.x), blend.y);
}

vec3 blurred(sampler2D tex, vec2 uv) {
  return pow(texture(tex, uv).rgb, vec3(1.0 / 2.2));
}

vec3 veiled(vec3 colour) {
  vec3 weights = vec3(0.299, 0.587, 0.114);
  float grey = dot(colour, weights);
  vec3 boosted = mix(vec3(grey), colour, 1.25);
  float redCeil = max(boosted.g, boosted.b) + 0.28;
  if (boosted.r > redCeil) {
    float before = dot(boosted, weights);
    boosted.r = redCeil;
    float after = dot(boosted, weights);
    boosted += vec3(before - after);
  }
  return clamp(boosted, 0.0, 1.0);
}

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

// Catmull-Rom bicubic filter built from 9 bilinear taps, all at the same mip level.
vec3 sampleCatmullRom(sampler2D tex, vec2 uv) {
  vec2 texSize = vec2(textureSize(tex, 0));
  vec2 invSize = 1.0 / texSize;
  vec2 scaled = uv * texSize;
  vec2 dx = dFdx(scaled);
  vec2 dy = dFdy(scaled);
  float rho = max(length(dx), length(dy));
  float lod = max(0.0, log2(max(rho, 1e-5)));
  vec2 center = floor(scaled - 0.5) + 0.5;
  vec2 f = scaled - center;
  vec2 f2 = f * f;
  vec2 f3 = f2 * f;
  vec2 w0 = -0.5 * f3 + f2 - 0.5 * f;
  vec2 w1 = 1.5 * f3 - 2.5 * f2 + 1.0;
  vec2 w2 = -1.5 * f3 + 2.0 * f2 + 0.5 * f;
  vec2 w3 = 0.5 * f3 - 0.5 * f2;
  vec2 w12 = w1 + w2;
  vec2 tc0 = (center - 1.0) * invSize;
  vec2 tc12 = (center + w2 / w12) * invSize;
  vec2 tc3 = (center + 2.0) * invSize;
  vec3 acc = vec3(0.0);
  acc += textureLod(tex, vec2(tc12.x, tc0.y), lod).rgb * (w12.x * w0.y);
  acc += textureLod(tex, vec2(tc0.x, tc12.y), lod).rgb * (w0.x * w12.y);
  acc += textureLod(tex, vec2(tc12.x, tc12.y), lod).rgb * (w12.x * w12.y);
  acc += textureLod(tex, vec2(tc3.x, tc12.y), lod).rgb * (w3.x * w12.y);
  acc += textureLod(tex, vec2(tc12.x, tc3.y), lod).rgb * (w12.x * w3.y);
  acc += textureLod(tex, vec2(tc0.x, tc0.y), lod).rgb * (w0.x * w0.y);
  acc += textureLod(tex, vec2(tc3.x, tc0.y), lod).rgb * (w3.x * w0.y);
  acc += textureLod(tex, vec2(tc0.x, tc3.y), lod).rgb * (w0.x * w3.y);
  acc += textureLod(tex, vec2(tc3.x, tc3.y), lod).rgb * (w3.x * w3.y);
  return clamp(acc, 0.0, 1.0);
}

void main() {
  vec2 x = vec2(
    gl_FragCoord.x / u_cssToDevice.x,
    u_cssSize.y - gl_FragCoord.y / u_cssToDevice.y
  );

  vec2 uvRing = (x - u_ringRect.xy) / u_ringRect.zw;
  vec2 uvBackdrop = (x - u_backdropRect.xy) / u_backdropRect.zw;
  vec2 uvLabel = (x - u_labelRect.xy) / u_labelRect.zw;
  bool insideRingRect =
    uvRing.x >= 0.0 && uvRing.x <= 1.0 && uvRing.y >= 0.0 && uvRing.y <= 1.0;
  bool insideBackdrop =
    uvBackdrop.x >= 0.0 && uvBackdrop.x <= 1.0 && uvBackdrop.y >= 0.0 && uvBackdrop.y <= 1.0;
  bool insideLabelRect =
    uvLabel.x >= 0.0 && uvLabel.x <= 1.0 && uvLabel.y >= 0.0 && uvLabel.y <= 1.0;

  vec3 ringSharp = sampleCatmullRom(u_ringPhoto, uvRing);
  vec3 ringSoft = veiled(blurred(u_ringBlur, uvRing));
  vec3 backdropSoft = veiled(blurred(u_ringBlur, uvBackdrop));
  vec3 labelSharp = sampleCatmullRom(u_labelPhoto, uvLabel);
  vec3 labelSoft = blurred(u_labelBlur, uvLabel);
  if (!insideRingRect) {
    ringSharp = vec3(1.0);
    ringSoft = vec3(1.0);
  }
  if (!insideBackdrop) {
    backdropSoft = vec3(1.0);
  }
  if (!insideLabelRect) {
    labelSharp = vec3(1.0);
    labelSoft = vec3(1.0);
  }

  float ringDistance = length(x - u_ringCenter) - u_ringRadius;
  float inRing = 1.0 - smoothstep(-0.75, 0.75, ringDistance);
  float openScale = smoothstep(0.0, 1.0, u_squareOpen);
  float squareSd = 0.0;
  float inSquare = 0.0;
  if (u_squareOpen > 0.0) {
    squareSd = sdRoundBox(
      x - u_squareCenter,
      u_squareHalf * openScale,
      u_squareRadius * openScale
    );
    inSquare = 1.0 - smoothstep(-0.75, 0.75, squareSd);
  }

  // Outside both windows: paper over the blurred ring photograph, never the label.
  float pinnedDepth = min(
    min(x.x - u_ringRect.x, u_ringRect.x + u_ringRect.z - x.x),
    min(x.y - u_ringRect.y, u_ringRect.y + u_ringRect.w - x.y)
  );
  vec2 pinnedSpan = vec2(
    min(x.x - u_ringRect.x, u_ringRect.x + u_ringRect.z - x.x),
    min(x.y - u_ringRect.y, u_ringRect.y + u_ringRect.w - x.y)
  );
  float pinnedReach = max(60.0, 0.16 * u_ringRect.z);
  float pinnedWidth = mix(pinnedReach, 60.0, smoothstep(0.0, 0.12, u_paper));
  float pinnedFade = 1.0 - smoothstep(0.0, pinnedWidth, pinnedSpan.x) * smoothstep(0.0, pinnedWidth, pinnedSpan.y);
  vec3 sharpPaper = mix(ringSharp, vec3(1.0), pinnedFade);
  vec2 backdropSpan = vec2(
    min(x.x - u_backdropRect.x, u_backdropRect.x + u_backdropRect.z - x.x),
    min(x.y - u_backdropRect.y, u_backdropRect.y + u_backdropRect.w - x.y)
  );
  float backdropReach = max(160.0, 0.18 * min(u_backdropRect.z, u_backdropRect.w));
  float backdropFade = 1.0 - smoothstep(0.0, backdropReach, backdropSpan.x) * smoothstep(0.0, backdropReach, backdropSpan.y);
  vec3 softPaper = mix(backdropSoft, vec3(1.0), backdropFade);
  vec3 paperColour = mix(sharpPaper, softPaper, u_paper);
  paperColour = mix(paperColour, vec3(1.0), u_whiten * u_paper);
  float fibre1 = valueNoise(vec2(x.x / 6.0, x.y / 2.0));
  float fibre2 = valueNoise(vec2(x.x / 3.0, x.y / 1.0) + vec2(19.3, 7.1));
  float fibre = ((fibre1 - 0.5) * 0.65 + (fibre2 - 0.5) * 0.35) * 0.024 * u_paper;
  paperColour = clamp(paperColour + vec3(fibre), 0.0, 1.0);

  // Inside the ring window: sharp cake, or frosted when frost > 0, with an inner edge shadow.
  float frostWhite = u_whiten;
  vec3 ringColour = mix(ringSharp, mix(ringSoft, vec3(1.0), frostWhite), u_frost);
  float ringDepth = max(0.0, u_ringRadius - length(x - u_ringCenter));
  ringColour *= 1.0 - 0.06 * (1.0 - smoothstep(0.0, 10.0, ringDepth)) * u_paper;
  if (u_ringFeather > 0.0) {
    ringColour = mix(ringColour, vec3(1.0), 1.0 - smoothstep(0.0, u_ringFeather, pinnedDepth));
  }

  // Inside the square window: sharp label (frost does not apply), with an inner edge shadow.
  vec3 labelColour = mix(labelSharp, mix(labelSoft, vec3(1.0), 0.74), 0.0);
  float squareDepth = max(0.0, -squareSd);
  labelColour *= 1.0 - 0.06 * (1.0 - smoothstep(0.0, 10.0, squareDepth)) * u_paper;

  float ringMask = inRing * smoothstep(0.0, 0.08, u_paper);
  float windowMask = max(ringMask, inSquare);
  vec3 windowColour = mix(labelColour, ringColour, step(inSquare, inRing));
  vec3 colour = mix(paperColour, windowColour, windowMask);
  outColor = vec4(clamp(colour, 0.0, 1.0), 1.0);
}
`;function Ro(e,t){const n=o=>e.getUniformLocation(t,o);return{ringPhoto:n("u_ringPhoto"),ringBlur:n("u_ringBlur"),labelPhoto:n("u_labelPhoto"),labelBlur:n("u_labelBlur"),cssSize:n("u_cssSize"),cssToDevice:n("u_cssToDevice"),ringCenter:n("u_ringCenter"),ringRadius:n("u_ringRadius"),squareCenter:n("u_squareCenter"),squareHalf:n("u_squareHalf"),squareRadius:n("u_squareRadius"),ringRect:n("u_ringRect"),backdropRect:n("u_backdropRect"),labelRect:n("u_labelRect"),paper:n("u_paper"),whiten:n("u_whiten"),ringFeather:n("u_ringFeather"),squareOpen:n("u_squareOpen"),frost:n("u_frost")}}function So(e){const t=e.createTexture();if(!t)throw new Error("could not create placeholder texture");return e.bindTexture(e.TEXTURE_2D,t),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([255,255,255,255])),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),t}const gt=.38,wo=.52,De=.7,xt=.84;function yt(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function To(e,t,n,o,r){if(r<=0)return{...e};const s=t.imageWidth/t.imageHeight,i=Math.min(1.15*n,1.45*o*s),c=e.width*(1+(Math.max(i/e.width,1)-1)*r),a=c*t.imageHeight/t.imageWidth,h=e.x+e.focusX*e.width,l=e.y+e.focusY*e.height,u=h+(.5*n-h)*r,f=l+(.46*o-l)*r;return{x:u-e.focusX*c,y:f-e.focusY*a,width:c,height:a,focusX:e.focusX,focusY:e.focusY}}function Mo(e,t,n,o){const r=yt((t-gt)/(wo-gt)),s=Math.exp(Math.log(e.span)+(Math.log(e.restSpan)-Math.log(e.span))*r),i=e.focusY+(e.restFocusY-e.focusY)*r,c=s;let a=e.focusX,h=i;if(t>De){const m=t>=xt?1:yt((t-De)/(xt-De));a=e.focusX+(e.endFocusX-e.focusX)*m,h=i+(e.endFocusY-i)*m}const l=n.ox+M.cx*n.s,u=n.oy+M.cy*n.s,d=2*(M.r*n.s)/c,p=d*e.imageHeight/e.imageWidth;return{x:l-a*d,y:u-h*p,width:d,height:p,focusX:a,focusY:h}}async function vt(e){if(typeof createImageBitmap=="function")try{const t=await fetch(e);if(!t.ok)throw new Error(`photograph request failed (${t.status})`);return await createImageBitmap(await t.blob())}catch{}return new Promise((t,n)=>{const o=new Image;o.decoding="async",o.onload=()=>t(o),o.onerror=()=>n(new Error(`photograph failed to load: ${e}`)),o.src=e})}let z=null;function Ao(){if(z!==null)return z;const e=document.createElement("canvas");e.width=9,e.height=9;const t=e.getContext("2d");if(!t||!("filter"in t))return z=!1,z;t.fillStyle="#ffffff",t.fillRect(0,0,9,9),t.fillStyle="#000000",t.fillRect(4,4,1,1);const n=document.createElement("canvas");n.width=9,n.height=9;const o=n.getContext("2d");return!o||(o.filter="blur(3px)",o.filter==="none")?(z=!1,z):(o.drawImage(e,0,0),z=(o.getImageData(4,4,1,1).data[0]??0)>20,z)}function Po(e){for(let t=0;t<e.length;t+=4){const n=e[t]??0,o=e[t+1]??0,r=e[t+2]??0;e[t]=Math.round(255*Math.pow(n/255,2.2)),e[t+1]=Math.round(255*Math.pow(o/255,2.2)),e[t+2]=Math.round(255*Math.pow(r/255,2.2))}}function Co(e,t,n){const o=Math.max(1,Math.round(t/4)),r=Math.max(1,Math.round(n/4)),s=document.createElement("canvas");s.width=o,s.height=r;const i=s.getContext("2d");if(!i)return s;i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="high",i.drawImage(e,0,0,o,r);const c=i.getImageData(0,0,o,r);if(Po(c.data),i.putImageData(c,0,0),Ao()){const d=document.createElement("canvas");d.width=o,d.height=r;const p=d.getContext("2d");return p?(p.filter="blur(9px)",p.drawImage(s,0,0),p.filter="none",p.globalCompositeOperation="destination-over",p.fillStyle="#ffffff",p.fillRect(0,0,o,r),p.globalCompositeOperation="source-over",d):s}const a=i,h=document.createElement("canvas");h.width=Math.max(1,Math.round(o/2)),h.height=Math.max(1,Math.round(r/2));const l=h.getContext("2d");if(l){l.imageSmoothingEnabled=!0,l.imageSmoothingQuality="high";for(let d=0;d<3;d++)l.clearRect(0,0,h.width,h.height),l.drawImage(s,0,0,h.width,h.height),a.clearRect(0,0,o,r),a.drawImage(h,0,0,o,r)}const u=document.createElement("canvas");u.width=o,u.height=r;const f=u.getContext("2d");if(f){f.drawImage(s,0,0),a.clearRect(0,0,o,r),a.globalCompositeOperation="lighter",a.globalAlpha=1/9;for(let d=-1;d<=1;d++)for(let p=-1;p<=1;p++)a.drawImage(u,p,d);a.globalAlpha=1,a.globalCompositeOperation="source-over"}return a.globalCompositeOperation="destination-over",a.fillStyle="#ffffff",a.fillRect(0,0,o,r),a.globalCompositeOperation="source-over",s}function bt(e,t,n,o){const r=Co(t,n,o),s=e.createTexture();if(!s)throw new Error("could not create blurred texture");return e.bindTexture(e.TEXTURE_2D,s),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),s}function ce(e){return Math.min(1,Math.max(0,e))}function _t(e,t,n,o){return[e,t,e+n,t+o].map(r=>r.toFixed(2)).join(",")}function $t(e){const t=e.getContext("webgl2",{alpha:!1,antialias:!1,preserveDrawingBuffer:!0});if(!t)return{available:!1,setRingPhoto:()=>Promise.resolve(),prepareRingPhoto:()=>Promise.resolve(),swapRingPhoto:()=>{},setProgress:()=>{},setPlacement:()=>{},setPaper:()=>{},setBackdropWeight:()=>{},setWhiten:()=>{},setRingFeather:()=>{},setSquareOpen:()=>{},setFrost:()=>{},resize:()=>{},render:()=>{}};const n=Xt(t,_o,Eo),o=Bt(t),r=Ro(t,n),{ringPhoto:s,ringBlur:i,labelPhoto:c,labelBlur:a,cssSize:h,cssToDevice:l,ringCenter:u,ringRadius:f,squareCenter:d,squareHalf:p,squareRadius:m,ringRect:g,backdropRect:v,labelRect:b,paper:E,whiten:x,ringFeather:R,squareOpen:_,frost:A}=r,C=So(t);let k=null,y=null,w=null,I="onMaeum",H=0,T=0,X={s:1,ox:0,oy:0},fe=1,de=0,pe=.5,W=0,le=1,se=0,O=0,U=0,ee=1,Y=1;const te=()=>{const S=e.clientWidth,Q=e.clientHeight;if(S<=0||Q<=0)return;const G=Math.min(window.devicePixelRatio||1,2),ne=Math.max(1,Math.round(S*G)),D=Math.max(1,Math.round(Q*G));(e.width!==ne||e.height!==D)&&(e.width=ne,e.height=D),O=S,U=Q,ee=e.width/S,Y=e.height/Q},Ue=()=>{if(O<=0||U<=0)return;t.viewport(0,0,e.width,e.height),t.clearColor(1,1,1,1),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(n),t.bindVertexArray(o);const S=k?.sharp??C,Q=k?.blur??C,G=w?.sharp??C,ne=w?.blur??C;t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,S),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,Q),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,G),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ne),t.uniform1i(s,0),t.uniform1i(i,1),t.uniform1i(c,2),t.uniform1i(a,3);const D=X.s,Ge=k?.spec??y?.spec??ae[I],dn=X.ox+M.cx*D,pn=X.oy+M.cy*D,mn=M.r*D,V=Mo(Ge,T,X),me=To(V,Ge,O,U,de),Te=X.ox+(P.x+P.width/2)*D,Me=X.oy+(P.y+P.height/2)*D,Ae=P.width*D/B.span,Ve=Ae*B.imageHeight/B.imageWidth,gn=Te-B.focusX*Ae,xn=Me-B.focusY*Ve;t.uniform2f(h,O,U),t.uniform2f(l,ee,Y),t.uniform2f(u,dn,pn),t.uniform1f(f,mn),t.uniform2f(d,Te,Me),t.uniform2f(p,P.width/2*D,P.height/2*D),t.uniform1f(m,P.radius*D),t.uniform4f(g,V.x,V.y,V.width,V.height),t.uniform4f(v,me.x,me.y,me.width,me.height),t.uniform4f(b,gn,xn,Ae,Ve),t.uniform1f(E,fe),t.uniform1f(x,pe),t.uniform1f(R,W),t.uniform1f(_,le),t.uniform1f(A,se),t.drawArrays(t.TRIANGLES,0,3),t.bindVertexArray(null),e.dataset.ringRect=_t(V.x,V.y,V.width,V.height);const $e=P.width*D,Qe=P.height*D;e.dataset.squareRect=_t(Te-$e/2,Me-Qe/2,$e,Qe)},ze=S=>{t.deleteTexture(S.sharp),t.deleteTexture(S.blur)},We=async S=>{const Q=++H;I=S;const G=ae[S],ne=await vt(G.url);if(Q!==H)return!1;const D={sharp:Ke(t,ne),blur:bt(t,ne,G.imageWidth,G.imageHeight),spec:G};return y&&ze(y),y=D,!0},Ye=()=>{y&&(k&&ze(k),k=y,y=null)},nn=async S=>{await We(S)},on=async S=>{await We(S)&&Ye()},rn=S=>{T=ce(S)},sn=S=>{X={s:S.s,ox:S.ox,oy:S.oy}},cn=S=>{fe=ce(S)},an=S=>{de=ce(S)},ln=S=>{pe=ce(S)},un=S=>{W=Math.max(0,S)},hn=S=>{le=ce(S)},fn=S=>{se=ce(S)};return vt(B.url).then(S=>{w={sharp:Ke(t,S),blur:bt(t,S,B.imageWidth,B.imageHeight),spec:B},Ue()}).catch(S=>{console.error(S)}),te(),{available:!0,setRingPhoto:on,prepareRingPhoto:nn,swapRingPhoto:Ye,setProgress:rn,setPlacement:sn,setPaper:cn,setBackdropWeight:an,setWhiten:ln,setRingFeather:un,setSquareOpen:hn,setFrost:fn,resize:te,render:Ue}}const Qt=7919,jt=17;function Kt(e,t){return $[e].strokes.map((n,o)=>({d:n,t,seed:o*Qt+jt}))}function ko(e,t){return $[e].strokes.map((n,o)=>({d:n,t:t[o]??0,seed:o*Qt+jt}))}const Io="/hiswill-preview/spikes/assets/hero-cake.jpg",Lo="하늘색 3단 케이크 위에 분홍 장미 화관을 올린 히즈윌 케이크";let Et={x:0,y:0,width:0,height:0};function Zt(e,t){return Et=Ot(e,t),{...Et}}function Jt(e){return[e.x,e.y,e.width,e.height].map(t=>Math.round(t)).join(",")}function en(e){e.style.display="none";const t=e.parentElement,n=t?.querySelector("canvas.lettering");n&&(n.style.display="none");const o=new Image;o.className="photo-fallback",o.alt=Lo,o.src=Io,t?.insertBefore(o,e);const r=()=>{const i=e.parentElement??e,c=i.clientWidth,a=i.clientHeight;if(c<=0||a<=0)return;const h=Zt(c,a);e.dataset.heroRect=Jt(h)};r(),window.addEventListener("resize",r);const s=new ResizeObserver(r);return t&&s.observe(t),{render:()=>{}}}function re(e,t){if(e===null)return t;const n=Number(e);return Number.isFinite(n)?n:t}function he(e){return Math.min(1,Math.max(0,e))}function Do(e){return e==="mother"||e==="father"||e==="team"||e==="onMaeum"?e:"onMaeum"}function Oo(e){const t={ux:500,uy:260};if(e===null)return t;const[n,o]=e.split(","),r=Number(n),s=Number(o);return n===void 0||o===void 0||!Number.isFinite(r)||!Number.isFinite(s)?t:{ux:r,uy:s}}function Fo(e,t){const n=new URLSearchParams(window.location.search),o=he(re(n.get("t"),1)),r=re(n.get("zoom"),1),s=r>0?r:1,i=Oo(n.get("focus")),c=n.has("focus");e.classList.add("demo");const a=Xe(t),h=()=>{const d=Se(e.clientWidth,e.clientHeight);if(s===1&&!c)return d;const p=d.s*s;return{s:p,ox:e.clientWidth/2-i.ux*p,oy:e.clientHeight/2-i.uy*p}},l=performance.now();a.setStrokes(Kt("onMaeum",o)),t.dataset.rasterMs=(performance.now()-l).toFixed(1);const u=()=>{a.resize();const d=h();a.setPlacement(d),a.render(),t.dataset.s=d.s.toFixed(4),t.dataset.ox=d.ox.toFixed(1),t.dataset.oy=d.oy.toFixed(1)};u(),window.addEventListener("resize",u),new ResizeObserver(u).observe(e)}function No(e,t){const n=t.s,o=t.ox+M.cx*n,r=t.oy+M.cy*n;e.dataset.ringCx=o.toFixed(1),e.dataset.ringCy=r.toFixed(1),e.dataset.ringR=(M.r*n).toFixed(1),e.dataset.squareX=(t.ox+P.x*n).toFixed(1),e.dataset.squareY=(t.oy+P.y*n).toFixed(1),e.dataset.squareW=(P.width*n).toFixed(1),e.dataset.squareH=(P.height*n).toFixed(1),e.dataset.placement=`${n.toFixed(4)},${t.ox.toFixed(1)},${t.oy.toFixed(1)}`}function Ho(e,t,n){const o=new URLSearchParams(window.location.search),r=o.get("at"),s=r==="k0"||r==="k1"||r==="k2"?r:"k2",i=he(re(o.get("paper"),1)),c=he(re(o.get("open"),1)),a=he(re(o.get("frost"),0)),h=Do(o.get("ring")),l=re(o.get("letter"),1)!==0,u=he(re(o.get("t"),1));e.classList.add("demo","paper");const f=$t(t);if(!f.available){en(t);return}let d=null;l?(d=Xe(n),d.setStrokes(Kt(h,u))):n.style.display="none";const p=()=>{const v=e.clientWidth,b=e.clientHeight;return s==="k0"?Ft(v,b):s==="k1"?Nt(v,b):Se(v,b)},m=()=>{const v=p();f.resize(),f.setPlacement(v),f.setPaper(i),f.setSquareOpen(c),f.setFrost(a),f.render(),d&&(d.resize(),d.setPlacement(v),d.render()),No(t,v)};m(),f.setRingPhoto(h).then(()=>{m()}).catch(v=>{console.error(v)}),window.addEventListener("resize",m),new ResizeObserver(m).observe(e)}function Xo(e){const t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);if(!t)return"";const n=Number(t[1]),o=Number(t[2]),r=Number(t[3]);return!Number.isFinite(n)||!Number.isFinite(o)||!Number.isFinite(r)?"":`${n}년 ${o}월 ${r}일`}function Bo(e){const t=e.size.trim(),n=Xo(e.date.trim()),o=e.recipient.trim(),r=e.event.trim(),s=o.endsWith("팀")?"에게":"께";let i="";return o!==""&&r!==""?i=`${o}${s} 드리는 ${r} 케이크`:o!==""?i=`${o}${s} 드리는 케이크`:r!==""&&(i=`${r} 케이크`),["<주문서>",t===""?"1. 디자인 이름 및 사이즈:":`1. 디자인 이름 및 사이즈: ${t}`,"2. 시트맛:",n===""?"3. 주문날짜 및 시간:":`3. 주문날짜 및 시간: ${n}`,"4. 픽업방법:","5. 성함 및 연락처:",i===""?"6. 기타:":`6. 기타: ${i}`].join(`
`)}const qo={onMaeum:"",mother:"어머님",father:"아버님",team:"우리 팀"},Uo={onMaeum:"",mother:"생신",father:"생신",team:"창립기념"};function oe(e,t){if(!e)throw new Error(`on-maeum order slip is missing ${t}`);return e}function zo(e){const t=String(e.getFullYear()).padStart(4,"0"),n=String(e.getMonth()+1).padStart(2,"0"),o=String(e.getDate()).padStart(2,"0");return`${t}-${n}-${o}`}function Wo(){const e=new Date;return e.setDate(e.getDate()+3),zo(e)}function tn(e){const t=oe(document.getElementById("slip"),"slip"),n=oe(t.querySelector("#slip-recipient"),"recipient input"),o=oe(t.querySelector("#slip-event"),"event input"),r=oe(t.querySelector("#slip-date"),"date input"),s=oe(t.querySelector("#slip-preview"),"preview"),i=oe(t.querySelector("#slip-copy"),"copy button"),c=oe(t.querySelector("#slip-status"),"status line");r.min=Wo();let a=!1,h=!1;const l=()=>{const m=t.querySelector('input[name="size"]:checked');return m?m.value:"2단"},u=()=>{s.textContent=Bo({size:l(),date:r.value,recipient:n.value,event:o.value})},f=m=>{a||(n.value=qo[m]),h||(o.value=Uo[m]),u()};t.addEventListener("input",m=>{const g=m.target;g===n&&(a=!0),g===o&&(h=!0),c.textContent="",u()}),t.addEventListener("change",()=>{u()}),e.subscribe(f),f(e.get());const d=()=>{const m=window.getSelection();if(!m)return;const g=document.createRange();g.selectNodeContents(s),m.removeAllRanges(),m.addRange(g)},p=()=>{d(),c.textContent="복사하지 못했어요. 선택된 글을 길게 눌러 복사해 주세요."};i.addEventListener("click",()=>{const m=s.textContent??"",g=navigator.clipboard;if(!g||typeof g.writeText!="function"){p();return}g.writeText(m).then(()=>{c.textContent="복사했어요"},()=>{p()})})}const Yo=["onMaeum","mother","father","team"];function Go(e){const t=[B.url];for(const n of Yo)n!==e&&t.push(ae[n].url);for(const n of t)fetch(n).then(o=>o.arrayBuffer()).catch(()=>{})}let Rt=!1,xe=!1;function Vo(){if(Rt)return xe;Rt=!0;try{const t=document.createElement("canvas").getContext("webgl2");xe=t!==null,t&&t.getExtension("WEBGL_lose_context")?.loseContext()}catch{xe=!1}return xe}function $o(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches||new URLSearchParams(window.location.search).get("nowebgl")==="1"?!0:!Vo()}function Ne(e){return Math.min(1,Math.max(0,e))}function q(e,t,n){const o=Ne((n-e)/(t-e));return o*o*(3-2*o)}function St(e,t,n){return e<=t?1:e>=n?0:(n-e)/(n-t)}function wt(e,t,n,o,r){return e<=t||e>=r?0:e<n?(e-t)/(n-t):e<=o?1:(r-e)/(r-o)}function be(e,t,n,o){const r=Math.max(0,Math.floor(o)),s=[];for(let l=0;l<r;l++){let u;if(l===0)u=Ne((e-.24)/.14);else{const f=r-1,d=.38+(l-1)*.14/f,p=.38+l*.14/f;u=Ne((e-d)/(p-d))}s.push(u)}const i=s[s.length-1]??0,c=q(.38,.52,e)*(1-q(.7,.84,e)),a=44*q(.08,.14,e)*(1-q(.38,.5,e)),h=Math.max(a,36*q(.66,.76,e)*(1-q(.8,.84,e)));return{placement:_n(e,t,n),paper:q(.08,.24,e),frost:q(.84,1,e),backdropWeight:c,whiten:.5+.12*q(.84,1,e),ringFeather:h,squareOpen:q(.8,1,i),strokeT:s,headlineOpacity:St(e,.08,.14),cueOpacity:St(e,.02,.06),chipsOpacity:wt(e,.48,.52,.7,.74),captionOpacity:wt(e,.8,.84,.86,.9),slipRise:q(.84,1,e)}}const Tt=260,Mt=260;function Qo(e){return Math.min(1,Math.max(0,e))}function At(e){const t=Qo(e);return t*t*(3-2*t)}function jo(e){const{stage:t,paperStage:n}=e;let o=e.initial,r=e.initial,s=null,i=null,c="idle",a=0,h=0,l=0,u=!1,f=0,d=[];const p=x=>{d.push([Math.round(x-a),Math.round(l*100)/100,r]),t.dataset.trace=JSON.stringify(d)},m=x=>{const R=++f;u=!1,n.prepareRingPhoto(x).then(()=>{R===f&&(u=!0)}).catch(_=>{console.error(_)})},g=(x,R)=>{s=x,a=R,c="rise",l=0,u=!1,d=[[0,0,r]],t.dataset.trace=JSON.stringify(d),delete t.dataset.swapAt,m(x)},v=x=>{n.swapRingPhoto(),s!==null&&(r=s),c="fall",h=x,t.dataset.swapAt=String(Math.round(x-a))};return{begin:(x,R)=>{if(c==="rise"||c==="hold"){s=x,m(x);return}if(c==="fall"){i=x;return}x!==o&&g(x,R)},tick:x=>{if(c==="idle"){const R=i;if(i=null,R===null||R===o)return;g(R,x)}if(c==="rise"){const R=x-a;if(R<Tt){l=At(R/Tt),p(x);return}l=1,u&&s!==null?v(x):c="hold",p(x);return}if(c==="hold"){l=1,u&&s!==null&&v(x),p(x);return}if(c==="fall"){const R=x-h;if(R<Mt){l=1-At(R/Mt),p(x);return}l=0,p(x),s!==null&&(o=s),s=null,c="idle";const _=i;i=null,_!==null&&_!==o&&g(_,x)}},value:()=>l,isRunning:()=>c!=="idle"||i!==null,phase:()=>c}}const Z=220,Be=420,qe=90,Ko=7919,Zo=17,Pt=1e-4;function Jo(e){return Math.min(1,Math.max(0,e))}function Ee(e){const t=Jo(e);return t*t*(3-2*t)}function ye(e){return e*Ko+Zo}function we(e){return Math.max(0,$[e].strokes.length-2)}function er(e){const t=we(e);return Z+(t>0?(t-1)*qe+Be:0)}function tr(e){return{phrase:e,factors:Array.from({length:we(e)},()=>1)}}function nr(e,t){const n=Math.max(0,t-e.start),o=[];if(n<Z){const s=1-Ee(n/Z);for(const i of e.outgoing){const c=i.factors.map(a=>a*s);c.some(a=>a>Pt)&&o.push({phrase:i.phrase,factors:c})}}const r=we(e.target);if(r>0){const s=[];for(let i=0;i<r;i++){const c=Z+i*qe;s.push(Ee((n-c)/Be))}s.some(i=>i>Pt)&&o.push({phrase:e.target,factors:s})}return o}function or(e){let t=e,n=null;const o=h=>{n&&h-n.start>=er(n.target)&&(t=n.target,n=null)};return{begin:(h,l)=>{o(l);let u;if(n)u=nr(n,l);else{if(t===h)return;u=[tr(t)]}n={start:l,target:h,outgoing:u}},update:h=>{o(h)},isRunning:h=>(o(h),n!==null),phase:h=>(o(h),n?h-n.start<Z?"retract":"pipe":"idle"),strokesFor:(h,l,u,f)=>{if(o(f),!n){const _=$[t].strokes.length,A=be(h,l,u,_);return ko(t,A.strokeT)}const d=n,p=Math.max(0,f-d.start),m=$[d.target].strokes,g=be(h,l,u,m.length),v=m.length-1,b=[],E=m[0];if(E&&b.push({d:E,t:g.strokeT[0]??0,seed:ye(0)}),p<Z){const _=1-Ee(p/Z);for(const A of d.outgoing){const C=$[A.phrase].strokes,k=be(h,l,u,C.length);for(let y=0;y<A.factors.length;y++){const w=y+1,I=C[w];if(!I)continue;const H=A.factors[y]??0,T=k.strokeT[w]??0;b.push({d:I,t:T*H*_,seed:ye(w)})}}}const x=we(d.target);for(let _=0;_<x;_++){const A=_+1,C=m[A];if(!C)continue;const k=Z+_*qe,y=Ee((p-k)/Be);b.push({d:C,t:(g.strokeT[A]??0)*y,seed:ye(A)})}const R=m[v];return R&&b.push({d:R,t:g.strokeT[v]??0,seed:ye(v)}),b}}}function F(e){return Math.round(e*1e3)/1e3}function rr(e,t){const n=e.placement;return JSON.stringify({s:F(n.s),ox:F(n.ox),oy:F(n.oy),paper:F(e.paper),frost:F(e.frost),backdropWeight:F(e.backdropWeight),whiten:F(e.whiten),ringFeather:F(e.ringFeather),squareOpen:F(e.squareOpen),strokeT:e.strokeT.map(F),headlineOpacity:F(e.headlineOpacity),cueOpacity:F(e.cueOpacity),chipsOpacity:F(e.chipsOpacity),captionOpacity:F(e.captionOpacity),slipRise:F(e.slipRise),choice:t})}function sr(e,t){return Object.is(e.s,t.s)&&Object.is(e.ox,t.ox)&&Object.is(e.oy,t.oy)}function ir(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(!Object.is(e[n],t[n]))return!1;return!0}function cr(e,t){return sr(e.placement,t.placement)&&Object.is(e.paper,t.paper)&&Object.is(e.frost,t.frost)&&Object.is(e.backdropWeight,t.backdropWeight)&&Object.is(e.whiten,t.whiten)&&Object.is(e.ringFeather,t.ringFeather)&&Object.is(e.squareOpen,t.squareOpen)&&ir(e.strokeT,t.strokeT)&&Object.is(e.headlineOpacity,t.headlineOpacity)&&Object.is(e.cueOpacity,t.cueOpacity)&&Object.is(e.chipsOpacity,t.chipsOpacity)&&Object.is(e.captionOpacity,t.captionOpacity)&&Object.is(e.slipRise,t.slipRise)}function ar(e){const{stage:t,paperStage:n,letteringStage:o,headlineBlock:r,cue:s,cueVeil:i,choice:c,choiceUi:a,slip:h}=e;let l=0,u=0,f=0,d=null,p=null,m=0,g=!1;const v=.04,b=or(c.get()),E=jo({stage:t,paperStage:n,initial:c.get()}),x=y=>{const w=b.phase(y);return w!=="idle"?w:E.isRunning()?"frost":"idle"},R=(y,w)=>{const I=c.get(),H=$[I].strokes.length,T=be(f,l,u,H);t.dataset.progress=f.toFixed(4),t.dataset.beat=rr(T,I);const X=b.isRunning(y)||E.isRunning();!w&&!X&&d&&p===I&&cr(d,T)||(d=T,p=I,n.setProgress(f),n.setPlacement(T.placement),n.setPaper(T.paper),n.setBackdropWeight(T.backdropWeight),n.setWhiten(T.whiten),n.setRingFeather(T.ringFeather),n.setSquareOpen(T.squareOpen),n.setFrost(Math.max(T.frost,E.value())),o.setStrokes(b.strokesFor(f,l,u,y)),o.setPlacement(T.placement),r.style.opacity=String(T.headlineOpacity),r.style.pointerEvents=T.headlineOpacity===0?"none":"",s.style.opacity=String(T.cueOpacity),i.style.opacity=String(T.cueOpacity),a.update(T.chipsOpacity,T.captionOpacity),h.style.transform=`translate3d(0, ${(1-T.slipRise)*100}%, 0)`,h.style.visibility=T.slipRise<.05?"hidden":"visible",h.inert=T.slipRise<.5,n.render(),o.render())},_=()=>{m=0;const y=performance.now();b.update(y),E.tick(y),R(y,!0);const w=x(y);t.dataset.anim=w,(w!=="idle"||b.isRunning(y)||E.isRunning())&&(m=window.requestAnimationFrame(_))},A=()=>{m===0&&(m=window.requestAnimationFrame(_))};c.subscribe(y=>{t.dataset.choice=y;const w=performance.now();b.begin(y,w),E.begin(y,w),d=null,A()}),t.dataset.choice=c.get(),t.dataset.anim="idle";const C=()=>{l=t.clientWidth,u=t.clientHeight,n.resize(),o.resize(),a.layout(l,u),d=null},k=y=>{f=y,y<v?g||(g=!0,c.get()!=="onMaeum"&&c.set("onMaeum")):g=!1,R(performance.now(),!1)};return C(),{apply:k,resize:C}}function lr(e){return Math.min(1,Math.max(0,e))}function ur(e,t){let n=0,o=1,r=Number.NaN;const s=()=>o<=0?0:lr((window.scrollY-n)/o),i=()=>{n=e.getBoundingClientRect().top+window.scrollY,o=e.offsetHeight-window.innerHeight},c=()=>{const u=s();u!==r&&(r=u,t(u))},a=()=>c(),h=()=>{i(),c()};i(),window.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",h);const l=new ResizeObserver(h);return l.observe(e),c(),{get:s,dispose:()=>{window.removeEventListener("scroll",a),window.removeEventListener("resize",h),l.disconnect()}}}const J="http://www.w3.org/2000/svg",hr={onMaeum:"하늘색 3단 케이크 위에 분홍 장미 화관을 올린 히즈윌 케이크",mother:"민트색 2단 케이크에 살구빛 장미와 보랏빛 꽃, 숫자 90을 올린 구순 생신 케이크",father:"하늘색 2단 케이크에 분홍색과 파란색 꽃, 숫자 80을 올린 팔순 생신 케이크",team:"흰색 2단 케이크에 붉은 장미와 금색 20 TH 문구를 올린 창립 20주년 케이크"};function j(e,t){if(!e)throw new Error(`on-maeum static page is missing ${t}`);return e}function fr(e){return e==="onMaeum"||e==="mother"||e==="father"||e==="team"}function dr(e){const t=2*M.r/e.span,n=t*e.imageHeight/e.imageWidth;return{x:M.cx-e.focusX*t,y:M.cy-e.focusY*n,width:t,height:n}}function pr(e){const t=P.width/e.span,n=t*e.imageHeight/e.imageWidth,o=P.x+P.width/2,r=P.y+P.height/2;return{x:o-e.focusX*t,y:r-e.focusY*n,width:t,height:n}}function Ct(e,t,n,o){e.setAttribute("href",t.url),e.setAttribute("x",String(n.x)),e.setAttribute("y",String(n.y)),e.setAttribute("width",String(n.width)),e.setAttribute("height",String(n.height)),e.setAttribute("preserveAspectRatio","none"),e.setAttribute("clip-path",`url(#${o})`),e.setAttribute("aria-hidden","true")}function kt(e){const t=document.createElementNS(J,"clipPath");return t.setAttribute("id",e),t}function mr(){const e=document.createElementNS(J,"defs"),t=kt("static-ring-clip"),n=document.createElementNS(J,"circle");n.setAttribute("cx",String(M.cx)),n.setAttribute("cy",String(M.cy)),n.setAttribute("r",String(M.r)),t.append(n);const o=kt("static-square-clip"),r=document.createElementNS(J,"rect");return r.setAttribute("x",String(P.x)),r.setAttribute("y",String(P.y)),r.setAttribute("width",String(P.width)),r.setAttribute("height",String(P.height)),r.setAttribute("rx",String(P.radius)),o.append(r),e.append(t,o),e}function gr(e,t){for(const n of Array.from(e.querySelectorAll("path")))n.remove();for(const n of $[t].strokes){const o=document.createElementNS(J,"path");o.setAttribute("d",n),o.setAttribute("fill","none"),o.setAttribute("stroke","currentColor"),o.setAttribute("stroke-width","34"),o.setAttribute("stroke-linecap","round"),o.setAttribute("stroke-linejoin","round"),e.append(o)}}function xr(){document.documentElement.classList.add("static");const e=j(document.getElementById("stage"),"stage"),t=j(e.querySelector(".headline-block"),"headline block"),n=j(e.querySelector(".chips"),"chips"),o=j(e.querySelector(".chip-caption"),"caption"),r=j(e.querySelector(".fullcaption"),"fullcaption"),s=j(e.querySelector(".fullcaption-title"),"fullcaption title"),i=j(e.querySelector(".fullcaption-small"),"fullcaption small"),c=j(document.getElementById("slip"),"order slip");c.removeAttribute("inert"),c.inert=!1;const a=document.createElement("figure");a.className="static-figure";const h=document.createElement("img");h.id="static-photo",h.decoding="async",a.append(h);const l=document.createElementNS(J,"svg");l.setAttribute("class","static-lettering"),l.setAttribute("viewBox","0 0 1000 520"),l.setAttribute("role","img"),l.setAttribute("fill","none"),l.style.color="var(--lavender)";const u=document.createElementNS(J,"image"),f=document.createElementNS(J,"image");Ct(f,B,pr(B),"static-square-clip"),l.append(mr(),u,f),e.replaceChildren(t,a,l,n,o,r,c);const d=Dt(Lt(window.location.search)),p=Array.from(n.querySelectorAll('input[type="radio"]')),m=g=>{const v=ae[g];h.src=v.url,h.alt=hr[g],Ct(u,v,dr(v),"static-ring-clip"),gr(l,g),l.setAttribute("aria-label",$[g].label),o.textContent=Ht[g],s.textContent=_e[g].title,i.textContent=_e[g].small;for(const b of p)b.checked=b.value===g};n.addEventListener("change",g=>{const v=g.target;v instanceof HTMLInputElement&&fr(v.value)&&d.set(v.value)}),d.subscribe(m),m(d.get()),tn(d)}function N(e,t){if(!e)throw new Error(`on-maeum shell is missing ${t}`);return e}function yr(e,t,n,o){const r=$t(n);if(!r.available){en(n);return}const s=Dt(Lt(window.location.search)),i=Xe(o),c=N(t.querySelector(".headline-block"),"headline block"),a=N(t.querySelector(".cue"),"cue"),h=N(t.querySelector(".cue-veil"),"cue veil"),l=N(document.getElementById("slip"),"order slip"),u=Pn({chips:N(t.querySelector(".chips"),"chips"),chipCaption:N(t.querySelector(".chip-caption"),"caption"),veil:N(t.querySelector(".veil"),"veil"),fullCaption:N(t.querySelector(".fullcaption"),"fullcaption"),fullCaptionTitle:N(t.querySelector(".fullcaption-title"),"fullcaption title"),fullCaptionSmall:N(t.querySelector(".fullcaption-small"),"fullcaption small"),choice:s});tn(s);const f=()=>{const _=t.clientWidth,A=t.clientHeight;_<=0||A<=0||(n.dataset.heroRect=Jt(Zt(_,A)))},d=ar({stage:t,paperStage:r,letteringStage:i,headlineBlock:c,cue:a,cueVeil:h,choice:s,choiceUi:u,slip:l});let p=0,m=0,g=!1;const v=_=>{g||_<=.3||(g=!0,Go(s.get()))},b=_=>{m=_,v(_),document.documentElement.style.setProperty("--p",_.toFixed(4)),p===0&&(p=window.requestAnimationFrame(()=>{p=0,d.apply(m)}))},E=_=>{m=_,v(_),d.apply(_)};f();const x=ur(e,b);E(x.get());const R=()=>{d.resize(),f(),E(x.get())};window.addEventListener("resize",R),r.setRingPhoto(s.get()).then(()=>{d.resize(),E(x.get())}).catch(_=>{console.error(_)})}const It=new URLSearchParams(window.location.search);if($o())xr();else{const e=N(document.getElementById("scroll"),"scroll container"),t=N(document.getElementById("stage"),"stage"),n=N(document.querySelector("canvas.photo"),"photo canvas"),o=N(document.querySelector("canvas.lettering"),"lettering canvas");It.get("demo")==="lettering"?Fo(t,o):It.get("demo")==="paper"?Ho(t,n,o):yr(e,t,n,o)}
