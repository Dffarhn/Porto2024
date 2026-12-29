// Adegan 3D kartu proyek di halaman depan.
import {
  BufferAttribute, CanvasTexture, CatmullRomCurve3, CircleGeometry, Color, CylinderGeometry, DoubleSide, Group, Mesh,
  MeshBasicMaterial, PlaneGeometry, RingGeometry, SRGBColorSpace, Texture, TubeGeometry, Vector3,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { type Act, clamp, ease, picture, slab, texture } from "./scene-kit";
import { glossy } from "./stage";

/** Gambar 2D yang dilukis sekali lalu ditempel sebagai tekstur. */
function painted(width: number, height: number, paint: (g: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  paint(canvas.getContext("2d")!);
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}

/** Model Sculta, dengan warna menurut nama bahannya. */
async function sculpted(name: string, colors: Record<string, number>) {
  const { scene } = await new GLTFLoader().loadAsync(`/model/${name}.glb`);
  const materials = Object.fromEntries(Object.entries(colors).map(([key, color]) => [key, glossy(color)]));
  scene.traverse((child) => {
    if (child instanceof Mesh) child.material = materials[(child.material as { name: string }).name] ?? child.material;
  });
  return scene;
}

/** Bayangan lembut di lantai, supaya bendanya tidak terlihat melayang. */
function shadow(width: number, depth: number, strength = 1) {
  const map = painted(256, 256, (g) => {
    const fade = g.createRadialGradient(128, 128, 10, 128, 128, 128);
    fade.addColorStop(0, `rgba(0, 0, 0, ${0.62 * strength})`);
    fade.addColorStop(0.55, `rgba(0, 0, 0, ${0.3 * strength})`);
    fade.addColorStop(1, "rgba(0, 0, 0, 0)");
    g.fillStyle = fade;
    g.fillRect(0, 0, 256, 256);
  });
  const mesh = new Mesh(new PlaneGeometry(width, depth), new MeshBasicMaterial({ map, transparent: true, depthWrite: false }));
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

/** Naik dari 0 ke 1 di antara dua waktu. */
const between = (t: number, from: number, to: number) => ease(clamp((t - from) / (to - from)));

/** Mibebi: mesin kasir dari logonya. Kartu menempel, layar Rp jadi centang, lalu struk keluar. */
export async function cashier(): Promise<Act> {
  const [model] = await Promise.all([
    sculpted("mibebi", { kuning: 0xf9b418, oranye: 0xee8a12, hitam: 0x23252c, krem: 0xfff6e6, merah: 0xe3202a }),
    document.fonts.load('600 60px "Bricolage Grotesque"'),
  ]);

  // Layar: dua gambar, yang berhasil muncul di atas yang siap.
  const face = (paint: (g: CanvasRenderingContext2D) => void) => {
    const mesh = picture(1.42, 0.92, 0.1, painted(710, 460, paint));
    mesh.position.set(0, 1.2, 0.634);
    return mesh;
  };
  const ready = face((g) => {
    g.fillStyle = "#f4f7fb";
    g.fillRect(0, 0, 710, 460);
    g.fillStyle = "#1b1d23";
    g.font = '600 270px "Bricolage Grotesque", sans-serif';
    g.textAlign = "center";
    g.fillText("Rp", 355, 310);
  });
  const paid = face((g) => {
    const fill = g.createLinearGradient(0, 0, 710, 460);
    fill.addColorStop(0, "#37d58d");
    fill.addColorStop(1, "#0f9d63");
    g.fillStyle = fill;
    g.fillRect(0, 0, 710, 460);
    g.strokeStyle = "#ffffff";
    g.lineWidth = 58;
    g.lineCap = g.lineJoin = "round";
    g.beginPath();
    g.moveTo(232, 238);
    g.lineTo(322, 326);
    g.lineTo(486, 142);
    g.stroke();
  });
  paid.position.z += 0.003;
  paid.material.transparent = true;

  // Struk: kertas yang bagian bawahnya keluar lebih dulu, sedikit melengkung ke depan.
  const LONG = 1.2;
  const ROWS = 24;
  const slip = new Mesh(new PlaneGeometry(1.12, 1, 1, ROWS), new MeshBasicMaterial({
    side: DoubleSide,
    transparent: true,
    toneMapped: false,
    map: painted(560, 675, (g) => {
      const fill = g.createLinearGradient(0, 0, 0, 675);
      fill.addColorStop(0, "#d9dce3");
      fill.addColorStop(0.5, "#ffffff");
      g.fillStyle = fill;
      g.beginPath();
      g.lineTo(0, 0);
      g.lineTo(560, 0);
      g.lineTo(560, 640);
      for (let i = 0; i <= 14; i++) g.lineTo(560 - i * 40, i % 2 ? 675 : 640);
      g.closePath();
      g.fill();
      g.fillStyle = "#9aa1ae";
      for (const [i, width] of [250, 190, 230, 160].entries()) {
        g.fillRect(70, 130 + i * 78, width, 24);
        g.fillRect(410, 130 + i * 78, 80, 24);
      }
      g.fillStyle = "#ef6a1b";
      g.fillRect(70, 480, 420, 44);
    }),
  }));
  slip.position.set(0, -1.32, 0.5);
  const feed = (length: number) => {
    const position = slip.geometry.getAttribute("position");
    const uv = slip.geometry.getAttribute("uv");
    for (let i = 0; i < position.count; i++) {
      const down = Math.floor(i / 2) / ROWS * length;
      position.setY(i, -down);
      position.setZ(i, 0.01 + down * down * 0.16);
      uv.setY(i, (length - down) / LONG);
    }
    position.needsUpdate = uv.needsUpdate = true;
  };

  const card = new Group().add(slab(1.9, 1.2, 0.07, 0.13, glossy(0xf0661a)));
  const chip = picture(0.32, 0.25, 0.05, painted(64, 50, (g) => {
    g.fillStyle = "#ffd98a";
    g.fillRect(0, 0, 64, 50);
    g.fillStyle = "#c98f35";
    g.fillRect(0, 23, 64, 4);
    g.fillRect(30, 0, 4, 50);
  }));
  chip.position.set(-0.6, 0.12, 0.04);
  card.add(chip);
  for (const [x, width] of [[-0.55, 0.42], [0.02, 0.42]]) {
    const digits = picture(width, 0.08, 0.035, painted(8, 8, (g) => {
      g.fillStyle = "#ffd2b5";
      g.fillRect(0, 0, 8, 8);
    }));
    digits.position.set(x, -0.3, 0.04);
    card.add(digits);
  }

  const waves = [0, 1, 2].map((i) => {
    const wave = new Mesh(
      new RingGeometry(0.26 + i * 0.2, 0.31 + i * 0.2, 24, 1, -0.7, 1.4),
      new MeshBasicMaterial({ color: 0xffe2a0, transparent: true, toneMapped: false }),
    );
    wave.position.set(0.72, 1.45, 0.72);
    return wave;
  });

  const machine = new Group().add(model, ready, paid, slip, card, ...waves);
  const floor = shadow(4.6, 3);
  floor.position.set(0, -2.12, -0.1);
  const root = new Group().add(machine, floor);

  const CYCLE = 8;
  const update = (time: number) => {
    const t = (time + 5.6) % CYCLE; // mulai saat struknya sudah keluar, sama dengan gambar diamnya
    const near = between(t, 0.6, 1.7) * (1 - between(t, 2.8, 3.8));
    card.visible = near > 0.001;
    card.position.set(3.9 - near * 2.0, 1.9 - near * 0.65, 0.55);
    card.rotation.set(0.1, -0.35, -0.75 + near * 0.45);
    waves.forEach((wave, i) => {
      const beat = clamp((t - 1.6 - i * 0.16) / 0.9);
      wave.visible = beat > 0 && beat < 1;
      wave.material.opacity = Math.sin(beat * Math.PI);
    });
    const ok = between(t, 2.35, 2.47) * (1 - between(t, 7.6, 7.72));
    paid.visible = ok > 0;
    paid.material.opacity = ok;
    // Struk tercetak bertahap, lalu lepas ke bawah.
    const lines = clamp((t - 3.1) / 1.9) * 5;
    const printed = (Math.floor(lines) + ease(lines % 1)) / 5;
    const torn = between(t, 6.9, 7.6);
    feed(0.1 + (LONG - 0.1) * (torn < 1 ? printed : 0));
    slip.position.y = -1.32 - (torn < 1 ? torn * 0.6 : 0);
    slip.material.opacity = torn < 1 ? 1 - torn : 1;
    machine.rotation.x = -0.12;
    machine.position.y = Math.sin(time * 0.8) * 0.02;
    root.position.y = 0.3;
    root.rotation.set(0.24, -0.5 + Math.sin(time * 0.45) * 0.16, 0);
  };
  return { object: root, size: [5.6, 5.1], margin: 0.5, update };
}

const flat = (color: number, opacity = 1) => new MeshBasicMaterial({ color, toneMapped: false, transparent: opacity < 1, opacity });

/** IMUII: proyek masuk dari kiri, tiga modul menyala bergantian, lalu aplikasinya tayang di kanan. */
export async function deployer(): Promise<Act> {
  const [model] = await Promise.all([
    sculpted("imuii", { grafit: 0x444a5a, gelap: 0x14161d, biru: 0x35b4f2 }),
    document.fonts.load('400 30px "DM Mono"'),
  ]);
  const machine = new Group().add(model);

  const OFF = new Color(0x262b38);
  const BLUE = new Color(0x62ccff);
  const GREEN = new Color(0x3ddc97);
  const modules = [-1.24, -0.38, 0.48].map((y) => {
    const groove = slab(2.05, 0.2, 0.04, 0.095, glossy(0x161922));
    groove.position.set(-0.52, y, 1.25);
    const bar = picture(1.93, 0.09, 0.044, new Texture());
    bar.material = flat(0xffffff);
    bar.position.set(-0.52, y, 1.275);
    const lamp = new Mesh(new CircleGeometry(0.07, 24), flat(0xffffff));
    lamp.position.set(1.36, y, 1.256);
    machine.add(groove, bar, lamp);
    return { bar, lamp };
  });

  const cube = new Group().add(slab(0.52, 0.52, 0.52, 0.07, glossy(0x3f86f5)));
  const code = picture(0.46, 0.46, 0.05, painted(256, 256, (g) => {
    g.fillStyle = "#3f86f5";
    g.fillRect(0, 0, 256, 256);
    g.strokeStyle = "#ffffff";
    g.lineWidth = 24;
    g.lineCap = g.lineJoin = "round";
    for (const side of [-1, 1]) {
      g.beginPath();
      g.moveTo(128 + side * 34, 76);
      g.lineTo(128 + side * 82, 128);
      g.lineTo(128 + side * 34, 180);
      g.stroke();
    }
  }));
  code.position.z = 0.262;
  cube.add(code);
  machine.add(cube);

  const app = new Group().add(slab(2.2, 1.5, 0.12, 0.13, glossy(0xf4f2ec)));
  const page = picture(2.1, 1.4, 0.1, painted(840, 560, (g) => {
    g.fillStyle = "#fbfaf7";
    g.fillRect(0, 0, 840, 560);
    g.fillStyle = "#dfe3ee";
    g.fillRect(0, 0, 840, 104);
    for (const [i, color] of ["#ff6b5e", "#ffc84a", "#3ddc97"].entries()) {
      g.fillStyle = color;
      g.beginPath();
      g.arc(52 + i * 44, 52, 14, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = "#d3f7e5";
    g.beginPath();
    g.roundRect(610, 24, 194, 56, 28);
    g.fill();
    g.fillStyle = "#0f9d63";
    g.beginPath();
    g.arc(644, 52, 11, 0, Math.PI * 2);
    g.fill();
    g.font = '500 34px "DM Mono", monospace';
    g.fillText("LIVE", 672, 64);
    const fill = g.createLinearGradient(60, 160, 400, 480);
    fill.addColorStop(0, "#2f9fe0");
    fill.addColorStop(1, "#5f6fe0");
    g.fillStyle = fill;
    g.beginPath();
    g.roundRect(56, 158, 330, 340, 28);
    g.fill();
    g.fillStyle = "#23262e";
    g.fillRect(440, 176, 330, 42);
    g.fillRect(440, 240, 220, 42);
    g.fillStyle = "#b4b9c6";
    for (const [i, width] of [330, 300, 340].entries()) g.fillRect(440, 326 + i * 44, width, 18);
    g.fillStyle = "#3f86f5";
    g.beginPath();
    g.roundRect(440, 456, 150, 44, 22);
    g.fill();
  }));
  page.position.z = 0.063;
  app.add(page);
  machine.add(app);

  const floor = shadow(6.2, 4.6);
  floor.position.y = -1.6;
  const root = new Group().add(machine, floor);

  const CYCLE = 8;
  const update = (time: number) => {
    const t = (time + 5.8) % CYCLE; // mulai saat aplikasinya sudah tayang, sama dengan gambar diamnya
    // Kubusnya tertelan badan modul pertama, jadi tidak perlu dihilangkan.
    const enter = between(t, 0.3, 2.1);
    cube.visible = t > 0.3 && t < 2.2;
    cube.position.set(-3.5 + enter * 2.3, -1.24 + Math.sin(clamp((t - 0.3) / 1.2) * Math.PI) * 0.12, 0.55);
    cube.scale.setScalar(0.75 + 0.25 * clamp((t - 0.3) / 0.4));
    modules.forEach(({ bar, lamp }, i) => {
      const on = between(t, 2 + i * 0.7, 2.6 + i * 0.7) * (1 - between(t, 7.4, 7.9));
      const beat = 0.85 + 0.15 * Math.sin(time * 5 - i);
      bar.material.color.lerpColors(OFF, BLUE, on * beat);
      lamp.material.color.lerpColors(OFF, GREEN, clamp(on * 2 - 1));
    });
    const live = between(t, 4.2, 5.2) * (1 - between(t, 7.2, 7.8));
    app.visible = live > 0.002;
    app.scale.setScalar(0.2 + live * 0.8);
    app.position.set(0.7 + live * 2.15, -0.3 + live * 0.75 + Math.sin(time * 1.1) * 0.03, 0.4 + live * 1.1);
    app.rotation.y = 0.12;
    root.rotation.set(0.42, -0.5 + Math.sin(time * 0.4) * 0.12, 0);
    root.position.set(-0.6, 0.2, 0);
  };
  return { object: root, size: [7.2, 4.7], margin: 0.5, update };
}

/** HalalMate: cahaya menyapu label kemasan, komposisinya terbaca, lalu sabit dan centang logonya muncul. */
export async function scanner(): Promise<Act> {
  const model = await sculpted("halalmate", { kemasan: 0xece7da });
  const mark = new Group();
  // Gradasi biru ke hijau seperti logonya.
  const from = new Color(0x1579d0);
  const to = new Color(0x1fc28a);
  for (const part of [...model.children]) {
    part.traverse((child) => {
      if (!(child instanceof Mesh)) return;
      const name = (child.material as { name: string }).name;
      if (name !== "sabit" && name !== "centang") return;
      const position = child.geometry.getAttribute("position");
      const colors = new Float32Array(position.count * 3);
      const color = new Color();
      for (let i = 0; i < position.count; i++) {
        const k = name === "centang" ? 0.85 + position.getX(i) * 0.1 : clamp((position.getX(i) - position.getY(i) * 0.7) / 2.6 + 0.4);
        color.lerpColors(from, to, clamp(k)).toArray(colors, i * 3);
      }
      child.geometry.setAttribute("color", new BufferAttribute(colors, 3));
      child.material = glossy();
      mark.add(part);
    });
  }
  const pack = new Group().add(model);

  const band = picture(2.42, 0.72, 0.03, painted(484, 144, (g) => {
    const fill = g.createLinearGradient(0, 0, 484, 144);
    fill.addColorStop(0, "#1579d0");
    fill.addColorStop(1, "#1fc28a");
    g.fillStyle = fill;
    g.fillRect(0, 0, 484, 144);
    g.fillStyle = "#ffffff";
    g.beginPath();
    g.roundRect(56, 52, 250, 38, 19);
    g.fill();
  }));
  band.position.set(0, 1.2, 0.578);
  const label = picture(2.05, 2.1, 0.1, painted(410, 420, (g) => {
    g.fillStyle = "#fdfcf8";
    g.fillRect(0, 0, 410, 420);
    g.fillStyle = "#30333b";
    g.beginPath();
    g.roundRect(42, 46, 190, 26, 13);
    g.fill();
  }));
  label.position.set(0, -0.48, 0.578);
  pack.add(band, label);

  const GREY = new Color(0xc9cace);
  const INK = new Color(0x565b67);
  const GOOD = new Color(0x0f9d6c);
  const rows = [1.55, 1.3, 1.58, 0.95, 1.4].map((width, i) => {
    const y = 0.02 - i * 0.29;
    const line = picture(width, 0.085, 0.042, new Texture());
    line.material = flat(0xffffff);
    line.position.set(-0.82 + width / 2, y, 0.586);
    const glow = picture(width + 0.2, 0.22, 0.1, new Texture());
    glow.material = flat(0xb9f0d6, 0.99);
    glow.position.set(-0.82 + width / 2, y, 0.582);
    pack.add(glow, line);
    return { line, glow, y, key: i === 1 || i === 3 };
  });

  const frame = new Group();
  const teal = flat(0x53e0c0, 0.99);
  for (const [x, y] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) {
    const across = new Mesh(new PlaneGeometry(0.46, 0.075), teal);
    across.position.set(x * (1.24 - 0.23 + 0.0375), y * 1.24, 0);
    const up = new Mesh(new PlaneGeometry(0.075, 0.46), teal);
    up.position.set(x * 1.24, y * (1.24 - 0.23 + 0.0375), 0);
    frame.add(across, up);
  }
  const trail = new Mesh(new PlaneGeometry(2.48, 0.7), new MeshBasicMaterial({
    transparent: true,
    toneMapped: false,
    depthWrite: false,
    map: painted(4, 128, (g) => {
      const fill = g.createLinearGradient(0, 0, 0, 128);
      fill.addColorStop(0, "rgba(83, 224, 192, 0)");
      fill.addColorStop(1, "rgba(83, 224, 192, 0.5)");
      g.fillStyle = fill;
      g.fillRect(0, 0, 4, 128);
    }),
  }));
  const beam = new Mesh(new PlaneGeometry(2.48, 0.05), flat(0xa8fff0, 0.99));
  frame.add(trail, beam);
  frame.position.set(0, -0.48, 0.95);
  pack.add(frame);
  pack.add(mark);

  const floor = shadow(5, 3.4);
  floor.position.y = -1.95;
  const root = new Group().add(pack, floor);

  const CYCLE = 8;
  const update = (time: number) => {
    const t = (time + 5.6) % CYCLE; // mulai saat hasilnya sudah keluar, sama dengan gambar diamnya
    const shown = between(t, 0.5, 1) * (1 - between(t, 4, 4.4));
    frame.visible = shown > 0.002;
    frame.scale.setScalar(1.12 - shown * 0.12);
    teal.opacity = shown;
    const sweep = between(t, 1.1, 3.2);
    const y = 1.05 - sweep * 2.1;
    const lit = shown * clamp(sweep * 12) * clamp((1 - sweep) * 12);
    beam.position.y = y;
    beam.material.opacity = lit;
    trail.position.y = y + 0.35;
    trail.material.opacity = lit;
    const reset = 1 - between(t, 7.5, 7.9);
    for (const row of rows) {
      const read = clamp((row.y + 0.48 - y) * 5) * (t > 1.1 ? 1 : 0) * reset;
      const good = row.key ? between(t, 3.2, 3.7) * reset : 0;
      row.line.material.color.lerpColors(GREY, INK, read).lerp(GOOD, good);
      row.glow.visible = good > 0.002;
      row.glow.material.opacity = good;
    }
    const pop = between(t, 4, 4.9) * (1 - between(t, 7.2, 7.7));
    mark.visible = pop > 0.002;
    mark.scale.setScalar(0.3 + pop * 0.6);
    mark.position.set(1.15, -0.4 + Math.sin(time * 1.1) * 0.03, 0.2 + pop * 1.05);
    mark.rotation.y = (1 - pop) * -2.4 + 0.15;
    root.rotation.set(0.2, -0.46 + Math.sin(time * 0.42) * 0.15, 0);
    root.position.set(-0.25, 0.22, 0);
  };
  return { object: root, size: [5.4, 4.9], margin: 0.5, update };
}

/** 1 Coffee 1 Web: selongsong gelas dan web di belakangnya berganti bersama, satu kedai tiap tiga detik. */
export async function barista(): Promise<Act> {
  const sites = [
    { name: "UD MITRA", base: "#f4493a", band: "#2f5bff", ink: "#141414", panel: "#d9f53a" },
    { name: "BURA BURA", base: "#2f49e8", band: "#141d33", ink: "#ffffff", panel: "#2f49e8" },
    { name: "SAORSA", base: "#1d4a30", band: "#c8a26a", ink: "#f0ead9", panel: "#1d4a30" },
    { name: "UD DJAYA", base: "#b99bf5", band: "#2a1743", ink: "#2a1743", panel: "#f3ee7a" },
  ];
  const [model, ...shots] = await Promise.all([
    sculpted("coffee", { kertas: 0xfaf6ec, tutup: 0x3b2f29 }),
    ...sites.map((_, i) => texture(`/3d/coffee-${i + 1}.webp`)),
    document.fonts.load('600 60px "Bricolage Grotesque"'),
  ] as const) as [Group, ...Texture[]];

  const sleeves = sites.map((site) => painted(1024, 420, (g) => {
    g.fillStyle = site.base;
    g.fillRect(0, 0, 1024, 420);
    g.fillStyle = site.panel;
    g.fillRect(232, 0, 560, 420);
    g.fillStyle = site.band;
    g.fillRect(0, 372, 1024, 48);
    g.fillStyle = site.ink;
    g.textAlign = "center";
    g.font = '700 92px "Bricolage Grotesque", sans-serif';
    g.fillText(site.name, 512, 226, 500);
  }));
  const pages = shots.slice(0, sites.length).map((shot) => painted(1024, 584, (g) => {
    g.fillStyle = "#23262e";
    g.fillRect(0, 0, 1024, 584);
    for (const [i, color] of ["#ff6b5e", "#ffc84a", "#3ddc97"].entries()) {
      g.fillStyle = color;
      g.beginPath();
      g.arc(38 + i * 36, 36, 11, 0, Math.PI * 2);
      g.fill();
    }
    g.drawImage(shot.image as CanvasImageSource, 0, 72, 1024, 512);
  }));

  // Selongsong dan jendela punya dua muka. Yang membelakangi pengunjung diganti dulu, baru diputar ke depan.
  const cup = new Group().add(model);
  const halves = [0, 1].map((i) => {
    const material = glossy(0xffffff, 0, sleeves[i]);
    const radius = (y: number) => 0.73 + ((y + 1.87) / 2.61) * 0.32 + 0.025;
    const mesh = new Mesh(new CylinderGeometry(radius(0.2), radius(-1.15), 1.35, 48, 1, true, -Math.PI / 2 + i * Math.PI, Math.PI), material);
    mesh.position.y = -0.475;
    cup.add(mesh);
    return material;
  });
  cup.position.set(-1.85, 0, 0.7);

  const board = new Group().add(slab(4.3, 2.52, 0.14, 0.15, glossy(0x23262e)));
  const faces = [0, 1].map((i) => {
    const face = picture(4.18, 2.4, 0.11, pages[i]);
    face.position.z = i ? -0.073 : 0.073;
    face.rotation.y = i * Math.PI;
    board.add(face);
    return face.material;
  });
  board.position.set(1.05, 0.05, -0.5);

  const steam = [0, 1].map((i) => {
    const points = Array.from({ length: 9 }, (_, k) => new Vector3(Math.sin(k * 0.95 + i * 1.4) * 0.09, k * 0.11, 0));
    const mesh = new Mesh(new TubeGeometry(new CatmullRomCurve3(points), 40, 0.034, 8), flat(0xffffff, 0.8));
    cup.add(mesh);
    return mesh;
  });

  const floor = shadow(6.4, 3.4, 0.55);
  floor.position.set(0.1, -1.93, 0.4);
  const root = new Group().add(cup, board, floor);

  const HOLD = 3;
  const update = (time: number) => {
    const clock = time + 0.9; // mulai setelah putaran pertama selesai, sama dengan gambar diamnya
    const turn = Math.floor(clock / HOLD);
    const k = ease(clamp((clock % HOLD) / 0.9));
    const now = turn % sites.length;
    const before = (turn + sites.length - 1) % sites.length;
    const front = turn % 2;
    halves[front].uniforms.picture.value = sleeves[now];
    halves[1 - front].uniforms.picture.value = sleeves[before];
    faces[front].map = pages[now];
    faces[1 - front].map = pages[before];
    const angle = (turn - 1 + k) * Math.PI;
    const sway = Math.sin(time * 0.45) * 0.1;
    root.rotation.set(0.24, sway, 0);
    root.position.y = 0.12;
    cup.rotation.y = angle - sway;
    board.rotation.y = -angle - 0.34;
    board.position.y = 0.05 + Math.sin(time * 0.9) * 0.04;
    steam.forEach((mesh, i) => {
      const rise = (time * 0.35 + i * 0.5) % 1;
      mesh.position.set((i - 0.5) * 0.36, 1.2 + rise * 0.3, 0);
      mesh.rotation.y = -cup.rotation.y;
      mesh.material.opacity = Math.sin(rise * Math.PI) * 0.85;
    });
  };
  return { object: root, size: [6.7, 4.9], margin: 0.4, update };
}
