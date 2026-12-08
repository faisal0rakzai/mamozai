import JSZip from "jszip";
import type { Feature, FeatureCollection, Geometry, Position } from "geojson";

export type MapCollection = FeatureCollection<Geometry, Record<string, unknown>>;
const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;
const MAX_KML_TEXT_BYTES = 30 * 1024 * 1024;

function isPosition(value: unknown): value is Position {
  return Array.isArray(value) && value.length >= 2 && value.every((coordinate) => typeof coordinate === "number" && Number.isFinite(coordinate)) && value[0] >= -180 && value[0] <= 180 && value[1] >= -90 && value[1] <= 90;
}

function isLine(value: unknown): value is Position[] {
  return Array.isArray(value) && value.length >= 2 && value.every(isPosition);
}

function isLinearRing(value: unknown): value is Position[] {
  if (!Array.isArray(value) || value.length < 4 || !value.every(isPosition)) return false;
  const first = value[0];
  const last = value[value.length - 1];
  return first.length === last.length && first.every((coordinate, index) => coordinate === last[index]);
}

function supportedGeometry(geometry: unknown): geometry is Geometry {
  if (!geometry || typeof geometry !== "object" || !("type" in geometry)) return false;
  const candidate = geometry as { type: string; coordinates?: unknown; geometries?: unknown };
  if (candidate.type === "GeometryCollection") {
    return Array.isArray(candidate.geometries) && candidate.geometries.length > 0 && candidate.geometries.every(supportedGeometry);
  }
  switch (candidate.type) {
    case "Point":
      return isPosition(candidate.coordinates);
    case "MultiPoint":
      return Array.isArray(candidate.coordinates) && candidate.coordinates.length > 0 && candidate.coordinates.every(isPosition);
    case "LineString":
      return isLine(candidate.coordinates);
    case "MultiLineString":
      return Array.isArray(candidate.coordinates) && candidate.coordinates.length > 0 && candidate.coordinates.every(isLine);
    case "Polygon":
      return Array.isArray(candidate.coordinates) && candidate.coordinates.length > 0 && candidate.coordinates.every(isLinearRing);
    case "MultiPolygon":
      return Array.isArray(candidate.coordinates) && candidate.coordinates.length > 0 && candidate.coordinates.every((polygon) => Array.isArray(polygon) && polygon.length > 0 && polygon.every(isLinearRing));
    default:
      return false;
  }
}

export function normalizeGeoJson(value: unknown): MapCollection {
  if (!value || typeof value !== "object") throw new Error("The selected file is not valid GeoJSON.");
  const object = value as { type?: unknown; features?: unknown; geometry?: unknown; properties?: unknown; coordinates?: unknown };
  let features: unknown[];
  if (object.type === "FeatureCollection" && Array.isArray(object.features)) features = object.features;
  else if (object.type === "Feature") features = [object];
  else if (typeof object.type === "string" && "coordinates" in object) features = [{ type: "Feature", geometry: object, properties: {} }];
  else throw new Error("GeoJSON must contain a FeatureCollection, Feature or geometry.");

  if (features.length === 0) throw new Error("The GeoJSON contains no features.");
  const clean = features.map((raw, index): Feature<Geometry, Record<string, unknown>> => {
    if (!raw || typeof raw !== "object") throw new Error(`GeoJSON feature ${index + 1} is invalid.`);
    const item = raw as { type?: unknown; geometry?: unknown; properties?: unknown };
    if (item.type !== "Feature") throw new Error(`GeoJSON feature ${index + 1} is invalid.`);
    if (!supportedGeometry(item.geometry)) throw new Error(`GeoJSON feature ${index + 1} has an unsupported or malformed geometry.`);
    const properties = item.properties && typeof item.properties === "object" && !Array.isArray(item.properties) ? item.properties as Record<string, unknown> : {};
    return { type: "Feature", geometry: item.geometry, properties };
  });
  return { type: "FeatureCollection", features: clean };
}

function parseCoordinateList(text: string, context: string): Position[] {
  const tuples = text.trim().split(/\s+/).filter(Boolean);
  if (tuples.length === 0) throw new Error(`${context} has no coordinates.`);
  return tuples.map((tuple, index) => {
    const values = tuple.split(",");
    if (values.length < 2 || values.length > 3 || values.some((value) => value.trim() === "")) throw new Error(`${context} contains a malformed coordinate tuple (${index + 1}).`);
    const position = values.map(Number);
    if (!isPosition(position)) throw new Error(`${context} contains an invalid longitude/latitude tuple (${index + 1}).`);
    return position;
  });
}

function requireRing(ring: Position[], context: string): void {
  if (!isLinearRing(ring)) throw new Error(`${context} must contain at least four valid coordinates and be closed.`);
}

