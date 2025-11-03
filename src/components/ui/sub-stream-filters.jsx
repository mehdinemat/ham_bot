import { VStack } from "@chakra-ui/react";
import CheckboxGroupCard from "../card/checkbox-group-card";

const gender = ["زن", "مرد"];
const hijab = ["با حجاب", "بی حجاب", "حجاب ناقص"];

const polygons = [
  "صورت زن",
  "موی برهنه زن",
  "موی نیمه‌برهنه زن",
  "اندام تناسلی مرد برهنه",
  "اندام تناسلی مرد پوشیده چسبان",
  "پستان مرد برهنه",
  "اندام تناسلی زن برهنه",
  "اندام تناسلی زن پوشیده چسبان",
  "مقعد برهنه",
  "مقعد پوشیده چسبان",
  "مچ پا برهنه",
  "مچ پا نیمه‌برهنه",
  "مچ پا پوشیده چسبان",
  "باسن برهنه",
  "باسن نیمه‌برهنه",
  "باسن پوشیده چسبان",
  "پستان زن برهنه",
  "پستان زن نیمه‌برهنه",
  "پستان زن پوشیده چسبان",
  "ران برهنه",
  "ران نیمه‌برهنه",
  "ران پوشیده چسبان",
  "ساق برهنه",
  "ساق نیمه‌برهنه",
  "ساق پوشیده چسبان",
  "ساعد برهنه",
  "ساعد نیمه‌برهنه",
  "بازو برهنه",
  "بازو نیمه‌برهنه",
  "پشت برهنه",
  "پشت نیمه‌برهنه",
  "گردن و بالای سینه برهنه",
  "شکم برهنه",
  "شکم نیمه‌برهنه",
  "زیر بغل برهنه",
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
    checkboxValue: "polygon",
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
