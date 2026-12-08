"use client";

import { useEffect, useMemo, useRef } from "react";
import { GeoJSON, MapContainer, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import type { Feature, Geometry } from "geojson";
import type { MapCollection } from "@/lib/geo";

export function InteractiveMap({ collection, selectedIndex }: { collection: MapCollection; selectedIndex: number | null }) {
  const center = useMemo(() => {
    const bounds = L.geoJSON(collection as GeoJSON.FeatureCollection).getBounds();
    return bounds.isValid() ? bounds.getCenter() : null;
  }, [collection]);
  if (!center) return <div className="map-empty" role="status"><h2>No valid coordinates found</h2><p>Load a geographic file with valid longitude and latitude values.</p></div>;
  return (
    <MapContainer center={center} zoom={2} scrollWheelZoom className="mamozai-leaflet" aria-label="Interactive map of imported geographic features">
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <MapDataLayer collection={collection} selectedIndex={selectedIndex} />
    </MapContainer>
  );
}

function MapDataLayer({ collection, selectedIndex }: { collection: MapCollection; selectedIndex: number | null }) {
  const layerRef = useRef<L.GeoJSON>(null);
  const map = useMap();
  const features = collection.features;

  useEffect(() => {
    const bounds = layerRef.current?.getBounds();
    if (bounds?.isValid()) map.fitBounds(bounds, { padding: [28, 28], maxZoom: 15 });
  }, [collection, map]);

  useEffect(() => {
    if (selectedIndex === null || !features[selectedIndex]) return;
    const layer = L.geoJSON(features[selectedIndex] as Feature<Geometry>);
    const bounds = layer.getBounds();
    if (!bounds.isValid()) return;
    if (bounds.getNorthEast().equals(bounds.getSouthWest())) map.flyTo(bounds.getCenter(), Math.max(map.getZoom(), 14), { duration: 0.45 });
    else map.fitBounds(bounds, { padding: [42, 42], maxZoom: 15, duration: 0.45 });
  }, [features, map, selectedIndex]);

  const handlers = useMemo(() => ({
    onEachFeature(feature: Feature<Geometry, Record<string, unknown>>, layer: L.Layer) {
      const label = [feature.properties?.name, feature.properties?.Name, feature.properties?.title, feature.properties?.label].find((value) => typeof value === "string" && value.trim()) as string | undefined;
      const content = document.createElement("span");
      content.textContent = label?.trim() || "Imported map feature";
      if (feature.properties?.description && typeof feature.properties.description === "string") {
        const description = document.createElement("p");
        description.textContent = feature.properties.description.slice(0, 300);
        content.appendChild(description);
      }
      layer.bindPopup(content);
    },
    style(feature?: Feature<Geometry> | undefined): L.PathOptions {
      const isArea = feature?.geometry.type === "Polygon" || feature?.geometry.type === "MultiPolygon";
      return { color: "#806817", weight: 2.5, fillColor: "#d4af37", fillOpacity: isArea ? 0.2 : 0, opacity: 0.9 };
    },
    pointToLayer(_feature: Feature<Geometry> | undefined, latlng: L.LatLng) {
      return L.circleMarker(latlng, { radius: 6, color: "#00120b", weight: 2, fillColor: "#d4af37", fillOpacity: 0.95 });
    },
  }), []);

  return <GeoJSON ref={layerRef} data={collection as GeoJSON.FeatureCollection} {...handlers} />;
}
