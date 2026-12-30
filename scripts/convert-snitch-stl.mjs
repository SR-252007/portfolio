/**
 * Converts the uploaded Golden Snitch STL meshes (Snitch_Lifesize_.STL and Wing_Snitch_Lifesize_.STL)
 * into a single optimized, assembled glTF 2.0 binary (.glb) with separate Body, LeftWing, and RightWing
 * nodes pivoted at their wing sockets for independent real-time flapping animation in Three.js.
 */
import fs from 'node:fs';
import path from 'node:path';

const SRC_DIR =
  'C:/Users/Sharvesh Ram S V/.gemini/antigravity/brain/f7e90b89-a12f-43a9-ab30-368a0ceff2fb/scratch/snitch_src';
const OUT_FILE = path.resolve('public/models/golden-snitch.glb');

function readBinarySTL(filePath) {
  const buf = fs.readFileSync(filePath);
  const count = buf.readUInt32LE(80);
  const tris = new Float32Array(count * 9);
  for (let i = 0; i < count; i++) {
    const o = 84 + i * 50 + 12;
    const t = i * 9;
    for (let k = 0; k < 9; k++) {
      tris[t + k] = buf.readFloatLE(o + k * 4);
    }
  }
  return tris;
}

/**
 * Spatial vertex-clustering decimation + weld + smooth normal computation.
 * Preserves sharp silhouettes and embossed seams while shrinking triangle count cleanly.
 */
function decimateAndWeld(tris, cellSize, transformFn, flipWinding = false) {
  const triCount = tris.length / 9;
  const clusterMap = new Map();
  const vertices = []; // [sumX, sumY, sumZ, count]

  function getCluster(x, y, z) {
    const ix = Math.round(x / cellSize);
    const iy = Math.round(y / cellSize);
    const iz = Math.round(z / cellSize);
    const key = `${ix},${iy},${iz}`;
    let id = clusterMap.get(key);
    if (id === undefined) {
      id = vertices.length / 4;
      clusterMap.set(key, id);
      vertices.push(x, y, z, 1);
    } else {
      const o = id * 4;
      vertices[o] += x;
      vertices[o + 1] += y;
      vertices[o + 2] += z;
      vertices[o + 3] += 1;
    }
    return id;
  }

  const indices = [];
  for (let i = 0; i < triCount; i++) {
    const t = i * 9;
    const a = getCluster(tris[t], tris[t + 1], tris[t + 2]);
    const b = getCluster(tris[t + 3], tris[t + 4], tris[t + 5]);
    const c = getCluster(tris[t + 6], tris[t + 7], tris[t + 8]);
    if (a === b || b === c || a === c) continue;
    if (flipWinding) {
      indices.push(a, c, b);
    } else {
      indices.push(a, b, c);
    }
  }

  const vCount = vertices.length / 4;
  const positions = new Float32Array(vCount * 3);
  for (let i = 0; i < vCount; i++) {
    const o = i * 4;
    const cnt = vertices[o + 3];
    const [tx, ty, tz] = transformFn(
      vertices[o] / cnt,
      vertices[o + 1] / cnt,
      vertices[o + 2] / cnt
    );
    positions[i * 3] = tx;
    positions[i * 3 + 1] = ty;
    positions[i * 3 + 2] = tz;
  }

  // Smooth vertex normals
  const normals = new Float32Array(vCount * 3);
  for (let i = 0; i < indices.length; i += 3) {
    const i0 = indices[i] * 3;
    const i1 = indices[i + 1] * 3;
    const i2 = indices[i + 2] * 3;
    const ax = positions[i1] - positions[i0];
    const ay = positions[i1 + 1] - positions[i0 + 1];
    const az = positions[i1 + 2] - positions[i0 + 2];
    const bx = positions[i2] - positions[i0];
    const by = positions[i2 + 1] - positions[i0 + 1];
    const bz = positions[i2 + 2] - positions[i0 + 2];
    const nx = ay * bz - az * by;
    const ny = az * bx - ax * bz;
    const nz = ax * by - ay * bx;
    normals[i0] += nx; normals[i0 + 1] += ny; normals[i0 + 2] += nz;
    normals[i1] += nx; normals[i1 + 1] += ny; normals[i1 + 2] += nz;
    normals[i2] += nx; normals[i2 + 1] += ny; normals[i2 + 2] += nz;
  }

  for (let i = 0; i < vCount; i++) {
    const o = i * 3;
    const len = Math.hypot(normals[o], normals[o + 1], normals[o + 2]) || 1;
    normals[o] /= len;
    normals[o + 1] /= len;
    normals[o + 2] /= len;
  }

  // Compute min/max bounds
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < vCount; i++) {
    for (let a = 0; a < 3; a++) {
      const v = positions[i * 3 + a];
      if (v < min[a]) min[a] = v;
      if (v > max[a]) max[a] = v;
    }
  }

  // Choose uint16 or uint32 indices
  const useU32 = vCount > 65535;
  const idxArr = useU32 ? new Uint32Array(indices) : new Uint16Array(indices);

  return { positions, normals, indices: idxArr, useU32, min, max, vCount, triCount: indices.length / 3 };
}

