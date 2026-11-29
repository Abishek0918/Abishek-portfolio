// GLSL for the scroll-morphing particle field.
//
// Every particle evaluates two procedural presets (the one we're leaving and
// the one we're heading to) and blends between them with a per-particle
// stagger, so shapes dissolve into dust and re-condense like on remix.run.
//
// Presets (index = landing section):
//   0 Hero      – neural sphere with firing synapse arcs
//   1 About     – DNA double helix
//   2 Projects  – feed-forward neural network with travelling signals
//   3 Skills    – ball-and-stick molecule (caffeine — fuel for engineers)
//   4 Journey   – spiral galaxy
//   5 Contact   – black hole: accretion disk, lensed halo, photon ring

// ── Molecule data (caffeine-ish), generated into GLSL constants ─────────────
// type: 0 = C, 1 = N, 2 = O, 3 = H
const S = 4.6;
const atoms: [number, number, number, number][] = [
  [-2.288, 0.7, 0, 0], // 0 C (fused)
  [-3.5, 1.4, 0, 1], // 1 N
  [-4.712, 0.7, 0, 0], // 2 C
  [-4.712, -0.7, 0, 1], // 3 N
  [-3.5, -1.4, 0, 0], // 4 C
  [-2.288, -0.7, 0, 0], // 5 C (fused)
  [-0.957, 1.132, 0, 1], // 6 N
  [-0.135, 0, 0, 0], // 7 C
  [-0.957, -1.132, 0, 1], // 8 N
  [-5.751, 1.3, 0, 2], // 9 O
  [-3.5, -2.6, 0, 2], // 10 O
  [-3.5, 2.8, 0, 0], // 11 CH3
  [-5.924, -1.4, 0, 0], // 12 CH3
  [-0.524, -2.463, 0, 0], // 13 CH3
  [1.0, 0, 0, 3], // 14 H
  [-4.1, 3.3, 0.7, 3], // 15
  [-2.9, 3.3, 0.7, 3], // 16
  [-3.5, 3.0, -1.0, 3], // 17
  [-6.5, -0.8, 0.7, 3], // 18
  [-6.3, -2.3, 0.6, 3], // 19
  [-6.0, -1.5, -1.05, 3], // 20
  [0.5, -2.6, 0.6, 3], // 21
  [-0.9, -3.4, 0.5, 3], // 22
  [-0.6, -2.6, -1.1, 3], // 23
];
const bonds: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0],
  [0, 6], [6, 7], [7, 8], [8, 5],
  [2, 9], [4, 10], [1, 11], [3, 12], [8, 13], [7, 14],
  [11, 15], [11, 16], [11, 17], [12, 18], [12, 19], [12, 20], [13, 21], [13, 22], [13, 23],
];
const f = (n: number) => n.toFixed(3);
const ATOMS_GLSL = `const int ATOM_N = ${atoms.length};
const vec4 ATOMS[${atoms.length}] = vec4[${atoms.length}](${atoms
  .map(([x, y, z, t]) => `vec4(${f((x + 3.0) * S)}, ${f(y * S)}, ${f(z * S)}, ${f(t)})`)
  .join(",")});
const int BOND_N = ${bonds.length};
const vec2 BONDS[${bonds.length}] = vec2[${bonds.length}](${bonds
  .map(([a, b]) => `vec2(${f(a)}, ${f(b)})`)
  .join(",")});`;

