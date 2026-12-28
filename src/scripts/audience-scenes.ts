// Semua adegan 3D selain logo: kartu dan halaman pengunjung, diagram tiga peran, angka statistik, peta.
// Digambar oleh renderer bersama di stage.ts, lalu disalin ke kanvas 2D masing-masing.
import {
  BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color, CylinderGeometry, DirectionalLight,
  ExtrudeGeometry, Group, IcosahedronGeometry, LatheGeometry, Mesh, MeshBasicMaterial, Object3D,
  PerspectiveCamera, PlaneGeometry, Path, Quaternion, RingGeometry, Scene, Shape, ShapeGeometry, SphereGeometry,
  SRGBColorSpace, Texture, TextureLoader, TorusGeometry, TubeGeometry, Vector3, Euler, Vector2,
} from "three";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import digitShapes from "@/data/digit-shapes.json";
import { getStage, glossy } from "./stage";

interface Act {
  object: Object3D;
  /** Lebar dan tinggi yang harus muat di kanvas. */
  size: [number, number];
  /** Jarak tambahan kamera; 0 bila ukurannya harus pas dengan kanvas. */
  margin?: number;
  update: (time: number) => void;
}

const BLUE = new Color(0x2f9fe0);
const PURPLE = new Color(0x9a3fc0);
const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
const ease = (v: number) => (v < 0.5 ? 4 * v ** 3 : 1 - (2 - 2 * v) ** 3 / 2);

/** Angka acak yang selalu sama, supaya susunan tidak berubah tiap kunjungan. */
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

// Bahan yang sama dengan logo DR.
const gloss = glossy();
const graphite = glossy(0x1b1d22);

function paint(geometry: BufferGeometry, width: number) {
  const position = geometry.getAttribute("position");
  const colors = new Float32Array(position.count * 3);
  const color = new Color();
  for (let i = 0; i < position.count; i++) {
    color.lerpColors(BLUE, PURPLE, clamp(position.getX(i) / width + 0.5)).toArray(colors, i * 3);
  }
  geometry.setAttribute("color", new BufferAttribute(colors, 3));
  return geometry;
}

function roundedRect(w: number, h: number, r: number) {
  const s = new Shape();
  const x = w / 2;
  const y = h / 2;
  s.moveTo(-x + r, -y).lineTo(x - r, -y).quadraticCurveTo(x, -y, x, -y + r).lineTo(x, y - r)
    .quadraticCurveTo(x, y, x - r, y).lineTo(-x + r, y).quadraticCurveTo(-x, y, -x, y - r).lineTo(-x, -y + r)
    .quadraticCurveTo(-x, -y, -x + r, -y);
  return s;
}

/** Lempeng bersudut bulat, berpusat di nol, menghadap +z. */
function slab(w: number, h: number, d: number, r: number, material = gloss) {
  const bevel = Math.min(d * 0.3, 0.03);
  const shape = roundedRect(w - bevel * 2, h - bevel * 2, r);
  const raw = new ExtrudeGeometry(shape, {
    depth: d - bevel * 2, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 10,
  }).translate(0, 0, -d / 2 + bevel);
  const geometry = toCreasedNormals(raw, 0.6);
  return new Mesh(material === gloss ? paint(geometry, w) : geometry, material);
}

/** Gambar datar bersudut bulat. */
function picture(w: number, h: number, r: number, map: Texture) {
  const geometry = new ShapeGeometry(roundedRect(w, h, r), 10);
  const position = geometry.getAttribute("position");
  const uv = geometry.getAttribute("uv");
  for (let i = 0; i < uv.count; i++) uv.setXY(i, position.getX(i) / w + 0.5, position.getY(i) / h + 0.5);
  return new Mesh(geometry, new MeshBasicMaterial({ map, toneMapped: false }));
}

async function texture(url: string) {
  const map = await new TextureLoader().loadAsync(url);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}

