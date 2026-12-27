// Kubus tiga lapis yang ikut turun saat halaman di-scroll: utuh di hero, terbelah jadi
// UI / API / Database di bagian skill dan karya, lalu menyatu lagi di kontak.
// Model: model/stack.sculta -> public/model/stack.glb
import {
  ACESFilmicToneMapping, DirectionalLight, EdgesGeometry, Group, LineBasicMaterial, LineSegments, Mesh,
  MeshPhysicalMaterial, PerspectiveCamera, PMREMGenerator, Scene, Vector3, WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const LAYERS = [
  { name: "ui", dir: 1, color: 0xf4f3ee, metalness: 0.1, roughness: 0.28 },
  { name: "api", dir: 0, color: 0x3157ff, metalness: 0.35, roughness: 0.25 },
  { name: "db", dir: -1, color: 0x1c1d19, metalness: 0.6, roughness: 0.32 },
];

const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
const smooth = (v: number) => clamp(v) * clamp(v) * (3 - 2 * clamp(v));

export async function mount(root: HTMLElement) {
  if (root.dataset.mounted) return;
  root.dataset.mounted = "1";

  const stage = root.querySelector<HTMLElement>(".cube-stage")!;
  const { scene: model } = await new GLTFLoader().loadAsync("/model/stack.glb");

  const renderer = new WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.setSize(stage.clientWidth, stage.clientHeight, false);

  const scene = new Scene();
  scene.environment = new PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const sun = new DirectionalLight(0xffffff, 1.4);
  sun.position.set(3, 4, 2);
  scene.add(sun);

  const camera = new PerspectiveCamera(26, stage.clientWidth / stage.clientHeight, 0.1, 40);
  camera.position.set(6.4, 4.9, 6.4);
  camera.lookAt(0, 0, 0);

  const layers = LAYERS.map((layer) => {
    const node = model.getObjectByName(layer.name)!;
    node.traverse((child) => {
      if (!(child instanceof Mesh)) return;
      child.material = new MeshPhysicalMaterial({
        color: layer.color, metalness: layer.metalness, roughness: layer.roughness, clearcoat: 0.8,
      });
      child.add(new LineSegments(
        new EdgesGeometry(child.geometry, 30),
        new LineBasicMaterial({ color: 0x9aa8ff, transparent: true, opacity: 0.45 }),
      ));
    });
    return { ...layer, node, label: root.querySelector<HTMLElement>(`[data-layer="${layer.name}"]`)! };
  });
  const cube = new Group().add(model);
  scene.add(cube);

  stage.appendChild(renderer.domElement);
  root.classList.add("is-ready");

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const about = document.getElementById("about");
  const contact = document.getElementById("contact");
  const point = new Vector3();
  let frame = 0;
  let shown: { follow: number; open: number } | null = null;

  function target() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const follow = max > 0 ? clamp(window.scrollY / max) : 0;
    // Terbelah saat "about" mencapai tengah layar, menyatu lagi menjelang "contact".
    const h = window.innerHeight;
    const opening = about ? smooth((h * 0.75 - about.getBoundingClientRect().top) / (h * 0.6)) : 0;
    const closing = contact ? smooth((h * 1.1 - contact.getBoundingClientRect().top) / (h * 0.6)) : 0;
    return { follow, open: reduced.matches ? 0 : opening * (1 - closing) };
  }

  function draw() {
    frame = 0;
    const goal = target();
    // Gerak diredam supaya halus; berhenti menggambar begitu sudah sampai.
    const ease = shown && !reduced.matches ? 0.12 : 1;
    shown ??= { ...goal };
    shown.follow += (goal.follow - shown.follow) * ease;
    shown.open += (goal.open - shown.open) * ease;

    root.style.setProperty("--follow", String(shown.follow));
    root.style.setProperty("--open", String(shown.open));
    // Belum tampil di hero supaya tidak menimpa judul dan foto.
    root.style.setProperty("--show", String(smooth((window.scrollY - window.innerHeight * 0.45) / (window.innerHeight * 0.35))));
    cube.rotation.y = reduced.matches ? 0 : shown.follow * Math.PI * 2;
    cube.scale.setScalar(1 - shown.open * 0.14);
    for (const layer of layers) layer.node.position.y = layer.dir * shown.open * 0.85;
    renderer.render(scene, camera);

    for (const layer of layers) {
      point.set(0, layer.dir * (0.64 + shown.open * 0.85), 0).multiplyScalar(cube.scale.x).project(camera);
      layer.label.style.top = `${((1 - point.y) / 2) * stage.clientHeight}px`;
    }
    if (Math.abs(goal.follow - shown.follow) + Math.abs(goal.open - shown.open) > 0.001) request();
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  reduced.addEventListener("change", request);
  document.addEventListener("visibilitychange", request);
  request();
}
