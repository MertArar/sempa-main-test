"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

const MODEL_URL = "/models/product.glb";

type MutableRef<T> = {
  current: T;
};

type PointerPosition = {
  x: number;
  y: number;
  active: boolean;
};

type Hero3DProps = {
  blastRef: MutableRef<boolean>;
  pointerRef: MutableRef<PointerPosition>;
};

type ExplodablePart = {
  mesh: THREE.Mesh;

  originalPosition: THREE.Vector3;
  originalQuaternion: THREE.Quaternion;

  explodeOffset: THREE.Vector3;

  rotationAxis: THREE.Vector3;
  rotationAmount: number;

  delay: number;
};

function pseudoRandom(index: number, seed: number) {
  const value =
    Math.sin(index * 12.9898 + seed * 78.233) *
    43758.5453123;

  return value - Math.floor(value);
}

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

function smoothstep(value: number) {
  return value * value * (3 - 2 * value);
}

function ExplodableProduct({
  blastRef,
  pointerRef,
}: Hero3DProps) {
  const { scene } = useGLTF(MODEL_URL);

  const { viewport, size } = useThree();

  const rootRef = useRef<THREE.Group | null>(null);

  const blastProgress = useRef(0);

  const tempQuaternion = useMemo(
    () => new THREE.Quaternion(),
    [],
  );

  /*
   * =========================================================
   * AUTO ROTATION SETTINGS
   * =========================================================
   */

  /*
   * Ürünün normal kendi kendine dönüş hızı.
   */
  const AUTO_ROTATION_SPEED = 0.14;

  /*
   * Mouse ürünün üzerine geldiğinde
   * dönüş hızının kaç kat artacağı.
   */
  const HOVER_ROTATION_MULTIPLIER = 1.2;

  /*
   * Hover hız geçişinin yumuşaklığı.
   */
  const ROTATION_ACCELERATION = 4;

  /*
   * Mouse yukarı / aşağı hareketinde
   * ürüne verilen hafif tilt.
   */
  const MOUSE_TILT_AMOUNT = 0.035;

  /*
   * =========================================================
   * BLAST SPEED
   * =========================================================
   */

  /*
   * Düşük değer = daha yavaş dağılma.
   */
  const BLAST_OPEN_SPEED = 2.8;

  /*
   * Düşük değer = daha yavaş birleşme.
   */
  const BLAST_CLOSE_SPEED = 3.6;

  /*
   * Sürekli dönüş açısı.
   */
  const autoRotationRef = useRef(
    THREE.MathUtils.degToRad(-30),
  );

  /*
   * O anki gerçek rotation hızı.
   */
  const currentRotationSpeedRef = useRef(
    AUTO_ROTATION_SPEED,
  );

  /*
   * =========================================================
   * MODEL CLONE + MATERIAL FIX
   * =========================================================
   */

  const model = useMemo(() => {
    const clonedModel = scene.clone(true);

    /*
     * Modelin yüzeyindeki kesik /
     * içi görünüyormuş gibi duran
     * problemi düzelten ayarlar.
     */
    clonedModel.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) {
        return;
      }

      /*
       * Her mesh'in material instance'ını
       * ayrı clone ediyoruz.
       */
      if (Array.isArray(child.material)) {
        child.material = child.material.map(
          (material) => material.clone(),
        );
      } else {
        child.material = child.material.clone();
      }

      const materials = Array.isArray(child.material)
        ? child.material
        : [child.material];

      materials.forEach((material) => {
        material.side = THREE.DoubleSide;

        material.transparent = false;

        material.opacity = 1;

        material.depthWrite = true;

        material.depthTest = true;

        material.alphaTest = 0;

        material.needsUpdate = true;
      });

      /*
       * Normal'leri yeniden hesapla.
       */
      child.geometry.computeVertexNormals();
    });

    return clonedModel;
  }, [scene]);

  /*
   * =========================================================
   * EXPLODE DATA
   * =========================================================
   */

  const modelData = useMemo(() => {
    model.updateMatrixWorld(true);

    /*
     * Modelin tamamının sınırları.
     */
    const modelBox = new THREE.Box3().setFromObject(
      model,
      true,
    );

    const modelCenter = modelBox.getCenter(
      new THREE.Vector3(),
    );

    const modelSize = modelBox.getSize(
      new THREE.Vector3(),
    );

    const diagonal = modelSize.length();

    const parts: ExplodablePart[] = [];

    let index = 0;

    model.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) {
        return;
      }

      const mesh = child;

      /*
       * Model kapalı durumdayken
       * orijinal transformlar.
       */
      const originalPosition = mesh.position.clone();

      const originalQuaternion =
        mesh.quaternion.clone();

      /*
       * Mesh'in gerçek world-space merkezi.
       */
      const meshBox = new THREE.Box3().setFromObject(
        mesh,
        true,
      );

      const worldCenter = meshBox.getCenter(
        new THREE.Vector3(),
      );

      /*
       * Model merkezinden parçaya doğru
       * doğal patlama yönü.
       */
      const direction = worldCenter
        .clone()
        .sub(modelCenter);

      /*
       * Merkezde kalan mesh'ler için
       * pseudo-random yön.
       */
      if (direction.lengthSq() < 0.000001) {
        direction.set(
          pseudoRandom(index, 1) - 0.5,
          pseudoRandom(index, 2) - 0.5,
          pseudoRandom(index, 3) - 0.5,
        );
      }

      /*
       * Parçalar ağırlıklı olarak
       * X / Y düzleminde dağılıyor.
       *
       * Z düşük tutuluyor ki
       * kameraya gelip aşırı büyümesinler.
       */
      direction.x *= 1.55;
      direction.y *= 1.55;
      direction.z *= 0.1;

      /*
       * Hafif doğal dağılım.
       */
      const screenJitter = new THREE.Vector3(
        (pseudoRandom(index, 4) - 0.5) * 1.15,
        (pseudoRandom(index, 5) - 0.5) * 1.1,
        (pseudoRandom(index, 6) - 0.5) * 0.08,
      );

      direction.add(screenJitter).normalize();

      /*
       * =====================================================
       * BLAST DISTANCE
       * =====================================================
       *
       * Önceki geniş dağılıma göre
       * biraz daha kompakt.
       */
      const distance =
        diagonal *
        (0.5 + pseudoRandom(index, 7) * 0.95);

      const targetWorld = worldCenter
        .clone()
        .addScaledVector(
          direction,
          distance,
        );

      let explodeOffset = new THREE.Vector3();

      /*
       * World-space hareketini
       * parent local-space'e çevir.
       */
      if (mesh.parent) {
        const startLocal =
          mesh.parent.worldToLocal(
            worldCenter.clone(),
          );

        const endLocal =
          mesh.parent.worldToLocal(
            targetWorld.clone(),
          );

        explodeOffset = endLocal.sub(
          startLocal,
        );
      }

      /*
       * Parçanın blast sırasında
       * kendi etrafında dönüş ekseni.
       */
      const rotationAxis = new THREE.Vector3(
        pseudoRandom(index, 8) - 0.5,
        pseudoRandom(index, 9) - 0.5,
        pseudoRandom(index, 10) - 0.5,
      );

      if (rotationAxis.lengthSq() < 0.001) {
        rotationAxis.set(0, 1, 0);
      }

      rotationAxis.normalize();

      /*
       * Blast sırasında dönüş miktarı.
       */
      const rotationAmount =
        THREE.MathUtils.degToRad(
          14 +
            pseudoRandom(index, 11) * 52,
        ) *
        (pseudoRandom(index, 12) > 0.5
          ? 1
          : -1);

      /*
       * Küçük stagger.
       */
      const delay =
        pseudoRandom(index, 13) * 0.075;

      parts.push({
        mesh,

        originalPosition,
        originalQuaternion,

        explodeOffset,

        rotationAxis,
        rotationAmount,

        delay,
      });

      index += 1;
    });

    return {
      parts,
      center: modelCenter,
    };
  }, [model]);

  /*
   * =========================================================
   * MODEL POSITION / SCALE
   * =========================================================
   */

  const isDesktop = size.width >= 768;

  const modelX = isDesktop
    ? viewport.width * 0.12
    : 0;

  const modelY = isDesktop
    ? 0
    : 0.12;

  const modelScale = Math.min(
    2.25,
    Math.max(
      1.25,
      viewport.width * 0.34,
    ),
  );

  /*
   * =========================================================
   * FRAME LOOP
   * =========================================================
   */

  useFrame((_, delta) => {
    /*
     * =====================================================
     * BLAST
     * =====================================================
     */

    const blastTarget = blastRef.current
      ? 1
      : 0;

    blastProgress.current =
      THREE.MathUtils.damp(
        blastProgress.current,
        blastTarget,

        blastRef.current
          ? BLAST_OPEN_SPEED
          : BLAST_CLOSE_SPEED,

        delta,
      );

    const globalProgress = smoothstep(
      blastProgress.current,
    );

    modelData.parts.forEach((part) => {
      const localProgress = clamp01(
        (globalProgress - part.delay) /
          (1 - part.delay),
      );

      const eased = smoothstep(
        localProgress,
      );

      /*
       * POSITION
       */
      part.mesh.position
        .copy(part.originalPosition)
        .addScaledVector(
          part.explodeOffset,
          eased,
        );

      /*
       * ROTATION
       */
      tempQuaternion.setFromAxisAngle(
        part.rotationAxis,
        part.rotationAmount * eased,
      );

      part.mesh.quaternion
        .copy(part.originalQuaternion)
        .multiply(tempQuaternion);
    });

    /*
     * =====================================================
     * AUTO ROTATION
     * =====================================================
     */

    const root = rootRef.current;

    if (!root) {
      return;
    }

    /*
     * Hover varsa dönüş biraz hızlanıyor.
     */
    const targetRotationSpeed =
      pointerRef.current.active
        ? AUTO_ROTATION_SPEED *
          HOVER_ROTATION_MULTIPLIER
        : AUTO_ROTATION_SPEED;

    currentRotationSpeedRef.current =
      THREE.MathUtils.damp(
        currentRotationSpeedRef.current,
        targetRotationSpeed,
        ROTATION_ACCELERATION,
        delta,
      );

    /*
     * Sürekli dönüş.
     */
    autoRotationRef.current +=
      currentRotationSpeedRef.current * delta;

    root.rotation.y =
      autoRotationRef.current;

    /*
     * Temel açılar.
     */
    const baseRotationX =
      THREE.MathUtils.degToRad(8);

    const baseRotationZ =
      THREE.MathUtils.degToRad(-3);

    /*
     * Hafif mouse tilt.
     */
    const desiredRotationX =
      baseRotationX +
      pointerRef.current.y *
        -MOUSE_TILT_AMOUNT;

    root.rotation.x =
      THREE.MathUtils.damp(
        root.rotation.x,
        desiredRotationX,
        4,
        delta,
      );

    root.rotation.z =
      THREE.MathUtils.damp(
        root.rotation.z,
        baseRotationZ,
        4,
        delta,
      );
  });

  return (
    <group
      ref={rootRef}
      position={[
        modelX,
        modelY,
        0,
      ]}
      scale={modelScale}
      rotation={[
        THREE.MathUtils.degToRad(8),
        THREE.MathUtils.degToRad(-30),
        THREE.MathUtils.degToRad(-3),
      ]}
    >
      <group
        position={[
          -modelData.center.x,
          -modelData.center.y,
          -modelData.center.z,
        ]}
      >
        <primitive
          object={model}
          dispose={null}
        />
      </group>
    </group>
  );
}

export function Hero3D({
  blastRef,
  pointerRef,
}: Hero3DProps) {
  return (
    <Canvas
      camera={{
        position: [0, 0, 6.6],
        fov: 32,
        near: 0.1,
        far: 100,
      }}
      dpr={[1, 1.7]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{
        position: "absolute",
        inset: 0,

        width: "100%",
        height: "100%",

        background: "transparent",

        pointerEvents: "none",
      }}
    >
      <ambientLight intensity={1.25} />

      <directionalLight
        position={[4, 5, 6]}
        intensity={3}
      />

      <directionalLight
        position={[-5, 1, 4]}
        intensity={1.1}
      />

      <directionalLight
        position={[0, -4, 1]}
        intensity={0.7}
      />

      <pointLight
        position={[1.5, 1, 2.5]}
        intensity={11}
        distance={8}
      />

      <Suspense fallback={null}>
        <ExplodableProduct
          blastRef={blastRef}
          pointerRef={pointerRef}
        />
      </Suspense>
    </Canvas>
  );
}

useGLTF.preload(MODEL_URL);