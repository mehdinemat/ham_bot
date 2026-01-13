import {
  Box,
  VStack,
  HStack,
  Text,
  Divider,
  useColorModeValue,
  Icon,
  useToast,
} from "@chakra-ui/react";
import _ from "lodash";
import { IoCopyOutline } from "react-icons/io5";

const description = {
  upload_image: "تصویر آپلود شده",
  offline_image: "تصویر ارسال شده",
  upload_video: "فیلم آپلود شده",
  offline_video: "فیلم ارسال شده",
};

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
      bgColor={"blue.50"}
      shadow={"sm"}
      maxH={"310px"}
      overflowY={"auto"}
    >
      <VStack align="stretch" spacing={"5px"} fontSize="sm" color={valueColor}>
        <DataRow
          label="مشخصات"
          value={description?.[item?.description] || "فیلم آنلاین آرشیو شده"}
        />
        <Divider />
        <DataRow
          label="سرگروه"
          value={item?.video_info?.leader_group_label}
          isCopy
        />
        <Divider />
        <DataRow label="شناسه دوربین" value={item?.video_info?.cam_id} isCopy />
        <Divider />
        <DataRow
          label="اطلاعات دوربین"
          value={`${item?.video_info?.camera_name_1 || ""} - ${
            item?.video_info?.camera_name_2 || ""
          }`}
        />
        <Divider />
        <DataRow
          label="شماره تلفن"
          value={item?.video_info?.phone_number}
          isCopy
        />
        <Divider />
        <DataRow
          label="شناسه ترک"
          value={convertToPersianNumber(item?.track_id)}
        />
        <Divider />
        <DataRow
          label="شناسه هویت"
          value={convertToPersianNumber(item?.best_match?.identity_id)}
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
          value={item?.video_info?.video_id}
          isCopy
        />
        <Divider />
        <DataRow label="استان" value={item?.video_info?.province} isCopy />
        <Divider />
        <DataRow label="شهر" value={item?.video_info?.city} isCopy />
        <Divider />
        <DataRow
          label="نوع"
          value={item?.video_info?.kind == 0 ? "ثابت" : "مردمی"}
          isCopy
        />
      </VStack>
    </Box>
  );
}

function DataRow({ label, value, highlight, isCopy = false }) {
  const toast = useToast();

  const handleCopy = async (value) => {
    try {
      await navigator.clipboard.writeText(value);

      toast({
        position: "bottom-left",
        render: () => (
          <Box color="white" p={3} bg="blue.500">
            کپی با موفقیت انجام شد.
          </Box>
        ),
      });
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  return (
    <VStack justify="space-between" align="center" w="100%" gap={"2px"}>
      <Text
        w="100%"
        fontWeight="500"
        color="gray.500"
        fontSize="sm"
        textAlign="start"
      >
        {label}:
      </Text>
      <HStack alignSelf={"start"}>
        <Text
          w="100%"
          textAlign="start"
          fontWeight="bold"
          color={highlight ? "blue.600" : "gray.800"}
          whiteSpace="nowrap"
          overflow="hidden"
          textOverflow="ellipsis"
        >
          {value || "-"}
        </Text>
        {isCopy && (
          <Icon
            as={IoCopyOutline}
            fontSize={"13px"}
            onClick={() => handleCopy(value)}
            cursor={"pointer"}
          />
        )}
      </HStack>
    </VStack>
  );
}
