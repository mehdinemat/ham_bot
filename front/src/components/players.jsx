import { useContext, useRef, useState, useEffect } from "react";
import { PlayerContext } from "./lib/player_context";
import ReactHlsPlayer from "react-hls-player";
import {
  Box,
  Center,
  Icon,
  Text,
  Spinner,
  IconButton,
  VStack,
  AspectRatio,
} from "@chakra-ui/react";
import { FiCameraOff } from "react-icons/fi";
import { IoIosRefresh } from "react-icons/io";

function Player1({
  src,
  auth: { user, pass } = {},
  width = "100%",
  main = false,
}) {
  const { play } = useContext(PlayerContext);
  const videoRef = useRef();
  const [hasError, setHasError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [retryKey, setRetryKey] = useState(0); // 🔁 Force remount on refresh
  useEffect(() => {
    setHasError(false);
    setLoading(true);

    const timeout = setTimeout(() => {
      const video = videoRef.current;
      if (!video) return;

      const errorTimeout = setTimeout(() => {
        if (video.readyState < 3) {
          setHasError(true);
        }
      }, 4000);

      const handleCanPlay = () => {
        setHasError(false);
        setLoading(false);
        clearTimeout(errorTimeout);
      };

      const handleError = (e) => {
        setHasError(true);
        setLoading(false);
      };

      video.addEventListener("canplay", handleCanPlay);
      video.addEventListener("error", handleError);

      // Cleanup
      return () => {
        video.removeEventListener("canplay", handleCanPlay);
        video.removeEventListener("error", handleError);
        clearTimeout(errorTimeout);
      };
    }, 100); // wait for DOM to render the <video>

    return () => clearTimeout(timeout);
  }, [src, retryKey]);

  useEffect(() => {
    if (hasError) {
      const t = setTimeout(() => {
        setRetryKey((k) => k + 1);
        setHasError(false);
        setLoading(true);
      }, 2000);

      return () => clearTimeout(t);
    }
  }, [hasError]);

  const handleRetry = () => {
    setHasError(false);
    setLoading(true);
    setRetryKey((prev) => prev + 1); // 🔁 trigger effect again
  };

  return (
    <AspectRatio
      maxW="100%"
      ratio={{ base: 1 / 1, sm: 4 / 3, md: 8 / 3, xl: 8 / 3, "2xl": 6 / 3 }}
      borderRadius={"20px"}
    >
      <Box
        width={width}
        height="200px"
        position="relative"
        bgColor={"black"}
        borderTopRadius={"15px"}
      >
        <>
          {loading && (
            <Center
              position="absolute"
              top="0"
              left="0"
              right="0"
              bottom="0"
              bg="rgba(255,255,255,0.7)"
              zIndex="1"
              borderBottomRadius={0}
            >
              <Spinner size="xl" color="blue.500" />
            </Center>
          )}
          <ReactHlsPlayer
            key={retryKey}
            playerRef={videoRef}
            playsInline
            controls
            src={src}
            width="100%"
            height="100%"
            muted
            autoPlay
            onPlay={() => play(src, videoRef)}
            style={{
              objectFit: "cover",
              borderBottomRightRadius: "0",
              borderBottomLeftRadius: "0",
            }}
          />
        </>
      </Box>
    </AspectRatio>
  );
}

export default Player1;
