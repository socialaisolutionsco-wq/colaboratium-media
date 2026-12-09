// Acabado de imagen (último paso del render): rayos de luz hacia el sol, destello de lente, aberración cromática,
// gradación de color, viñeta, grano de película y el golpe de zoom con desenfoque radial en cada corte de toma.
import * as THREE from 'three';
export const ACABADO = {
  uniforms: {tDiffuse: {value: null}, uT: {value: 0}, uRayos: {value: 0}, uFlare: {value: 0}, uPunch: {value: 0}, uPre: {value: 0}, uAsp: {value: 16 / 9}, uSol: {value: new THREE.Vector2(.5, .7)}, uTinte: {value: new THREE.Color(0xffd9a0)}, uGrano: {value: .03}, uVin: {value: .3}},
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: `
uniform sampler2D tDiffuse; uniform float uT, uRayos, uFlare, uPunch, uPre, uAsp, uGrano, uVin; uniform vec2 uSol; uniform vec3 uTinte; varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
vec3 tx(vec2 uv){ return texture2D(tDiffuse, clamp(uv, .001, .999)).rgb; }
void main(){
  float mv = uPunch + uPre; vec2 c = (vUv - .5) * (1. - .07 * uPunch - .05 * uPre), uv = c + .5; vec2 ca = c * vec2(1., uAsp); float r2 = dot(ca, ca);
  float ab = .0018 + .0035 * r2 + .012 * mv; vec3 col;
  if (mv < .002) col = vec3(tx(uv + c * ab).r, tx(uv).g, tx(uv - c * ab).b);
  else { col = vec3(0.); for (int i = 0; i < 6; i++){ float k = float(i) / 5. - .5; vec2 o = c * mv * .09 * k; col += vec3(tx(uv + o + c * ab).r, tx(uv + o).g, tx(uv + o - c * ab).b); } col /= 6.; }
  if (uRayos > 0.){ vec2 st = (uSol - uv) / 16. * .9, p = uv; float w = 1.; vec3 acc = vec3(0.);
    for (int i = 0; i < 16; i++){ p += st; vec3 s = tx(p); float l = max(max(s.r, s.g), s.b); acc += s * smoothstep(.6, .97, l) * w; w *= .935; }
    col += acc / 16. * uRayos * mix(vec3(1.), uTinte, .6) * 1.5; }
  if (uFlare > 0.){ float vis = smoothstep(.5, .9, dot(tx(uSol), vec3(.3333))); vec2 ds = (uv - uSol) * vec2(1., uAsp), ax = vec2(.5) - uSol; float gh = 0.;
    float raya = exp(-abs(ds.y) * 80.) * exp(-abs(ds.x) * 2.4) + .5 * exp(-abs(ds.x) * 90.) * exp(-abs(ds.y) * 5.);
    for (int i = 1; i <= 3; i++){ float fi = float(i); vec2 gp = uSol + ax * (fi * .64); gh += smoothstep(.035 + .03 * fi, 0., length((uv - gp) * vec2(1., uAsp))) * .16 / fi; }
    col += (raya * .5 * vec3(.6, .78, 1.) + gh * mix(vec3(1.), uTinte, .7)) * vis * uFlare; }
  col = mix(col, col * col * (3. - 2. * col), .16) * .975 + .014; float l = dot(col, vec3(.299, .587, .114)); col = mix(vec3(l), col, 1.14);
  col *= mix(vec3(.95, 1., 1.06), vec3(1.05, 1., .95), smoothstep(.12, .7, l));
  col *= 1. - smoothstep(.42, 1.15, r2) * uVin;
  col += (h(vUv * vec2(1080., 1920.) + fract(uT * 7.31) * 113.) - .5) * uGrano;
  col += uPunch * .08;
  gl_FragColor = vec4(col, 1.);
}`};
