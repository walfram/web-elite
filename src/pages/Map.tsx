import {useLayoutEffect, useRef, useState} from "react";
import {useAppSelector} from "@/app/store.ts";
import SeedForm from "@/features/galaxy/components/SeedForm.tsx";
import {planetsSelector} from "@/features/galaxy/state/selectors.ts";
import "@/pages/Layout.css";
import "@/pages/Map.css";

export default function Map() {
  return (
    <div className="map-page">
      <header className="seed-form">
        <SeedForm />
      </header>
      <main className="layout-main map-main">
        <MapView />
      </main>
    </div>
  );
}

function MapView() {
  const planets = useAppSelector(planetsSelector);
  const svgRef = useRef<SVGSVGElement>(null);
  const [dimensions, setDimensions] = useState<{width: number; height: number} | null>(null);

  useLayoutEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const observer = new ResizeObserver(entries => {
      const entry = entries[0];
      if (!entry) return;

      const {width, height} = entry.contentRect;
      if (width <= 0 || height <= 0) return;

      setDimensions(current =>
        current?.width === width && current.height === height
          ? current
          : {width, height}
      );
    });

    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={svgRef}
      className="galaxy-map"
      viewBox={dimensions ? `0 0 ${dimensions.width} ${dimensions.height}` : undefined}
      role="img"
      aria-label="Map of the current galaxy"
    >
      {dimensions && planets.map(planet => (
        <circle
          key={planet.id}
          cx={(planet.position.x + 0.5) * dimensions.width / 256}
          cy={(planet.position.y + 0.5) * dimensions.height / 256}
          r="2"
        >
          <title>{`${planet.name} (${planet.position.x}, ${planet.position.y})`}</title>
        </circle>
      ))}
    </svg>
  );
}
