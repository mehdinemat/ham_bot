"use client";
import { Box, Image as ChakraImage, Modal, ModalBody, ModalContent, ModalOverlay, useDisclosure } from "@chakra-ui/react";
import { useEffect, useState } from "react";

// const FACE_CONNECTIONS = [
//   [1, 2], // Left Eye ↔ Right Eye
//   [0, 1], // Nose ↔ Left Eye
//   [0, 2], // Nose ↔ Right Eye
//   [1, 3], // Left Eye ↔ Left Ear
//   [2, 4], // Right Eye ↔ Right Ear
// ];

const SKELETON = [
  // ...FACE_CONNECTIONS,
  [5, 6],   // Shoulders
  [5, 7], [7, 9],   // Left Arm
  [6, 8], [8, 10],  // Right Arm
  [5, 11], [6, 12], // Body
  [11, 12],         // Hips
  [11, 13], [13, 15], // Left Leg
  [12, 14], [14, 16]  // Right Leg
];

const height = 310
const width = 130

export default function PoseTiles({ src, keypoints }) {

  const { isOpen, onClose, onOpen } = useDisclosure()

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
  let widthDivisor = 1;
  let heightDivisor = 1;
  widthDivisor = originalWidth / width
  heightDivisor = originalHeight / height

  // Display scaled size (same scaling logic as before)

  // if (originalWidth > 200 && originalWidth < 400) widthDivisor = 3;
  // if (originalWidth > 400 && originalWidth < 600) widthDivisor = 4;
  // if (originalWidth >= 600 && originalWidth < 1000) widthDivisor = 3;
  // if (originalWidth >= 1000) widthDivisor = 4;


  // if (originalHeight > 250 && originalHeight < 400) heightDivisor = 1.3;
  // if (originalHeight > 400 && originalHeight < 600) heightDivisor = 2;
  // if (originalHeight >= 600 && originalHeight < 1000) heightDivisor = 3;
  // if (originalHeight >= 1000) heightDivisor = 4;

  const displayWidth = originalWidth / widthDivisor;
  const displayHeight = originalHeight / heightDivisor;

  const widthScale = displayWidth / originalWidth;
  const heightScale = displayHeight / originalHeight;

  return (
    <Box position="relative" width={`${displayWidth}px`} height={`${displayHeight}px`} onClick={e => onOpen()} cursor={'pointer'} shadow={'sm'} padding={'2px'} borderRadius="15px">
      {/* Base Image */}
      <ChakraImage
        src={src}
        alt="Pose Image"
        width={displayWidth}
        height={displayHeight}
        objectFit="fill"
        borderRadius="15px"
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
        {/* Draw Skeleton Lines */}
        {SKELETON.map(([a, b], i) => {
          const kpA = keypoints[a];
          const kpB = keypoints[b];
          if (kpA?.score > 0.05 && kpB?.score > 0.05) {
            return (
              <line
                key={`line-${i}`}
                x1={kpA?.x * widthScale}
                y1={kpA?.y * heightScale}
                x2={kpB?.x * widthScale}
                y2={kpB?.y * heightScale}
                stroke="yellow"
                strokeWidth="3"
              />
            );
          }
          return null;
        })}

        {/* Draw Keypoints */}
        {keypoints.map((kp, i) =>
          kp.score > 0.05 && (
            <circle
              key={`kp-${i}`}
              cx={kp.x * widthScale}
              cy={kp.y * heightScale}
              r="6"
              fill="red"
            />
          )
        )}
      </Box>

      <Modal isOpen={isOpen} onClose={onClose} isCentered>
        <ModalOverlay bg="rgba(0,0,0,0.7)" /> {/* optional dark overlay */}
        <ModalContent
          bg="transparent"
          boxShadow="none"
          maxW="fit-content"
          overflow="hidden"
        >
          <ModalBody p={0} bg="transparent">
            <ChakraImage
              src={src}
              alt="Pose Image"
              objectFit="fill"
              borderRadius="md"
            />
          </ModalBody>
        </ModalContent>
      </Modal>

    </Box>
  );
}
