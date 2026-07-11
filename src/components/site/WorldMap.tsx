import { useEffect, useState } from "react";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";
import { mapMarkers, type MapMarker } from "@/data/globalOffices";

const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

/** ISO 3166-1 numeric codes → region ids (world-atlas countries-110m) */
const COUNTRY_REGION: Record<string, string> = {
  "036": "australia",
  "682": "middle-east",
  "826": "uk",
  "840": "usa",
};

const MAP_BASE = "hsl(220 14% 18%)";
const MAP_HIGHLIGHT = "hsl(220 10% 30%)";
const MAP_HIGHLIGHT_ACTIVE = "hsl(210 100% 62% / 0.38)";
const MAP_STROKE = "hsl(222 20% 6%)";

const PIN_PATH =
  "M16,1C9.38,1,4,6.38,4,13c0,6.42,10.83,17.25,11.3,17.71C15.49,30.9,15.75,31,16,31s0.51-0.1,0.7-0.29C17.17,30.25,28,19.42,28,13C28,6.38,22.62,1,16,1z";

type MapLayout = {
  projectionScale: number;
  pinScale: { office: number; hq: number };
  showLabels: boolean;
  labelSize: { office: number; hq: number };
  labelOffset: number;
};

function getMapLayout(width: number): MapLayout {
  if (width < 640) {
    return {
      projectionScale: 118,
      pinScale: { office: 0.34, hq: 0.4 },
      showLabels: false,
      labelSize: { office: 0, hq: 0 },
      labelOffset: 8,
    };
  }
  if (width < 1024) {
    return {
      projectionScale: 138,
      pinScale: { office: 0.44, hq: 0.5 },
      showLabels: true,
      labelSize: { office: 8, hq: 9 },
      labelOffset: 10,
    };
  }
  return {
    projectionScale: 155,
    pinScale: { office: 0.5, hq: 0.56 },
    showLabels: true,
    labelSize: { office: 9, hq: 10 },
    labelOffset: 12,
  };
}

