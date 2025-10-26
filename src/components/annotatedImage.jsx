"use client";
import { Box, Image as ChakraImage } from "@chakra-ui/react";
import { useState } from "react";

export default function AnnotatedImage({ src, annotations }) {
  const [hoveredIndex, setHoveredIndex] = useState(null); // track hovered polygon

  // Original image size
  const originalWidth = annotations?.[0]?.original_width ?? 100;
  const originalHeight = annotations?.[0]?.original_height ?? 100;

  // Determine height scaling factor
  let heightDivisor = 1;
  if (originalHeight <= 300) heightDivisor = 1;
  else if (originalHeight > 300 && originalHeight <= 600) heightDivisor = 2;
  else if (originalHeight > 600 && originalHeight <= 1000) heightDivisor = 4;
  else heightDivisor = 4;

  const displayHeight = originalHeight / heightDivisor;
  const heightScale = displayHeight / originalHeight;

  // Determine width scaling factor
  let widthDivisor = 1;
  if (originalWidth > 100 && originalWidth < 250) widthDivisor = 2;
  if (originalWidth > 250 && originalWidth < 400) widthDivisor = 2;
  if (originalWidth > 400 && originalWidth < 600) widthDivisor = 3;
  if (originalWidth > 600 && originalWidth < 800) widthDivisor = 4;

  const displayWidth = originalWidth / widthDivisor;
  const widthScale = displayWidth / originalWidth;

  return (
    <Box position="relative" width={`${displayWidth}px`} height={`${displayHeight}px`}>
      {/* Base Image */}
      <ChakraImage
        src={src}
        alt="Annotated"
        w={`${displayWidth}px`}
        h={`${displayHeight}px`}
        objectFit="fill"
        borderRadius="md"
      />

      {/* SVG Overlay */}
      <Box
        as="svg"
        width={displayWidth}
        height={displayHeight}
        position="absolute"
        top="0"
        left="0"
        pointerEvents="none"
      >
        {annotations.map((ann, idx) => {
          const { points, polygonlabels } = ann.value;
          const label = polygonlabels?.[0] ?? "";

          // Scale points according to width & height
          const scaledPoints = points.map(([x, y]) => [
            (x / 100) * originalWidth * widthScale,
            (y / 100) * originalHeight * heightScale,
          ]);

          const cx = scaledPoints.reduce((sum, p) => sum + p[0], 0) / scaledPoints.length;
          const cy = scaledPoints.reduce((sum, p) => sum + p[1], 0) / scaledPoints.length;

          return (
            <g
              key={idx}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{ cursor: "pointer", pointerEvents: "all" }}
            >
              <polygon
                points={scaledPoints.map(([x, y]) => `${x},${y}`).join(" ")}
                fill="rgba(255,0,0,0.2)"
                stroke="red"
                strokeWidth={1}
              />
              {hoveredIndex === idx && (
                <text
                style={{zIndex:9999000}}
                  x={cx + 30}
                  y={cy - 2}
                  fontSize={12}
                  fill="green"
                  stroke="green"
                  strokeWidth={0.5}
                  fontWeight="bold"
                >
                  {label}
                </text>
              )}
            </g>
          );
        })}
      </Box>
    </Box>
  );
}