function kmlToCollection(source: string): MapCollection {
  if (source.length > MAX_KML_TEXT_BYTES) throw new Error("The extracted KML is larger than the 30 MB limit.");
  if (/<!DOCTYPE|<!ENTITY/i.test(source)) throw new Error("KML declarations are not accepted for local map import.");
  const doc = new DOMParser().parseFromString(source, "application/xml");
  if (doc.querySelector("parsererror")) throw new Error("The KML file could not be read as XML.");
  const features: Feature<Geometry, Record<string, unknown>>[] = [];
  const placemarks = Array.from(doc.getElementsByTagNameNS("*", "Placemark"));

  for (const placemark of placemarks) {
    const name = placemark.getElementsByTagNameNS("*", "name")[0]?.textContent?.trim() || "";
    const description = placemark.getElementsByTagNameNS("*", "description")[0]?.textContent?.trim() || "";
    const geometries: Geometry[] = [];
    for (const point of Array.from(placemark.getElementsByTagNameNS("*", "Point"))) {
      const coordinates = parseCoordinateList(point.getElementsByTagNameNS("*", "coordinates")[0]?.textContent ?? "", "KML Point");
      if (coordinates.length !== 1) throw new Error("KML Point must contain exactly one coordinate tuple.");
      geometries.push({ type: "Point", coordinates: coordinates[0] });
    }
    for (const line of Array.from(placemark.getElementsByTagNameNS("*", "LineString"))) {
      const coordinates = parseCoordinateList(line.getElementsByTagNameNS("*", "coordinates")[0]?.textContent ?? "", "KML LineString");
      if (!isLine(coordinates)) throw new Error("KML LineString must contain at least two valid coordinates.");
      geometries.push({ type: "LineString", coordinates });
    }
    for (const polygon of Array.from(placemark.getElementsByTagNameNS("*", "Polygon"))) {
      const outerText = polygon.getElementsByTagNameNS("*", "outerBoundaryIs")[0]?.getElementsByTagNameNS("*", "coordinates")[0]?.textContent ?? "";
      const outerRing = parseCoordinateList(outerText, "KML Polygon outer ring");
      requireRing(outerRing, "KML Polygon outer ring");
      const innerRings = Array.from(polygon.getElementsByTagNameNS("*", "innerBoundaryIs")).map((boundary, index) => {
        const ring = parseCoordinateList(boundary.getElementsByTagNameNS("*", "coordinates")[0]?.textContent ?? "", `KML Polygon inner ring ${index + 1}`);
        requireRing(ring, `KML Polygon inner ring ${index + 1}`);
        return ring;
      });
      geometries.push({ type: "Polygon", coordinates: [outerRing, ...innerRings] });
    }
    if (geometries.length === 0 && placemark.querySelector("Point, LineString, Polygon")) throw new Error("KML Placemark contains a malformed geometry.");
    geometries.forEach((geometry, index) => features.push({
      type: "Feature",
      geometry,
      properties: { name: geometries.length > 1 && name ? `${name} ${index + 1}` : name || `Imported feature ${features.length + 1}`, ...(description ? { description } : {}) },
    }));
  }
  return normalizeGeoJson({ type: "FeatureCollection", features });
}

export async function readMapFile(file: File): Promise<MapCollection> {
  if (file.size > MAX_UPLOAD_BYTES) throw new Error("Choose a geographic file no larger than 20 MB.");
  const extension = file.name.split(".").pop()?.toLowerCase();
  if (extension === "kmz") {
    const archive = await JSZip.loadAsync(file);
    const kmlEntry = Object.values(archive.files).find((entry) => !entry.dir && entry.name.toLowerCase().endsWith(".kml"));
    if (!kmlEntry) throw new Error("No KML document was found inside the KMZ archive.");
    const entryData = (kmlEntry as typeof kmlEntry & { _data?: { uncompressedSize?: number } })._data;
    if (entryData?.uncompressedSize && entryData.uncompressedSize > MAX_KML_TEXT_BYTES) throw new Error("The extracted KML is larger than the 30 MB limit.");
    return kmlToCollection(await kmlEntry.async("text"));
  }
  const content = await file.text();
  if (extension === "kml") return kmlToCollection(content);
  if (extension === "geojson" || extension === "json") {
    let parsed: unknown;
    try { parsed = JSON.parse(content); } catch { throw new Error("The selected file does not contain valid JSON."); }
    return normalizeGeoJson(parsed);
  }
  throw new Error("Choose a .geojson, .json, .kml or .kmz file.");
}

export function featureLabel(feature: Feature<Geometry, Record<string, unknown>>, index: number): string {
  const properties = feature.properties ?? {};
  const preferred = properties.name ?? properties.Name ?? properties.title ?? properties.label;
  return typeof preferred === "string" && preferred.trim() ? preferred.trim() : `Imported feature ${index + 1}`;
}
