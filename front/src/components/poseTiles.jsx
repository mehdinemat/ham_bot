"use client";

import {
  Box,
  Image as ChakraImage,
  IconButton,
  Modal,
  ModalBody,
  ModalContent,
  ModalOverlay,
  useDisclosure,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";

const SKELETON = [
  [5, 6],
  [5, 7],
  [7, 9],
  [6, 8],
  [8, 10],
  [5, 11],
  [6, 12],
  [11, 12],
  [11, 13],
  [13, 15],
  [12, 14],
  [14, 16],
];

const height = 310;
const width = 150;

export default function PoseTiles({ src, keypoints }) {
  const { isOpen, onClose, onOpen } = useDisclosure();

  const [scale, setScale] = useState(1);
  const [imgSize, setImgSize] = useState({ width: 0, height: 0 });

  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [start, setStart] = useState({ x: 0, y: 0 });

  // ✅ Load image size
  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      setImgSize({
        width: img.naturalWidth,
        height: img.naturalHeight,
      });
    };
  }, [src]);

  // ✅ Reset zoom when modal opens
  useEffect(() => {
    if (isOpen) setScale(1);
  }, [isOpen]);

  const handleWheel = (e) => {
    e.preventDefault();
    setScale((prev) => {
      const zoomSpeed = 0.1;
      const next = e.deltaY < 0 ? prev + zoomSpeed : prev - zoomSpeed;
      return Math.min(Math.max(next, 0.5), 3);
    });
  };

  useEffect(() => {
    if (isOpen) {
      setScale(1);
      setPosition({ x: 0, y: 0 });
    }
  }, [isOpen]);

  const handleMouseDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    setStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - start.x,
      y: e.clientY - start.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // ⛔ DO NOT return early before hooks
  if (!imgSize.width) {
    return <Box width={`${width}px`} height={`${height}px`} />;
  }

  const originalWidth = imgSize.width;
  const originalHeight = imgSize.height;

  const widthDivisor = originalWidth / width;
  const heightDivisor = originalHeight / height;

  const displayWidth = originalWidth / widthDivisor;
  const displayHeight = originalHeight / heightDivisor;

  const widthScale = displayWidth / originalWidth;
  const heightScale = displayHeight / originalHeight;

  return (
    <Box
      position="relative"
      width={`${displayWidth}px`}
      height={`${displayHeight}px`}
      onClick={onOpen}
      cursor="pointer"
      shadow="sm"
      p="2px"
      borderRadius="15px"
    >
      <ChakraImage
        src={src}
        alt="Pose Image"
        width={displayWidth}
        height={displayHeight}
        objectFit="fill"
        borderRadius="15px"
      />

      {/* Skeleton */}
      <Box
        as="svg"
        width={displayWidth}
        height={displayHeight}
        position="absolute"
        top="0"
        left="0"
        pointerEvents="none"
      >
        {SKELETON.map(([a, b], i) => {
          const kpA = keypoints[a];
          const kpB = keypoints[b];
          if (kpA?.score > 0.05 && kpB?.score > 0.05) {
            return (
              <line
                key={i}
                x1={kpA.x * widthScale}
                y1={kpA.y * heightScale}
                x2={kpB.x * widthScale}
                y2={kpB.y * heightScale}
                stroke="yellow"
                strokeWidth="3"
              />
            );
          }
          return null;
        })}

        {keypoints.map(
          (kp, i) =>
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

      {/* Zoom Modal */}
      <Modal isOpen={isOpen} onClose={onClose} isCentered size="xl">
        <ModalOverlay bg="rgba(0,0,0,0.7)" />

        <ModalContent bg="transparent" boxShadow="none">
          {/* Close Button */}
          {/* <IconButton
            aria-label="Close modal"
            icon={<IoClose />}
            position="absolute"
            top="20px"
            right="20px"
            zIndex={10}
            onClick={onClose}
            bg="red.700"
            color="white"
            _hover={{ bg: "blackAlpha.800" }}
            _active={{ bg: "blackAlpha.900" }}
          /> */}

          <ModalBody
            p={0}
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            {/* Zoomable Image */}
            <Box
              onWheel={handleWheel}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              cursor={isDragging ? "grabbing" : "grab"}
            >
              <ChakraImage
                src={src}
                alt="Pose Image"
                transform={`translate(${position.x}px, ${position.y}px) scale(${scale})`}
                transformOrigin="center center"
                transition="transform 0.1s ease-out"
                maxH="90vh"
                maxW="90vw"
                objectFit="contain"
                draggable={false}
                userSelect="none"
              />
            </Box>
          </ModalBody>
        </ModalContent>
      </Modal>
    </Box>
  );
}
