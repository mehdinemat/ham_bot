import { VStack } from "@chakra-ui/react";
import CheckboxGroupCard from "../card/checkbox-group-card";

const gender = ["زن", "مرد"];
const hijab = ["با حجاب", "بی حجاب", "حجاب ناقص"];

const polygons = [
  "عریانی بالا تنه و بازو",
  "پوشش بالا تنه و بازو",
  "ناپیدا بالا تنه و بازو",
  "عریانی میان تنه و ساق",
  "پوشش میان تنه و ساق",
  "ناپیدا میان تنه و ساق",
  "عریانی پایین تنه و ساق",
  "پوشش پایین تنه و ساق",
  "ناپیدا پایین تنه و ساق",
];

const classifiers = [
  "شکم پوشیده",
  "شکم نیمه پوشیده",
  "شکم عریان کامل",
  "گردن و سینه پوشیده",
  "گردن و سینه نیمه پوشیده",
  "گردن و سینه برهنه",
  "دست پوشیده",
  "دست نیمه پوشیده",
  "دست برهنه",
  "پا پوشیده",
  "پا نیمه پوشیده",
  "پا برهنه"
];

const checkboxGroups = [
  {
    cardTitle: "جنسیت",
    groupData: gender,
    checkboxValue: "gender",
  },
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
];

function SubStreamFilters({ filters, setFilters }) {
  return (
    <VStack mt={6} gap={6} color={"white"}>
      {checkboxGroups.map((item) => (
        <CheckboxGroupCard
          key={item.checkboxValue}
          {...item}
          filters={filters}
          setFilters={setFilters}
        />
      ))}
    </VStack>
  );
}

export default SubStreamFilters;