function keyboard() {
  const canvas = document.createElement("canvas");
  canvas.width = 1120;
  canvas.height = 340;
  const g = canvas.getContext("2d")!;
  g.fillStyle = "#14161b";
  g.fillRect(0, 0, 1120, 340);
  g.fillStyle = "#343843";
  for (let row = 0; row < 4; row++) {
    for (let key = 0; key < 13; key++) {
      if (row === 3 && key > 3 && key < 9) continue;
      g.fillRect(14 + key * 84.4, 14 + row * 79.5, 74, 69);
    }
  }
  g.fillRect(14 + 4 * 84.4, 14 + 3 * 79.5, 74 + 4 * 84.4, 69);
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}

/** Klien: kepingan berserakan menyatu jadi laptop dan HP berisi proyek asli, lalu terurai lagi. */
async function clients(): Promise<Act> {
  const [phoneMap, ...screens] = await Promise.all(
    ["phone", "screen-1", "screen-2", "screen-3"].map((name) => texture(`/3d/${name}.webp`)),
  );
  const root = new Group();
  const random = seeded(11);
  const pieces: { mesh: Object3D; home: Vector3; turn: Quaternion; away: Vector3; spin: Quaternion; delay: number }[] = [];
  const place = (mesh: Object3D, home: Vector3, turn: Euler, delay: number, reach: number) => {
    const angle = random() * Math.PI * 2;
    const away = home.clone().multiplyScalar(1.12)
      .add(new Vector3(Math.cos(angle) * reach, Math.sin(angle) * reach * 0.7, (random() - 0.3) * reach));
    // Bagian besar cukup bergeser sedikit supaya tidak keluar dari kanvas.
    const loose = reach > 1 ? 1 : 0.22;
    away.set(Math.min(Math.max(away.x, -1.8), 1.7), Math.min(Math.max(away.y, -0.95), 1.05), away.z);
    const spin = new Quaternion().setFromEuler(new Euler(
      turn.x + (random() - 0.5) * 2.4 * loose, turn.y + (random() - 0.5) * 2.4 * loose, turn.z + (random() - 0.5) * 1.6 * loose,
    ));
    pieces.push({ mesh, home, turn: new Quaternion().setFromEuler(turn), away, spin, delay });
    root.add(mesh);
  };

  // Layar condong ke belakang pada engselnya.
  const lean = new Euler(-0.2, 0, 0);
  const hinge = new Vector3(0, -0.95, -0.75);
  const onLid = (x: number, y: number, z: number) => new Vector3(x, y, z).applyEuler(lean).add(hinge);
  const base = new Group().add(slab(3.3, 2.05, 0.12, 0.12));
  const keys = new Mesh(new PlaneGeometry(2.8, 0.85), new MeshBasicMaterial({ map: keyboard(), toneMapped: false }));
  keys.position.set(0, 0.35, 0.062);
  const pad = new Mesh(new PlaneGeometry(0.95, 0.5), new MeshBasicMaterial({ color: 0x5a64c8 }));
  pad.position.set(0, -0.62, 0.062);
  base.add(keys, pad);
  place(base, new Vector3(0, -1.0, 0.3), new Euler(-Math.PI / 2, 0, 0), 0, 0.5);
  place(slab(3.3, 2.12, 0.08, 0.1, graphite), onLid(0, 1.08, 0), lean, 0.08, 0.6);

  const cols = 4;
  const rows = 3;
  const w = 3.08 / cols;
  const h = 1.9 / rows;
  const face = new MeshBasicMaterial({ map: screens[0], toneMapped: false });
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const geometry = paint(new BoxGeometry(w, h, 0.05), w * 1.4);
      const uv = geometry.getAttribute("uv");
      for (let i = 16; i < 20; i++) uv.setXY(i, (c + uv.getX(i)) / cols, (r + uv.getY(i)) / rows);
      const tile = new Mesh(geometry, [gloss, gloss, gloss, gloss, face, gloss]);
      place(tile, onLid((c - (cols - 1) / 2) * w, 1.08 + (r - (rows - 1) / 2) * h, 0.05), lean, 0.15 + random() * 0.45, 1.1);
    }
  }

  const phone = new Group().add(slab(0.86, 1.8, 0.1, 0.13));
  const glass = picture(0.77, 1.71, 0.1, phoneMap);
  glass.position.z = 0.052;
  phone.add(glass);
  place(phone, new Vector3(1.72, -0.1, 0.95), new Euler(-0.08, -0.2, 0), 0.5, 0.7);

  const CYCLE = 12;
  const update = (time: number) => {
    const clock = time + 4; // mulai dalam keadaan utuh, sama dengan gambar diamnya
    const t = clock % CYCLE;
    face.map = screens[Math.floor(clock / CYCLE) % screens.length];
    for (const [i, p] of pieces.entries()) {
      const joined = ease(clamp((t - 0.4 - p.delay * 1.6) / 1.7));
      const apart = ease(clamp((t - 9.8 - (0.6 - p.delay) * 0.8) / 1.6));
      const k = joined * (1 - apart);
      p.mesh.position.lerpVectors(p.away, p.home, k);
      p.mesh.position.y += Math.sin(time * 0.9 + i) * 0.05 * (1 - k);
      p.mesh.quaternion.slerpQuaternions(p.spin, p.turn, k);
    }
    root.rotation.set(0.16, 0.34 + Math.sin(time * 0.4) * 0.14, 0);
    root.position.y = 0.1 + Math.sin(time * 0.8) * 0.04;
  };
  return { object: root, size: [4.9, 3.4], update };
}