// Compute bounds helper
function bounds(tris) {
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < tris.length; i += 3) {
    for (let a = 0; a < 3; a++) {
      if (tris[i + a] < min[a]) min[a] = tris[i + a];
      if (tris[i + a] > max[a]) max[a] = tris[i + a];
    }
  }
  return { min, max };
}

const bodyRaw = readBinarySTL(path.join(SRC_DIR, 'Snitch_Lifesize_.STL'));
const wingRaw = readBinarySTL(path.join(SRC_DIR, 'Wing_Snitch_Lifesize_.STL'));

const bb = bounds(bodyRaw);
const bcx = (bb.min[0] + bb.max[0]) / 2;
const bcy = (bb.min[1] + bb.max[1]) / 2;
const bcz = (bb.min[2] + bb.max[2]) / 2;
// Normalize so snitch sphere radius is ~0.5 (diameter 1.0)
const SCALE = 1.0 / 38.6;

// Body mesh (decimated with 0.85mm cell -> sharp embossed grooves, compact ~8k-14k tris)
const bodyMesh = decimateAndWeld(bodyRaw, 0.85, (x, y, z) => [
  (x - bcx) * SCALE,
  (y - bcy) * SCALE,
  (z - bcz) * SCALE,
]);

const wb = bounds(wingRaw);
const wMinX = wb.min[0];
const wPivotY = 24.6;
const wCenterZ = (wb.min[2] + wb.max[2]) / 2;
// Slightly trim overall wing span ratio to match movie proportion nicely
const WSCALE = SCALE * 0.92;

// Right wing: root hinge at (0, 0, 0), extends outward along +X
const rightWingMesh = decimateAndWeld(wingRaw, 0.35, (x, y, z) => [
  (x - wMinX) * WSCALE,
  (y - wPivotY) * WSCALE,
  (z - wCenterZ) * WSCALE,
]);

// Left wing: mirrored across X so root hinge at (0, 0, 0), extends outward along -X
const leftWingMesh = decimateAndWeld(
  wingRaw,
  0.35,
  (x, y, z) => [-(x - wMinX) * WSCALE, (y - wPivotY) * WSCALE, (z - wCenterZ) * WSCALE],
  true // flip winding for mirrored normals
);

console.log('Body:', { verts: bodyMesh.vCount, tris: bodyMesh.triCount });
console.log('RightWing:', { verts: rightWingMesh.vCount, tris: rightWingMesh.triCount });
console.log('LeftWing:', { verts: leftWingMesh.vCount, tris: leftWingMesh.triCount });

// Pack binary buffer aligned to 4-byte boundaries
const chunks = [];
let offset = 0;
const bufferViews = [];
const accessors = [];

function pushTyped(arr, target) {
  const bytes = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength);
  const viewIdx = bufferViews.length;
  bufferViews.push({ buffer: 0, byteOffset: offset, byteLength: bytes.length, target });
  chunks.push(bytes);
  offset += bytes.length;
  const pad = (4 - (offset % 4)) % 4;
  if (pad) {
    chunks.push(Buffer.alloc(pad));
    offset += pad;
  }
  return viewIdx;
}

