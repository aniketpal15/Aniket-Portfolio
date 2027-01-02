"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, ThreeEvent, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface LanyardIDCard3DProps {
  frontImage: string;
  backImage: string;
  entryTrigger?: number;
}

const CARD_W = 1.761;
const CARD_H = 2.5;
const CARD_RADIUS = 0.11;
const CARD_DEPTH = 0.046;
// Lower the resting card so its top aligns with the education badge midpoint.
// The fixed anchor leaves a longer visible strap above the card.
const REST_Y = 0.05;
const LANYARD_ANCHOR_Y = 3.05;
const RIBBON_SEGMENTS = 28;
const RIBBON_HALF_WIDTH = 0.075;

/** Creates a rounded-rectangle THREE.Shape centered at (0, 0). */
function createRoundedRectShape(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;

  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);

  return shape;
}

/** Creates a ShapeGeometry with UVs normalized to [0, 1] across width & height. */
function createNormalizedFaceGeometry(
  width: number,
  height: number,
  radius: number
) {
  const shape = createRoundedRectShape(width, height, radius);
  const geom = new THREE.ShapeGeometry(shape, 24);
  const pos = geom.attributes.position;
  const uvs = new Float32Array(pos.count * 2);

  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i);
    const py = pos.getY(i);
    uvs[i * 2] = (px + width / 2) / width;
    uvs[i * 2 + 1] = (py + height / 2) / height;
  }

  geom.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  return geom;
}

/** Generates a woven obsidian + cyan/indigo lanyard strap CanvasTexture. */
function createLanyardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#0a0c14";
    ctx.fillRect(0, 0, 256, 512);

    // Subtle diagonal fabric weave
    ctx.strokeStyle = "rgba(255, 255, 255, 0.045)";
    ctx.lineWidth = 2;
    for (let y = -256; y < 768; y += 10) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y + 128);
      ctx.stroke();
    }

    // Edge piping
    ctx.fillStyle = "rgba(76, 53, 222, 0.45)";
    ctx.fillRect(0, 0, 14, 512);
    ctx.fillRect(242, 0, 14, 512);

    // Center cyan micro-stripe
    const grad = ctx.createLinearGradient(116, 0, 140, 0);
    grad.addColorStop(0, "rgba(0, 240, 255, 0)");
    grad.addColorStop(0.5, "rgba(0, 240, 255, 0.72)");
    grad.addColorStop(1, "rgba(0, 240, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(114, 0, 28, 512);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 4.5);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Builds a high-DPI front or cyber-back CanvasTexture from an image URL. */
function buildCardFaceTexture(
  imageUrl: string,
  variant: "front" | "back"
): Promise<THREE.CanvasTexture> {
  return new Promise((resolve) => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1448;
    const ctx = canvas.getContext("2d");

    const drawBase = (img?: HTMLImageElement) => {
      if (!ctx) return;

      ctx.fillStyle = "#06070d";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (img) {
        const imgAspect = img.width / img.height;
        const canvasAspect = canvas.width / canvas.height;
        let drawW = canvas.width;
        let drawH = canvas.height;
        let offsetX = 0;
        let offsetY = 0;

        if (imgAspect > canvasAspect) {
          drawW = canvas.height * imgAspect;
          offsetX = (canvas.width - drawW) / 2;
        } else {
          drawH = canvas.width / imgAspect;
          offsetY = (canvas.height - drawH) * 0.14;
        }

        ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
      }

      // Dark bottom & top vignette so card melts cleanly into #030306
      const bottomFade = ctx.createLinearGradient(0, 820, 0, 1448);
      bottomFade.addColorStop(0, "rgba(3, 3, 6, 0)");
      bottomFade.addColorStop(0.58, "rgba(3, 3, 6, 0.72)");
      bottomFade.addColorStop(1, "rgba(3, 3, 6, 0.96)");
      ctx.fillStyle = bottomFade;
      ctx.fillRect(0, 820, 1024, 628);

      const topFade = ctx.createLinearGradient(0, 0, 0, 220);
      topFade.addColorStop(0, "rgba(3, 3, 6, 0.65)");
      topFade.addColorStop(1, "rgba(3, 3, 6, 0)");
      ctx.fillStyle = topFade;
      ctx.fillRect(0, 0, 1024, 220);

      // Punch-hole slot cutout visual at top center
      ctx.save();
      ctx.fillStyle = "#030306";
      ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
      ctx.lineWidth = 4;
      const slotW = 164;
      const slotH = 34;
      const slotX = (canvas.width - slotW) / 2;
      const slotY = 58;
      ctx.beginPath();
      ctx.roundRect(slotX, slotY, slotW, slotH, 17);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      if (variant === "back") {
        // Cyber scanline overlay
        ctx.fillStyle = "rgba(0, 240, 255, 0.045)";
        for (let y = 0; y < canvas.height; y += 8) {
          ctx.fillRect(0, y, canvas.width, 2);
        }
      }

      // Matching Cyan / Indigo border glow on both sides
      const borderGrad = ctx.createLinearGradient(0, 0, 1024, 1448);
      borderGrad.addColorStop(0, "rgba(0, 240, 255, 0.55)");
      borderGrad.addColorStop(0.5, "rgba(76, 53, 222, 0.45)");
      borderGrad.addColorStop(1, "rgba(0, 240, 255, 0.55)");
      ctx.strokeStyle = borderGrad;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.roundRect(14, 14, canvas.width - 28, canvas.height - 28, 56);
      ctx.stroke();

      // Matching Futuristic Developer Pass metadata on both sides
      ctx.fillStyle = "#00f0ff";
      ctx.font = "600 28px monospace";
      ctx.fillText("PASS ID // UEM-2029", 72, 1215);

      ctx.fillStyle = "#ffffff";
      ctx.font = "700 66px sans-serif";
      ctx.fillText("ANIKET PAL", 72, 1292);

      ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
      ctx.font = "500 26px monospace";
      ctx.fillText("FULL-STACK  •  AI/ML  •  DSA", 72, 1346);

      ctx.fillStyle = "rgba(0, 240, 255, 0.85)";
      ctx.font = "500 24px monospace";
      ctx.fillText("@aniketpal15", 72, 1392);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      tex.needsUpdate = true;
      resolve(tex);
    };

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => drawBase(img);
    img.onerror = () => drawBase();
    img.src = imageUrl;
  });
}

