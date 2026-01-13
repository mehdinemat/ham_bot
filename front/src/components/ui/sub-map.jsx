import {
  Box,
  HStack,
  Text,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  VStack,
  Input,
  Button,
  IconButton,
  Select,
  RadioGroup,
  Radio,
  Divider,
  CheckboxGroup,
  Stack,
  Checkbox,
} from "@chakra-ui/react";
import { color } from "framer-motion";
import React, { useMemo } from "react";
import {
  ArrayParam,
  BooleanParam,
  NumberParam,
  StringParam,
  useQueryParams,
  withDefault,
} from "use-query-params";
import { DebouncedInput } from "../base/input";
import { IoRefresh } from "react-icons/io5";
import useSWR from "swr";
import Iran from "../../../public/Iran.json";
import _ from "lodash";

const province = [
  {
    name: "فارس",
    id: "fars",
    township: [{ id: "shiraz", name: "شیراز" }],
  },
  {
    name: "تهران",
    id: "tehran",
    township: [
      { name: "تهران", id: "tehran" },
      { name: "شهریار" },
      { name: "اسلامشهر" },
      { name: "بهارستان" },
      { name: "پردیس" },
    ],
  },
  {
    name: "سمنان",
    id: "semnan",
    township: [
      { name: "سمنان", id: "semnan" },
      { name: "شاهرود" },
      { name: "گرمسار" },
    ],
  },
  {
    name: "قم",
    id: "qom",
    township: [{ name: "قم", id: "qom" }, { name: "جعفریه" }, { name: "کهک" }],
  },
  {
    name: "خراسان رضوی",
    id: "razavi",
    township: [
      { name: "مشهد", id: "mashhad" },
      { name: "قوچان" },
      { name: "تربت جام" },
      { name: "نیشابور" },
    ],
  },
];

