import { useContext, useRef, useState, useEffect } from 'react';
import { PlayerContext } from './lib/player_context';
import ReactHlsPlayer from 'react-hls-player';
import {
  Box,
  Center,
  Icon,
  Text,
  Spinner,
  IconButton,
  VStack,
  AspectRatio,
} from '@chakra-ui/react';
import { FiCameraOff } from "react-icons/fi";
import { IoIosRefresh } from "react-icons/io";

function Player1({ src, auth: { user, pass } = {}, width = '100%', main = false }) {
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

      video.addEventListener('canplay', handleCanPlay);
      video.addEventListener('error', handleError);

      // Cleanup
      return () => {
        video.removeEventListener('canplay', handleCanPlay);
        video.removeEventListener('error', handleError);
        clearTimeout(errorTimeout);
      };
    }, 100); // wait for DOM to render the <video>

    return () => clearTimeout(timeout);
  }, [src, retryKey]);

  const handleRetry = () => {
    setHasError(false);
    setLoading(true);
    setRetryKey((prev) => prev + 1); // 🔁 trigger effect again
  };

  return (
    <AspectRatio maxW='100%' ratio={{ base: 1 / 1, sm: 4 / 3, md: 8 / 3, xl: 8 / 3, '2xl': 6 / 3 }} borderRadius={'20px'}>
      <Box width={width} height="200px" position="relative" bgColor={'black'}>
        {hasError ? (
          <Center
            w="100%"
            h={main ? '300px' : '100%'}
            bg="gray.100"
            border="1px solid"
            borderColor="gray.200"
            // borderRadius="15px"
            flexDirection="column"

            p={4}
          >
            <VStack spacing={2}>
              <Icon as={FiCameraOff} boxSize={12} color="gray.400" />
              <Text fontSize="sm" color="gray.600" >
                جریان ویدیو در دسترس نیست
              </Text>
              <IconButton
                icon={<IoIosRefresh />}
                colorScheme="gray"
                variant={'outline'}
                aria-label="Refresh"
                size="sm"
                onClick={handleRetry}
              />
            </VStack>
          </Center>
        ) : (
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
                // borderRadius="15px"
                borderBottomRadius={0}
              >
                <Spinner size="xl" color="blue.500" />
              </Center>
            )}
            <ReactHlsPlayer
              key={retryKey} // 🔁 remounts player on retry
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
                objectFit: 'cover',
                // borderRadius: '15px',
                borderBottomRightRadius: '0',
                borderBottomLeftRadius: '0',
              }}
            />
          </>
        )}
      </Box>
    </AspectRatio>
  );
}

export default Player1;
