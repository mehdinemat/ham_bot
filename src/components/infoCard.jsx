import {
  Box,
  VStack,
  HStack,
  Text,
  Divider,
  useColorModeValue,
} from "@chakra-ui/react";
import _ from "lodash";

export default function InfoCard({ item, convertToPersianNumber }) {
  const bg = useColorModeValue("white", "gray.800");
  const border = useColorModeValue("gray.200", "gray.700");
  const labelColor = useColorModeValue("gray.600", "gray.400");
  const valueColor = useColorModeValue("gray.900", "white");

  return (
    <Box
      w="100%"
      bg={bg}
      borderColor={border}
      borderRadius="16px"
      p={5}
      transition="all 0.2s ease"
      _hover={{ boxShadow: "xl", transform: "translateY(-2px)" }}
      dir="rtl"
      bgColor={'blue.50'}
      shadow={'sm'}
    >
      <VStack align="stretch" spacing={'5px'} fontSize="sm" color={valueColor} >
        <DataRow
          label="شناسه ترک"
          value={convertToPersianNumber(item?.track_id)}
        />
        <Divider />
        <DataRow
          label="شناسه هویت"
          value={convertToPersianNumber(
            item?.best_match?.identity_id
          )}
        />
        <Divider />
        <DataRow
          label="شناسه یکتا"
          value={item?.temp_unique_id?.toString()?.slice(0, 15)}
          highlight={item?.temp_similar_to === item?.temp_unique_id}
        />
        <Divider />
        <DataRow
          label="مشابه به"
          value={item?.temp_similar_to?.toString()?.slice(0, 15)}
          highlight={item?.temp_similar_to === item?.temp_unique_id}
        />
        <Divider />
        <DataRow
          label="شناسه ویدئو"
          value={item?.video_id}
        />
        <Divider />
        <DataRow
          label="مشخصات"
          value={item?.description}
        />
      </VStack>
    </Box>
  );
}

function DataRow({ label, value, highlight }) {
  return (
    <HStack justify="space-between" align="center" w="100%">
      <Text
        w="40%"
        fontWeight="500"
        color="gray.500"
        fontSize="sm"
        textAlign="start"
      >
        {label}:
      </Text>
      <Text
        w="60%"
        textAlign="start"
        fontWeight="bold"
        color={highlight ? "blue.600" : "gray.800"}
        whiteSpace="nowrap"
        overflow="hidden"
        textOverflow="ellipsis"
      >
        {value || "-"}
      </Text>
    </HStack>
  );
}
