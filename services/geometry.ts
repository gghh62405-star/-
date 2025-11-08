
import { type GeoPermissibleObjects } from 'd3-geo';

export type Point = [number, number]; // [longitude, latitude]
export type Vector3 = [number, number, number];

const toRadians = (deg: number): number => (deg * Math.PI) / 180;
const toDegrees = (rad: number): number => (rad * 180) / Math.PI;

export const lonLatToVector = (point: Point): Vector3 => {
  const lonRad = toRadians(point[0]);
  const latRad = toRadians(point[1]);
  const x = Math.cos(latRad) * Math.cos(lonRad);
  const y = Math.cos(latRad) * Math.sin(lonRad);
  const z = Math.sin(latRad);
  return [x, y, z];
};

const dot = (v1: Vector3, v2: Vector3): number => v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2];

const getSideLength = (p1: Point, p2: Point): number => {
  const v1 = lonLatToVector(p1);
  const v2 = lonLatToVector(p2);
  const dotProduct = Math.max(-1, Math.min(1, dot(v1, v2)));
  return Math.acos(dotProduct);
};

export const calculateAngles = (pA: Point, pB: Point, pC: Point) => {
  const a = getSideLength(pB, pC);
  const b = getSideLength(pA, pC);
  const c = getSideLength(pA, pB);

  // Avoid division by zero for degenerate triangles
  if (Math.sin(b) === 0 || Math.sin(c) === 0 || Math.sin(a) === 0) {
    return { angleA: 0, angleB: 0, angleC: 0, sum: 0 };
  }

  const cosA = (Math.cos(a) - Math.cos(b) * Math.cos(c)) / (Math.sin(b) * Math.sin(c));
  const cosB = (Math.cos(b) - Math.cos(c) * Math.cos(a)) / (Math.sin(c) * Math.sin(a));
  const cosC = (Math.cos(c) - Math.cos(a) * Math.cos(b)) / (Math.sin(a) * Math.sin(b));

  const angleA = toDegrees(Math.acos(Math.max(-1, Math.min(1, cosA))));
  const angleB = toDegrees(Math.acos(Math.max(-1, Math.min(1, cosB))));
  const angleC = toDegrees(Math.acos(Math.max(-1, Math.min(1, cosC))));

  if (isNaN(angleA) || isNaN(angleB) || isNaN(angleC)) {
    return { angleA: 0, angleB: 0, angleC: 0, sum: 0 };
  }

  return {
    angleA,
    angleB,
    angleC,
    sum: angleA + angleB + angleC,
  };
};

export const createGeoJSON = (pA: Point, pB: Point, pC: Point) => {
  const trianglePolygon: GeoPermissibleObjects = {
    type: 'Polygon',
    coordinates: [[pA, pB, pC, pA]],
  };

  const triangleSides: GeoPermissibleObjects[] = [
    { type: 'LineString', coordinates: [pA, pB] },
    { type: 'LineString', coordinates: [pB, pC] },
    { type: 'LineString', coordinates: [pC, pA] },
  ];

  const triangleVertices: GeoPermissibleObjects = {
    type: 'MultiPoint',
    coordinates: [pA, pB, pC],
  };

  return { trianglePolygon, triangleSides, triangleVertices };
};
