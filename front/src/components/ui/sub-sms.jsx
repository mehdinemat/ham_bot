import {
  Divider,
  HStack,
  Radio,
  RadioGroup,
  Text,
  VStack,
} from "@chakra-ui/react";
import React from "react";
import { AiOutlineMessage } from "react-icons/ai";

const subSms = ({ setFilters, filters }) => {
  return (
    <VStack
      w={"100%"}
      alignItems={"center"}
      mt={"20px"}
      padding={"10px"}
      borderWidth={"1px"}
      borderColor={"blue.800"}
      borderRadius={"5px"}
    >
      <HStack>
        <AiOutlineMessage color="white" fontSize={"25px"} />
        <Text fontSize={"lg"} color={"white"}>
          نوع پیامک
        </Text>
      </HStack>
      <Divider />
      <RadioGroup
        as={HStack}
        gap={"20px"}
        value={filters?.sms_type}
        onChange={(e) => setFilters({ sms_type: e })}
      >
        <Radio value="all">
          <Text color={"white"}>همه پیامک ها</Text>
        </Radio>
        <Radio value="report">
          <Text color={"white"}>پیامک های روزانه</Text>
        </Radio>
        <Radio value="online">
          <Text color={"white"}>پیامک های آنلاین</Text>
        </Radio>
        <Radio value="feedback">
          <Text color={"white"}>بازخوردها</Text>
        </Radio>
      </RadioGroup>
    </VStack>
  );
};
export default subSms;