export const particleVertex = /* glsl */ `
uniform float uTime;
uniform float uMix;
uniform int uA;
uniform int uB;
uniform float uSize;
uniform float uPixelRatio;
uniform float uOffset;     // 1 on wide screens, 0 on narrow: shifts shapes beside cards
uniform float uBH;         // 0..1 black-hole presence
uniform float uBHRad;      // projected horizon radius in NDC-y units
uniform vec2  uBHClip;     // horizon centre in NDC
uniform float uAspect;
uniform vec3  uCamPos;
uniform vec3  uMouse;
uniform float uMouseStrength;
uniform float uIntensity;

attribute vec4 aRand;
attribute float aIndex;

varying vec3 vColor;
varying float vAlpha;

#define PI 3.14159265359
#define TAU 6.28318530718

${ATOMS_GLSL}

const vec3 BLUE   = vec3(0.176, 0.675, 0.976);
const vec3 GREEN  = vec3(0.486, 0.914, 0.353);
const vec3 YELLOW = vec3(1.0, 0.875, 0.373);
const vec3 PINK   = vec3(0.98, 0.451, 0.855);
const vec3 RED    = vec3(1.0, 0.235, 0.196);
const vec3 ICE    = vec3(0.78, 0.88, 1.0);

float h(float n) { return fract(sin(n * 12.9898 + 78.233) * 43758.5453); }
float gauss(float s) { return (h(s) + h(s + 1.7) + h(s + 3.1) - 1.5) * 1.15; }

mat3 rotY(float a) { float c = cos(a), s = sin(a); return mat3(c, 0., -s, 0., 1., 0., s, 0., c); }
mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1., 0., 0., 0., c, s, 0., -s, c); }
mat3 rotZ(float a) { float c = cos(a), s = sin(a); return mat3(c, s, 0., -s, c, 0., 0., 0., 1.); }

vec3 sphereDir(float u, float v) {
  float th = u * TAU;
  float ph = acos(2.0 * v - 1.0);
  return vec3(sin(ph) * cos(th), cos(ph), sin(ph) * sin(th));
}

// ── 0: neural sphere ────────────────────────────────────────────────────────
void neuralSphere(vec4 r, float fi, out vec3 p, out vec3 c, out float s, out float a) {
  if (r.w < 0.7) {
    vec3 n = sphereDir(r.y, r.z);
    float ridge = sin(n.x * 7.0 + uTime * 0.4) * sin(n.y * 9.0) * sin(n.z * 8.0 - uTime * 0.3);
    float R = 21.0 + ridge * 2.4 + (h(fi * 1.3) - 0.5) * 1.4;
    p = n * R;
    float k = smoothstep(0.1, 1.0, ridge * 0.5 + 0.5);
    c = mix(BLUE * 0.75, ICE, k);
    a = 0.45 + 0.35 * k;
    s = 0.9;
  } else {
    float e = floor(h(fi * 2.1) * 260.0);
    vec3 A = sphereDir(h(e * 3.1), h(e * 5.7));
    vec3 B = sphereDir(h(e * 7.3), h(e * 9.9));
    float t = h(fi * 4.3);
    vec3 m = mix(A, B, t);
    vec3 d = length(m) > 0.05 ? normalize(m) : A;
    p = d * (21.0 + 8.0 * sin(PI * t));
    float pulse = fract(uTime * 0.35 + h(e * 1.7));
    float glow = smoothstep(0.07, 0.0, abs(t - pulse));
    c = mix(BLUE * 0.55, mix(PINK, vec3(1.0), 0.3), glow);
    a = 0.28 + glow * 0.9;
    s = 0.75 + glow * 1.4;
  }
  p = rotY(uTime * 0.08) * rotX(0.25) * p;
  p.y -= 12.0 * uOffset;
}

// ── 1: DNA double helix ─────────────────────────────────────────────────────
void dna(vec4 r, float fi, out vec3 p, out vec3 c, out float s, out float a) {
  float sn = r.y * 2.0 - 1.0;
  float R = 8.5;
  float twist = 4.2 * PI;
  float spin = uTime * 0.45;
  vec3 jit = (vec3(h(fi * 1.1), h(fi * 1.7), h(fi * 2.3)) - 0.5) * 1.6;
  s = 1.0; a = 0.6;
  if (r.w < 0.34) {
    float ph = sn * twist + spin;
    p = vec3(R * cos(ph), sn * 34.0, R * sin(ph)) + jit;
    c = GREEN;
  } else if (r.w < 0.68) {
    float ph = sn * twist + spin + PI;
    p = vec3(R * cos(ph), sn * 34.0, R * sin(ph)) + jit;
    c = BLUE;
  } else if (r.w < 0.93) {
    float pairs = 30.0;
    float pair = floor(r.y * pairs);
    float sp = (pair + 0.5) / pairs * 2.0 - 1.0;
    float ph = sp * twist + spin;
    vec3 A = vec3(R * cos(ph), sp * 34.0, R * sin(ph));
    vec3 B = vec3(-A.x, A.y, -A.z);
    float t = r.z;
    p = mix(A, B, t) + jit * 0.3;
    c = mod(pair, 2.0) < 1.0 ? YELLOW : PINK;
    if (mod(pair, 4.0) < 1.0) c = RED;
    float gap = smoothstep(0.0, 0.08, abs(t - 0.5));
    a = 0.65 * gap + 0.05;
    s = 0.9;
  } else {
    float ang = r.z * TAU + uTime * 0.1;
    float rad = 12.0 + h(fi * 3.3) * 10.0;
    p = vec3(cos(ang) * rad, sn * 40.0, sin(ang) * rad);
    c = ICE;
    a = 0.25;
    s = 0.7;
  }
  p = rotZ(-0.42) * rotX(0.2) * p;
  p.x += 22.0 * uOffset;
}

// ── 2: neural network ───────────────────────────────────────────────────────
float layerCount(float k) {
  if (k < 0.5) return 6.0;
  if (k < 1.5) return 11.0;
  if (k < 2.5) return 11.0;
  if (k < 3.5) return 8.0;
  return 3.0;
}
vec3 nodePos(float k, float i) {
  float n = layerCount(k);
  float ang = i / n * TAU + k * 0.35;
  float rad = n < 4.0 ? 5.0 : 3.0 + n * 1.05;
  return vec3((k - 2.0) * 15.0, cos(ang) * rad, sin(ang) * rad);
}
void neuralNet(vec4 r, float fi, out vec3 p, out vec3 c, out float s, out float a) {
  if (r.w < 0.3) {
    float k = floor(h(fi * 1.9) * 5.0);
    float i = floor(h(fi * 2.7) * layerCount(k));
    vec3 g = vec3(gauss(fi * 1.3), gauss(fi * 2.9), gauss(fi * 4.1));
    p = nodePos(k, i) + g * 0.85;
    float beat = 0.5 + 0.5 * sin(uTime * 2.0 - k * 1.2 + i);
    c = mix(ICE, vec3(1.0), beat);
    a = 0.14 + 0.16 * beat;
    s = 0.9;
  } else {
    float k = floor(h(fi * 3.1) * 4.0);
    float i = floor(h(fi * 3.7) * layerCount(k));
    float j = floor(h(fi * 4.9) * layerCount(k + 1.0));
    float e = k * 200.0 + i * 13.0 + j;
    float t = r.z;
    p = mix(nodePos(k, i), nodePos(k + 1.0, j), t);
    p += (vec3(h(fi * 5.3), h(fi * 6.1), h(fi * 6.7)) - 0.5) * 0.35;
    float pulse = fract(uTime * 0.5 - k * 0.25 + h(e) * 0.5);
    float glow = smoothstep(0.06, 0.0, abs(t - pulse));
    c = mix(BLUE * 0.7, YELLOW, glow);
    a = 0.26 + glow * 0.8;
    s = 0.7 + glow * 1.3;
  }
  p = rotY(sin(uTime * 0.15) * 0.45 + 0.5) * rotX(0.15) * p;
}

// ── 3: molecule ─────────────────────────────────────────────────────────────
vec3 atomColor(float t) {
  if (t < 0.5) return vec3(0.82, 0.88, 1.0);
  if (t < 1.5) return BLUE;
  if (t < 2.5) return RED;
  return vec3(0.75, 0.78, 0.85);
}
float atomRadius(float t) {
  if (t < 0.5) return 2.6;
  if (t < 1.5) return 2.5;
  if (t < 2.5) return 2.7;
  return 1.4;
}
void molecule(vec4 r, float fi, out vec3 p, out vec3 c, out float s, out float a) {
  if (r.w < 0.58) {
    int idx = int(floor(h(fi * 1.7) * float(ATOM_N)));
    vec4 at = ATOMS[idx];
    vec3 d = sphereDir(r.y, r.z);
    float rr = atomRadius(at.w) * pow(h(fi * 2.2), 0.25);
    p = at.xyz + d * rr;
    float rim = pow(rr / atomRadius(at.w), 3.0);
    c = mix(atomColor(at.w), vec3(1.0), 0.25 * rim);
    a = 0.35 + 0.4 * rim;
    s = 1.0;
  } else if (r.w < 0.9) {
    int bi = int(floor(h(fi * 2.9) * float(BOND_N)));
    vec2 b = BONDS[bi];
    vec4 A = ATOMS[int(b.x)];
    vec4 B = ATOMS[int(b.y)];
    vec3 g = vec3(gauss(fi * 3.3), gauss(fi * 4.4), gauss(fi * 5.5)) * 0.32;
    p = mix(A.xyz, B.xyz, r.z) + g;
    c = mix(atomColor(A.w), atomColor(B.w), r.z) * 0.7;
    a = 0.4;
    s = 0.8;
  } else {
    // electron cloud orbiting the molecule
    float ring = floor(h(fi * 6.1) * 3.0);
    float ang = r.z * TAU + uTime * (0.6 + ring * 0.2);
    float rad = 26.0 + ring * 3.0 + gauss(fi * 7.7) * 0.6;
    p = rotX(ring * 1.05) * rotZ(ring * 0.6) * vec3(cos(ang) * rad, 0.0, sin(ang) * rad);
    float head = smoothstep(0.85, 1.0, fract(r.z * 3.0 - uTime * 0.3));
    c = mix(GREEN * 0.5, GREEN, head);
    a = 0.2 + head * 0.7;
    s = 0.7 + head;
  }
  p = rotY(uTime * 0.15) * rotX(0.5 + sin(uTime * 0.12) * 0.35) * p;
}

// ── 4: spiral galaxy ────────────────────────────────────────────────────────
void galaxy(vec4 r, float fi, out vec3 p, out vec3 c, out float s, out float a) {
  if (r.w < 0.15) {
    vec3 g = vec3(gauss(fi * 1.2), gauss(fi * 2.3) * 0.55, gauss(fi * 3.4));
    p = g * 4.5;
    c = mix(vec3(1.0, 0.85, 0.6), vec3(1.0), h(fi * 4.5) * 0.5);
    a = 0.22;
    s = 1.0;
  } else {
    float rad = 3.0 + 32.0 * pow(r.y, 0.85);
    float arm = floor(r.z * 3.0);
    float th = arm * TAU / 3.0 + rad * 0.19 - uTime * 0.6 / (rad * 0.12 + 1.0);
    th += gauss(fi * 5.6) * (0.28 + 0.15 / (rad * 0.1 + 0.5));
    float y = gauss(fi * 6.7) * 0.9 * (1.0 - rad / 40.0);
    p = vec3(cos(th) * rad, y, sin(th) * rad);
    c = mix(ICE, BLUE, smoothstep(6.0, 18.0, rad));
    c = mix(c, PINK, smoothstep(20.0, 34.0, rad) * 0.6);
    a = 0.26 + 0.14 * smoothstep(8.0, 20.0, rad);
    s = 0.85;
    if (h(fi * 8.8) < 0.035) { c = PINK; a = 0.9; s = 1.6; }
  }
  p = rotZ(0.35) * rotX(1.0) * p;
  p.x -= 22.0 * uOffset;
}

// ── 5: black hole ───────────────────────────────────────────────────────────
vec3 diskColor(float temp) {
  vec3 col = mix(vec3(0.55, 0.08, 0.02), vec3(1.0, 0.42, 0.06), smoothstep(0.0, 0.55, temp));
  return mix(col, vec3(1.0, 0.86, 0.6), smoothstep(0.65, 1.0, temp));
}
void blackHole(vec4 r, float fi, out vec3 p, out vec3 c, out float s, out float a) {
  float Rs = 7.0;
  vec3 fwd = normalize(-uCamPos);
  vec3 right = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(right, fwd);
  if (r.w < 0.6) {
    // accretion disk: Keplerian orbits, hot inner edge, Doppler-beamed approaching side
    float rad = Rs * 2.3 + Rs * 6.8 * pow(r.y, 1.35);
    if (h(fi * 3.3) < 0.18) {
      float fl = fract(uTime * 0.05 + r.y);
      rad = mix(Rs * 9.0, Rs * 1.9, fl * fl);
    }
    float om = 1.3 * pow(Rs * 2.3 / rad, 1.5);
    float th = r.z * TAU + uTime * om;
    // a few tight spiral density waves give the disk structure
    float wave = 0.5 + 0.5 * sin(th * 2.0 - log(rad) * 9.0 + uTime * 0.4);
    p = vec3(cos(th) * rad, gauss(fi * 4.1) * 0.1 * rad / Rs, sin(th) * rad);
    float temp = 1.0 - smoothstep(Rs * 2.0, Rs * 9.0, rad);
    c = diskColor(temp);
    vec3 vel = vec3(-sin(th), 0.0, cos(th));
    float dop = dot(vel, normalize(uCamPos - p));
    c *= 0.7 + 0.8 * max(dop, -0.35);
    c.b += 0.1 * max(dop, 0.0);
    a = (0.1 + temp * 0.22) * (0.55 + 0.45 * wave);
    s = 0.75 + temp * 0.5;
  } else if (r.w < 0.8) {
    // lensed image of the disk's far side, bent over and under the shadow
    float th = r.z * TAU;
    float rad = Rs * 1.2 + Rs * 1.6 * pow(r.y, 2.6);
    float orbit = th + uTime * 0.3 * pow(Rs * 1.22 / rad, 1.5);
    vec2 q = vec2(cos(orbit) * rad * 1.08, sin(orbit) * rad);
    p = right * q.x + up * q.y + fwd * 3.0;
    float temp = 1.0 - smoothstep(Rs * 1.2, Rs * 3.4, rad);
    c = diskColor(temp * 0.9);
    float vert = pow(abs(sin(orbit)), 1.5);
    a = (0.02 + 0.26 * vert * vert) * (0.4 + temp * 0.6);
    s = 0.7 + temp * 0.4;
  } else if (r.w < 0.83) {
    // photon ring
    float th = r.z * TAU + uTime * 0.8;
    float rad = Rs * 1.04 + gauss(fi * 2.2) * 0.08;
    p = right * cos(th) * rad + up * sin(th) * rad + fwd * 2.0;
    c = vec3(1.0, 0.82, 0.6);
    a = 0.22;
    s = 0.55;
  } else {
    // dust falling in from far away
    float fl = fract(uTime * 0.03 + r.y);
    float rad = mix(Rs * 16.0, Rs * 2.2, fl);
    float th = r.z * TAU + fl * 9.0;
    p = vec3(cos(th) * rad, gauss(fi * 9.1) * 3.0 * (1.0 - fl), sin(th) * rad);
    c = mix(vec3(0.45, 0.5, 0.95), vec3(1.0, 0.55, 0.3), fl);
    a = 0.05 + 0.15 * fl;
    s = 0.6;
  }
}

void preset(int id, vec4 r, float fi, out vec3 p, out vec3 c, out float s, out float a) {
  if (id == 0) neuralSphere(r, fi, p, c, s, a);
  else if (id == 1) dna(r, fi, p, c, s, a);
  else if (id == 2) neuralNet(r, fi, p, c, s, a);
  else if (id == 3) molecule(r, fi, p, c, s, a);
  else if (id == 4) galaxy(r, fi, p, c, s, a);
  else blackHole(r, fi, p, c, s, a);
}

void main() {
  float fi = aIndex;
  bool star = h(fi * 0.37 + 0.5) < 0.04;
  vec3 p; vec3 c; float s; float a;

  if (star) {
    vec3 d = sphereDir(aRand.y, aRand.z);
    p = d * (220.0 + 260.0 * aRand.w);
    c = mix(ICE, vec3(1.0, 0.92, 0.85), h(fi * 2.0));
    a = (0.35 + 0.45 * h(fi * 3.0)) * (0.65 + 0.35 * sin(uTime * 1.5 + fi));
    s = 0.0;
  } else {
    vec3 pA, cA, pB, cB; float sA, aA, sB, aB;
    preset(uA, aRand, fi, pA, cA, sA, aA);
    preset(uB, aRand, fi, pB, cB, sB, aB);
    float stagger = h(fi * 0.91);
    float t = clamp((uMix - stagger * 0.4) / 0.6, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    p = mix(pA, pB, t);
    c = mix(cA, cB, t);
    s = mix(sA, sB, t);
    a = mix(aA, aB, t);
    float dust = sin(PI * t);
    p += (vec3(h(fi * 5.1), h(fi * 6.2), h(fi * 7.3)) - 0.5) * 22.0 * dust;
    a *= 1.0 - 0.35 * dust;

    vec3 dm = p - uMouse;
    float L = length(dm);
    p += (L > 0.001 ? dm / L : vec3(0.0)) * uMouseStrength * 7.0 * smoothstep(14.0, 0.0, L);
  }

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mv;

  if (star) {
    gl_PointSize = (1.0 + 1.6 * h(fi * 4.0)) * uPixelRatio;
    if (uBH > 0.01 && clip.w > 0.0) {
      // weak gravitational lensing of the background stars
      vec2 ndc = clip.xy / clip.w;
      vec2 d = ndc - uBHClip;
      d.x *= uAspect;
      float rr = length(d);
      float rE = uBHRad * 2.2;
      float r2 = rr + uBH * rE * rE / max(rr, 0.002);
      d = d / max(rr, 0.0001) * r2;
      d.x /= uAspect;
      clip.xy = (uBHClip + d) * clip.w;
      a *= 1.0 + uBH * 1.5 * smoothstep(rE * 2.5, rE, r2);
    }
  } else {
    gl_PointSize = min(s * uSize * uPixelRatio * (260.0 / max(-mv.z, 1.0)), 6.0 * uPixelRatio);
  }

  gl_Position = clip;
  vColor = c;
  vAlpha = a * uIntensity;
}
`;

export const particleFragment = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 q = gl_PointCoord - 0.5;
  float d = length(q);
  if (d > 0.5) discard;
  float f = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(vColor, f * f * vAlpha);
}
`;
