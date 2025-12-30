import {
  Box,
  Button,
  HStack,
  Icon,
  Input,
  Slider,
  SliderFilledTrack,
  SliderThumb,
  SliderTrack,
  Td,
  Tooltip,
  Tr,
  useToast,
  VStack,
} from "@chakra-ui/react";
import { useState } from "react";
import { FiMinus, FiPlus } from "react-icons/fi";
import { getApi } from "../lib/api";
import useSWRMutation from "swr/mutation";

const patchRequest = (url, { arg: { id, ...data } }) => {
  const api = getApi();
  return api.patch(url + id, data);
};

const truncate = (value) => Math.round(value * 100) / 100;

function ThreshHoldRow({ threshholdData, item, index, mutateThreshholdData }) {
  const [sliderValue, setSliderValue] = useState(item?.min_score);
  const toast = useToast();

  const { trigger: triggerUpdateScore } = useSWRMutation(
    `/v2/settings/threshhold_setting/`,
    patchRequest,
    {
      onSuccess: () => {
        toast({
          title: "موفقیت",
          description: "ثبت مقدار جدید با موفقیت انجام شد",
          status: "success",
          duration: 5000,
          isClosable: true,
        });
        mutateThreshholdData();
      },
    }
  );

  const handleSubmitScore = async () =>
    await triggerUpdateScore({ id: item?.id, min_score: sliderValue });

  return (
    <Tr
      borderBottom={
        index !== threshholdData?.data?.length - 1 ? "1px solid" : "none"
      }
      borderBottomColor="gray.200"
      _hover={{ bg: "gray.100" }}
    >
      <Td>{index + 1}</Td>
      <Td>{item?.title}</Td>
      <Td>
        <VStack>
          <HStack w={"100%"} alignItems={"center"}>
            <Icon as={FiMinus} boxSize={4} color="gray.700" />
            {/* <Text fontSize="sm" color="gray.600">{convertToPersianNumber(0)}</Text> */}
            <Slider
              min={0}
              max={1}
              step={0.01}
              value={sliderValue}
              onChange={(value) => setSliderValue(truncate(value))}
              focusThumbOnChange={false}
              colorScheme="teal"
            >
              <SliderTrack bg="gray.200" h="10px" borderRadius="full">
                <SliderFilledTrack bg="teal.400" />
              </SliderTrack>
              <Tooltip hasArrow placement="top" label={sliderValue}>
                <SliderThumb
                  boxSize={6}
                  border={"1px"}
                  borderColor={"gray.300"}
                >
                  <Box boxSize={3} bg="teal.500" borderRadius="full" />
                </SliderThumb>
              </Tooltip>
            </Slider>
            {/* <Text fontSize="sm" color="gray.600">{convertToPersianNumber(1)}</Text> */}
            <Icon as={FiPlus} boxSize={4} color="gray.700" />
          </HStack>
          <Input
            type="number"
            maxW={"60px"}
            value={sliderValue}
            onChange={(e) => setSliderValue(truncate(e.target.value))}
          />
        </VStack>
      </Td>
      <Td>
        <HStack w={"100%"} justifyContent={"end"}>
          <Button colorScheme="teal" onClick={handleSubmitScore}>
            ثبت
          </Button>
        </HStack>
      </Td>
    </Tr>
  );
}

export default ThreshHoldRow;