/** Perusahaan: kartu nama tebal yang berayun dan memantulkan cahaya. */
async function companies(): Promise<Act> {
  const [photo] = await Promise.all([
    texture("/3d/photo.webp"),
    document.fonts.load('600 60px "Bricolage Grotesque"'),
    document.fonts.load('400 30px "DM Mono"'),
  ]);
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 700;
  const g = canvas.getContext("2d")!;
  const sans = '"Bricolage Grotesque", sans-serif';
  const mono = '"DM Mono", monospace';
  g.fillStyle = "#f3f1ea";
  g.fillRect(0, 0, 1200, 700);
  const pill = (x: number, y: number, width: number, height: number, r: number) => {
    g.beginPath();
    g.roundRect(x, y, width, height, r);
  };
  g.save();
  pill(60, 60, 380, 580, 40);
  g.clip();
  g.fillStyle = "#3157ff";
  g.fillRect(60, 60, 380, 580);
  g.drawImage(photo.image as CanvasImageSource, -40, 60, 580, 580);
  g.restore();
  g.fillStyle = "#161713";
  g.font = `600 118px ${sans}`;
  g.fillText("Daffa Raihan", 490, 190, 650);
  g.fillStyle = "#4b4c45";
  g.font = `500 64px ${sans}`;
  g.fillText("Full-stack Developer", 494, 285);
  g.font = `500 46px ${mono}`;
  let x = 494;
  for (const chip of ["Golang", "React"]) {
    const width = g.measureText(chip).width + 60;
    pill(x, 540, width, 88, 44);
    g.strokeStyle = "#8b8c83";
    g.lineWidth = 4;
    g.stroke();
    g.fillStyle = "#161713";
    g.fillText(chip, x + 30, 599);
    x += width + 18;
  }
  pill(1010, 540, 130, 88, 18);
  g.fill();
  g.fillStyle = "#fff";
  g.fillText("CV", 1047, 599);
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 8;

  const root = new Group().add(slab(3.6, 2.1, 0.2, 0.18));
  const front = picture(3.46, 1.98, 0.14, map);
  front.position.z = 0.103;
  const back = picture(3.46, 1.98, 0.14, map);
  back.material = graphite as never;
  back.rotation.y = Math.PI;
  back.position.z = -0.103;
  // Kilau tipis yang menyapu kartu mengikuti arah ayunannya, tanpa memudarkan tulisan.
  const shine = document.createElement("canvas");
  shine.width = 256;
  shine.height = 4;
  const s = shine.getContext("2d")!;
  const band = s.createLinearGradient(0, 0, 256, 0);
  band.addColorStop(0.3, "rgba(90, 110, 255, 0)");
  band.addColorStop(0.45, "rgba(90, 110, 255, 0.28)");
  band.addColorStop(0.55, "rgba(190, 90, 240, 0.28)");
  band.addColorStop(0.7, "rgba(190, 90, 240, 0)");
  s.fillStyle = band;
  s.fillRect(0, 0, 256, 4);
  const shineMap = new CanvasTexture(shine);
  shineMap.colorSpace = SRGBColorSpace;
  shineMap.rotation = 0.35;
  const sheen = picture(3.46, 1.98, 0.14, shineMap);
  sheen.material.transparent = true;
  sheen.position.z = 0.106;
  root.add(front, back, sheen);
  const update = (time: number) => {
    root.rotation.set(-0.1 + Math.sin(time * 0.6) * 0.1, -0.32 + Math.sin(time * 0.75) * 0.4, 0.05 + Math.sin(time * 0.5) * 0.03);
    root.position.y = Math.sin(time * 0.9) * 0.05;
    shineMap.offset.x = -root.rotation.y * 1.6 - 0.35;
  };
  return { object: root, size: [3.6, 2.3], update };
}

