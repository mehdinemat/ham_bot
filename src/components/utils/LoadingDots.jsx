// components/LoadingDots.js

import { Box, Flex } from "@chakra-ui/react";

const LoadingDots = () => {
  return (
    <Flex justify="center" align="center">
      <Box
        as="span"
        display="inline-block"
        width="10px"
        height="10px"
        bg="blue.500"
        borderRadius="50%"
        m="0 5px"
        animation="moveUp 1s ease-in-out infinite"
        animationDelay="0s"
      />
      <Box
        as="span"
        display="inline-block"
        width="10px"
        height="10px"
        bg="blue.500"
        borderRadius="50%"
        m="0 5px"
        animation="moveUp 1s ease-in-out infinite"
        animationDelay="1s" 
      />
      <Box
        as="span"
        display="inline-block"
        width="10px"
        height="10px"
        bg="blue.500"
        borderRadius="50%"
        m="0 5px"
        animation="moveUp 1s ease-in-out infinite"
        animationDelay="2s" 
      />

      <style jsx>{`
        @keyframes moveUp {
          0% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
            
          100% {
            transform: translateY(0);
          }
        }
      `}</style>
    </Flex>
  );
};

export default LoadingDots;
