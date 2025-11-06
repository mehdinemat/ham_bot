"use client";
import { Box, Image as ChakraImage } from "@chakra-ui/react";
import { useEffect, useState } from "react";

export default function PoseTiles({ src, keypoints }) {
  const [imgSize, setImgSize] = useState({ width: 0, height: 0 });

  // Load real image dimensions
  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      setImgSize({ width: img.naturalWidth, height: img.naturalHeight });
    };
  }, [src]);

  // Wait until we know the real image size
  if (!imgSize.width) return null;

  const originalWidth = imgSize.width;
  const originalHeight = imgSize.height;

  // Display scaled size (same scaling logic as before)
  let widthDivisor = 1;
  if (originalWidth > 200 && originalWidth < 400) widthDivisor = 2;
  if (originalWidth > 400 && originalWidth < 600) widthDivisor = 2;
  if (originalWidth >= 600 && originalWidth < 1000) widthDivisor = 3;
  if (originalWidth >= 1000) widthDivisor = 4;

  let heightDivisor = 1;
  if (originalHeight > 400 && originalHeight < 600) heightDivisor = 2;
  if (originalHeight >= 600 && originalHeight < 1000) heightDivisor = 3;
  if (originalHeight >= 1000) heightDivisor = 4;

  const displayWidth = originalWidth / widthDivisor;
  const displayHeight = originalHeight / heightDivisor;

  const widthScale = displayWidth / originalWidth;
  const heightScale = displayHeight / originalHeight;

  return (
    <Box position="relative" width={`${displayWidth}px`} height={`${displayHeight}px`}>
      {/* Base Image */}
      <ChakraImage
        src={src}
        alt="Pose Image"
        width={displayWidth}
        height={displayHeight}
        objectFit="fill"
        borderRadius="md"
      />

      {/* Draw Keypoints */}
      <Box
        as="svg"
        width={displayWidth}
        height={displayHeight}
        position="absolute"
        top="0"
        left="0"
        pointerEvents="none"
      >
        {keypoints.map((kp, i) =>
          kp.score > 0.05 && (
            <circle
              key={i}
              cx={kp.x * widthScale}
              cy={kp.y * heightScale}
              r="6"
              fill="red"
            />
          )
        )}
      </Box>
    </Box>
  );
}