/** Riset: jaringan bola yang berputar, dengan sinyal berjalan di antara titiknya. */
function researchers(aspect: number): Act {
  const root = new Group();
  const random = seeded(23);
  const radius = 2;
  const tall = Math.min(1.7, radius / aspect + 0.15);
  const total = 13;
  const points: Vector3[] = [];
  const nodes: Mesh[] = [];
  const sphere = new SphereGeometry(1, 32, 24);
  // Lima corak dari biru ke ungu.
  const shades = [0, 0.25, 0.5, 0.75, 1].map((k) => glossy(BLUE.clone().lerp(PURPLE, k)));
  for (let i = 0; i < total; i++) {
    // Sebaran rata pada bola, sedikit diacak supaya tidak kaku.
    const y = 1 - (2 * (i + 0.5)) / total;
    const ring = Math.sqrt(1 - y * y);
    const angle = i * 2.39996 + random() * 0.5;
    const point = new Vector3(Math.cos(angle) * ring * radius, y * tall, Math.sin(angle) * ring * radius);
    points.push(point);
    const node = new Mesh(sphere, shades[(i * 2) % 5]);
    node.position.copy(point);
    node.userData.size = i % 4 === 0 ? 0.27 : 0.12 + random() * 0.06;
    nodes.push(node);
    root.add(node);
  }

  const edges: [number, number][] = [];
  const wire = new MeshBasicMaterial({ color: 0x85888f });
  points.forEach((from, a) => {
    points.map((to, b) => ({ b, distance: from.distanceTo(to) })).sort((p, q) => p.distance - q.distance).slice(1, 4)
      .forEach(({ b, distance }) => {
        if (edges.some(([p, q]) => (p === a && q === b) || (p === b && q === a))) return;
        edges.push([a, b]);
        const line = new Mesh(new CylinderGeometry(0.011, 0.011, distance, 6), wire);
        line.position.lerpVectors(from, points[b], 0.5);
        line.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), points[b].clone().sub(from).normalize());
        root.add(line);
      });
  });

  const light = new MeshBasicMaterial({ toneMapped: false });
  const signals = [0, 4, 8].map((at) => {
    const mesh = new Mesh(new SphereGeometry(0.06, 16, 12), light);
    root.add(mesh);
    return { mesh, from: at, to: at, progress: 1 };
  });
  const glow = new Float32Array(total);
  let last = 0;
  const update = (time: number) => {
    const dt = Math.min(time - last, 0.05);
    last = time;
    light.color.set(document.documentElement.dataset.theme === "light" ? 0x3157ff : 0xdfff4f);
    for (const s of signals) {
      s.progress += dt * 0.7;
      if (s.progress >= 1) {
        glow[s.to] = 1;
        const back = s.from;
        s.from = s.to;
        const next = edges.filter((e) => e.includes(s.from)).map(([a, b]) => (a === s.from ? b : a));
        const ahead = next.filter((n) => n !== back);
        s.to = (ahead.length ? ahead : next)[Math.floor(random() * (ahead.length || next.length))];
        s.progress = 0;
      }
      s.mesh.position.lerpVectors(points[s.from], points[s.to], ease(s.progress));
    }
    nodes.forEach((node, i) => {
      glow[i] = Math.max(0, glow[i] - dt * 1.2);
      node.scale.setScalar(node.userData.size * (1 + glow[i] * 0.3));
    });
    root.rotation.set(0.2, time * 0.16, 0);
  };
  return { object: root, size: [radius * 2 + 0.6, tall * 2 + 0.9], update };
}

