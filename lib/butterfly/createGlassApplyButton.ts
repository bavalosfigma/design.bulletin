import * as THREE from "three";

export type GlassApplyButton = {
  resize(viewWidth: number, viewHeight: number): void;
  update(dt: number): void;
  dispose(): void;
};

/** Glass pill “Join the team” control (from butterflydemo glass-button.js). */
export function createGlassApplyButton(
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  hitTarget: HTMLElement,
): GlassApplyButton {
  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 8);
  rotor.scale.setScalar(1.26);
  scene.add(rotor);

  const geometry = new THREE.CapsuleGeometry(0.7, 3.7, 12, 64);
  geometry.rotateZ(Math.PI / 2);
  const glass = new THREE.MeshPhysicalMaterial({
    color: "#f4f8fb",
    metalness: 0,
    roughness: 0.16,
    transmission: 0.94,
    thickness: 1.25,
    ior: 1.46,
    attenuationColor: new THREE.Color("#f3f7fa"),
    attenuationDistance: 1.7,
    clearcoat: 1,
    clearcoatRoughness: 0.14,
    envMapIntensity: 1.45,
    specularIntensity: 1,
  });
  const shell = new THREE.Mesh(geometry, glass);
  rotor.add(shell);

  const frostMaterial = new THREE.MeshPhysicalMaterial({
    color: "#ffffff",
    metalness: 0,
    roughness: 0.48,
    transmission: 0.82,
    thickness: 0.35,
    ior: 1.4,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
    envMapIntensity: 0.45,
  });
  const frost = new THREE.Mesh(geometry, frostMaterial);
  frost.scale.setScalar(1.006);
  rotor.add(frost);

  const rim = new THREE.Mesh(
    geometry,
    new THREE.MeshBasicMaterial({
      color: "#ffffff",
      transparent: true,
      opacity: 0.34,
      side: THREE.BackSide,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  rim.scale.setScalar(1.012);
  rotor.add(rim);

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const context = canvas.getContext("2d");
  const text = "Join the team";
  let fontSize = 240;
  if (context) {
    let metrics = context.measureText(text);
    do {
      context.font = `500 ${fontSize}px Arial, sans-serif`;
      metrics = context.measureText(text);
      if (
        metrics.width <= 960 &&
        metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent <= 224
      ) {
        break;
      }
      fontSize--;
    } while (fontSize > 1);
    context.textAlign = "left";
    context.textBaseline = "alphabetic";
    context.fillStyle = "#163d54";
    const inkWidth =
      metrics.actualBoundingBoxLeft + metrics.actualBoundingBoxRight;
    const inkHeight =
      metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;
    context.fillText(
      text,
      (canvas.width - inkWidth) / 2 + metrics.actualBoundingBoxLeft,
      (canvas.height - inkHeight) / 2 + metrics.actualBoundingBoxAscent,
    );
  }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const labelGeometry = new THREE.PlaneGeometry(4.55, 1.1375, 2, 24);
  const positions = labelGeometry.attributes.position;
  for (let i = 0; i < positions.count; i++) {
    const y = positions.getY(i);
    positions.setZ(i, Math.sqrt(0.7 * 0.7 - y * y) + 0.018);
  }
  labelGeometry.computeVertexNormals();
  const labelMaterial = new THREE.MeshBasicMaterial({
    map,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
    side: THREE.FrontSide,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  for (const angle of [0, Math.PI]) {
    const label = new THREE.Mesh(labelGeometry, labelMaterial);
    label.rotation.x = angle;
    rotor.add(label);
  }

  for (const side of [-1, 1]) {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i <= 40; i++) {
      const x = -1.88 + (i / 40) * 3.76;
      points.push(
        new THREE.Vector3(
          x,
          side * 0.51,
          0.49 + 0.025 * Math.sin((i / 40) * Math.PI),
        ),
      );
    }
    const curve = new THREE.CatmullRomCurve3(points);
    const highlight = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 40, side === 1 ? 0.012 : 0.007, 6, false),
      new THREE.MeshBasicMaterial({
        color: "#ffffff",
        transparent: true,
        opacity: side === 1 ? 0.7 : 0.33,
        toneMapped: false,
        depthWrite: false,
      }),
    );
    rotor.add(highlight);
  }

  let hovered = false;
  let focused = false;
  let angle = 0;
  let settle = 0;
  let lift = 0;

  const sync = () => {
    const active = hovered || focused;
    if (!active) settle = Math.floor(angle / (Math.PI * 2)) * Math.PI * 2;
    hitTarget.dataset.active = String(active);
  };

  const onPointerEnter = () => {
    hovered = true;
    sync();
  };
  const onPointerLeave = () => {
    hovered = false;
    sync();
  };
  const onFocus = () => {
    focused = hitTarget.matches(":focus-visible");
    sync();
  };
  const onBlur = () => {
    focused = false;
    sync();
  };

  hitTarget.addEventListener("pointerenter", onPointerEnter);
  hitTarget.addEventListener("pointerleave", onPointerLeave);
  hitTarget.addEventListener("focus", onFocus);
  hitTarget.addEventListener("blur", onBlur);

  const dispose = () => {
    hitTarget.removeEventListener("pointerenter", onPointerEnter);
    hitTarget.removeEventListener("pointerleave", onPointerLeave);
    hitTarget.removeEventListener("focus", onFocus);
    hitTarget.removeEventListener("blur", onBlur);
    scene.remove(rotor);
    geometry.dispose();
    glass.dispose();
    frostMaterial.dispose();
    rim.material.dispose();
    labelGeometry.dispose();
    labelMaterial.dispose();
    map.dispose();
    rotor.traverse((node) => {
      if (!(node as THREE.Mesh).isMesh) return;
      const mesh = node as THREE.Mesh;
      if (mesh.geometry !== geometry && mesh.geometry !== labelGeometry) {
        mesh.geometry.dispose();
      }
      if (
        mesh.material !== glass &&
        mesh.material !== frostMaterial &&
        mesh.material !== rim.material &&
        mesh.material !== labelMaterial
      ) {
        const materials = Array.isArray(mesh.material)
          ? mesh.material
          : [mesh.material];
        for (const material of materials) material.dispose();
      }
    });
  };

  return {
    resize(viewWidth, viewHeight) {
      const desiredWidth = Math.min(600, viewWidth - 32);
      const vertices = geometry.attributes.position;
      const point = new THREE.Vector3();
      let low = 0;
      let high = 4;
      for (let step = 0; step < 18; step++) {
        const scale = (low + high) / 2;
        let left = Infinity;
        let right = -Infinity;
        for (let i = 0; i < vertices.count; i++) {
          point
            .fromBufferAttribute(vertices, i)
            .multiplyScalar(scale)
            .add(rotor.position)
            .project(camera);
          left = Math.min(left, point.x);
          right = Math.max(right, point.x);
        }
        if (((right - left) * viewWidth) / 2 < desiredWidth) low = scale;
        else high = scale;
      }
      rotor.scale.setScalar((low + high) / 2);
    },
    update(dt) {
      const active = hovered || focused;
      if (active) angle -= dt * 3.1;
      else angle += (settle - angle) * (1 - Math.exp(-dt * 7));
      lift += ((active ? 1 : 0) - lift) * (1 - Math.exp(-dt * 7));
      rotor.rotation.x = angle;
      glass.envMapIntensity = 1.45 + lift * 0.4;
    },
    dispose,
  };
}