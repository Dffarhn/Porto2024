// Dasar bersama untuk semua 3D di situs: satu WebGL renderer dan satu bahan mengilap yang ringan.
// Bahan fisik three.js butuh beberapa detik untuk disiapkan kartu grafis pada kunjungan pertama, jadi
// pantulannya dipanggang ke public/3d/gloss.webp: kiri = warna dasar, kanan = kilau.
import {
  Color, NeutralToneMapping, type PerspectiveCamera, type Scene, ShaderMaterial, SRGBColorSpace, TextureLoader, WebGLRenderer,
} from "three";

const shared = { gloss: { value: null as unknown } };

/** Warna akhir = tint x warna titik (bila ada). glow 0..1 menuju warna rata tanpa bayangan. */
export function glossy(tint: number | Color = 0xffffff, glow = 0) {
  return new ShaderMaterial({
    uniforms: { gloss: shared.gloss as { value: never }, tint: { value: new Color(tint) }, glow: { value: glow } },
    vertexShader: `
      attribute vec3 color;
      varying vec3 vColor;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vec4 seen = modelViewMatrix * vec4(position, 1.0);
        vColor = color;
        vNormal = normalMatrix * normal;
        vView = -seen.xyz;
        gl_Position = projectionMatrix * seen;
      }`,
    fragmentShader: `
      uniform sampler2D gloss;
      uniform vec3 tint;
      uniform float glow;
      varying vec3 vColor;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vec3 view = normalize(vView);
        vec3 n = normalize(vNormal);
        vec3 x = normalize(vec3(view.z, 0.0, -view.x));
        vec3 y = cross(view, x);
        vec2 uv = vec2(dot(x, n), dot(y, n)) * 0.48 + 0.5;
        vec3 body = texture2D(gloss, vec2(uv.x * 0.5, uv.y)).rgb * 4.0;
        vec3 shine = texture2D(gloss, vec2(uv.x * 0.5 + 0.5, uv.y)).rgb * 4.0;
        vec3 base = tint * vColor;
        gl_FragColor = vec4(mix(base * body + shine, base, glow), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

export interface Stage {
  /** Perbesar kanvas bersama bila perlu, dalam piksel layar. */
  reserve: (width: number, height: number) => void;
  /** Siapkan shader tanpa menahan halaman. */
  prepare: (scene: Scene, camera: PerspectiveCamera) => Promise<unknown>;
  draw: (scene: Scene, camera: PerspectiveCamera, target: CanvasRenderingContext2D) => void;
}

let stage: Promise<Stage> | undefined;

export function getStage() {
  stage ??= (async () => {
    const map = await new TextureLoader().loadAsync("/3d/gloss.webp");
    map.colorSpace = SRGBColorSpace;
    map.generateMipmaps = false;
    map.minFilter = map.magFilter;
    shared.gloss.value = map;

    const renderer = new WebGLRenderer({ alpha: true, antialias: true });
    renderer.toneMapping = NeutralToneMapping;
    renderer.setScissorTest(true);
    const size = { width: 0, height: 0 };
    return {
      reserve(width: number, height: number) {
        if (width <= size.width && height <= size.height) return;
        size.width = Math.max(size.width, width);
        size.height = Math.max(size.height, height);
        renderer.setSize(size.width, size.height, false);
      },
      prepare: (scene, camera) => renderer.compileAsync(scene, camera),
      draw(scene, camera, target) {
        const { width, height } = target.canvas;
        renderer.setViewport(0, 0, width, height);
        renderer.setScissor(0, 0, width, height);
        renderer.render(scene, camera);
        target.clearRect(0, 0, width, height);
        target.drawImage(renderer.domElement, 0, size.height - height, width, height, 0, 0, width, height);
      },
    };
  })();
  return stage;
}
