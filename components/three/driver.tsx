"use client";
import { useEffect, useRef, useState } from "react";
import * as T from "three";
export default function Driver({
  position,
  heading,
  rocks,
}: {
  position: number;
  heading: number;
  rocks: number[];
}) {
  const host = useRef<HTMLDivElement>(null);
  const [failed, fail] = useState(false);
  const draw = useRef<(cell: number, direction: number) => void>(() => {});
  useEffect(() => {
    const el = host.current!;
    let renderer: T.WebGLRenderer;
    try {
      renderer = new T.WebGLRenderer({
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      queueMicrotask(() => fail(true));
      return;
    }
    const scene = new T.Scene(),
      camera = new T.PerspectiveCamera(69, 1.7, 0.025, 50);
    scene.background = new T.Color(0x96c2d2);
    scene.fog = new T.FogExp2(0xc8d7db, 0.083);
    const sun = new T.DirectionalLight(0xffe7bf, 2.65);
    sun.position.set(-4, 7, 5);
    scene.add(new T.HemisphereLight(0xeaf9ff, 0x896745, 1.65), sun);
    const terrain = new T.PlaneGeometry(46, 46, 100, 100);
    const v = terrain.attributes.position;
    for (let i = 0; i < v.count; i++) {
      const x = v.getX(i),
        z = v.getY(i);
      v.setZ(
        i,
        Math.sin(x * 2.6 + z) * 0.016 +
          Math.cos(z * 4.7) * 0.014 +
          Math.max(0, Math.hypot(x, z) - 6) *
            (0.24 + 0.12 * Math.sin(x * 0.76) + 0.13 * Math.cos(z)),
      );
    }
    const ground = new T.Mesh(
      terrain,
      new T.MeshStandardMaterial({ color: 0xa48969, flatShading: true }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(4, -0.035, 3);
    scene.add(ground);
    function mesh(
      g: T.BufferGeometry,
      color: number,
      x: number,
      y: number,
      z: number,
    ) {
      const m = new T.Mesh(
        g,
        new T.MeshStandardMaterial({ color, flatShading: true }),
      );
      m.position.set(x, y, z);
      scene.add(m);
      return m;
    }
    for (const i of rocks) {
      const rock = mesh(
        new T.DodecahedronGeometry(0.51, 0),
        0x645c56,
        i % 9,
        0.12,
        Math.floor(i / 9),
      );
      rock.rotation.set(i * 0.8, i, 0);
      rock.scale.y = 1.2;
    }
    for (let i = 0; i < 32; i++) {
      const x = i < 18 ? i % 9 : i < 25 ? -0.5 : 8.5,
        z = i < 9 ? -0.5 : i < 18 ? 6.5 : (i - 18) % 7;
      mesh(new T.CylinderGeometry(0.024, 0.036, 0.42), 0xf5741d, x, 0.18, z);
      mesh(new T.CylinderGeometry(0.026, 0.026, 0.08), 0xffffff, x, 0.32, z);
    }
    mesh(new T.CylinderGeometry(0.036, 0.036, 1.4), 0x30343b, 8, 0.7, 0);
    mesh(new T.BoxGeometry(0.48, 0.31, 0.05), 0xff6616, 8, 1.26, 0);
    for (let i = 0; i < 42; i++) {
      const r = mesh(
        new T.IcosahedronGeometry(0.025 + (i % 4) * 0.012),
        0x726456,
        (i * 2.81) % 9,
        0,
        (i * 1.91) % 7,
      );
      r.rotation.y = i;
    }
    const grid = new T.GridHelper(9, 9, 0xd3b48f, 0xd3b48f);
    grid.position.set(4, 0.002, 3);
    scene.add(grid);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    el.append(renderer.domElement);
    draw.current = (cell, dir) => {
      const x = cell % 9,
        z = Math.floor(cell / 9);
      camera.position.set(x, 0.47, z);
      camera.lookAt(x + Math.sin(dir), 0.23, z - Math.cos(dir));
      renderer.render(scene, camera);
    };
    const resize = () => {
      renderer.setSize(el.clientWidth, el.clientHeight);
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    return () => {
      observer.disconnect();
      renderer.domElement.remove();
      scene.traverse((o) => {
        if (o instanceof T.Mesh || o instanceof T.LineSegments) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, [rocks]);
  useEffect(() => {
    draw.current(position, heading);
  }, [position, heading]);
  return (
    <div
      ref={host}
      className="driver"
      aria-label="Simulated first-person rover camera"
      role="img"
    >
      {failed ? (
        <p>3D unavailable. Use the map below.</p>
      ) : (
        <>
          <span>
            CAM 01 ·{" "}
            {heading === 0
              ? "N"
              : heading === Math.PI
                ? "S"
                : heading > 0
                  ? "E"
                  : "W"}
          </span>
          <i />
        </>
      )}
    </div>
  );
}
