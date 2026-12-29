// Perkakas bersama untuk adegan 3D: bentuk dasar, bahan, dan bantuan gerak.
import {
  BufferAttribute, BufferGeometry, Color, ExtrudeGeometry, Mesh, MeshBasicMaterial, Object3D, Shape, ShapeGeometry,
  SRGBColorSpace, Texture, TextureLoader,
} from "three";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { glossy } from "./stage";

export interface Act {
  object: Object3D;
  /** Lebar dan tinggi yang harus muat di kanvas. */
  size: [number, number];
  /** Jarak tambahan kamera; 0 bila ukurannya harus pas dengan kanvas. */
  margin?: number;
  update: (time: number) => void;
}

export const BLUE = new Color(0x2f9fe0);
export const PURPLE = new Color(0x9a3fc0);
export const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
export const ease = (v: number) => (v < 0.5 ? 4 * v ** 3 : 1 - (2 - 2 * v) ** 3 / 2);

// Bahan yang sama dengan logo DR.
export const gloss = glossy();
export const graphite = glossy(0x1b1d22);

export function paint(geometry: BufferGeometry, width: number) {
  const position = geometry.getAttribute("position");
  const colors = new Float32Array(position.count * 3);
  const color = new Color();
  for (let i = 0; i < position.count; i++) {
    color.lerpColors(BLUE, PURPLE, clamp(position.getX(i) / width + 0.5)).toArray(colors, i * 3);
  }
  geometry.setAttribute("color", new BufferAttribute(colors, 3));
  return geometry;
}

export function roundedRect(w: number, h: number, r: number) {
  const s = new Shape();
  const x = w / 2;
  const y = h / 2;
  s.moveTo(-x + r, -y).lineTo(x - r, -y).quadraticCurveTo(x, -y, x, -y + r).lineTo(x, y - r)
    .quadraticCurveTo(x, y, x - r, y).lineTo(-x + r, y).quadraticCurveTo(-x, y, -x, y - r).lineTo(-x, -y + r)
    .quadraticCurveTo(-x, -y, -x + r, -y);
  return s;
}

/** Lempeng bersudut bulat, berpusat di nol, menghadap +z. */
export function slab(w: number, h: number, d: number, r: number, material = gloss) {
  const bevel = Math.min(d * 0.3, 0.03);
  const shape = roundedRect(w - bevel * 2, h - bevel * 2, r);
  const raw = new ExtrudeGeometry(shape, {
    depth: d - bevel * 2, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 10,
  }).translate(0, 0, -d / 2 + bevel);
  const geometry = toCreasedNormals(raw, 0.6);
  return new Mesh(material === gloss ? paint(geometry, w) : geometry, material);
}

/** Gambar datar bersudut bulat. */
export function picture(w: number, h: number, r: number, map: Texture) {
  const geometry = new ShapeGeometry(roundedRect(w, h, r), 10);
  const position = geometry.getAttribute("position");
  const uv = geometry.getAttribute("uv");
  for (let i = 0; i < uv.count; i++) uv.setXY(i, position.getX(i) / w + 0.5, position.getY(i) / h + 0.5);
  return new Mesh(geometry, new MeshBasicMaterial({ map, toneMapped: false }));
}

export async function texture(url: string) {
  const map = await new TextureLoader().loadAsync(url);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}
