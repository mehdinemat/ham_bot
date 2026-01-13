import {
  HStack,
  Text,
  Tabs,
  TabList,
  TabPanels,
  TabPanel,
  VStack,
  Input,
  Checkbox,
  CheckboxGroup,
  Stack,
  Select,
  Radio,
  RadioGroup,
  InputRightElement,
  InputGroup,
  Box,
} from "@chakra-ui/react";
import {
  ArrayParam,
  BooleanParam,
  NumberParam,
  StringParam,
  useQueryParams,
  withDefault,
} from "use-query-params";
import { DebouncedInput } from "../base/input";
import { IoSearch } from "react-icons/io5";

const SubArchive = ({ dataGroup, iranList, dataExplain }) => {
  // const [params, setParams] = useState("");

  const [filters, setFilters] = useQueryParams({
    name: withDefault(StringParam, ""),
    phone_number: withDefault(StringParam, ""),
    cam_id: withDefault(StringParam, ""),
    national_code: withDefault(StringParam, ""),
    date: withDefault(StringParam, ""),
    page: withDefault(NumberParam, 1),
    unseen: withDefault(BooleanParam, false),
    deleted: withDefault(BooleanParam, false),
    confirmed: withDefault(BooleanParam, true),
    camera: withDefault(BooleanParam, false),
    contention: withDefault(BooleanParam, false),
    limitPage: withDefault(NumberParam, 9),
    option: withDefault(BooleanParam, 1),
    show_police_camera: withDefault(BooleanParam, 0),
    kind: withDefault(ArrayParam, [0, 1]),
    is_streaming: withDefault(ArrayParam, [1]),
    camera_type: withDefault(ArrayParam, ["sabet", "mardomi"]),
    leader_group_id: withDefault(StringParam, ""),
    is_good: withDefault(StringParam, ""),
    online: withDefault(ArrayParam, [1, 0]),
    search: withDefault(StringParam, ""),
    search2: withDefault(StringParam, ""),
    province: withDefault(StringParam, ""),
    city: withDefault(StringParam, ""),
    data_type: withDefault(StringParam, "online"),
    input_type: withDefault(StringParam, "all"),
    explain_id: withDefault(StringParam, ""),
  });

  const handleChange = (selected) => {
    setFilters({ kind: selected });
  };

  const handleChangeIsGood = (value) => {
    setFilters({ is_good: value });
  };

  const handleChangeProvince = (selected) => {
    setFilters({ province: selected });
  };
  const handleChangeCity = (selected) => {
    setFilters({ city: selected });
  };

  const handleChangeOnline = (selected) => {
    setFilters({ online: selected });
  };

  const handleChangeExplains = (selected) => {
    setFilters({ explain_id: selected });
  };

  return (
    <VStack w={"100%"} gap={"20px"}>
      <Tabs
        color={"white"}
        w={"100%"}
        variant="unstyled"
        colorScheme="green"
        isFitted
      >
        <TabList gap={"10px"}></TabList>

        <TabPanels>
          <TabPanel px={0}>
            <VStack w={"100%"} alignItems={"start"}>
              <Box
                border={"1px"}
                borderRadius={"10px"}
                borderColor={"blue.800"}
                w={"100%"}
                padding={"10px"}
              >
                <HStack
                  w={"100%"}
                  alignItems={"center"}
                  justifyContent={"center"}
                >
                  <Text>جستجو جدید؟</Text>
                  <Text textAlign={"start"} fontSize={"18px"}>
                    جستجو ویدئو
                  </Text>
                </HStack>
                <InputGroup mt={"10px"}>
                  <Input
                    placeholder="شناسه ویدئو یا شناسه دروبین ..."
                    as={DebouncedInput}
                    onChange={(e) => setFilters({ search2: e })}
                    value={filters?.search2}
                  />
                  <InputRightElement pointerEvents="none">
                    <IoSearch color="gray.300" fontSize={"25px"} />
                  </InputRightElement>
                </InputGroup>
              </Box>

              <Box
                border={"1px"}
                borderRadius={"10px"}
                borderColor={"blue.800"}
                w={"100%"}
                padding={"10px"}
              >
                <HStack
                  w={"100%"}
                  alignItems={"center"}
                  justifyContent={"center"}
                >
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
                <HStack
                  w={"100%"}
                  alignItems={"center"}
                  justifyContent={"center"}
                >
                  <Text textAlign={"start"} fontSize={"18px"}>
                    نوع
                  </Text>
                </HStack>
                <CheckboxGroup
                  value={filters.kind?.map(String)}
                  onChange={handleChange}
                >
                  <Stack spacing={3} direction="column">
                    <Checkbox value={"0"}>ثابت</Checkbox>
                  </Stack>
                  <Stack spacing={3} direction="column">
                    <Checkbox value={"1"}>مردمی</Checkbox>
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
                <HStack
                  w={"100%"}
                  alignItems={"center"}
                  justifyContent={"center"}
                >
                  <Text textAlign={"start"} fontSize={"18px"}>
                    وضعیت مناسب بودن
                  </Text>
                </HStack>
                <RadioGroup
                  value={filters.is_good}
                  onChange={handleChangeIsGood}
                >
                  <Stack spacing={"1px"} direction="column">
                    <Radio value="true">مناسب</Radio>
                    <Radio value="false">نامناسب</Radio>
                    <Radio value="">همه</Radio>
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
                <HStack
                  w={"100%"}
                  alignItems={"center"}
                  justifyContent={"center"}
                >
                  <Text textAlign={"start"} fontSize={"18px"}>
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
                <HStack
                  w={"100%"}
                  alignItems={"center"}
                  justifyContent={"center"}
                >
                  <Text textAlign={"start"} fontSize={"18px"}>
                    نام استان
                  </Text>
                </HStack>
                <Select
                  p={1}
                  className="p-1 vazir"
                  color={"white"}
                  onChange={(e) => handleChangeProvince(e.target.value)}
                  value={filters?.province}
                >
                  <option value={""} style={{ background: "#1d2939" }}>
                    انتخاب استان
                  </option>
                  {iranList &&
                    Object.keys(iranList)?.map((item) => (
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
                <HStack
                  w={"100%"}
                  alignItems={"center"}
                  justifyContent={"center"}
                >
                  <Text textAlign={"start"} fontSize={"18px"}>
                    نام شهر
                  </Text>
                </HStack>
                <Select
                  p={1}
                  className="p-1 vazir"
                  color={"white"}
                  onChange={(e) => handleChangeCity(e.target.value)}
                  value={filters?.city}
                >
                  <option value={""} style={{ background: "#1d2939" }}>
                    انتخاب شهر
                  </option>
                  {iranList?.[filters?.province]?.map((item) => (
                    <option
                      key={item?.city}
                      value={item?.city}
                      style={{ background: "#1d2939" }}
                    >
                      {item?.city}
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
                <HStack
                  w={"100%"}
                  alignItems={"center"}
                  justifyContent={"center"}
                >
                  <Text textAlign={"start"} fontSize={"18px"}>
                    نام گروه
                  </Text>
                </HStack>
                <Select
                  p={1}
                  className="p-1 vazir"
                  color={"white"}
                  onChange={(e) =>
                    setFilters({ leader_group_id: e.target.value })
                  }
                  value={filters.leader_group_id}
                  w={"100%"}
                >
                  <option value={""} style={{ background: "#1d2939" }}>
                    انتخاب گروه
                  </option>
                  {dataGroup?.camera_groups?.map((item) => (
                    <option
                      key={item?.id}
                      value={item.id}
                      style={{ background: "#1d2939" }}
                    >
                      {item.label}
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
                <HStack
                  w={"100%"}
                  alignItems={"center"}
                  justifyContent={"center"}
                >
                  <Text textAlign={"start"} fontSize={"18px"}>
                    نوع داده
                  </Text>
                </HStack>
                <RadioGroup
                  onChange={(e) => setFilters({ data_type: e })}
                  value={filters?.data_type}
                  as={VStack}
                  alignItems={"start"}
                  columnGap={2}
                >
                  <Radio value="online">
                    <Text>برخط بودن:</Text>
                  </Radio>

                  <HStack
                    mr={4}
                    opacity={filters?.data_type == "dataset" ? 0.4 : 1}
                    pointerEvents={
                      filters?.data_type == "dataset" ? "none" : "auto"
                    }
                  >
                    <Checkbox
                      isChecked={filters?.input_type == "photo-archive"}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFilters({ input_type: "photo-archive" });
                        } else {
                          setFilters({ input_type: "" });
                        }
                      }}
                    ></Checkbox>
                    <Text fontSize={"xs"}>تصویر آفلاین ارسال شده</Text>
                  </HStack>
                  <HStack
                    mr={4}
                    opacity={filters?.data_type == "dataset" ? 0.4 : 1}
                    pointerEvents={
                      filters?.data_type == "dataset" ? "none" : "auto"
                    }
                  >
                    {" "}
                    <Checkbox
                      isChecked={filters?.input_type == "photo-offline"}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFilters({ input_type: "photo-offline" });
                        } else {
                          setFilters({ input_type: "" });
                        }
                      }}
                    ></Checkbox>
                    <Text fontSize={"xs"}>تصویر آفلاین آپلود شده</Text>
                  </HStack>
                  <HStack
                    mr={4}
                    opacity={filters?.data_type == "dataset" ? 0.4 : 1}
                    pointerEvents={
                      filters?.data_type == "dataset" ? "none" : "auto"
                    }
                  >
                    <Checkbox
                      isChecked={filters?.input_type == "video-archive"}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFilters({ input_type: "video-archive" });
                        } else {
                          setFilters({ input_type: "" });
                        }
                      }}
                    ></Checkbox>
                    <Text fontSize={"xs"}>فیلم آفلاین ارسال شده</Text>
                  </HStack>
                  <HStack
                    mr={4}
                    opacity={filters?.data_type == "dataset" ? 0.4 : 1}
                    pointerEvents={
                      filters?.data_type == "dataset" ? "none" : "auto"
                    }
                  >
                    <Checkbox
                      isChecked={filters?.input_type == "video-offline"}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFilters({ input_type: "video-offline" });
                        } else {
                          setFilters({ input_type: "" });
                        }
                      }}
                    ></Checkbox>
                    <Text fontSize={"xs"}>فیلم آفلاین آپلود شده</Text>
                  </HStack>
                  <HStack
                    mr={4}
                    opacity={filters?.data_type == "dataset" ? 0.4 : 1}
                    pointerEvents={
                      filters?.data_type == "dataset" ? "none" : "auto"
                    }
                  >
                    <Checkbox
                      isChecked={filters?.input_type == "online"}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFilters({ input_type: "online" });
                        } else {
                          setFilters({ input_type: "" });
                        }
                      }}
                    ></Checkbox>
                    <Text fontSize={"xs"}>آنلاین</Text>
                  </HStack>
                  <HStack
                    mr={4}
                    opacity={filters?.data_type == "dataset" ? 0.4 : 1}
                    pointerEvents={
                      filters?.data_type == "dataset" ? "none" : "auto"
                    }
                  >
                    <Checkbox
                      isChecked={filters?.input_type == "all"}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFilters({ input_type: "all" });
                        } else {
                          setFilters({ input_type: "" });
                        }
                      }}
                    ></Checkbox>
                    <Text fontSize={"xs"}>همه</Text>
                  </HStack>
                </RadioGroup>
              </Box>
            </VStack>
          </TabPanel>
          <TabPanel px={0}>
            <VStack>
              <Input
                as={DebouncedInput}
                color={"white"}
                placeholder="نام و نام خانوادگی عامل"
                onChange={(e) => setFilters({ name: e })}
              />
              <Input
                as={DebouncedInput}
                placeholder="شماره موبایل عامل"
                onChange={(e) => setFilters({ phone_number: e })}
              />
              <Input
                as={DebouncedInput}
                placeholder="شناسه دوربین"
                onChange={(e) => setFilters({ cam_id: e })}
              />
              <Input
                as={DebouncedInput}
                placeholder="کد ملی"
                onChange={(e) => setFilters({ national_number: e })}
              />
              <Input
                as={DebouncedInput}
                placeholder="فیلتر تاریخ"
                onChange={(e) => setFilters({ national_number: e })}
              />

              <VStack w={"100%"} alignItems={"start"} mt={"5px"}>
                <Text>نمایش دوربین ها براساس:</Text>
                <HStack>
                  <Checkbox
                    size={"lg"}
                    isChecked={!!filters?.show_police_camera}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setFilters({ page: 1, show_police_camera: true });
                      } else {
                        setFilters({ page: 1, show_police_camera: false });
                      }
                    }}
                  ></Checkbox>
                  <Text>دوربین پلیس</Text>
                </HStack>
                <HStack>
                  <Checkbox
                    size={"lg"}
                    isChecked={!!filters?.unseen}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setFilters({ page: 1, unseen: true });
                      } else {
                        setFilters({ page: 1, unseen: false });
                      }
                    }}
                  ></Checkbox>
                  <Text>دیده نشده</Text>
                </HStack>
                <HStack>
                  <Checkbox
                    isChecked={!!filters?.confirmed}
                    size={"lg"}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setFilters({ page: 1, confirmed: true });
                      } else {
                        setFilters({ page: 1, confirmed: false });
                      }
                    }}
                  ></Checkbox>
                  <Text>تایید شده</Text>
                </HStack>
                <HStack>
                  <Checkbox
                    isChecked={!!filters?.deleted}
                    size={"lg"}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setFilters({ page: 1, deleted: true });
                      } else {
                        setFilters({ page: 1, deleted: false });
                      }
                    }}
                  ></Checkbox>
                  <Text>حذف شده</Text>
                </HStack>
                <HStack>
                  <Checkbox
                    isChecked={!!filters?.camera}
                    size={"lg"}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setFilters({ page: 1, camera: true });
                      } else {
                        setFilters({ page: 1, camera: false });
                      }
                    }}
                  ></Checkbox>
                  <Text>دوربین خارجی</Text>
                </HStack>
                <HStack>
                  <Checkbox
                    size={"lg"}
                    isChecked={!!filters?.contention}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setFilters({ page: 1, contention: true });
                      } else {
                        setFilters({ page: 1, contention: false });
                      }
                    }}
                  ></Checkbox>
                  <Text>درگیری ها</Text>
                </HStack>
              </VStack>
            </VStack>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </VStack>
  );
};

export default SubArchive;
