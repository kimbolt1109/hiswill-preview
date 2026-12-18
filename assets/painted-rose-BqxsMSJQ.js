import"./fonts-xqtMfOYU.js";/* empty css              */function C(t){const o=Number.parseInt(t.slice(1,3),16)/255,r=Number.parseInt(t.slice(3,5),16)/255,n=Number.parseInt(t.slice(5,7),16)/255,e=.299*o+.587*r+.114*n,s=Math.hypot(o-e,r-e,n-e)||1;return[(o-e)/s,(r-e)/s,(n-e)/s]}const U={pink:{hue:[0,0,0],saturation:1,lightness:0,amount:0},apricot:{hue:C("#f4a878"),saturation:.95,lightness:.04,amount:1},ivory:{hue:C("#f5d2a0"),saturation:.34,lightness:.52,amount:1},sky:{hue:C("#8fc3ee"),saturation:.9,lightness:.06,amount:1}};function $(t){return t==="pink"||t==="apricot"||t==="ivory"||t==="sky"}const q=`#version 300 es
void main() {
  vec2 corner = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}
`,K=`#version 300 es
precision highp float;

uniform sampler2D uPrev;
uniform sampler2D uNext;
uniform sampler2D uArrival;
uniform vec2 uCanvas;
uniform vec2 uOrigin;
uniform float uSize;
uniform float uT;
uniform vec2 uArrivalSize;
uniform vec3 uHue;
uniform float uSaturation;
uniform float uLightness;
uniform float uRecolour;

out vec4 outColor;

const float SOFT = 0.05;
const float SAME_PETAL = 0.05;

float arrivalTexel(ivec2 coord) {
  vec4 texel = texelFetch(uArrival, clamp(coord, ivec2(0), ivec2(uArrivalSize) - 1), 0);
  return (texel.r * 65280.0 + texel.g * 255.0) / 65535.0;
}

// Bilinear among texels of the same petal only, so no early line shows where two petals meet.
float arrivalAt(vec2 uv) {
  vec2 p = uv * uArrivalSize - 0.5;
  ivec2 base = ivec2(floor(p));
  vec2 f = p - floor(p);
  float nearest = arrivalTexel(ivec2(floor(uv * uArrivalSize)));
  float sum = 0.0;
  float weightSum = 0.0;
  for (int dy = 0; dy <= 1; dy++) {
    for (int dx = 0; dx <= 1; dx++) {
      float value = arrivalTexel(base + ivec2(dx, dy));
      float weight = (dx == 0 ? 1.0 - f.x : f.x) * (dy == 0 ? 1.0 - f.y : f.y);
      if (abs(value - nearest) > SAME_PETAL) continue;
      sum += value * weight;
      weightSum += weight;
    }
  }
  return weightSum > 0.0 ? sum / weightSum : nearest;
}

// Turns the rose's pink paint toward another buttercream colour and leaves paper and plate alone.
vec3 recolour(vec3 color) {
  float luma = dot(color, vec3(0.299, 0.587, 0.114));
  float rosePaint = clamp(min(color.r - color.g, color.r - color.b + 0.1) * 4.0 - 0.2, 0.0, 1.0);
  float chroma = length(color - luma);
  vec3 turned = vec3(mix(luma, 1.0, uLightness)) + uHue * chroma * uSaturation;
  return mix(color, clamp(turned, 0.0, 1.0), rosePaint * uRecolour);
}

void main() {
  vec2 frag = vec2(gl_FragCoord.x, uCanvas.y - gl_FragCoord.y);
  vec2 uv = (frag - uOrigin) / uSize;
  float edge = min(min(uv.x, uv.y), min(1.0 - uv.x, 1.0 - uv.y));
  if (edge <= 0.0) {
    outColor = vec4(0.0);
    return;
  }
  vec3 prev = texture(uPrev, uv).rgb;
  vec3 next = texture(uNext, uv).rgb;
  float x = clamp((uT * (1.0 + SOFT) - arrivalAt(uv)) / SOFT, 0.0, 1.0);
  float reveal = x * x * (3.0 - 2.0 * x);
  vec3 color = recolour(mix(prev, next, reveal));
  float alpha = smoothstep(0.0, 0.12, edge);
  outColor = vec4(color * alpha, alpha);
}
`,M=5,P=.06,w=.88,G=[.11,.13,.2,.25,.31],D=1.7,X=.52,j=.9,J=.94,Z=[{name:"받침",count:""},{name:"꽃심",count:""},{name:"첫째 줄",count:"꽃잎 3장"},{name:"둘째 줄",count:"꽃잎 5장"},{name:"셋째 줄",count:"꽃잎 7장"}];function b(t){return t<0?0:t>1?1:t}function R(t,o,r){const n=b((r-t)/(o-t));return n*n*(3-2*n)}function Q(t){let o=0;for(let r=0;r<t;r+=1)o+=G[r]??0;return o}function tt(t){return G[t]??0}function et(t){const o=b((b(t)-P)/(w-P));let r=M-1,n=1;for(let s=0;s<M;s+=1){const p=Q(s),l=tt(s);if(o<p+l){r=s,n=b((o-p)/l);break}}const e=R(0,1,Math.pow(o,.85));return{stage:r,t:n,piping:o,zoom:D+(1-D)*e,focusX:.5,focusY:X+(.5-X)*e,openWords:1-R(.035,P,t),closeWords:R(j,J,t),stageLine:R(P,P+.02,t)*(1-R(.85,w,t)),tip:1-R(w+.01,w+.05,t),tipAway:R(w,w+.05,t)}}const F=512,ot=900,I=.4,rt=.012,nt=.988,it=["uPrev","uNext","uArrival","uCanvas","uOrigin","uSize","uT","uArrivalSize","uHue","uSaturation","uLightness","uRecolour"];async function z(t,o){const r=await fetch(t);if(!r.ok)throw new Error(`could not load ${t}`);const n=o?{premultiplyAlpha:"none",colorSpaceConversion:"none"}:{};return createImageBitmap(await r.blob(),n)}function at(t){const o=t.createProgram(),r=t.createShader(t.VERTEX_SHADER),n=t.createShader(t.FRAGMENT_SHADER);if(!o||!r||!n)return null;t.shaderSource(r,q),t.shaderSource(n,K),t.compileShader(r),t.compileShader(n),t.attachShader(o,r),t.attachShader(o,n),t.linkProgram(o);const e=t.getProgramParameter(o,t.LINK_STATUS)===!0;return t.deleteShader(r),t.deleteShader(n),e?o:(t.deleteProgram(o),null)}function H(t,o,r){const n=t.createTexture();t.bindTexture(t.TEXTURE_2D,n);const e=r?t.NEAREST:t.LINEAR;return t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,r?t.NONE:t.BROWSER_DEFAULT_WEBGL),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,o),o.close(),n}function W(t){const o=t.clientWidth,r=t.clientHeight,n=o>=ot;return{width:o,height:r,size:n?Math.min(r*.94,o*.56):Math.min(o*1.12,r*.6),anchorX:o*(n?.64:.5),anchorY:r*(n?.52:.43),ratio:Math.min(window.devicePixelRatio||1,2)}}async function st(t,o,r,n){const e=o.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!e)return null;const s=at(e),p=e.createVertexArray();if(!s||!p)return null;const l=i=>e.getUniformLocation(s,i),d=Object.fromEntries(it.map(i=>[i,l(i)]));let g,S,_;try{const i=Array.from({length:M+1},(c,x)=>z(`./art/s${x}.webp`,!1)),a=Array.from({length:M},(c,x)=>z(`./art/a${x+1}.png`,!0)),h=fetch("./art/path.json").then(c=>{if(!c.ok)throw new Error("could not load the tip path");return c.json()}),[m,E,f]=await Promise.all([Promise.all(i),Promise.all(a),h]);if(e.isContextLost())return null;g=m.map(c=>H(e,c,!1)),S=E.map(c=>H(e,c,!0)),_=f}catch{return null}let u=W(t),v=U.pink;r.style.width=`${u.size*I}px`,new ResizeObserver(()=>{u=W(t),r.style.width=`${u.size*I}px`,n()}).observe(t);const O=i=>{const a=_.points.length-1,h=Math.min(1,Math.max(0,i))*a,m=Math.min(a-1,Math.floor(h)),E=h-m,f=_.points[m]??[.5,.5],c=_.points[m+1]??f;return[f[0]+(c[0]-f[0])*E,f[1]+(c[1]-f[1])*E]},A=(i,a,h,m)=>{const[E,f]=O(i.piping),c=a+(E+.4*i.tipAway)*m,x=h+(f-.5*i.tipAway)*m,y=u.size*I,k=y*(r.naturalHeight/Math.max(1,r.naturalWidth)),Y=c-rt*y*i.zoom,V=x-nt*k*i.zoom;r.style.transform=`translate3d(${Y.toFixed(2)}px, ${V.toFixed(2)}px, 0) scale(${i.zoom.toFixed(4)})`,r.style.opacity=i.tip.toFixed(3)};return{draw:i=>{const a=Math.max(1,Math.round(u.width*u.ratio)),h=Math.max(1,Math.round(u.height*u.ratio));(o.width!==a||o.height!==h)&&(o.width=a,o.height=h);const m=u.size*i.zoom,E=u.anchorX-i.focusX*m,f=u.anchorY-i.focusY*m;A(i,E,f,m);const c=g[i.stage],x=g[i.stage+1],y=S[i.stage];!c||!x||!y||(e.viewport(0,0,a,h),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(s),e.bindVertexArray(p),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,c),e.uniform1i(d.uPrev,0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,x),e.uniform1i(d.uNext,1),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,y),e.uniform1i(d.uArrival,2),e.uniform2f(d.uCanvas,a,h),e.uniform2f(d.uOrigin,E*u.ratio,f*u.ratio),e.uniform1f(d.uSize,m*u.ratio),e.uniform1f(d.uT,i.t),e.uniform2f(d.uArrivalSize,F,F),e.uniform3f(d.uHue,v.hue[0],v.hue[1],v.hue[2]),e.uniform1f(d.uSaturation,v.saturation),e.uniform1f(d.uLightness,v.lightness),e.uniform1f(d.uRecolour,v.amount),e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null))},setColour(i){v=U[i]}}}function ut(t,o){let r=0,n=-1;const e=()=>{if(r<=0)return 0;const l=window.scrollY/r;return l<0?0:l>1?1:l},s=()=>{const l=e();Math.abs(l-n)<=1e-5||(n=l,o(l))},p=()=>{r=t.getBoundingClientRect().height-window.innerHeight,s()};p(),window.addEventListener("scroll",s,{passive:!0}),window.addEventListener("resize",p),new ResizeObserver(p).observe(t)}function T(t){const o=document.querySelector(t);if(!o)throw new Error(`The page is missing ${t}`);return o}function B(t){const o=t.querySelector("h1");o&&(o.textContent="손으로 짠 버터크림 장미"),t.querySelector(".words-sub")?.remove()}function N(t,o){t.style.opacity=o.toFixed(3),t.style.visibility=o>.001?"visible":"hidden",t.style.pointerEvents=o>.5?"auto":"none"}async function ct(){const t=document.documentElement,o=T(".scroll"),r=T(".stage"),n=T(".rose-canvas"),e=T(".tip"),s=T(".words-open"),p=T(".words-close"),l=T(".stage-line"),d=T(".stage-name"),g=T(".stage-count"),S=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let _=S?1:0,u=!1,v=-1,O=()=>{};const A=()=>{u||(u=!0,requestAnimationFrame(()=>{u=!1,O()}))},L=await st(r,n,e,A);if(!L){t.classList.add("still"),B(s);return}t.classList.add("painted");const i=a=>{if(N(s,S?1:a.openWords),N(p,a.closeWords),N(l,S?0:a.stageLine),a.stage!==v){v=a.stage;const h=Z[a.stage];d.textContent=h?.name??"",g.textContent=h?.count??""}};O=()=>{const a=et(_);L.draw(a),i(a)};for(const a of document.querySelectorAll('input[name="rose-colour"]'))a.addEventListener("change",()=>{!a.checked||!$(a.value)||(L.setColour(a.value),A())});if(S){t.classList.add("reduced-motion"),B(s),A();return}ut(o,a=>{_=a,A()}),A()}ct();
