"use client";

import dynamic from "next/dynamic";
import { useMemo, useState, type ChangeEvent } from "react";
import type { Feature, Geometry } from "geojson";
import { featureLabel, readMapFile, type MapCollection } from "@/lib/geo";
import { LocateFixed, Search, Upload } from "lucide-react";

const InteractiveMap = dynamic(() => import("@/components/interactive-map").then((module) => module.InteractiveMap), {
  ssr: false,
  loading: () => <div className="map-empty" role="status"><div className="map-empty-mark"><LocateFixed size={28} aria-hidden="true" /></div><h2>Preparing the map</h2><p>The geographic viewer loads only after a data file is selected.</p></div>,
});

type MapLayer = "places" | "routes" | "areas";
const layerOptions: { id: MapLayer; label: string }[] = [
  { id: "places", label: "Places and landmarks" },
  { id: "routes", label: "Routes and line features" },
  { id: "areas", label: "Areas and boundaries" },
];

function layerFor(geometry: Geometry): MapLayer {
  if (geometry.type === "Point" || geometry.type === "MultiPoint") return "places";
  if (geometry.type === "LineString" || geometry.type === "MultiLineString") return "routes";
  return "areas";
}

export function MapPanel() {
  const [collection, setCollection] = useState<MapCollection | null>(null);
  const [filename, setFilename] = useState("");
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeLayers, setActiveLayers] = useState<MapLayer[]>(["places", "routes", "areas"]);
  const features = useMemo(() => collection?.features ?? [], [collection]);
  const shownFeatures = useMemo(() => features.filter((feature) => activeLayers.includes(layerFor(feature.geometry))), [features, activeLayers]);
  const mapCollection = useMemo(() => collection ? { type: "FeatureCollection" as const, features: shownFeatures } : null, [collection, shownFeatures]);
  const visible = useMemo(() => shownFeatures.map((feature, index) => ({ feature, index, label: featureLabel(feature, index) })).filter((item) => item.label.toLocaleLowerCase().includes(search.toLocaleLowerCase())), [shownFeatures, search]);

  async function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    setError(""); setLoading(true); setSelectedIndex(null);
    try {
      const loaded = await readMapFile(file);
      setCollection(loaded);
      setFilename(file.name);
      setSearch("");
      setActiveLayers(["places", "routes", "areas"]);
    } catch (problem) {
      setCollection(null); setFilename("");
      setError(problem instanceof Error ? problem.message : "This file could not be loaded.");
    } finally {
      setLoading(false);
      input.value = "";
    }
  }

  function toggleLayer(layer: MapLayer) {
    setActiveLayers((current) => current.includes(layer) ? current.filter((item) => item !== layer) : [...current, layer]);
    setSelectedIndex(null);
  }

  return (
    <section className="map-panel" aria-label="Interactive map and geographic data controls">
      <div className="map-stage">
        {mapCollection ? <InteractiveMap collection={mapCollection} selectedIndex={selectedIndex} /> : <div className="map-empty"><div className="map-empty-mark"><LocateFixed size={30} aria-hidden="true" /></div><h2>No geographic data is loaded</h2><p>Choose a GeoJSON, KML or KMZ file to view it in this browser. The map does not suggest a location until the file provides coordinates.</p></div>}
      </div>
      <div className="map-tools">
        <div className="eyebrow">Location explorer</div>
        <h2>Geographic data</h2>
        <p>Import a file to display its mapped features. The selected file remains in this browser session and is not uploaded.</p>
        <label className="file-button"><Upload size={16} aria-hidden="true" /> {loading ? "Reading file…" : "Import GeoJSON, KML or KMZ"}<input type="file" accept=".geojson,.json,.kml,.kmz,application/json,application/vnd.google-earth.kml+xml,application/vnd.google-earth.kmz" onChange={handleFile} disabled={loading} /></label>
        {filename && <p className="form-note">Loaded locally: <strong>{filename}</strong>. Review its source before treating any feature as verified.</p>}
        {error && <p className="form-status error-text" role="alert">{error}</p>}
        {collection && <>
          <fieldset className="map-layers"><legend>Map layers</legend>{layerOptions.map((layer) => <button type="button" key={layer.id} aria-pressed={activeLayers.includes(layer.id)} onClick={() => toggleLayer(layer.id)}>{layer.label}</button>)}</fieldset>
          <label htmlFor="location-search">Search imported locations and features</label>
          <div style={{ position: "relative" }}><Search size={16} aria-hidden="true" style={{ position: "absolute", left: ".75rem", top: ".85rem", color: "#657168" }} /><input id="location-search" className="map-search" style={{ paddingLeft: "2.3rem" }} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search names from this file" /></div>
          <p className="form-note">Imported features: {features.length}. In selected layers: {shownFeatures.length}. Matching names: {visible.length}. Records are not independently verified.</p>
          <ul className="location-list" aria-label="Imported map features">
            {visible.map(({ feature, index, label }) => <FeatureRow key={`${index}-${label}`} feature={feature} label={label} onSelect={() => setSelectedIndex(index)} />)}
            {visible.length === 0 && <li><small>No matching feature names found in the selected layers.</small></li>}
          </ul>
          <button className="button button-outline" style={{ color: "var(--forest)", borderColor: "var(--forest)" }} onClick={() => { setCollection(null); setFilename(""); setSearch(""); setSelectedIndex(null); setActiveLayers(["places", "routes", "areas"]); }}>Clear this session&apos;s map data</button>
        </>}
        <div className="callout"><strong>Source and boundary status</strong><p>Imported map features are not verified by the platform. Any user-drawn Mamozai boundary remains a community-proposed reference, not an official administrative boundary.</p></div>
        <p className="form-note">Base map tiles are provided by OpenStreetMap contributors and appear only after geographic data is loaded.</p>
      </div>
    </section>
  );
}

function FeatureRow({ feature, label, onSelect }: { feature: Feature<Geometry, Record<string, unknown>>; label: string; onSelect: () => void }) {
  const description = feature.properties?.description;
  return <li><button type="button" onClick={onSelect}>{label}</button><small>{typeof description === "string" ? description.slice(0, 180) : `${feature.geometry.type} · Imported record`}</small></li>;
}
