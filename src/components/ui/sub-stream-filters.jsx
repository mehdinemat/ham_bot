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
  "دست و پا و سایر اعضاء پوشیده",
  "دست و پا و سایر اعضاء عریان ناقص(کما یا کیفا)",
  "دست و پا و سایر اعضاء عریان کامل",

  "گردن و سینه پوشیده",
  "گردن و سینه عریان ناقص(کما و کیفا)",
  "گردن و سینه عریان کامل",

  "مو عریان ناقص(کما و کیفا)",
  "مو پوشیده",
  "مو عریان کامل",

  "ران تا بالای زانو پوشیده",
  "ران تا بالای زانو عریان کامل",
  "ران تا بالای زانو عریان ناقص(کما یا کیفا)",

  "شرمگاه پوشیده",
  "شرمگاه عریان کامل",
  "شرمگاه عریان نخی",

  "شکم پوشیده",
  "شکم عریان کامل",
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
    cardTitle: "برچسب polygon",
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
