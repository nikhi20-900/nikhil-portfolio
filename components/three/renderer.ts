import { Mesh, WebGLRenderer } from "three";
import { studio, type SceneName } from "./models";

export function mount(
  host: HTMLElement,
  name: SceneName,
  options: {
    course: boolean;
    exploded: boolean;
    wire: boolean;
    paused: boolean;
    angle: number;
    load: number;
    reduced: boolean;
  },
) {
  const renderer = new WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  renderer.shadowMap.enabled = name === "navigen" && host.clientWidth >= 440;
  const { scene, camera, update } = studio(name);
  const canvas = renderer.domElement;
  canvas.style.cssText =
    "width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab";
  const resize = new ResizeObserver(() => {
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, host.clientWidth < 480 ? 1.25 : 1.65),
    );
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    draw();
  });
  let t = 0,
    prev = 0,
    frame = 0,
    drag: number | null = null,
    offset = 0,
    hover = 0;
  function draw() {
    const auto = !options.reduced && !options.paused;
    update(
      t,
      options.angle + offset + hover + Math.sin(t * 0.55) * 0.13,
      0,
      options.load,
      options.wire || (name === "navigen" && auto && t < 0.58),
      options.course,
      options.exploded,
    );
    renderer.render(scene, camera);
  }
  function animate(now: number) {
    if (now - prev > 32) {
      if (!options.paused && !options.reduced)
        t += Math.min(0.05, (now - prev) / 1000);
      prev = now;
      draw();
    }
    if (!options.paused && !options.reduced)
      frame = requestAnimationFrame(animate);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    draw();
    if (!options.paused && !options.reduced)
      frame = requestAnimationFrame(animate);
  }
  canvas.onpointerdown = (e) => {
    drag = e.clientX;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = "grabbing";
  };
  canvas.onlostpointercapture = () => {
    drag = null;
    canvas.style.cursor = "grab";
  };
  canvas.onpointermove = (e) => {
    if (drag !== null) {
      offset += (e.clientX - drag) * 0.012;
      drag = e.clientX;
    } else if (!options.reduced && !options.paused)
      hover = (e.offsetX / canvas.clientWidth - 0.5) * 0.4;
    draw();
  };
  canvas.onpointerleave = () => {
    hover = 0;
    draw();
  };
  host.append(canvas);
  resize.observe(host);
  refresh();
  return {
    refresh,
    dispose() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      canvas.remove();
      scene.traverse((obj) => {
        if (obj instanceof Mesh || "isLine" in obj) {
          const mesh = obj as Mesh;
          mesh.geometry.dispose();
          const m = mesh.material;
          if (!Array.isArray(m)) m.dispose();
        }
      });
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