/** Angka statistik: tiap digit berputar masuk, lalu berayun pelan. Bentuknya dari font situs (src/data/digit-shapes.json). */
function digits(_aspect: number, stage: HTMLElement): Act {
  const glyphs = digitShapes as Record<string, { width: number; shapes: { outline: number[]; holes: number[][] }[] }>;
  const text = stage.dataset.text ?? "";
  const points = (flat: number[]) => Array.from({ length: flat.length / 2 }, (_, i) => new Vector2(flat[i * 2], flat[i * 2 + 1]));
  const root = new Group();
  const middle = 0.35; // tengah tinggi angka
  const tight = -0.01;
  const total = [...text].reduce((sum, char) => sum + (glyphs[char]?.width ?? 0) + tight, -tight);
  let x = -total / 2;
  const signs: Group[] = [];
  for (const char of text) {
    const glyph = glyphs[char];
    if (!glyph) continue;
    const shapes = glyph.shapes.map(({ outline, holes }) => {
      const shape = new Shape(points(outline));
      shape.holes = holes.map((hole) => new Path(points(hole)));
      return shape;
    });
    const raw = new ExtrudeGeometry(shapes, { depth: 0.12, bevelSize: 0.012, bevelOffset: -0.012, bevelThickness: 0.02, bevelSegments: 2 });
    raw.translate(x, -middle, -0.06);
    // Gradasi membentang sepanjang seluruh angka, bukan per digit.
    const mesh = new Mesh(paint(toCreasedNormals(raw, 0.6), total), gloss);
    const sign = new Group().add(mesh);
    signs.push(sign);
    root.add(sign);
    x += glyph.width + tight;
  }
  const height = 1.3;
  const width = total + 0.3;
  stage.style.width = `${width}em`; // 1 satuan 3D = 1em
  const link = stage.closest("a");
  let last = 0;
  let turn = 0;
  let hovered = false;
  const update = (time: number) => {
    const dt = Math.min(time - last, 0.05);
    last = time;
    const hover = Boolean(link?.matches(":hover, :focus-visible"));
    if (hover && !hovered && turn >= 1) turn = 0;
    hovered = hover;
    turn = Math.min(1, turn + dt / 1.3);
    signs.forEach((sign, i) => {
      const k = ease(clamp(turn * 1.5 - i * 0.12));
      sign.rotation.x = (k - 1) * Math.PI * 2;
      sign.scale.setScalar(time < 1.3 ? Math.max(0.001, k) : 1);
    });
    root.rotation.set(0.1 + Math.sin(time * 0.6) * 0.05, Math.sin(time * 0.7 + total) * 0.22, 0);
  };
  return { object: root, size: [width, height], margin: 0, update };
}

