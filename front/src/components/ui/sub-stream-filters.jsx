import {
  Box,
  HStack,
  Input,
  Radio,
  RadioGroup,
  Select,
  Text,
  VStack,
} from "@chakra-ui/react";
import CheckboxGroupCard from "../card/checkbox-group-card";

const gender = ["زن", "مرد"];
const hijab = ["با حجاب", "بی حجاب", "حجاب ناقص"];

const polygons = [
  ["عریانی بالا تنه و بازو", "پوشش بالا تنه و بازو", "ناپیدا بالا تنه و بازو"],
  ["عریانی میان تنه و ساق", "پوشش میان تنه و ساق", "ناپیدا میان تنه و ساق"],
  ["عریانی پایین تنه و ساق", "پوشش پایین تنه و ساق", "ناپیدا پایین تنه و ساق"],
  ["پایین تنه چسبان", "پایین تنه غیر چسبان"],
];

const classifiers = [
  ["شکم پوشیده", "شکم عریان"],
  ["سینه پوشیده", "سینه عریان ناقص", "سینه عریان کامل"],
  ["دست آرنج پوشیده", "دست آرنج عریان ناقص", "دست آرنج عریان کامل"],
  ["دست بازو پوشیده", "دست بازو عریان ناقص", "دست بازو عریان کامل"],
  ["پا پوشیده", "پا عریان ناقص", "پا عریان کامل"],
  ["ران پوشیده", "ران عریان"],
  ["ساق با سنگشور", "ساق بدون سنگشور"],
  ["ران با سنگشور", "ران بدون سنگشور"],
  // "سنگشور کامل ران",
  // "سنگشور ناقص ران",
  // "غیر سنگشور ران",
  // "سنگشور کامل ساق",
  // "سنگشور ناقص ساق",
  // "غیر سنگشور ساق",
];

const classifiersCharge = [
  "nudity.lower_leg",
  "nudity.upper_body",
  "nudity.lower_body",
  "rokn_abadi_classifier.belly",
  "rokn_abadi_classifier.hand",
  "rokn_abadi_classifier.arm",
  "rokn_abadi_classifier.leg",
  "rokn_abadi_classifier.thigh",
  "rokn_abadi_classifier.chest",
  "rokn_abadi_classifier.sangshoor_thigh",
  "rokn_abadi_classifier.sangshoor_shin",
];

const controlCharge = ["send_sms_1"];
const finalControlCharge = ["send_sms_2"];

function SubStreamFilters({
  filters,
  setFilters,
  UsersList,
  controlFilter = false,
  finalControlFilter = false,
}) {
  const checkboxGroups = [
    {
      cardTitle: "حجاب",
      groupData: hijab,
      checkboxValue: "hijab",
    },
    {
      cardTitle: "classifier nudity",
      groupData: polygons,
      checkboxValue: "nudities",
    },
    {
      cardTitle: "برچسب classifier",
      groupData: classifiers,
      checkboxValue: "classifier",
    },
    {
      cardTitle: "فیلتر شارژ",
      groupData: finalControlFilter
        ? finalControlCharge
        : controlFilter
        ? controlCharge
        : classifiersCharge,
      checkboxValue: "label_review_model_name",
    },
  ];

  const checkboxGroups2 = [
    {
      cardTitle: "جنسیت",
      groupData: gender,
      checkboxValue: "gender",
    },
  ];

  return (
    <VStack mt={6} gap={6} color={"white"}>
      <HStack w={"100%"}>
        <VStack
          alignItems={"center"}
          w={"fit-content"}
          p={3}
          borderWidth="1px"
          borderColor={"blue.800"}
          borderRadius="lg"
        >
          <Text
            w={"100%"}
            mb={"10px"}
            pb={2}
            textAlign="center"
            fontSize={"lg"}
            borderBottom={"1px solid"}
            borderBottomColor={"blue.900"}
          >
            fscore:
          </Text>
          <Input
            type="number"
            onChange={(e) => setFilters({ fscore: e.target.value })}
            value={filters?.fscore}
            size={"xs"}
          />
        </VStack>
        {checkboxGroups2.map((item) => (
          <CheckboxGroupCard
            widthBox="fit-content"
            key={item.checkboxValue}
            title={item.checkboxValue}
            {...item}
            filters={filters}
            setFilters={setFilters}
          />
        ))}
      </HStack>
      {checkboxGroups.map((item) => (
        <CheckboxGroupCard
          key={item.checkboxValue}
          title={item.checkboxValue}
          {...item}
          filters={filters}
          setFilters={setFilters}
        />
      ))}
      <Box
        bg={"transparent"}
        p={4}
        borderWidth="1px"
        borderColor={"blue.800"}
        borderRadius="lg"
        boxShadow="md"
        minW="100%"
        flex="1"
        transition="all 0.2s"
        _hover={{ boxShadow: "lg" }}
      >
        <Text
          mb={"10px"}
          pb={2}
          textAlign="center"
          fontSize={"lg"}
          borderBottom={"1px solid"}
          borderBottomColor={"blue.900"}
        >
          کاربران ویرایش کننده
        </Text>
        <Select
          onChange={(e) => setFilters({ editor_id: e.target.value })}
          color={"white"}
          value={filters?.editor_id}
        >
          <option
            style={{ backgroundColor: "#0f172a" }}
            value={"0"}
            color="black"
          >
            همه
          </option>
          {UsersList?.map((ite) => (
            <option
              key={ite?.id}
              style={{ backgroundColor: "#0f172a" }}
              value={ite?.id}
            >
              {ite?.first_name} {ite?.last_name}
            </option>
          ))}
        </Select>
      </Box>
      <Box
        bg={"transparent"}
        p={4}
        borderWidth="1px"
        borderColor={"blue.800"}
        borderRadius="lg"
        boxShadow="md"
        minW="100%"
        flex="1"
        transition="all 0.2s"
        _hover={{ boxShadow: "lg" }}
      >
        <Text
          mb={"10px"}
          pb={2}
          textAlign="center"
          fontSize={"lg"}
          borderBottom={"1px solid"}
          borderBottomColor={"blue.900"}
        >
          وضعیت ویرایش
        </Text>
        <RadioGroup
          onChange={(e) => setFilters({ edited_type: e })}
          value={filters?.edited_type}
          as={HStack}
        >
          <Radio value="all">همه</Radio>
          <Radio value="edited">تغییر یافته</Radio>
          <Radio value="non_edited">تغییر نیافته</Radio>
        </RadioGroup>
      </Box>
    </VStack>
  );
}

export default SubStreamFilters;