function useMapLayout(): MapLayout {
  const [layout, setLayout] = useState<MapLayout>(() =>
    getMapLayout(typeof window !== "undefined" ? window.innerWidth : 1024),
  );

  useEffect(() => {
    const update = () => setLayout(getMapLayout(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return layout;
}

type WorldMapProps = {
  activeRegionId?: string | null;
  onRegionHover?: (regionId: string | null) => void;
};

const LocationPin = ({
  marker,
  isActive,
  isDimmed,
  layout,
  onHover,
}: {
  marker: MapMarker;
  isActive: boolean;
  isDimmed: boolean;
  layout: MapLayout;
  onHover: (regionId: string | null) => void;
}) => {
  const fill = marker.isHeadOffice ? "hsl(var(--gold))" : "hsl(var(--primary))";
  const baseScale = marker.isHeadOffice ? layout.pinScale.hq : layout.pinScale.office;
  const pinScale = isActive ? baseScale * 1.06 : baseScale;

  return (
    <Marker coordinates={[marker.lng, marker.lat]}>
      <g
        transform={`translate(-12, -24) scale(${pinScale})`}
        className="cursor-pointer touch-manipulation"
        style={{
          opacity: isDimmed ? 0.35 : 1,
          transition: "opacity 0.35s ease",
        }}
        onMouseEnter={() => onHover(marker.regionId)}
        onMouseLeave={() => onHover(null)}
        onTouchStart={() => onHover(marker.regionId)}
        role="presentation"
      >
        <path d={PIN_PATH} fill={fill} />
        <circle cx="16" cy="13" r="4" fill="hsl(var(--background))" />
      </g>
      {layout.showLabels && (
        <text
          textAnchor="middle"
          y={layout.labelOffset}
          fill="hsl(var(--foreground))"
          fontSize={marker.isHeadOffice ? layout.labelSize.hq : layout.labelSize.office}
          fontWeight={isActive || marker.isHeadOffice ? 600 : 500}
          letterSpacing="1.2"
          className="select-none uppercase"
          style={{
            fontFamily: "var(--font-sans)",
            opacity: isDimmed ? 0.4 : isActive || marker.isHeadOffice ? 1 : 0.75,
          }}
        >
          {marker.city}
          {marker.isHeadOffice ? " · HQ" : ""}
        </text>
      )}
    </Marker>
  );
};

export const WorldMap = ({ activeRegionId: controlledRegionId, onRegionHover }: WorldMapProps) => {
  const [internalRegionId, setInternalRegionId] = useState<string | null>(null);
  const activeRegionId = controlledRegionId ?? internalRegionId;
  const layout = useMapLayout();

  const setActiveRegion = (regionId: string | null) => {
    onRegionHover?.(regionId);
    if (controlledRegionId === undefined) setInternalRegionId(regionId);
  };

  return (
    <div className="relative w-full overflow-hidden rounded-card border border-hairline/50 bg-surface/30">
      <div className="absolute inset-0 aurora opacity-20 pointer-events-none" aria-hidden />

      <div className="relative aspect-[2/1] w-full min-h-[200px] sm:min-h-[260px] md:min-h-[320px]">
        <p className="absolute left-3 top-3 z-20 text-[11px] font-medium text-muted-foreground sm:left-4 sm:top-4 sm:text-sm">
          Global Reach · 7 offices
        </p>

        <ComposableMap
          projection="geoEqualEarth"
          projectionConfig={{ scale: layout.projectionScale, center: [12, 4] }}
          width={800}
          height={400}
          className="relative z-10 h-full w-full"
          style={{ width: "100%", height: "100%" }}
        >
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const countryId = String(geo.id);
                const regionId = COUNTRY_REGION[countryId];
                const isHighlighted = Boolean(regionId);
                const isRegionActive = regionId && (!activeRegionId || activeRegionId === regionId);
                const isRegionDimmed = Boolean(activeRegionId && regionId && activeRegionId !== regionId);

                let fill = MAP_BASE;
                if (isHighlighted) {
                  fill = isRegionActive ? MAP_HIGHLIGHT_ACTIVE : MAP_HIGHLIGHT;
                }
                if (isRegionDimmed) fill = MAP_BASE;

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    tabIndex={isHighlighted ? 0 : -1}
                    onMouseEnter={() => regionId && setActiveRegion(regionId)}
                    onMouseLeave={() => regionId && setActiveRegion(null)}
                    style={{
                      default: {
                        fill,
                        stroke: MAP_STROKE,
                        strokeWidth: 0.35,
                        outline: "none",
                        transition: "fill 0.35s ease",
                      },
                      hover: {
                        fill: isHighlighted ? MAP_HIGHLIGHT_ACTIVE : MAP_BASE,
                        stroke: MAP_STROKE,
                        strokeWidth: 0.35,
                        outline: "none",
                        cursor: isHighlighted ? "pointer" : "default",
                      },
                      pressed: {
                        fill,
                        outline: "none",
                      },
                    }}
                  />
                );
              })
            }
          </Geographies>

          {mapMarkers.map((marker) => (
            <LocationPin
              key={marker.id}
              marker={marker}
              layout={layout}
              isActive={!activeRegionId || activeRegionId === marker.regionId}
              isDimmed={!!activeRegionId && activeRegionId !== marker.regionId}
              onHover={setActiveRegion}
            />
          ))}
        </ComposableMap>

        <div className="absolute bottom-2 left-2 right-2 z-20 flex flex-wrap justify-center gap-1.5 pointer-events-none sm:bottom-4 sm:left-4 sm:right-4 sm:gap-2">
          {["Australia", "UK", "USA", "Saudi Arabia"].map((label, i) => (
            <span
              key={label}
              className="rounded-full border border-hairline/60 bg-background/70 px-2 py-0.5 text-[8px] uppercase tracking-[0.18em] text-muted-foreground backdrop-blur-sm map-pill-float sm:px-3 sm:py-1 sm:text-[10px] sm:tracking-[0.22em]"
              style={{ animationDelay: `${i * 0.5}s` }}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
