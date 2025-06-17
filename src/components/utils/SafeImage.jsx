import { Image, Icon, Box, Text, Center } from '@chakra-ui/react';
import { MdBrokenImage } from 'react-icons/md';
import { useState } from 'react';

const SafeImage = ({ src, alt = 'Image', ...props }) => {
  const [error, setError] = useState(false);

  return (
    <Box position="relative" width="100%" height="auto">
      {!error ? (
        <Image
          src={src}
          alt={alt}
          onError={() => setError(true)}
          {...props} // ✅ Pass all remaining props to Image
        />
      ) : (
        <Center
          bg="gray.50"
          border="1px solid"
          borderColor="gray.200"
          borderRadius="md"
          p={4}
          flexDir="column"
          {...props} // ✅ Optional: also apply props to fallback if needed
        >
          <Icon as={MdBrokenImage} boxSize={10} color="gray.400" mb={2} />
          <Text fontSize="sm" color="gray.500">
            تصویر قابل نمایش نیست
          </Text>
        </Center>
      )}
    </Box>
  );
};

export default SafeImage;