const SubMap = () => {
  const { data: dataExplain, isLoading: isLoadingExplain } =
    useSWR(`/v2/stream/explains`);

  const IranList = useMemo(() => _.groupBy(Iran, "province"), [Iran]);

  const [filters, setFilters] = useQueryParams({
    name: withDefault(StringParam, ""),
    phone_number: withDefault(StringParam, ""),
    id: withDefault(StringParam, ""),
    national_number: withDefault(StringParam, ""),
    city: withDefault(StringParam, ""),
    data: withDefault(StringParam, ""),
    toggle: withDefault(StringParam, "false"),
    option: withDefault(BooleanParam, 1),
    province: withDefault(StringParam, ""),
    online: withDefault(ArrayParam, [1, 0]),
    kind: withDefault(ArrayParam, [0, 1]),
    is_good: withDefault(StringParam, ""),
  });

  const handleChange = (selected) => {
    setFilters({ kind: selected });
  };

  const handleChangeIsGood = (value) => {
    setFilters({ is_good: value });
  };

  const handleChangeExplains = (selected) => {
    setFilters({ explain_id: selected });
  };
  const handleChangeOnline = (selected) => {
    setFilters({ online: selected });
  };

  return (
    <VStack w={"100%"} gap={"20px"}>
      <VStack w={"100%"}>
        {/* <Button w={"100%"}>تمام ایران</Button> */}

        <Box
          border={"1px"}
          borderRadius={"10px"}
          borderColor={"blue.800"}
          w={"100%"}
          padding={"10px"}
          color={"white"}
        >
          <HStack w={"100%"} alignItems={"center"} justifyContent={"center"}>
            <Text textAlign={"start"} fontSize={"18px"}>
              وضعیت برخط بودن
            </Text>
          </HStack>
          <CheckboxGroup
            value={filters.online?.map(String)}
            onChange={handleChangeOnline}
          >
            <Stack spacing={3} direction="column">
              <Checkbox value={"1"}>آنلاین</Checkbox>
            </Stack>
            <Stack spacing={3} direction="column">
              <Checkbox value={"0"}>آفلاین</Checkbox>
            </Stack>
          </CheckboxGroup>
        </Box>

        <Box
          border={"1px"}
          borderRadius={"10px"}
          borderColor={"blue.800"}
          w={"100%"}
          padding={"10px"}
        >
          <HStack w={"100%"} alignItems={"center"} justifyContent={"center"}>
            <Text textAlign={"start"} fontSize={"18px"} color={"white"}>
              نوع
            </Text>
          </HStack>
          <CheckboxGroup
            value={filters.kind?.map(String)}
            onChange={handleChange}
          >
            <Stack spacing={3} direction="column">
              <Checkbox value={"0"} color={"white"}>
                ثابت
              </Checkbox>
            </Stack>
            <Stack spacing={3} direction="column">
              <Checkbox value={"1"} color={"white"}>
                مردمی
              </Checkbox>
            </Stack>
          </CheckboxGroup>
        </Box>

        <Box
          border={"1px"}
          borderRadius={"10px"}
          borderColor={"blue.800"}
          w={"100%"}
          padding={"10px"}
        >
          <HStack w={"100%"} alignItems={"center"} justifyContent={"center"}>
            <Text textAlign={"start"} fontSize={"18px"} color={"white"}>
              وضعیت مناسب بودن
            </Text>
          </HStack>
          <RadioGroup value={filters.is_good} onChange={handleChangeIsGood}>
            <Stack spacing={"1px"} direction="column">
              <Radio value="true">
                <Text color={"white"}>مناسب</Text>
              </Radio>
              <Radio value="false">
                <Text color={"white"}>نامناسب</Text>
              </Radio>
              <Radio value="">
                <Text color={"white"}>همه</Text>
              </Radio>
            </Stack>
          </RadioGroup>
        </Box>

        <Box
          border={"1px"}
          borderRadius={"10px"}
          borderColor={"blue.800"}
          w={"100%"}
          padding={"10px"}
        >
          <HStack w={"100%"} alignItems={"center"} justifyContent={"center"}>
            <Text textAlign={"start"} fontSize={"18px"} color={"white"}>
              توضیحات
            </Text>
          </HStack>
          <Select
            p={1}
            className="p-1 vazir"
            color={"white"}
            onChange={(e) => handleChangeExplains(e.target.value)}
            value={filters?.explain_id}
          >
            <option value={""} style={{ background: "#1d2939" }}>
              همه
            </option>
            {dataExplain?.explains?.map((exp) => (
              <option
                value={exp?.id?.toString()}
                style={{ background: "#1d2939" }}
              >
                {exp?.label}
              </option>
            ))}
          </Select>
        </Box>

        <Box
          border={"1px"}
          borderRadius={"10px"}
          borderColor={"blue.800"}
          w={"100%"}
          padding={"10px"}
        >
          <HStack w={"100%"} alignItems={"center"} justifyContent={"center"}>
            <Text textAlign={"start"} fontSize={"18px"} color={"white"}>
              نام استان
            </Text>
          </HStack>
          <Select
            color={"white"}
            onChange={(e) =>
              setFilters({ province: e.target.value, city: undefined })
            }
          >
            <option style={{ background: "#1d2939" }}>به تفکیک استان</option>
            {IranList &&
              Object.keys(IranList)?.map((item) => (
                <option
                  key={item}
                  value={item}
                  style={{ background: "#1d2939" }}
                >
                  {item}
                </option>
              ))}
          </Select>
        </Box>
        <Box
          border={"1px"}
          borderRadius={"10px"}
          borderColor={"blue.800"}
          w={"100%"}
          padding={"10px"}
        >
          <HStack w={"100%"} alignItems={"center"} justifyContent={"center"}>
            <Text textAlign={"start"} fontSize={"18px"} color={"white"}>
              نام شهر
            </Text>
          </HStack>
          <Select
            color={"white"}
            onChange={(e) => setFilters({ city: e.target.value })}
          >
            <option style={{ background: "#1d2939" }}>به تفکیک شهر</option>
            {IranList?.[filters?.province]?.map((item) => (
              <option
                key={item?.city}
                value={item?.city}
                style={{ background: "#1d2939" }}
              >
                {item?.city}
              </option>
            ))}
            {/* <option style={{ background: '#1d2939' }}>فارس</option>
                <option style={{ background: '#1d2939' }}>تهران</option>
                <option style={{ background: '#1d2939' }}>سمنان</option>
                <option style={{ background: '#1d2939' }}>قم</option>
                <option style={{ background: '#1d2939' }}>خراسان رضوی</option> */}
          </Select>
        </Box>

        {/* <Select value={filters?.online} color={'white'} onChange={e => setFilters({ online: e.target.value })}>
          <option value={'all'} style={{ background: '#1d2939' }}>وضعیت</option>
          <option value={'online'} style={{ background: '#1d2939' }}>آنلاین</option>
          <option value={'ofline'} style={{ background: '#1d2939' }}>آفلاین</option>
        </Select> */}
        {/* <Input as={DebouncedInput} placeholder='نام و نام خانوادگی عامل' onChange={e => setFilters({ name: e })} />
              <Input as={DebouncedInput} placeholder='شماره موبایل عامل' onChange={e => setFilters({ phone_number: e })} />
              <Input as={DebouncedInput} placeholder='شناسه عامل' onChange={e => setFilters({ id: e })} />
              <Input as={DebouncedInput} placeholder='کد ملی' onChange={e => setFilters({ national_number: e })} />
              <Input as={DebouncedInput} placeholder='استان یا شهرستان عامل' onChange={e => setFilters({ city: e })} />
              <Input as={DebouncedInput} placeholder='فیلتر تاریخ' onChange={e => setFilters({ data: e })} /> */}
      </VStack>
    </VStack>
  );
};

export default SubMap;
