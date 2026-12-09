import {GalaxyMap, SeedForm} from "@/features/index.ts";
import "@/pages/Map.css";

export default function Map() {
  return (
    <div className="map-page">
      <header className="seed-form">
        <SeedForm />
      </header>
      <main className="layout-main map-main">
        <GalaxyMap />
      </main>
    </div>
  );
}