/** Google Maps: rute mengalir di atas peta kecil menuju pin. Jalannya hiasan, bukan peta sungguhan. */
function map(): Act {
  const root = new Group();
  const board = new Group();
  board.rotation.x = -Math.PI / 2;
  root.add(board);
  board.add(slab(4, 2.7, 0.2, 0.28));

  const canvas = document.createElement("canvas");
  canvas.width = 1000;
  canvas.height = 675;
  const g = canvas.getContext("2d")!;
  g.fillStyle = "#23262e";
  g.fillRect(0, 0, 1000, 675);
  g.fillStyle = "#2c4a44";
  g.beginPath();
  g.roundRect(610, 400, 250, 190, 30);
  g.fill();
  g.strokeStyle = "#474c59";
  g.lineCap = "round";
  const road = (line: number[], size: number) => {
    g.lineWidth = size;
    g.beginPath();
    for (let i = 0; i < line.length; i += 2) g.lineTo(line[i], line[i + 1]);
    g.stroke();
  };
  road([0, 520, 1000, 330], 40);
  road([300, 0, 420, 675], 40);
  road([0, 190, 1000, 90], 26);
  road([740, 0, 800, 675], 26);
  road([120, 0, 160, 675], 16);
  road([560, 0, 580, 675], 16);
  const ground = new CanvasTexture(canvas);
  ground.colorSpace = SRGBColorSpace;
  ground.anisotropy = 8;
  const top = picture(3.84, 2.54, 0.22, ground);
  top.position.z = 0.102;
  board.add(top);

  // Titik peta (0..1000, 0..675) ke permukaan papan.
  const spot = (x: number, y: number, up = 0.13) => new Vector3((x / 1000 - 0.5) * 3.84, up, (y / 675 - 0.5) * 2.54);
  const block = (x: number, y: number, w: number, d: number, h: number) => {
    const mesh = new Mesh(paint(new BoxGeometry(w, h, d), w * 1.6), gloss);
    mesh.position.copy(spot(x, y, 0.1 + h / 2));
    root.add(mesh);
  };
  block(230, 330, 0.24, 0.26, 0.3);
  block(490, 310, 0.26, 0.3, 0.46);
  block(480, 560, 0.3, 0.24, 0.24);
  block(900, 230, 0.26, 0.3, 0.36);
  block(240, 590, 0.26, 0.2, 0.18);

  const RING = 10;
  const LENGTH = 80;
  const target = spot(757, 114);
  const path = new CatmullRomCurve3(
    [[60, 509], [220, 478], [350, 454], [378, 444], [372, 395], [340, 215], [340, 168], [380, 152], [560, 134], [757, 114]]
      .map(([x, y]) => spot(x, y)), false, "catmullrom", 0.2,
  );
  const lime = new MeshBasicMaterial({ color: 0xdfff4f, toneMapped: false });
  const line = new Mesh(new TubeGeometry(path, LENGTH, 0.034, RING), lime);
  root.add(line);
  const start = new Mesh(new SphereGeometry(0.08, 20, 14), lime);
  start.position.copy(path.getPoint(0));
  root.add(start);

  const pulse = new Mesh(new RingGeometry(0.86, 1, 48), new MeshBasicMaterial({ color: 0xdfff4f, transparent: true, toneMapped: false }));
  pulse.rotation.x = -Math.PI / 2;
  pulse.position.copy(target).setY(0.12);
  root.add(pulse);

  // Pin: siluet tetes air yang diputar, dengan bola putih di kepalanya.
  const outline = [new Vector2(0.001, 0)];
  for (let i = 0; i <= 20; i++) {
    const angle = -0.62 + (i / 20) * (Math.PI / 2 + 0.62);
    outline.push(new Vector2(Math.max(0.001, Math.cos(angle) * 0.42), 1.02 + Math.sin(angle) * 0.42));
  }
  const pin = new Group().add(new Mesh(paint(new LatheGeometry(outline, 40), 0.84), gloss));
  const eye = new Mesh(new SphereGeometry(0.2, 28, 20), glossy(0xf6f4ec));
  eye.position.set(0, 1.04, 0.29);
  pin.add(eye);
  root.add(pin);

  const CYCLE = 7;
  const update = (time: number) => {
    const t = (time + 3) % CYCLE; // mulai saat rutenya sudah sampai, sama dengan gambar diamnya
    const amount = ease(clamp(t / 2));
    line.geometry.setDrawRange(0, Math.round(amount * LENGTH) * RING * 6);
    line.visible = amount > 0.01;
    const hop = clamp((t - 1.9) / 0.8);
    const jump = Math.sin(hop * Math.PI) * 0.32;
    pin.position.copy(target).setY(0.12 + jump + Math.sin(time * 1.2) * 0.02);
    pin.rotation.y = -0.45 + ease(hop) * Math.PI * 2;
    const wave = clamp((t - 2.6) / 1.4);
    pulse.scale.setScalar(0.12 + wave * 0.6);
    pulse.material.opacity = wave > 0 && wave < 1 ? 1 - wave : 0;
    root.rotation.set(0.62, 0.42 + Math.sin(time * 0.4) * 0.12, 0);
    root.position.y = -0.36;
  };
  return { object: root, size: [5, 3.95], margin: 0.6, update };
}

