import { Box, Flex, Text, Icon } from "@chakra-ui/react";
import { MdOutlineFaceRetouchingOff } from "react-icons/md";

const NoFaceRecognition = () => {
  return (
    <Flex
      direction="column"
      align="center"
      justify="center"
      height="200px"
      border="6px dashed"
      borderColor="gray.300"
      borderRadius="30px"
      background="gray.50"
      p={6}
    >
      <Icon
        as={MdOutlineFaceRetouchingOff}
        boxSize={12}
        color="gray.500"
        mb={4}
      />
      <Text fontSize="lg" fontWeight="medium" color="gray.600">
        چهره ای شناسایی نشد
      </Text>
      <Text fontSize="sm" color="gray.500">
        لطفاً مطمئن شوید که دوربین کار می‌کند یا منتظر ظاهر شدن چهره باشید.
      </Text>
    </Flex>
  );
};

export default NoFaceRecognition;
