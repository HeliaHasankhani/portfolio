"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import styles from "./Hero.module.scss";

/**
 * A wireframe "digital twin" volume: an icosahedron shell (the surveyed
 * envelope), a nested box (the object being modeled) and a scattered point
 * cloud (survey points), slowly auto-rotating with a gentle parallax offset
 * toward the cursor. Intentionally restrained — no particle-storm, no bloom —
 * this is meant to read like an engineering viewport, not a screensaver.
 */
export default function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();

    const icoGeometry = new THREE.IcosahedronGeometry(2.1, 1);
    const icoEdges = new THREE.EdgesGeometry(icoGeometry);
    const icoLines = new THREE.LineSegments(
      icoEdges,
      new THREE.LineBasicMaterial({ color: 0x5b8cff, transparent: true, opacity: 0.55 })
    );
    group.add(icoLines);

    const boxGeometry = new THREE.BoxGeometry(1.15, 1.15, 1.15);
    const boxEdges = new THREE.EdgesGeometry(boxGeometry);
    const boxLines = new THREE.LineSegments(
      boxEdges,
      new THREE.LineBasicMaterial({ color: 0xf2b84b, transparent: true, opacity: 0.7 })
    );
    group.add(boxLines);

    const pointCount = 60;
    const positions = new Float32Array(pointCount * 3);
    for (let i = 0; i < pointCount; i++) {
      const r = 2.6 + Math.random() * 0.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const pointsGeometry = new THREE.BufferGeometry();
    pointsGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const points = new THREE.Points(
      pointsGeometry,
      new THREE.PointsMaterial({ color: 0xe7ecf3, size: 0.035, transparent: true, opacity: 0.55 })
    );
    group.add(points);

    scene.add(group);

    let targetX = 0;
    let targetY = 0;

    function handlePointerMove(event: PointerEvent) {
      if (!mount) return;
      const bounds = mount.getBoundingClientRect();
      const nx = (event.clientX - bounds.left) / bounds.width - 0.5;
      const ny = (event.clientY - bounds.top) / bounds.height - 0.5;
      targetY = nx * 0.6;
      targetX = ny * 0.6;
    }
    window.addEventListener("pointermove", handlePointerMove);

    let frameId = 0;
    let lastReadout = 0;

    function animate(time: number) {
      frameId = requestAnimationFrame(animate);

      group.rotation.y += 0.0022;
      group.rotation.x += (targetX - group.rotation.x) * 0.02;
      group.rotation.y += (targetY - group.rotation.y) * 0.01;
      points.rotation.y -= 0.0009;

      renderer.render(scene, camera);

      if (time - lastReadout > 120) {
        lastReadout = time;
        setRotation({
          x: (group.rotation.x * 180) / Math.PI,
          y: (group.rotation.y * 180) / Math.PI,
        });
      }
    }
    frameId = requestAnimationFrame(animate);

    function handleResize() {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      icoGeometry.dispose();
      icoEdges.dispose();
      boxGeometry.dispose();
      boxEdges.dispose();
      pointsGeometry.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className={styles.scene} ref={mountRef}>
      <div className={styles.readout}>
        ROT X {rotation.x.toFixed(1)}&deg; · Y {rotation.y.toFixed(1)}&deg;
      </div>
    </div>
  );
}
