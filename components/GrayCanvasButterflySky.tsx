"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { createCloudSky } from "@/lib/butterfly/createCloudSky";
import {
  createGlassApplyButton,
  type GlassApplyButton,
} from "@/lib/butterfly/createGlassApplyButton";
import { BUTTERFLY_SPECIES } from "@/lib/butterfly/species";
import { withBasePath } from "@/lib/withBasePath";
import styles from "./GrayCanvasButterflySky.module.css";

/** Target wing span in scene units after GLB normalization (default demo used 3.2). */
const BUTTERFLY_MODEL_SPAN = 4.2;

type ButterflyRuntime = {
  group: THREE.Group;
  button: HTMLButtonElement;
  u: number;
  v: number;
  size: number;
  index: number;
  design: number;
  hover: boolean;
  phase: number;
  pulse: number;
  arrived: boolean;
  projected: THREE.Vector3;
  phaseOffset: number;
  model?: THREE.Object3D;
  visual?: THREE.Group;
  mixer?: THREE.AnimationMixer;
  fly?: THREE.AnimationAction;
  glide?: THREE.AnimationAction;
};

export function GrayCanvasButterflySky() {
  const skyRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const targetsRef = useRef<HTMLDivElement>(null);
  const applyLinkRef = useRef<HTMLAnchorElement>(null);
  const noticeRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState<string | null>(null);

  useEffect(() => {
    const sky = skyRef.current;
    const host = hostRef.current;
    const targets = targetsRef.current;
    const notice = noticeRef.current;
    if (!sky || !host || !targets || !notice) return;

    let disposed = false;
    let raf = 0;
    let renderer: THREE.WebGLRenderer | undefined;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.2;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      host.append(renderer.domElement);
    } catch (error) {
      setFallback(
        "This layer needs WebGL. Try a browser with hardware acceleration enabled.",
      );
      console.warn("Butterfly sky could not start.", error);
      return;
    }

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let resizeObserver: ResizeObserver | undefined;
    const lifetimeTimers: Array<() => void> = [];

    const start = async () => {
      const scene = new THREE.Scene();
      const cloudSky = createCloudSky(renderer, scene);
      let cloudTime = 0;
      const camera = new THREE.PerspectiveCamera(30.14, 2, 0.1, 100);
      camera.position.z = 26;
      camera.updateMatrixWorld();

      scene.add(new THREE.HemisphereLight(0xf3f9ff, 0x86959a, 1.5));
      const sun = new THREE.DirectionalLight(0xfff2da, 2.8);
      sun.position.set(-7, 10, 16);
      sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024);
      Object.assign(sun.shadow.camera, {
        left: -18,
        right: 18,
        top: 12,
        bottom: -12,
      });
      sun.shadow.bias = -0.0002;
      sun.shadow.normalBias = 0.018;
      scene.add(sun);
      const fill = new THREE.DirectionalLight(0xaddcff, 1.1);
      fill.position.set(6, -2, 8);
      scene.add(fill);

      const pmrem = new THREE.PMREMGenerator(renderer);
      const room = new RoomEnvironment();
      const environment = pmrem.fromScene(room, 0.04);
      scene.environment = environment.texture;
      scene.environmentIntensity = 0.45;
      room.dispose();
      pmrem.dispose();

      let width = 1;
      let height = 600;
      let halfWidth = 14;
      let time = 0;
      let paused = reducedMotion.matches;
      let visible = true;
      let last = performance.now();
      const butterflies: ButterflyRuntime[] = [];
      const applyHit = applyLinkRef.current;
      let glassApply: GlassApplyButton | undefined;
      if (applyHit) {
        glassApply = createGlassApplyButton(scene, camera, applyHit);
      }

      const resize = () => {
        width = sky.clientWidth;
        height = sky.clientHeight;
        halfWidth = (width / height) * 7;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer!.setSize(width, height);
        glassApply?.resize(width, height);
        render(0);
      };

      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(sky);
      resize();

      const loader = new GLTFLoader();
      const models = await Promise.all(
        BUTTERFLY_SPECIES.map(async (item) => {
          const url = withBasePath(`/models/${item.file}.glb`);
          const gltf = await loader.loadAsync(url);
          const bounds = new THREE.Box3().setFromObject(gltf.scene);
          const size = bounds.getSize(new THREE.Vector3());
          gltf.scene.traverse((node) => {
            if (!(node as THREE.Mesh).isMesh) return;
            const mesh = node as THREE.Mesh;
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            const materials = Array.isArray(mesh.material)
              ? mesh.material
              : [mesh.material];
            for (const material of materials) {
              if (!(material instanceof THREE.Material)) continue;
              const map = (material as THREE.MeshStandardMaterial).map;
              if (map) {
                map.anisotropy = Math.min(
                  8,
                  renderer.capabilities.getMaxAnisotropy(),
                );
              }
              if (material.name.startsWith("Wing")) {
                (material as THREE.MeshStandardMaterial).roughness =
                  item.file.includes("morpho") ? 0.36 : 0.62;
                (material as THREE.MeshStandardMaterial).normalScale?.set(
                  0.8,
                  0.8,
                );
              }
            }
          });
          return {
            gltf,
            center: bounds.getCenter(new THREE.Vector3()),
            normalization:
              BUTTERFLY_MODEL_SPAN / Math.max(size.x, size.z),
          };
        }),
      );

      if (disposed) return;

      time = 0;
      const locations: Array<[number, number, number]> = [
        [0.24, 0.32, 0.87],
        [0.72, 0.25, 0.73],
        [0.85, 0.55, 0.82],
        [0.51, 0.57, 1.03],
        [0.74, 0.76, 0.67],
        [0.33, 0.77, 0.68],
        [0.46, 0.17, 0.51],
        [0.12, 0.65, 0.53],
        [0.91, 0.18, 0.45],
      ];

      const installModel = (b: ButterflyRuntime) => {
        if (b.mixer) {
          b.mixer.stopAllAction();
          b.mixer.uncacheRoot(b.model!);
        }
        if (b.visual) b.group.remove(b.visual);

        const { gltf, center, normalization } = models[b.design]!;
        const model = clone(gltf.scene);
        const offset = new THREE.Group();
        offset.position.copy(center).negate();
        offset.add(model);
        const visual = new THREE.Group();
        visual.add(offset);
        visual.scale.setScalar(normalization);
        visual.quaternion.setFromEuler(
          new THREE.Euler(Math.PI / 2, Math.PI, 0),
        );
        b.group.add(visual);
        b.model = model;
        b.visual = visual;
        b.mixer = new THREE.AnimationMixer(model);
        b.fly = b.mixer.clipAction(
          THREE.AnimationClip.findByName(gltf.animations, "Fly")!,
        );
        b.glide = b.mixer.clipAction(
          THREE.AnimationClip.findByName(gltf.animations, "Glide")!,
        );
        b.fly.play();
        b.glide.play();
        b.fly.time = b.phaseOffset % b.fly.getClip().duration;
        b.glide.setEffectiveWeight(0);
        b.mixer.update(0);
        b.button.setAttribute(
          "aria-label",
          `Butterfly ${b.index + 1}: ${BUTTERFLY_SPECIES[b.design]!.name}. Change wing design`,
        );
        b.button.dataset.design = BUTTERFLY_SPECIES[b.design]!.file;
      };

      locations.forEach(([u, v, size], index) => {
        const group = new THREE.Group();
        scene.add(group);
        const button = document.createElement("button");
        button.type = "button";
        button.className = styles.butterflyTarget;
        targets.append(button);

        const b: ButterflyRuntime = {
          group,
          button,
          u,
          v,
          size,
          index,
          design: [1, 4, 1, 1, 0, 4, 1, 3, 1][index]!,
          hover: false,
          phase: index * 1.83,
          pulse: 0,
          arrived: reducedMotion.matches,
          projected: new THREE.Vector3(),
          phaseOffset: index * 0.087,
        };
        installModel(b);

        const onEnter = () => {
          b.hover = true;
        };
        const onLeave = () => {
          b.hover = false;
        };
        button.addEventListener("pointerenter", onEnter);
        button.addEventListener("focus", onEnter);
        button.addEventListener("pointerleave", onLeave);
        button.addEventListener("blur", onLeave);
        const onClick = () => {
          b.design = (b.design + 1) % BUTTERFLY_SPECIES.length;
          installModel(b);
          b.pulse = 1;
          notice.textContent = BUTTERFLY_SPECIES[b.design]!.name;
          if (paused) render(0);
        };
        button.addEventListener("click", onClick);

        lifetimeTimers.push(() => {
          button.removeEventListener("click", onClick);
          button.removeEventListener("pointerenter", onEnter);
          button.removeEventListener("focus", onEnter);
          button.removeEventListener("pointerleave", onLeave);
          button.removeEventListener("blur", onLeave);
        });
        butterflies.push(b);
      });

      const onReducedMotion = (e: MediaQueryListEvent) => {
        paused = e.matches;
      };
      reducedMotion.addEventListener("change", onReducedMotion);
      lifetimeTimers.push(() =>
        reducedMotion.removeEventListener("change", onReducedMotion),
      );

      const onVisibility = () => {
        visible = !document.hidden;
        last = performance.now();
      };
      document.addEventListener("visibilitychange", onVisibility);
      lifetimeTimers.push(() =>
        document.removeEventListener("visibilitychange", onVisibility),
      );

      const onContextLost = (e: Event) => {
        e.preventDefault();
        setFallback("WebGL context lost. Refresh to restore butterflies.");
      };
      const onContextRestored = () => setFallback(null);
      renderer.domElement.addEventListener("webglcontextlost", onContextLost);
      renderer.domElement.addEventListener(
        "webglcontextrestored",
        onContextRestored,
      );
      lifetimeTimers.push(() => {
        renderer.domElement.removeEventListener(
          "webglcontextlost",
          onContextLost,
        );
        renderer.domElement.removeEventListener(
          "webglcontextrestored",
          onContextRestored,
        );
      });

      function render(dt: number) {
        time += dt;
        cloudTime += dt;
        cloudSky.render(cloudTime, width, height);
        glassApply?.update(dt);

        for (const b of butterflies) {
          const small = width < 700;
          const i = b.index;
          const t = time;
          const duration = 13 + (i % 5) * 2.2;
          const tripTime = t + i * 2.63;
          const cycle = Math.floor(tripTime / duration);
          const progress = (tripTime / duration) % 1;
          const seed = (n: number) => {
            const value = Math.sin(n * 127.1 + i * 311.7) * 43758.5453;
            return value - Math.floor(value);
          };
          const vertical = i % 4 === 3;
          const direction = i % 2 ? -1 : 1;
          const start = new THREE.Vector2(
            vertical ? (seed(cycle + 1) - 0.5) * 1.5 : -1.35 * direction,
            vertical ? -1.45 * direction : (seed(cycle + 2) - 0.5) * 1.5,
          );
          const end = new THREE.Vector2(
            vertical ? (seed(cycle + 3) - 0.5) * 1.5 : 1.35 * direction,
            vertical ? 1.45 * direction : (seed(cycle + 4) - 0.5) * 1.5,
          );
          const bend = (seed(cycle + 5) - 0.5) * 1.3;
          const c1 = start
            .clone()
            .lerp(end, 0.32)
            .add(
              new THREE.Vector2(vertical ? bend : 0, vertical ? 0 : bend),
            );
          const c2 = start
            .clone()
            .lerp(end, 0.68)
            .add(
              new THREE.Vector2(
                vertical ? -bend * 0.7 : 0,
                vertical ? 0 : -bend * 0.7,
              ),
            );
          const path = new THREE.CubicBezierCurve(start, c1, c2, end);
          const point = path.getPoint(progress);
          const tangent = path.getTangent(progress);
          const depth = Math.sin(progress * Math.PI * 2 + i) * 2.6 + Math.sin(i * 2) * 0.7;
          const depthRatio = (26 - depth) / 26;
          const flutter = Math.sin(t * 2.7 + i) * 0.065;
          b.group.position.set(
            point.x * halfWidth * depthRatio,
            (point.y * 7 + flutter) * depthRatio,
            depth,
          );
          b.group.rotation.set(
            -0.19 + Math.sin(t * 0.7 + i) * 0.28,
            Math.sin(t * 0.49 + i * 2.3) * 0.5,
            Math.atan2(-tangent.x * halfWidth, tangent.y * 7) +
              Math.sin(t * 1.1 + i) * 0.1,
          );
          const glideWeight =
            (1 -
              THREE.MathUtils.smoothstep(
                Math.sin(t * 1.03 + i),
                -0.97,
                -0.64,
              )) *
            0.87;
          b.fly!.setEffectiveWeight(1 - glideWeight);
          b.glide!.setEffectiveWeight(glideWeight);
          b.mixer!.timeScale = 0.95 + (i % 3) * 0.1;
          b.mixer!.update(dt);
          b.pulse = Math.max(0, b.pulse - dt * 1.8);
          b.group.scale.setScalar(
            b.size *
              (small ? 0.76 : 1) *
              (1 + Math.sin(b.pulse * Math.PI) * 0.11),
          );
          b.group.updateMatrixWorld();
          b.projected.copy(b.group.position).project(camera);
          const x = (b.projected.x * 0.5 + 0.5) * width;
          const y = (-b.projected.y * 0.5 + 0.5) * height;
          const hitSize = Math.max(
            48,
            b.size * (small ? 0.76 : 1) * 125 * (26 / (26 - depth)),
          );
          b.button.style.width = `${hitSize}px`;
          b.button.style.height = `${hitSize}px`;
          b.button.style.transform = `translate(${x - hitSize / 2}px,${y - hitSize / 2}px)`;
          b.button.style.visibility =
            Math.abs(b.projected.x) < 1.15 && Math.abs(b.projected.y) < 1.2
              ? "visible"
              : "hidden";
          b.button.style.zIndex = String(100 + Math.round(depth * 10));
        }
        renderer?.render(scene, camera);
      }

      function animate(now: number) {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        if (visible && !paused && !disposed) render(dt);
        raf = requestAnimationFrame(animate);
      }

      render(0);
      raf = requestAnimationFrame(animate);

      lifetimeTimers.push(() => {
        cancelAnimationFrame(raf);
        glassApply?.dispose();
      });
    };

    start().catch((error) => {
      setFallback("The butterfly models could not load. Please refresh.");
      console.error("Butterfly model loading failed.", error);
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      resizeObserver?.disconnect();
      for (const cleanup of lifetimeTimers) cleanup();
      targets.replaceChildren();
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, []);

  return (
    <div ref={skyRef} className={styles.sky} aria-label="Interactive butterflies">
      <div ref={hostRef} className={styles.canvasHost} aria-hidden />
      <div
        ref={targetsRef}
        className={styles.targets}
        aria-label="Butterflies"
      />
      <a
        ref={applyLinkRef}
        href="https://www.figma.com/careers/#job-openings"
        className={styles.applyLink}
        aria-label="Join the team"
      >
        <span className={styles.srOnly}>Join the team</span>
      </a>
      <div
        ref={noticeRef}
        className={styles.srOnly}
        role="status"
        aria-live="polite"
      />
      {fallback ? (
        <p className={styles.fallback} role="alert">
          {fallback}
        </p>
      ) : null}
    </div>
  );
}