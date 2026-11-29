"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { particleFragment, particleVertex } from "./particleShaders";
import { landingScroll, reducedMotion } from "@/lib/landingScroll";

const PRESET_COUNT = 6;
const BH_INDEX = 5;
const BH_RADIUS = 7.0;

/** Camera per preset: [position, target]. */
const CAMERAS: [THREE.Vector3Tuple, THREE.Vector3Tuple][] = [
  [[0, 4, 80], [0, -2, 0]],
  [[0, 0, 78], [0, 0, 0]],
  [[-8, 10, 74], [0, 0, 0]],
  [[0, 0, 78], [0, 0, 0]],
  [[0, 6, 80], [0, 0, 0]],
  [[0, 6, 66], [0, -1, 0]],
];

const ease = (t: number) => t * t * (3 - 2 * t);

type Props = {
  /** Hold one preset instead of following page scroll (used on project pages). */
  fixedPreset?: number;
  className?: string;
};

export function ParticleScene({ fixedPreset, className }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const narrow = window.matchMedia("(max-width: 768px)").matches;
    const lowPower = narrow || (navigator.hardwareConcurrency ?? 8) <= 4;
    const COUNT = lowPower ? 45000 : 130000;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: "high-performance" });
    } catch {
      setFailed(true);
      return;
    }
    const pixelRatio = Math.min(window.devicePixelRatio, lowPower ? 1.25 : 1.5);
    renderer.setPixelRatio(pixelRatio);
    renderer.setClearColor(0x000000, 1);
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, mount.clientWidth / mount.clientHeight, 0.1, 2000);

    // ── particles ──
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(COUNT * 3); // unused by shader, keeps three happy
    const rand = new Float32Array(COUNT * 4);
    const idx = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      rand[i * 4] = Math.random();
      rand[i * 4 + 1] = Math.random();
      rand[i * 4 + 2] = Math.random();
      rand[i * 4 + 3] = Math.random();
      idx[i] = i;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aRand", new THREE.BufferAttribute(rand, 4));
    geo.setAttribute("aIndex", new THREE.BufferAttribute(idx, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);

    const uniforms = {
      uTime: { value: 0 },
      uMix: { value: 0 },
      uA: { value: 0 },
      uB: { value: 1 },
      uSize: { value: lowPower ? 1.1 : 1.0 },
      uPixelRatio: { value: pixelRatio },
      uOffset: { value: 1 },
      uBH: { value: 0 },
      uBHRad: { value: 0.1 },
      uBHClip: { value: new THREE.Vector2() },
      uAspect: { value: 1 },
      uCamPos: { value: new THREE.Vector3() },
      uMouse: { value: new THREE.Vector3(9999, 9999, 9999) },
      uMouseStrength: { value: 0 },
      uIntensity: { value: lowPower ? 0.85 : 0.9 },
    };
    const mat = new THREE.ShaderMaterial({
      vertexShader: particleVertex,
      fragmentShader: particleFragment,
      uniforms,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    scene.add(points);

    // The event horizon: a black sphere that occludes whatever is behind it.
    const horizon = new THREE.Mesh(
      new THREE.SphereGeometry(1, 48, 32),
      new THREE.MeshBasicMaterial({ color: 0x000000 }),
    );
    horizon.renderOrder = -1;
    scene.add(horizon);

    // ── post ──
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomBase = lowPower ? 0.5 : 0.7;
    const bloom = new UnrealBloomPass(
      new THREE.Vector2(mount.clientWidth / 2, mount.clientHeight / 2),
      bloomBase,
      0.4,
      0.12,
    );
    composer.addPass(bloom);
    composer.addPass(new OutputPass());

    // ── sizing ──
    function resize() {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer.setSize(w, h);
      bloom.setSize(w / 2, h / 2);
      uniforms.uAspect.value = w / h;
      uniforms.uOffset.value = w >= 1024 ? 1 : 0;
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    // ── input ──
    const ndcMouse = new THREE.Vector2(9, 9);
    let mouseActive = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      ndcMouse.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
      mouseActive = 1;
    };
    const onLeave = () => (mouseActive = 0);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    const raycaster = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const hit = new THREE.Vector3();

    // ── scroll ──
    let targetMorph = fixedPreset ?? 0;
    let morph = targetMorph;
    const unsub =
      fixedPreset === undefined
        ? landingScroll().subscribe((s) => {
            targetMorph = s.morph;
          })
        : () => {};

    const camPos = new THREE.Vector3();
    const camTarget = new THREE.Vector3();
    const tmpA = new THREE.Vector3();
    const tmpB = new THREE.Vector3();
    const bhClip = new THREE.Vector3();

    let raf = 0;
    let last = performance.now();
    let time = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(mount);

    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (!visible || document.hidden) return;
      const rm = reducedMotion();
      time += dt * (rm ? 0.25 : 1);

      // Ease toward the scroll morph so fast flicks still read as a morph.
      morph += (targetMorph - morph) * (1 - Math.exp(-dt * (rm ? 20 : 3.2)));
      const m = Math.min(Math.max(morph, 0), PRESET_COUNT - 1);
      const a = Math.min(Math.floor(m), PRESET_COUNT - 2);
      const t = m - a;
      uniforms.uA.value = a;
      uniforms.uB.value = a + 1;
      uniforms.uMix.value = t;
      uniforms.uTime.value = time;

      // camera
      const et = ease(t);
      tmpA.fromArray(CAMERAS[a][0]);
      tmpB.fromArray(CAMERAS[a + 1][0]);
      camPos.lerpVectors(tmpA, tmpB, et);
      tmpA.fromArray(CAMERAS[a][1]);
      tmpB.fromArray(CAMERAS[a + 1][1]);
      camTarget.lerpVectors(tmpA, tmpB, et);
      // pull back on portrait screens so shapes still fit horizontally
      if (camera.aspect < 1) {
        const k = Math.pow(Math.max(camera.aspect, 0.45), -0.6);
        camPos.sub(camTarget).multiplyScalar(k).add(camTarget);
      }
      // gentle parallax with the pointer
      camPos.x += ndcMouse.x * mouseActive * 2.5;
      camPos.y += ndcMouse.y * mouseActive * 1.5;
      camera.position.copy(camPos);
      camera.lookAt(camTarget);
      camera.updateMatrixWorld();
      uniforms.uCamPos.value.copy(camPos);

      // black hole presence
      const bh = ease(Math.min(Math.max(m - (BH_INDEX - 1), 0), 1));
      uniforms.uBH.value = bh;
      horizon.scale.setScalar(Math.max(bh, 0.0001) * BH_RADIUS);
      horizon.visible = bh > 0.01;
      // Tighter bloom around the black hole so the shadow stays dark.
      bloom.strength = bloomBase * (1 - 0.4 * bh);
      bloom.threshold = 0.12 + 0.2 * bh;
      bhClip.set(0, 0, 0).project(camera);
      uniforms.uBHClip.value.set(bhClip.x, bhClip.y);
      const dist = camera.position.length();
      uniforms.uBHRad.value = BH_RADIUS / (dist * Math.tan((camera.fov * Math.PI) / 360));

      // pointer repulsion in world space on the z=0 plane
      raycaster.setFromCamera(ndcMouse, camera);
      if (raycaster.ray.intersectPlane(plane, hit)) uniforms.uMouse.value.copy(hit);
      const want = mouseActive * (rm ? 0 : 1) * (1 - bh);
      uniforms.uMouseStrength.value += (want - uniforms.uMouseStrength.value) * Math.min(dt * 4, 1);

      composer.render();
    }
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      unsub();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      geo.dispose();
      mat.dispose();
      horizon.geometry.dispose();
      (horizon.material as THREE.Material).dispose();
      composer.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [fixedPreset]);

  return (
    <div ref={mountRef} className={className} aria-hidden="true">
      {failed && <div className="static-starfield absolute inset-0" />}
    </div>
  );
}
