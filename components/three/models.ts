import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export type SceneName =
  | "navigen"
  | "fraud-investigation-agent"
  | "meeting-mind"
  | "phishing-url-detection"
  | "scaling-lunch-rush";
type Point = [number, number, number];
const graphite = 0x283443,
  rubber = 0x131a24,
  aluminum = 0x91a2ad,
  orange = 0xff761c,
  cyan = 0x53ecff;

export function makeModel(name: SceneName) {
  const root = new T.Group();
  const materials = new Map<number, T.MeshStandardMaterial>();
  const moving: T.Group[] = [];
  const suspension: { axle: T.Mesh; coil: T.Mesh; velocity: number }[] = [];
  let lastTime = 0;
  const blocks: T.Group[] = [];
  const lamps = new T.Group();
  root.add(lamps);
  const board = new T.Group();
  const scanner = new T.Group();
  root.add(scanner);
  function part(
    shape: T.BufferGeometry,
    color: number,
    pos: Point,
    parent = root,
  ) {
    if (!materials.has(color))
      materials.set(
        color,
        new T.MeshStandardMaterial({
          color,
          roughness: color === rubber ? 0.92 : color === aluminum ? 0.28 : 0.52,
          metalness:
            color === aluminum ? 0.78 : color === graphite ? 0.5 : 0.06,
          emissive:
            color === cyan || color === orange || color === 0xff394e
              ? color
              : 0,
          emissiveIntensity: 0.42,
        }),
      );
    const mesh = new T.Mesh(shape, materials.get(color)!);
    if (name === "navigen") {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    }
    mesh.position.set(...pos);
    parent.add(mesh);
    return mesh;
  }
  function box(size: Point, color: number, pos: Point, parent = root) {
    const geometry =
      name === "navigen" && Math.max(...size) > 1
        ? new RoundedBoxGeometry(...size, 2, 0.038)
        : new T.BoxGeometry(...size);
    return part(geometry, color, pos, parent);
  }
  function cylinder(
    r: number,
    h: number,
    color: number,
    pos: Point,
    parent = root,
  ) {
    return part(new T.CylinderGeometry(r, r, h, 24), color, pos, parent);
  }
  function line(points: Point[], color: number, parent = root) {
    const path = new T.BufferGeometry().setFromPoints(
      points.map((p) => new T.Vector3(...p)),
    );
    parent.add(new T.Line(path, new T.LineBasicMaterial({ color })));
  }
  if (name === "navigen") {
    root.add(board);
    box([1.13, 0.06, 1.46], 0x176458, [0, 0, 0], board);
    box([0.49, 0.1, 0.44], rubber, [0, 0.08, 0], board);
    for (const side of [-1, 1])
      for (let i = 0; i < 10; i++)
        box(
          [0.07, 0.13, 0.045],
          0xfbb844,
          [side * 0.47, 0.11, i * 0.117 - 0.53],
          board,
        );
    // Forward is +Z. Wheel axles run across X, with the camera above the deck.
    box([1.72, 0.55, 2.85], rubber, [0, -0.17, 0]);
    box([1.96, 0.12, 3.06], orange, [0, 0.12, 0]);
    box([1.92, 0.18, 3.04], graphite, [0, 0.26, 0]);
    box([1.5, 0.32, 1.95], 0x465464, [0, 0.5, -0.23]);
    box([1.54, 0.06, 2], aluminum, [0, 0.68, -0.23]);
    for (let i = 0; i < 8; i++)
      box([0.86, 0.045, 0.062], rubber, [0, 0.73, -1 + i * 0.112]);
    for (const side of [-1, 1]) {
      box([0.09, 0.1, 2.86], aluminum, [side * 0.88, 0.41, 0]);
      box([0.095, 0.055, 1.28], orange, [side * 0.88, 0.49, -0.54]);
      box([0.42, 0.16, 0.07], rubber, [side * 0.62, 0.25, 1.54]);
      box([0.31, 0.065, 0.08], 0xf3fcff, [side * 0.62, 0.26, 1.55], lamps);
      const lamp = new T.SpotLight(0xc9efff, 6, 3.7, 0.4, 0.64, 1.8);
      lamp.position.set(side * 0.62, 0.26, 1.61);
      lamp.target.position.set(side * 0.78, -1.08, 3.4);
      const beam = new T.Mesh(
        new T.ConeGeometry(0.4, 1.36, 18, 1, true),
        new T.MeshBasicMaterial({
          color: 0xbdeeff,
          transparent: true,
          opacity: 0.063,
          depthWrite: false,
          side: T.DoubleSide,
        }),
      );
      beam.rotation.x = -2.03;
      beam.position.set(side * 0.62, -0.04, 2.22);
      lamps.add(lamp, lamp.target, beam);
      for (let j = 0; j < 5; j++)
        cylinder(0.035, 0.04, rubber, [side * 0.68, 0.73, j * 0.35 - 0.99]);
      const guard = box([0.1, 0.22, 1.05], 0x384557, [side * 0.81, -0.04, 0]);
      guard.rotation.z = side * 0.1;
      for (const z of [-1.02, 1.02]) {
        const axle = cylinder(0.095, 0.95, aluminum, [side * 0.85, -0.43, z]);
        axle.rotation.z = Math.PI / 2;
        const spring = new T.CatmullRomCurve3(
          Array.from(
            { length: 65 },
            (_, i) =>
              new T.Vector3(
                side * 0.81 + 0.093 * Math.cos(i * 0.69),
                -0.44 + i * 0.009,
                z + 0.093 * Math.sin(i * 0.69),
              ),
          ),
        );
        const coil = part(
          new T.TubeGeometry(spring, 72, 0.022, 6, false),
          orange,
          [0, 0, 0],
        );
        const wheel = new T.Group();
        wheel.position.set(side * 1.14, -0.43, z);
        root.add(wheel);
        moving.push(wheel);
        suspension.push({ axle, coil, velocity: 0 });
        const sidewall = part(
          new T.TorusGeometry(0.51, 0.09, 10, 40),
          rubber,
          [side * 0.208, 0, 0],
          wheel,
        );
        sidewall.rotation.y = Math.PI / 2;
        for (let j = 0; j < 6; j++) {
          const a = (j * Math.PI) / 3;
          box(
            [0.052, 0.065, 0.23],
            graphite,
            [side * 0.296, 0.22 * Math.sin(a), 0.22 * Math.cos(a)],
            wheel,
          ).rotation.x = -a;
        }
        for (const [radius, width, color, x] of [
          [0.615, 0.52, rubber, 0],
          [0.48, 0.54, graphite, 0],
          [0.385, 0.56, orange, 0],
          [0.315, 0.58, rubber, 0],
          [0.16, 0.63, aluminum, 0],
          [0.088, 0.66, orange, 0],
        ]) {
          cylinder(radius, width, color, [x, 0, 0], wheel).rotation.z =
            Math.PI / 2;
        }
        for (let i = 0; i < 20; i++) {
          const a = (i * Math.PI) / 10;
          const tread = box(
            [0.55, 0.085, 0.134],
            0x222b36,
            [0, 0.62 * Math.cos(a), 0.62 * Math.sin(a)],
            wheel,
          );
          tread.rotation.x = a;
          if (i % 4 === 0)
            cylinder(
              0.037,
              0.036,
              aluminum,
              [side * 0.3, 0.243 * Math.cos(a), 0.243 * Math.sin(a)],
              wheel,
            ).rotation.z = Math.PI / 2;
        }
      }
    }
    box([1.84, 0.13, 0.16], graphite, [0, -0.26, 1.55]);
    for (let i = -3; i <= 3; i++)
      box([0.075, 0.18, 0.055], aluminum, [i * 0.105, -0.035, 1.44]);
    cylinder(0.23, 0.13, rubber, [0, 0.78, 0.42]);
    cylinder(0.093, 0.78, aluminum, [0, 1.11, 0.42]);
    cylinder(0.14, 0.14, orange, [0, 1.28, 0.42]);
    const fan = new T.BufferGeometry();
    fan.setAttribute(
      "position",
      new T.Float32BufferAttribute(
        [0, 0, 0.23, -0.94, -1.93, 2.12, 0.94, -1.93, 2.12],
        3,
      ),
    );
    scanner.add(
      new T.Mesh(
        fan,
        new T.MeshBasicMaterial({
          color: cyan,
          transparent: true,
          opacity: 0.085,
          side: T.DoubleSide,
          depthWrite: false,
        }),
      ),
    );
    scanner.position.set(0, 1.53, 0.42);
    box([1.04, 0.37, 0.4], graphite, [0, 0, 0], scanner);
    box([1.06, 0.05, 0.42], orange, [0, 0.19, 0], scanner);
    for (const x of [-0.31, 0.31]) {
      cylinder(0.143, 0.1, rubber, [x, 0, 0.22], scanner).rotation.x =
        Math.PI / 2;
      cylinder(0.094, 0.11, cyan, [x, 0, 0.23], scanner).rotation.x =
        Math.PI / 2;
      cylinder(0.056, 0.12, 0x154361, [x, 0, 0.24], scanner).rotation.x =
        Math.PI / 2;
    }
    for (let i = -2; i <= 2; i++)
      line(
        [
          [0, 0, 0.23],
          [i * 0.46, -1.93, 2.12],
        ],
        0x327e91,
        scanner,
      );
    root.position.y = -0.24;
  } else if (name === "fraud-investigation-agent") {
    const nodes: Point[] = [
      [0, 0, 0],
      [-1.15, 0.93, 0.4],
      [1.26, 0.7, -0.2],
      [0.86, -0.92, 0.55],
      [-1.22, -0.85, -0.43],
    ];
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8;
      nodes.push([
        2.28 * Math.cos(a),
        1.55 * Math.sin(a),
        Math.sin(3 * a) * 0.7,
      ]);
    }
    nodes.forEach((p, i) => {
      const hot = i === 0 || i === 2 || i === 7 || i === 8;
      part(
        new T.SphereGeometry(i === 0 ? 0.29 : i < 5 ? 0.2 : 0.112, 16, 12),
        hot ? 0xff394e : i < 5 ? orange : cyan,
        p,
      );
      if (i)
        line(
          [
            p,
            nodes[i < 5 ? 0 : 1 + (Math.floor(((i - 5 + 2) % 16) / 4 + 1) % 4)],
          ],
          hot ? 0xff394e : 0x498799,
        );
    });
    line([nodes[7], nodes[2], nodes[8]], 0xff394e);
    part(new T.TorusGeometry(0.41, 0.022, 6, 36), 0xff394e, [0, 0, 0], scanner);
  } else if (name === "scaling-lunch-rush") {
    for (let i = 0; i < 5; i++) {
      const g = new T.Group();
      root.add(g);
      blocks.push(g);
      const x = ((i % 3) - 1) * 1.35 + (i > 2 ? 0.675 : 0),
        z = i > 2 ? 0.84 : -0.84;
      g.position.set(x, 0, z);
      box([1.14, 1.12, 1.16], graphite, [0, 0, 0], g);
      box([1.15, 0.085, 1.17], i ? cyan : orange, [0, 0.49, 0], g);
      for (let k = 0; k < 5; k++)
        box([0.08, 0.78, 0.06], aluminum, [k * 0.19 - 0.38, -0.04, 0.59], g);
      box([0.04, 0.12, 0.34], cyan, [0.58, 0.19, 0.22], g);
    }
  } else if (name === "meeting-mind") {
    for (let i = -1; i <= 1; i++) {
      const g = new T.Group();
      root.add(g);
      blocks.push(g);
      g.position.set(i * 1.56, i === 0 ? 0.49 : -0.38, i === 0 ? -0.48 : 0.4);
      g.rotation.y = -i * 0.28;
      box([1.22, 1.64, 0.12], graphite, [0, 0, 0], g);
      box([0.65, 0.105, 0.04], i === 0 ? orange : cyan, [-0.13, 0.49, 0.07], g);
      for (let j = 0; j < 5; j++)
        box(
          [j === 4 ? 0.54 : 0.86, 0.035, 0.04],
          aluminum,
          [j === 4 ? -0.16 : 0, 0.17 - j * 0.164, 0.07],
          g,
        );
      if (i)
        line(
          [
            [0, -0.34, -0.48],
            [0, -1.49, 0.4],
            [i * 1.56, -1.49, 0.4],
            [i * 1.56, -1.19, 0.4],
          ],
          cyan,
        );
    }
  } else {
    box([4.62, 1.95, 0.2], graphite, [0, 0, 0]);
    for (let i = 0; i < 18; i++) {
      const h =
        0.16 + Math.abs(Math.cos(i * 2.3)) * (i === 4 || i === 11 ? 1.34 : 0.8);
      box([0.138, h, 0.12], i === 4 || i === 11 ? orange : cyan, [
        i * 0.235 - 2,
        -0.72 + h / 2,
        0.14,
      ]);
    }
    box([0.042, 2.35, 0.05], 0xffffff, [0, 0, 0.26], scanner);
  }
  const angle =
    name === "navigen" ? -0.71 : name === "scaling-lunch-rush" ? -0.49 : -0.15;
  const tilt =
    name === "navigen" ? 0.32 : name === "scaling-lunch-rush" ? 0.55 : 0.12;
  root.rotation.order = "YXZ";
  function update(
    t: number,
    yaw = 0,
    pitch = 0,
    load = 5,
    wire = false,
    distance?: number,
  ) {
    root.rotation.set(0, angle + yaw, 0);
    root.rotateOnWorldAxis(new T.Vector3(1, 0, 0), tilt + pitch);
    const dt = Math.min(0.05, Math.max(0, t - lastTime));
    lastTime = t;
    moving.forEach((w, i) => {
      const s = suspension[i];
      w.rotation.x = distance === undefined ? t * 0.63 : distance / 0.6;
      const surface =
        distance === undefined
          ? 0
          : 0.07 *
            Math.sin((distance + w.position.z) * 2.2 + w.position.x * 0.5);
      if (distance === undefined) {
        w.position.y = -0.43;
        s.velocity = 0;
      }
      for (let j = 0; j < 5; j++) {
        s.velocity +=
          (((surface - 0.43 - w.position.y) * 180 - 17 * s.velocity) * dt) / 5;
        w.position.y += (s.velocity * dt) / 5;
      }
      s.axle.position.y = w.position.y;
      s.coil.scale.y = (0.58 - (w.position.y + 0.43)) / 0.58;
      s.coil.position.y = 0.14 * (1 - s.coil.scale.y);
    });
    scanner.rotation.y = Math.sin(t * 1.25) * 0.36;
    if (name === "meeting-mind")
      blocks.forEach((g, i) => {
        g.position.y = (i === 1 ? 0.49 : -0.38) + Math.sin(t * 1.4 + i) * 0.08;
      });
    if (name === "phishing-url-detection")
      scanner.position.x = Math.sin(t * 1.45) * 2.12;
    if (name === "fraud-investigation-agent")
      scanner.scale.setScalar(1 + 0.2 * Math.sin(t * 3));
    blocks.forEach((block, i) => {
      block.visible = i < load;
    });
    materials.forEach((m) => {
      m.wireframe = wire;
    });
  }
  update(0);
  function separate(active: boolean) {
    board.visible = active;
    board.position.y = 1.08;
    scanner.position.y = active ? 2.25 : 1.53;
    moving.forEach((w) => {
      w.position.x = Math.sign(w.position.x) * (active ? 2.06 : 1.14);
    });
  }
  return { root, update, separate, lamps };
}