/**
 * Diagram tiga peran. Giliran dan arahan kursor tetap diatur AboutPage.astro lewat SVG-nya;
 * adegan ini hanya membaca seberapa jauh jalurnya terisi dan peran mana yang menyala.
 */
function roles(_aspect: number, stage: HTMLElement): Act {
  const route = stage.closest(".route")!;
  const flows = Array.from(route.querySelectorAll<SVGPathElement>(".flow"));
  const ends = Array.from(route.querySelectorAll(".node-end"));
  // Koordinat sama dengan viewBox SVG 400 x 300, 50 satuan = 1 satuan 3D, supaya sejajar dengan labelnya.
  const at = (x: number, y: number, z = 0) => new Vector3((x - 200) / 50, (150 - y) / 50, z);
  const root = new Group();
  // Poros ayunan di deretan peran, jadi bendanya tidak menjauh dari label.
  const pivot = at(196, 150);
  root.position.copy(pivot);
  const world = new Group();
  world.position.copy(pivot).negate();
  root.add(world);

  const core = new Mesh(paint(new SphereGeometry(0.42, 48, 32), 0.84), gloss);
  core.position.copy(at(34, 150, 0.5));
  world.add(core);

  const orbit = new Group();
  orbit.add(new Mesh(paint(new SphereGeometry(0.17, 32, 24), 0.34), gloss));
  for (const tilt of [0.5, -0.5]) {
    const ring = new Mesh(paint(new TorusGeometry(0.33, 0.028, 12, 48), 0.7), gloss);
    ring.rotation.set(Math.PI / 2 + tilt, tilt, 0);
    orbit.add(ring);
  }
  const layers = new Group();
  for (const [i, y] of [-0.18, 0, 0.18].entries()) {
    const layer = slab(0.56, 0.56, 0.11, 0.1);
    layer.rotation.x = -Math.PI / 2;
    layer.position.y = y;
    layer.userData.y = y;
    layer.name = `layer-${i}`;
    layers.add(layer);
  }
  const mind = new Group();
  const gem = paint(new IcosahedronGeometry(0.34, 0), 0.68);
  mind.add(new Mesh(gem, gloss));

  const RING = 12;
  const LENGTH = 90;
  const pipe = glossy(0x5b5e66);
  const fluid = glossy(0xdfff4f, 0.7);
  const spark = new Mesh(new SphereGeometry(0.115, 20, 16), new MeshBasicMaterial({ color: 0xfbffe6, toneMapped: false }));
  world.add(spark);
  const fill = (tube: Mesh, amount: number) => {
    tube.geometry.setDrawRange(0, Math.round(clamp(amount) * LENGTH) * RING * 6);
    tube.visible = amount > 0.002;
  };

  const branches = [orbit, layers, mind].map((object, i) => {
    const y = [54, 150, 246][i];
    object.position.copy(at(196, y));
    world.add(object);
    const bend = i === 1 ? 0.15 : 0.75; // cabang luar melengkung ke arah pengunjung
    const curve = new CatmullRomCurve3([
      at(46, 150, 0.5), at(62, 150, 0.5), at(78, 150, 0.5), at(106, 150 + (y - 150) * 0.2, 0.3 + bend * 0.6),
      at(134, 150 + (y - 150) * 0.72, 0.15 + bend * 0.6), at(158, 150 + (y - 150) * 0.98, 0.1), at(178, y, 0),
    ]);
    const base = new Mesh(new TubeGeometry(curve, LENGTH, 0.04, RING), pipe);
    const flow = new Mesh(new TubeGeometry(curve, LENGTH, 0.068, RING), fluid);
    world.add(base, flow);
    return { object, curve, base, flow, live: 0, spin: i * 0.6 };
  });

  let last = 0;
  let beat = 0;
  const update = (time: number) => {
    const dt = Math.min(time - last, 0.05);
    last = time;
    const intro = ease(clamp(time / 1.4));
    spark.visible = false;
    branches.forEach((b, i) => {
      const style = getComputedStyle(flows[i]);
      const amount = style.opacity === "0" ? 0 : 1 - Math.abs(parseFloat(style.strokeDashoffset) || 0);
      if (amount > 0 && amount < 0.08) beat = 1;
      fill(b.base, intro);
      fill(b.flow, amount);
      if (amount > 0.01 && amount < 0.99) {
        spark.visible = true;
        spark.position.copy(b.curve.getPointAt(amount));
      }
      b.live += ((ends[i].classList.contains("is-live") ? 1 : 0) - b.live) * (1 - Math.exp(-dt * 8));
      b.spin += dt * (0.5 + b.live * 1.6);
      b.object.scale.setScalar(Math.max(0.001, clamp((time - 0.9 - i * 0.15) / 0.6)) * (1 + b.live * 0.28));
      b.object.rotation.set(0.42, b.spin, 0);
    });
    // Lapisan full-stack merenggang saat gilirannya.
    for (const layer of layers.children) layer.position.y = layer.userData.y * (1 + branches[1].live * 0.35);
    beat = Math.max(0, beat - dt * 1.6);
    core.scale.setScalar(intro * (1 + beat * 0.14));
    core.rotation.set(0.2, time * 0.4, 0);
    root.rotation.set(Math.sin(time * 0.5) * 0.05, 0.16 + Math.sin(time * 0.35) * 0.12, 0);
  };
  return { object: root, size: [8, 6], margin: 0, update };
}

