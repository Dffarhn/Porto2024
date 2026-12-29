// Logo DR 3D yang menemani scroll: besar di ruang kosong sebelah judul bagian, lalu mengecil ke
// pojok kanan bawah saat melewati konten. Model: model/logo.sculta -> public/model/logo.glb
import {
  BufferAttribute, Color, Group, Mesh, PerspectiveCamera, Scene,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { getStage, glossy } from "./stage";

/** Selain di hero, logo besar hanya muncul di kontak supaya tidak berulang. Sisanya kecil di pojok. */
const SECTIONS = ["contact"];
const BOX = 380; // sisi kanvas (px); logo selebar LOGO_FILL darinya
const LOGO_FILL = 0.78;
const MIN_GAP = 200;

interface Dock { x: number; y: number; width: number } // koordinat dokumen

const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
const smooth = (v: number) => clamp(v) * clamp(v) * (3 - 2 * clamp(v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Tepi kanan tulisannya sendiri, bukan kotak elemennya. */
function textRight(el: HTMLElement) {
  const range = document.createRange();
  range.selectNodeContents(el);
  return range.getBoundingClientRect().right;
}

function measure(): Dock[] {
  const docks: Dock[] = [];
  const add = (left: number, right: number, box: DOMRect, max: number, fill: number) => {
    const gap = right - left;
    if (gap < MIN_GAP) return;
    docks.push({ x: (left + right) / 2, y: box.top + box.height / 2 + window.scrollY, width: Math.min(max, gap * fill) });
  };

  const title = document.querySelector<HTMLElement>(".hero-title");
  const visual = document.querySelector<HTMLElement>(".hero-visual");
  if (title && visual) {
    add(textRight(title), visual.getBoundingClientRect().left, title.getBoundingClientRect(), 300, 0.72);
  }
  for (const id of SECTIONS) {
    const heading = document.querySelector<HTMLElement>(`#${id} h2`);
    if (!heading) continue;
    const edge = document.documentElement.clientWidth - 56;
    add(textRight(heading), edge, heading.getBoundingClientRect(), 240, 0.7);
  }
  return docks;
}

export async function mount(root: HTMLElement) {
  if (root.dataset.mounted) return;
  root.dataset.mounted = "1";

  const [stage, { scene: model }] = await Promise.all([getStage(), new GLTFLoader().loadAsync("/model/logo.glb")]);
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "display:block;width:100%;height:100%";
  const ratio = Math.min(window.devicePixelRatio, 2);
  canvas.width = canvas.height = Math.round(BOX * ratio);
  const context = canvas.getContext("2d")!;
  stage.reserve(canvas.width, canvas.height);
  const scene = new Scene();

  // Gradasi asli logo: biru di kiri ke ungu di kanan.
  const stops = [new Color(0x2f9fe0), new Color(0x5f78d6), new Color(0x9a3fc0)];
  const material = glossy();
  model.traverse((child) => {
    if (!(child instanceof Mesh)) return;
    const geometry = toCreasedNormals(child.geometry, 0.5);
    const position = geometry.getAttribute("position");
    const colors = new Float32Array(position.count * 3);
    const color = new Color();
    for (let i = 0; i < position.count; i++) {
      const t = clamp((position.getX(i) + 1) / 2) * 2;
      color.lerpColors(stops[t < 1 ? 0 : 1], stops[t < 1 ? 1 : 2], t < 1 ? t : t - 1).toArray(colors, i * 3);
    }
    geometry.setAttribute("color", new BufferAttribute(colors, 3));
    child.geometry = geometry;
    child.material = material;
  });
  const logo = new Group().add(model);
  scene.add(logo);

  // Lebar logo = 2 satuan; jarak kamera dipilih agar mengisi LOGO_FILL kanvas.
  const camera = new PerspectiveCamera(24, 1, 0.1, 40);
  camera.position.z = 1 / LOGO_FILL / Math.tan((12 * Math.PI) / 180);

  await stage.prepare(scene, camera);
  root.appendChild(canvas);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let docks = measure();
  let dock: Dock | undefined;
  let weight = 0; // 0 = kecil di pojok, 1 = besar di samping judul
  // Kartu pengunjung punya 3D sendiri, jadi logo kecil menepi di sana.
  const busy = document.querySelector<HTMLElement>("#visitor");
  const locate = () => {
    const box = busy?.getBoundingClientRect();
    return box ? { top: box.top + window.scrollY, bottom: box.bottom + window.scrollY } : undefined;
  };
  let area = locate();
  let page = document.documentElement.clientWidth;
  // Ruang kosong di kanan isi halaman; logo kecil harus muat di situ supaya tidak menutupi teks.
  const margin = () => page - (document.querySelector(".project-list")?.getBoundingClientRect().right ?? 0);
  let gutter = margin();
  let hush = 0;
  let count = 0;
  let frame = 0;
  let last = 0;
  let time = 0;

  /** Seberapa layak sebuah tempat dipakai, dari posisinya di layar. */
  const fit = (d: Dock) => {
    const y = (d.y - window.scrollY) / window.innerHeight;
    return smooth((y - 0.06) / 0.16) * (1 - smooth((y - 0.68) / 0.22));
  };

  function draw(now: number) {
    frame = 0;
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    if (!reduced.matches) time += dt;

    const best = docks.reduce<Dock | undefined>((a, b) => (!a || fit(b) > fit(a) ? b : a), undefined);
    // Pindah tempat hanya saat sedang kecil, supaya tidak melompat.
    if (weight < 0.02) dock = best;
    const goal = dock && dock === best ? fit(dock) : 0;
    weight = reduced.matches ? goal : mix(weight, goal, 1 - Math.exp(-dt * 7));

    const small = { x: page - gutter / 2, y: window.innerHeight - 112, width: Math.min(46, gutter - 10) };
    const x = dock ? mix(small.x, dock.x, weight) : small.x;
    const y = dock ? mix(small.y, dock.y - window.scrollY, weight) : small.y;
    // Mengecil lebih dulu dan meredup di tengah jalan, supaya tidak menimpa teks saat berpindah.
    const corner = small.y + window.scrollY;
    const blocked = gutter < 44 || (area && area.top < corner + 40 && area.bottom > corner - 40) ? 1 : 0;
    hush = reduced.matches ? blocked : mix(hush, blocked, 1 - Math.exp(-dt * 7));
    root.style.opacity = String((1 - 2.8 * weight * (1 - weight)) * (1 - hush * (1 - weight)));
    const width = dock ? mix(small.width, dock.width, weight ** 4) : small.width;
    root.style.transform = `translate(${x - BOX / 2}px, ${y - BOX / 2}px) scale(${width / (BOX * LOGO_FILL)})`;

    // Ayunan pelan supaya huruf tetap terbaca, plus satu putaran penuh setiap berpindah.
    logo.rotation.set(Math.sin(time * 0.5) * 0.1, Math.sin(time * 0.7) * 0.42 + (reduced.matches ? 0 : weight * Math.PI * 2), 0);
    // Saat kecil di pojok, cukup resolusi rendah dan separuh kecepatan; saat tersembunyi tidak digambar.
    const tiny = weight < 0.01;
    count++;
    if (!tiny || (hush < 0.98 && count % 2 === 0) || reduced.matches) {
      const size = Math.round(BOX * ratio * (tiny ? 0.3 : 1));
      if (canvas.width !== size) canvas.width = canvas.height = size;
      stage.draw(scene, camera, context);
    }

    if (!document.hidden && !reduced.matches) request();
    else last = 0;
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  const remeasure = () => {
    const index = dock ? docks.indexOf(dock) : -1;
    docks = measure();
    area = locate();
    page = document.documentElement.clientWidth;
    gutter = margin();
    dock = docks[index];
    request();
  };
  new ResizeObserver(remeasure).observe(document.body);
  window.addEventListener("resize", remeasure);
  window.addEventListener("scroll", request, { passive: true });
  document.addEventListener("visibilitychange", request);
  reduced.addEventListener("change", request);
  request();
}