export function studio(name: SceneName) {
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-3.1, 3.1, 2.35, -2.35, 0.1, 30);
  camera.position.z = 9;
  const key = new T.DirectionalLight(0xfff3df, 2.45);
  key.position.set(4, 7, 3);
  const rim = new T.DirectionalLight(0x88dbff, 2.1);
  rim.position.set(-4, 2, -3);
  const model = makeModel(name);
  scene.add(model.root, key, rim, new T.AmbientLight(0xe7f1ff, 1.05));
  // A closed demonstration course, independent of the physical rover's telemetry.
  const shadow = new T.Mesh(
    new T.PlaneGeometry(7, 6),
    new T.ShadowMaterial({ opacity: 0.46 }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -1.35;
  shadow.receiveShadow = true;
  const track = new T.Group();
  const mount = new T.Group();
  const route = (a: number) =>
    new T.Vector3(2.05 * Math.sin(a), 0, 1.36 * Math.cos(a));
  if (name === "navigen") {
    key.castShadow = true;
    key.shadow.mapSize.set(512, 512);
    key.shadow.normalBias = 0.025;
    scene.add(shadow);
    const ground = new T.Mesh(
      new T.CylinderGeometry(2.84, 2.9, 0.12, 56),
      new T.MeshPhongMaterial({ color: 0x263441 }),
    );
    ground.scale.z = 0.73;
    ground.position.y = -0.08;
    ground.receiveShadow = true;
    track.add(ground);
    for (let i = 0; i < 32; i++) {
      const a = i * 2.39996,
        r = i % 2 ? 2.59 : 0.69;
      const stone = new T.Mesh(
        new T.IcosahedronGeometry(0.055 + 0.026 * (i % 3)),
        new T.MeshStandardMaterial({
          color: i % 2 ? 0x7b7068 : 0x566067,
          flatShading: true,
        }),
      );
      stone.position.set(Math.sin(a) * r, 0.005, Math.cos(a) * r * 0.7);
      stone.scale.y = 0.65;
      stone.castShadow = true;
      track.add(stone);
    }
    const path = new T.BufferGeometry().setFromPoints(
      Array.from({ length: 96 }, (_, i) => route((2 * Math.PI * i) / 96)),
    );
    track.add(new T.LineLoop(path, new T.LineBasicMaterial({ color: cyan })));
    for (const x of [-0.75, 0.75]) {
      const obstacle = new T.Mesh(
        new T.DodecahedronGeometry(0.48),
        new T.MeshPhongMaterial({ color: 0x996f52, flatShading: true }),
      );
      obstacle.position.set(x, 0.325, 0);
      obstacle.castShadow = true;
      track.add(obstacle);
    }
    scene.add(mount);
    mount.add(track, model.root);
  }
  function update(
    t: number,
    yaw: number,
    pitch: number,
    load: number,
    wire: boolean,
    course: boolean,
    exploded: boolean,
    lights: boolean,
  ) {
    model.lamps.visible = lights;
    track.visible = course;
    shadow.visible = !course;
    if (name === "navigen") model.separate(exploded);
    shadow.rotation.x = -Math.PI / 2 + 0.32;
    shadow.position.z = 0.02;
    if (course) {
      mount.rotation.set(0.82, yaw, 0);
      const a = t * 0.58;
      model.root.position.copy(route(a));
      model.root.position.y = 0.32;
      model.root.scale.setScalar(0.29);
      model.update(
        t,
        Math.atan2(2.05 * Math.cos(a), -1.36 * Math.sin(a)) + 0.71,
        -0.32,
        load,
        wire,
        (1.72 * a + 0.17 * Math.sin(2 * a)) / 0.29,
      );
    } else {
      mount.rotation.set(0, 0, 0);
      if (name === "navigen") model.root.position.set(0, -0.24, 0);
      model.root.scale.setScalar(exploded ? 0.81 : 1);
      model.update(t, yaw, pitch, load, wire);
    }
  }
  return { scene, camera, update };
}