const acts: Record<string, (aspect: number, root: HTMLElement) => Act | Promise<Act>> = {
  freelance: clients, hire: companies, research: researchers, roles, number: digits, map,
};

export async function mount(roots: HTMLElement[]) {
  const stage = await getStage();
  const ratio = Math.min(window.devicePixelRatio, 2);

  const build = async (root: HTMLElement) => {
    const canvas = root.querySelector("canvas")!;
    const act = await acts[root.dataset.scene!](root.clientWidth / Math.max(root.clientHeight, 1), root);
    const scene = new Scene().add(act.object);
    const camera = new PerspectiveCamera(26, 1, 0.1, 60);
    const resize = () => {
      canvas.width = Math.max(1, Math.round(root.clientWidth * ratio));
      canvas.height = Math.max(1, Math.round(root.clientHeight * ratio));
      camera.aspect = canvas.width / canvas.height;
      const half = Math.tan((13 * Math.PI) / 180);
      camera.position.z = Math.max(act.size[1] / 2 / half, act.size[0] / 2 / half / camera.aspect) + (act.margin ?? 0.8);
      camera.updateProjectionMatrix();
      stage.reserve(canvas.width, canvas.height);
    };
    resize();
    await stage.prepare(scene, camera);
    return { root, context: canvas.getContext("2d")!, act, scene, camera, resize, time: 0, visible: false };
  };
  // Satu per satu dengan jeda, supaya scroll tidak tertahan saat adegan disiapkan.
  const stages: Awaited<ReturnType<typeof build>>[] = [];

  let frame = 0;
  let last = 0;
  function draw(now: number) {
    frame = 0;
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    let active = false;
    for (const s of stages) {
      if (!s.visible) continue;
      active = true;
      s.time += dt;
      s.act.update(s.time);
      stage.draw(s.scene, s.camera, s.context);
      s.root.classList.add("is-live");
    }
    // Berhenti total saat tidak ada adegan yang terlihat.
    if (active && !document.hidden) request();
    else last = 0;
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) stages.find((s) => s.root === entry.target)!.visible = entry.isIntersecting;
    request();
  });
  const sized = new ResizeObserver((entries) => {
    for (const entry of entries) stages.find((s) => s.root === entry.target)!.resize();
    request();
  });
  document.addEventListener("visibilitychange", request);
  for (const root of roots) {
    try {
      stages.push(await build(root));
      seen.observe(root);
      sized.observe(root);
    } catch {
      // Adegan yang gagal tetap memakai gambar diamnya.
    }
    await new Promise((resolve) => setTimeout(resolve, 30));
  }
}