function addMeshAccessors(m) {
  const posView = pushTyped(m.positions, 34962); // ARRAY_BUFFER
  const posAcc = accessors.length;
  accessors.push({
    bufferView: posView,
    componentType: 5126, // FLOAT
    count: m.vCount,
    type: 'VEC3',
    min: m.min,
    max: m.max,
  });

  const normView = pushTyped(m.normals, 34962);
  const normAcc = accessors.length;
  accessors.push({
    bufferView: normView,
    componentType: 5126,
    count: m.vCount,
    type: 'VEC3',
  });

  const idxView = pushTyped(m.indices, 34963); // ELEMENT_ARRAY_BUFFER
  const idxAcc = accessors.length;
  accessors.push({
    bufferView: idxView,
    componentType: m.useU32 ? 5125 : 5123, // UNSIGNED_INT : UNSIGNED_SHORT
    count: m.indices.length,
    type: 'SCALAR',
  });

  return { posAcc, normAcc, idxAcc };
}

const bodyAcc = addMeshAccessors(bodyMesh);
const rightAcc = addMeshAccessors(rightWingMesh);
const leftAcc = addMeshAccessors(leftWingMesh);

const gltf = {
  asset: {
    version: '2.0',
    generator: 'TheRoyalMagic-STL-to-GLB',
    copyright: 'Golden Snitch base STL by Porda (CC BY-NC-SA 4.0)',
  },
  scene: 0,
  scenes: [{ name: 'GoldenSnitchScene', nodes: [0] }],
  nodes: [
    { name: 'GoldenSnitchRoot', children: [1, 2, 3] },
    { name: 'Body', mesh: 0 },
    { name: 'RightWingPivot', translation: [0.46, 0.14, 0.0], rotation: [0, 0, 0, 1], children: [4] },
    { name: 'LeftWingPivot', translation: [-0.46, 0.14, 0.0], rotation: [0, 0, 0, 1], children: [5] },
    { name: 'RightWing', mesh: 1 },
    { name: 'LeftWing', mesh: 2 },
  ],
  materials: [
    {
      name: 'AntiqueGoldBody',
      pbrMetallicRoughness: {
        baseColorFactor: [0.85, 0.69, 0.34, 1.0],
        metallicFactor: 0.94,
        roughnessFactor: 0.22,
      },
    },
    {
      name: 'ChampagneGoldWing',
      pbrMetallicRoughness: {
        baseColorFactor: [0.94, 0.85, 0.60, 1.0],
        metallicFactor: 0.90,
        roughnessFactor: 0.18,
      },
      doubleSided: true,
    },
  ],
  meshes: [
    {
      name: 'BodyMesh',
      primitives: [
        {
          attributes: { POSITION: bodyAcc.posAcc, NORMAL: bodyAcc.normAcc },
          indices: bodyAcc.idxAcc,
          material: 0,
        },
      ],
    },
    {
      name: 'RightWingMesh',
      primitives: [
        {
          attributes: { POSITION: rightAcc.posAcc, NORMAL: rightAcc.normAcc },
          indices: rightAcc.idxAcc,
          material: 1,
        },
      ],
    },
    {
      name: 'LeftWingMesh',
      primitives: [
        {
          attributes: { POSITION: leftAcc.posAcc, NORMAL: leftAcc.normAcc },
          indices: leftAcc.idxAcc,
          material: 1,
        },
      ],
    },
  ],
  buffers: [{ byteLength: offset }],
  bufferViews,
  accessors,
};

let jsonBuf = Buffer.from(JSON.stringify(gltf), 'utf8');
const jsonPad = (4 - (jsonBuf.length % 4)) % 4;
if (jsonPad) jsonBuf = Buffer.concat([jsonBuf, Buffer.alloc(jsonPad, 0x20)]);

const binBuf = Buffer.concat(chunks);
const totalLen = 12 + 8 + jsonBuf.length + 8 + binBuf.length;

const header = Buffer.alloc(12);
header.writeUInt32LE(0x46546c67, 0); // 'glTF'
header.writeUInt32LE(2, 4); // version 2
header.writeUInt32LE(totalLen, 8);

const jsonHdr = Buffer.alloc(8);
jsonHdr.writeUInt32LE(jsonBuf.length, 0);
jsonHdr.writeUInt32LE(0x4e4f534a, 4); // 'JSON'

const binHdr = Buffer.alloc(8);
binHdr.writeUInt32LE(binBuf.length, 0);
binHdr.writeUInt32LE(0x004e4942, 4); // 'BIN\0'

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(OUT_FILE, Buffer.concat([header, jsonHdr, jsonBuf, binHdr, binBuf]));
console.log(`Wrote ${OUT_FILE} (${(totalLen / 1024).toFixed(1)} KB)`);
