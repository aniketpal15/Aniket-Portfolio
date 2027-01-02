"use client";

import * as React from "react";
import { createMap } from "svg-dotted-map";

export interface Marker {
  lat: number;
  lng: number;
  size?: number;
  pulse?: boolean;
}

export type MapMarker<M extends Marker = Marker> = M & {
  x: number;
  y: number;
};

export interface DottedMapProps<M extends Marker = Marker> {
  markers?: M[];
  pulse?: boolean;
  dotColor?: string;
  markerColor?: string;
  dotRadius?: number;
  mapSamples?: number;
  renderMarkerOverlay?: (args: {
    marker: MapMarker<M>;
    index: number;
    x: number;
    y: number;
    r: number;
  }) => React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<SVGSVGElement>;
}

const MAP_WIDTH = 150;
const MAP_HEIGHT = 75;

function DottedMapInner<M extends Marker = Marker>({
  markers = [],
  pulse = true,
  dotColor = "#2c2c32",
  markerColor = "#eab308",
  dotRadius = 0.22,
  mapSamples = 5000,
  renderMarkerOverlay,
  className,
  style,
  ref,
}: DottedMapProps<M>) {
  const { points, processedMarkers } = React.useMemo(() => {
    const map = createMap({
      width: MAP_WIDTH,
      height: MAP_HEIGHT,
      radius: dotRadius,
      mapSamples,
    });

    const added = map.addMarkers(markers);
    const projected: MapMarker<M>[] = added.map((item, idx) => ({
      ...markers[idx],
      x: item.x,
      y: item.y,
    }));

    return {
      points: map.points,
      processedMarkers: projected,
    };
  }, [markers, dotRadius, mapSamples]);

  const { xStep, yToRowIndex } = React.useMemo(() => {
    const sorted = [...points].sort((a, b) => a.y - b.y || a.x - b.x);
    const rowMap = new Map<number, number>();
    let step = 0;
    let prevY = Number.NaN;
    let prevXInRow = Number.NaN;

    for (const p of sorted) {
      if (p.y !== prevY) {
        prevY = p.y;
        prevXInRow = Number.NaN;
        if (!rowMap.has(p.y)) rowMap.set(p.y, rowMap.size);
      }
      if (!Number.isNaN(prevXInRow)) {
        const delta = p.x - prevXInRow;
        if (delta > 0) step = step === 0 ? delta : Math.min(step, delta);
      }
      prevXInRow = p.x;
    }
    return { xStep: step || 1, yToRowIndex: rowMap };
  }, [points]);

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      preserveAspectRatio="xMidYMid meet"
      className={className}
      style={{
        width: "100%",
        height: "100%",
        display: "block",
        ...style,
      }}
      aria-hidden="true"
    >
      <g fill={dotColor}>
        {points.map((point, index) => {
          const rowIndex = yToRowIndex.get(point.y) ?? 0;
          const offsetX = rowIndex % 2 === 1 ? xStep / 2 : 0;
          return (
            <circle
              key={`${point.x}-${point.y}-${index}`}
              cx={point.x + offsetX}
              cy={point.y}
              r={dotRadius}
            />
          );
        })}
      </g>

      <g>
        {processedMarkers.map((marker, index) => {
          const r = marker.size ?? dotRadius * 2.2;
          if (renderMarkerOverlay) {
            return (
              <React.Fragment key={index}>
                {renderMarkerOverlay({
                  marker,
                  index,
                  x: marker.x,
                  y: marker.y,
                  r,
                })}
              </React.Fragment>
            );
          }

          const shouldPulse = marker.pulse ?? pulse;
          return (
            <g key={index}>
              {shouldPulse && (
                <circle
                  cx={marker.x}
                  cy={marker.y}
                  r={r}
                  fill="none"
                  stroke={markerColor}
                  strokeWidth={0.25}
                  opacity={0.55}
                >
                  <animate
                    attributeName="r"
                    from={r}
                    to={r * 2.6}
                    dur="1.8s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    from="0.65"
                    to="0"
                    dur="1.8s"
                    repeatCount="indefinite"
                  />
                </circle>
              )}
              <circle
                cx={marker.x}
                cy={marker.y}
                r={r}
                fill={markerColor}
              />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export const DottedMap = DottedMapInner;
export default DottedMapInner;