function CardAssembly({
  frontImage,
  backImage,
  entryTrigger,
  onDraggingChange,
  onHoverChange,
  mobile = false,
}: LanyardIDCard3DProps & {
  onDraggingChange: (dragging: boolean) => void;
  onHoverChange: (hovered: boolean) => void;
  mobile?: boolean;
}) {
  const cardGroupRef = useRef<THREE.Group>(null);
  const ribbonMeshRef = useRef<THREE.Mesh>(null);

  const [frontTex, setFrontTex] = useState<THREE.CanvasTexture | null>(null);
  const [backTex, setBackTex] = useState<THREE.CanvasTexture | null>(null);

  // Physics state stored in refs for zero-re-render 60fps loop
  const physics = useRef({
    x: 0,
    y: REST_Y,
    vx: 0,
    vy: 0,
    rx: 0,
    ry: 0,
    rz: 0,
    hoverX: 0,
    hoverY: 0,
    grabLocalX: 0,
    grabLocalY: 0,
    isHovered: false,
    isDragging: false,
    dragOffsetX: 0,
    dragOffsetY: 0,
    targetX: 0,
    targetY: REST_Y,
    targetFlipY: 0,
    currentFlipY: 0,
    flipVel: 0,
    pointerDownScreen: { x: 0, y: 0 },
  });
  const entryPending = useRef(true);
  const entryStartedAt = useRef<number | null>(null);
  const mobileTapRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    let active = true;
    buildCardFaceTexture(frontImage, "front").then((tex) => {
      if (active) setFrontTex(tex);
    });
    buildCardFaceTexture(backImage, "back").then((tex) => {
      if (active) setBackTex(tex);
    });
    return () => {
      active = false;
    };
  }, [frontImage, backImage]);

  useEffect(() => {
    if (entryTrigger && entryTrigger > 0) entryPending.current = true;
  }, [entryTrigger]);

  const { bodyGeom, frontGeom, backGeom, lanyardTex, ribbonGeom } =
    useMemo(() => {
      const bodyShape = createRoundedRectShape(CARD_W, CARD_H, CARD_RADIUS);
      const extrude = new THREE.ExtrudeGeometry(bodyShape, {
        depth: CARD_DEPTH,
        bevelEnabled: true,
        bevelThickness: 0.018,
        bevelSize: 0.018,
        bevelSegments: 4,
        curveSegments: 24,
      });
      extrude.center();

      const front = createNormalizedFaceGeometry(
        CARD_W - 0.02,
        CARD_H - 0.02,
        CARD_RADIUS - 0.01
      );
      const back = createNormalizedFaceGeometry(
        CARD_W - 0.02,
        CARD_H - 0.02,
        CARD_RADIUS - 0.01
      );

      // Pre-allocate flat ribbon BufferGeometry for zero-GC lanyard animation
      const vertexCount = (RIBBON_SEGMENTS + 1) * 2;
      const positions = new Float32Array(vertexCount * 3);
      const uvs = new Float32Array(vertexCount * 2);
      const indices: number[] = [];

      for (let i = 0; i <= RIBBON_SEGMENTS; i++) {
        const v = i / RIBBON_SEGMENTS;
        uvs[i * 4] = 0;
        uvs[i * 4 + 1] = v;
        uvs[i * 4 + 2] = 1;
        uvs[i * 4 + 3] = v;

        if (i < RIBBON_SEGMENTS) {
          const a = i * 2;
          const b = i * 2 + 1;
          const c = (i + 1) * 2;
          const d = (i + 1) * 2 + 1;
          indices.push(a, b, c, b, d, c);
        }
      }

      const ribbon = new THREE.BufferGeometry();
      ribbon.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      ribbon.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
      ribbon.setIndex(indices);

      return {
        bodyGeom: extrude,
        frontGeom: front,
        backGeom: back,
        lanyardTex: createLanyardTexture(),
        ribbonGeom: ribbon,
      };
    }, []);

  // Global pointermove / pointerup listeners for smooth drag & click-to-flip
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const p = physics.current;
      if (!p.isDragging) return;

      const dx = (e.clientX - p.pointerDownScreen.x) / 145;
      const dy = -(e.clientY - p.pointerDownScreen.y) / 145;
      p.targetX = THREE.MathUtils.clamp(p.dragOffsetX + dx, -2.8, 2.2);
      p.targetY = THREE.MathUtils.clamp(p.dragOffsetY + dy, -1.45, 1.65);
    };

    const handlePointerUp = (e: PointerEvent) => {
      const p = physics.current;
      if (!p.isDragging) return;

      const dist = Math.hypot(
        e.clientX - p.pointerDownScreen.x,
        e.clientY - p.pointerDownScreen.y
      );
      p.isDragging = false;
      onDraggingChange(false);

      // Short tap/click flips the 3D ID card 180deg
      if (dist < 6) {
        p.targetFlipY = p.targetFlipY === 0 ? Math.PI : 0;
      }
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [onDraggingChange]);

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const p = physics.current;
    if (mobile) {
      mobileTapRef.current = { x: e.clientX, y: e.clientY };
      return;
    }
    const localHit = cardGroupRef.current
      ? cardGroupRef.current.worldToLocal(e.point.clone())
      : new THREE.Vector3(e.point.x - p.x, e.point.y - p.y, 0);
    p.grabLocalX = THREE.MathUtils.clamp(localHit.x / (CARD_W / 2), -1, 1);
    p.grabLocalY = THREE.MathUtils.clamp(localHit.y / (CARD_H / 2), -1, 1);
    p.isDragging = true;
    p.pointerDownScreen = { x: e.clientX, y: e.clientY };
    p.dragOffsetX = p.x;
    p.dragOffsetY = p.y;
    p.targetX = p.x;
    p.targetY = p.y;
    onDraggingChange(true);
  };

  const handleMobilePointerUp = (e: ThreeEvent<PointerEvent>) => {
    if (!mobile || !mobileTapRef.current) return;
    const start = mobileTapRef.current;
    mobileTapRef.current = null;
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) <= 8) {
      physics.current.targetFlipY = physics.current.targetFlipY === 0 ? Math.PI : 0;
    }
  };

  const handleMobilePointerCancel = () => {
    if (mobile) mobileTapRef.current = null;
  };

  const handlePointerMoveLocal = (e: ThreeEvent<PointerEvent>) => {
    const p = physics.current;
    p.hoverX = THREE.MathUtils.clamp((e.point.x - p.x) / (CARD_W / 2), -1, 1);
    p.hoverY = THREE.MathUtils.clamp((e.point.y - p.y) / (CARD_H / 2), -1, 1);
  };

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const p = physics.current;

    if (mobile) {
      const flipForce = (p.targetFlipY - p.currentFlipY) * 110 - p.flipVel * 12;
      p.flipVel += flipForce * dt;
      p.currentFlipY += p.flipVel * dt;
      p.x = 0;
      p.y = REST_Y;
      p.vx = 0;
      p.vy = 0;
      p.rx = 0;
      p.rz = 0;
      p.ry = p.currentFlipY;
      if (cardGroupRef.current) {
        cardGroupRef.current.position.set(0, REST_Y, 0);
        cardGroupRef.current.rotation.set(0, p.currentFlipY, 0);
      }
      return;
    }

    if (entryPending.current) {
      entryPending.current = false;
      entryStartedAt.current = t;
    }

    const entryElapsed =
      entryStartedAt.current === null ? Infinity : t - entryStartedAt.current;
    const entryProgress = Math.min(entryElapsed / 1.05, 1);
    const entrySwing =
      entryElapsed < 1.05
        ? Math.sin(entryProgress * Math.PI * 1.5 - Math.PI / 2) * 0.72
        : 0;
    const entryLift =
      entryElapsed < 1.05 ? Math.sin(entryProgress * Math.PI) * 0.1 : 0;
    if (entryElapsed >= 1.05) entryStartedAt.current = null;

    // 1. Spring-damper XY physics
    const restX = p.isDragging
      ? p.targetX
      : Math.sin(t * 0.9) * 0.045 + entrySwing;
    const restY = p.isDragging
      ? p.targetY
      : REST_Y + Math.cos(t * 1.4) * 0.02 + entryLift;

    const stiffness = p.isDragging ? 260 : 125;
    const damping = p.isDragging ? 20 : entryElapsed < 1.05 ? 15 : 8.5;

    const ax = (restX - p.x) * stiffness - p.vx * damping;
    const ay = (restY - p.y) * stiffness - p.vy * damping;

    p.vx += ax * dt;
    p.vy += ay * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;

    // 2. Flip spring physics (0 <-> PI)
    const flipForce = (p.targetFlipY - p.currentFlipY) * 110 - p.flipVel * 12;
    p.flipVel += flipForce * dt;
    p.currentFlipY += p.flipVel * dt;

    // 3. Coupled pendulum roll & grab-point tilt
    // Grabbing bottom (grabLocalY < 0) -> rx > 0 (bottom forward, top back) & bottom leads in XY roll
    // Grabbing top (grabLocalY > 0) -> rx < 0 (top forward, bottom back) & top leads in XY roll
    const dragRollFactor = p.isDragging
      ? THREE.MathUtils.clamp(p.grabLocalY, -1, 1)
      : 1;
    const targetRz =
      -p.x * 0.24 * dragRollFactor -
      p.vx * 0.05 +
      Math.sin(t * 0.9) * 0.025 +
      entrySwing * 0.62;
    const targetRx = p.isDragging
      ? -p.grabLocalY * 0.34 - p.vy * 0.04
      : (p.isHovered ? -p.hoverY * 0.22 : Math.sin(t * 0.7) * 0.03) +
        p.vy * 0.04 +
        entrySwing * 0.3;
    const targetRy =
      p.currentFlipY +
      (p.isDragging
        ? p.grabLocalX * 0.24
        : p.isHovered
          ? p.hoverX * 0.28
          : Math.cos(t * 0.65) * 0.07) +
      p.vx * 0.04 +
      entrySwing * 0.16;

    p.rx = THREE.MathUtils.lerp(p.rx, targetRx, 0.14);
    p.ry = THREE.MathUtils.lerp(p.ry, targetRy, 0.14);
    p.rz = THREE.MathUtils.lerp(p.rz, targetRz, 0.14);

    if (cardGroupRef.current) {
      cardGroupRef.current.position.set(p.x, p.y, 0);
      cardGroupRef.current.rotation.set(p.rx, p.ry, p.rz);
    }

    // 4. Update dynamic 3D lanyard ribbon vertices from top anchor to clasp
    if (ribbonMeshRef.current) {
      const claspLocalTop = new THREE.Vector3(0, CARD_H / 2 + 0.14, 0);
      if (cardGroupRef.current) {
        claspLocalTop.applyEuler(cardGroupRef.current.rotation);
        claspLocalTop.add(cardGroupRef.current.position);
      }

      const anchorY = mobile ? 2.45 : LANYARD_ANCHOR_Y;
      const p0 = new THREE.Vector3(0, anchorY, -0.04);
      const p1 = new THREE.Vector3(
        claspLocalTop.x * 0.35,
        THREE.MathUtils.lerp(anchorY, claspLocalTop.y, 0.35),
        -0.02
      );
      const p2 = new THREE.Vector3(
        claspLocalTop.x * 0.75,
        THREE.MathUtils.lerp(anchorY, claspLocalTop.y, 0.72),
        claspLocalTop.z * 0.6
      );

      const posAttr = ribbonGeom.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i <= RIBBON_SEGMENTS; i++) {
        const s = i / RIBBON_SEGMENTS;
        const inv = 1 - s;
        // Cubic Bezier interpolation
        const cx =
          inv * inv * inv * p0.x +
          3 * inv * inv * s * p1.x +
          3 * inv * s * s * p2.x +
          s * s * s * claspLocalTop.x;
        const cy =
          inv * inv * inv * p0.y +
          3 * inv * inv * s * p1.y +
          3 * inv * s * s * p2.y +
          s * s * s * claspLocalTop.y;
        const cz =
          inv * inv * inv * p0.z +
          3 * inv * inv * s * p1.z +
          3 * inv * s * s * p2.z +
          s * s * s * claspLocalTop.z;

        const twist = p.rz * 0.35 * s;
        const hw = RIBBON_HALF_WIDTH * Math.cos(twist);
        const dz = RIBBON_HALF_WIDTH * Math.sin(twist);

        posAttr.setXYZ(i * 2, cx - hw, cy, cz - dz);
        posAttr.setXYZ(i * 2 + 1, cx + hw, cy, cz + dz);
      }
      posAttr.needsUpdate = true;
      ribbonGeom.computeVertexNormals();
    }
  });

  return (
    <group scale={mobile ? 1.15 : 1}>
      {/* Dynamic Lanyard Strap */}
      {!mobile ? (
        <mesh ref={ribbonMeshRef} geometry={ribbonGeom}>
          <meshStandardMaterial
            map={lanyardTex}
            roughness={0.62}
            metalness={0.18}
            side={THREE.DoubleSide}
          />
        </mesh>
      ) : null}

      {/* Hanging 3D Card + Gunmetal Clasp */}
      <group
        ref={cardGroupRef}
        onPointerDown={handlePointerDown}
        onPointerUp={mobile ? handleMobilePointerUp : undefined}
        onPointerCancel={mobile ? handleMobilePointerCancel : undefined}
        onPointerMove={handlePointerMoveLocal}
        onPointerOver={() => {
          physics.current.isHovered = true;
          onHoverChange(true);
        }}
        onPointerOut={() => {
          physics.current.isHovered = false;
          onHoverChange(false);
        }}
      >
        {/* Brushed Gunmetal Clasp & D-Ring */}
        {!mobile ? <group position={[0, CARD_H / 2 + 0.04, 0]}>
          <mesh position={[0, 0.08, 0]}>
            <boxGeometry args={[0.19, 0.13, 0.08]} />
            <meshStandardMaterial
              color="#2c313d"
              metalness={0.92}
              roughness={0.22}
            />
          </mesh>
          <mesh position={[0, -0.04, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.062, 0.015, 12, 24]} />
            <meshStandardMaterial
              color="#94a3b8"
              metalness={0.95}
              roughness={0.18}
            />
          </mesh>
        </group> : null}

        {/* Extruded 3D Card Rim / Body */}
        <mesh geometry={bodyGeom}>
          <meshStandardMaterial
            color="#151824"
            metalness={0.82}
            roughness={0.26}
          />
        </mesh>

        {/* Front Face (+Z) */}
        <mesh geometry={frontGeom} position={[0, 0, CARD_DEPTH / 2 + 0.02]}>
          <meshPhysicalMaterial
            key={frontTex ? "front-loaded" : "front-loading"}
            map={frontTex}
            color={frontTex ? "#ffffff" : "#0b0d17"}
            roughness={0.28}
            metalness={0.08}
            clearcoat={0.9}
            clearcoatRoughness={0.14}
          />
        </mesh>

        {/* Back Cyber Face (-Z) */}
        <mesh
          geometry={backGeom}
          position={[0, 0, -(CARD_DEPTH / 2 + 0.02)]}
          rotation={[0, Math.PI, 0]}
        >
          <meshPhysicalMaterial
            key={backTex ? "back-loaded" : "back-loading"}
            map={backTex}
            color={backTex ? "#ffffff" : "#060812"}
            roughness={0.24}
            metalness={0.16}
            clearcoat={0.95}
            clearcoatRoughness={0.12}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function LanyardIDCard3D({
  frontImage,
  backImage,
}: LanyardIDCard3DProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [entryTrigger, setEntryTrigger] = useState(0);
  const [isCompact, setIsCompact] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const cardRootRef = useRef<HTMLDivElement>(null);
  const wasVisibleRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1024px)");
    const mobileMq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsCompact(mq.matches);
    const syncMobile = () => setIsMobile(mobileMq.matches);
    sync();
    syncMobile();
    mq.addEventListener("change", sync);
    mobileMq.addEventListener("change", syncMobile);
    return () => {
      mq.removeEventListener("change", sync);
      mobileMq.removeEventListener("change", syncMobile);
    };
  }, []);

  useEffect(() => {
    const root = cardRootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !wasVisibleRef.current) {
          setEntryTrigger((current) => current + 1);
        }
        wasVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.45 }
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRootRef}
      style={
        isCompact
          ? {
              width: isMobile ? "clamp(188px, 52vw, 224px)" : "100%",
              height: isMobile
                ? "var(--mobile-lanyard-render-height, clamp(250px, 38svh, 290px))"
                : "100%",
              top: 0,
              right: isMobile ? "var(--mobile-card-right, clamp(12px, 4vw, 18px))" : undefined,
              left: isMobile ? "auto" : 0,
              position: "absolute",
              transform: undefined,
              zIndex: 5,
              cursor: isMobile ? "pointer" : isDragging ? "grabbing" : isHovered ? "grab" : "auto",
              touchAction: "pan-y",
            }
          : {
              width: "320%",
              height: "calc(100% + 17rem)",
              top: "-7rem",
              left: "-110%",
              position: "absolute",
              zIndex: 5,
              cursor: isDragging ? "grabbing" : isHovered ? "grab" : "auto",
              touchAction: "none",
            }
      }
      aria-label="Interactive 3D developer ID badge — drag to swing, click to flip"
    >
      <Canvas
        dpr={[1, 2]}
        camera={
          isMobile
            ? { position: [0, -0.16, 6.2], fov: 34 }
            : isCompact
              ? { position: [0, -0.35, 10.8], fov: 36 }
            : { position: [0, -0.07, 9.02], fov: 35 }
        }
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight
          position={[3.5, 4.5, 5]}
          intensity={1.65}
          color="#f8fafc"
        />
        <spotLight
          position={[-4, 2.5, 4]}
          intensity={2.4}
          angle={0.55}
          penumbra={0.8}
          color="#00f0ff"
        />
        <pointLight position={[3.5, -2, 3]} intensity={1.5} color="#4c35de" />

        <Suspense fallback={null}>
          <CardAssembly
            frontImage={frontImage}
            backImage={backImage}
            entryTrigger={entryTrigger}
            mobile={isMobile}
            onDraggingChange={setIsDragging}
            onHoverChange={setIsHovered}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
