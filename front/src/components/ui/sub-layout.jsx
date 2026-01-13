import {
  Box,
  HStack,
  Text,
  Tabs,
  TabList,
  TabPanels,
  TabPanel,
  VStack,
  Input,
  IconButton,
  Checkbox,
  RadioGroup,
  Radio,
  CheckboxGroup,
  Stack,
  Select,
  Tooltip,
  InputGroup,
  InputRightElement,
} from "@chakra-ui/react";
import { useEffect } from "react";
import {
  ArrayParam,
  BooleanParam,
  StringParam,
  useQueryParams,
  withDefault,
} from "use-query-params";
import { DebouncedInput } from "../base/input";
import { IoSearch } from "react-icons/io5";
import { IoFlashOutline } from "react-icons/io5";
import { useLocation } from "react-router-dom";
import SubStreamFilters from "./sub-stream-filters";
import { MdOutlineResetTv } from "react-icons/md";

const SubLayout = ({
  dataGroup,
  mounted,
  setMounted = () => {},
  setKind = () => {},
  kind,
  setStreaming = () => {},
  isStreaming,
  multiSubNav,
  streamFilters,
  setStreamFilters,
  // fScore = false,
  proccess = false,
  proccessFilter = true,
  manageHls = false,
  handleClickResetStream,
  // handleCLickRefresh,
  dataExplain,
  iranList,
}) => {
  const [filters, setFilters] = useQueryParams({
    name: withDefault(StringParam, ""),
    phone_number: withDefault(StringParam, ""),
    id: withDefault(StringParam, ""),
    national_number: withDefault(StringParam, ""),
    city: withDefault(StringParam, ""),
    data: withDefault(StringParam, ""),
    toggle: withDefault(StringParam, "false"),
    option: withDefault(BooleanParam, 1),
    force_analyze: withDefault(BooleanParam, false),
    sort_field: withDefault(StringParam, "created_at"),
    kind: withDefault(ArrayParam, [0, 1]),
    is_streaming: withDefault(ArrayParam, [1, 0]),
    camera_type: withDefault(ArrayParam, ["sabet", "mardomi"]),
    leader_group_id: withDefault(StringParam, ""),
    status: withDefault(StringParam, ""),
    online: withDefault(ArrayParam, [1, 0]),
    surface: withDefault(StringParam, ""),
    fscore: withDefault(StringParam, ""),
    send_sms: withDefault(StringParam, "all"),
    is_good: withDefault(StringParam, ""),
    search: withDefault(StringParam, ""),
    search2: withDefault(StringParam, ""),
    explains: withDefault(ArrayParam, [""]),
    province: withDefault(StringParam, ""),
    explain_id: withDefault(StringParam, ""),
  });
  const location = useLocation();

  useEffect(() => {
    setMounted(false);
    setStreaming(false);
    setKind(false);
  }, [location.pathname]);

  const handleChange = (selected) => {
    setFilters({ kind: selected });
  };
  const handleChangeStreaming = (selected) => {
    setFilters({ is_streaming: selected });
  };
  const handleChangeOnline = (selected) => {
    setFilters({ online: selected });
  };
  const handleChangeSms = (selected) => {
    setFilters({ send_sms: selected });
  };
  const handleChangeExplains = (selected) => {
    setFilters({ explain_id: selected });
  };
  const handleChangeProvince = (selected) => {
    setFilters({ province: selected });
  };
  const handleChangeCity = (selected) => {
    setFilters({ city: selected });
  };
  const handleChangeIsGood = (value) => {
    setFilters({ is_good: value });
  };

  useEffect(() => {
    console.log(mounted);
    if (!mounted) {
      setMounted(true);
      return;
    }
    if (filters) {
      const { online } = filters;

      const filtersToSave = {
        ...JSON.parse(localStorage.getItem("myFilters")),
        online,
      };

      localStorage.setItem("myFilters", JSON.stringify(filtersToSave));
    }
  }, [filters?.online]);

  useEffect(() => {
    if (!kind) {
      setKind(true);
      return;
    }
    if (filters) {
      const { kind } = filters;

      const filtersToSave = {
        ...JSON.parse(localStorage.getItem("myFilters")),
        kind,
      };

      localStorage.setItem("myFilters", JSON.stringify(filtersToSave));
    }
  }, [JSON.stringify(filters?.kind)]);

  useEffect(() => {
    console.log(isStreaming);
    if (!isStreaming) {
      setStreaming(true);
      return;
    }
    if (filters) {
      const { is_streaming } = filters;

      const filtersToSave = {
        ...JSON.parse(localStorage.getItem("myFilters")),
        is_streaming,
      };

      localStorage.setItem("myFilters", JSON.stringify(filtersToSave));
    }
  }, [JSON.stringify(filters?.is_streaming)]);

  const handleSetFilter = () => {
    const stored = localStorage.getItem("myFilters");
    if (stored) {
      const parsedFilters = JSON.parse(stored);

      // Apply only the expected keys
      const newFilters = {
        is_streaming: parsedFilters.is_streaming ?? null,
        kind: parsedFilters.kind ?? null,
        online: parsedFilters.online ?? null,
      };

      setFilters((prev) => ({
        ...prev,
        ...newFilters,
      }));
    }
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
        <TabList gap={"10px"}>
          {/* <Tab border={'1px'} h={'35px'} borderRadius={'5px'} _selected={{ borderColor: 'blue.400', color: 'blue.400' }}>فیلترها</Tab> */}
          {/* <Tab border={'1px'} h={'35px'} borderRadius={'5px'} _selected={{ borderColor: 'blue.400', color: 'blue.400' }}>عامل</Tab>
          <Tab border={'1px'} h={'35px'} borderRadius={'5px'} _selected={{ borderColor: 'blue.400', color: 'blue.400' }}>جامعه هدف</Tab> */}
        </TabList>

        <TabPanels>
          <TabPanel>
            <HStack w={"100%"} gap={6} align={"flex-start"}>
              {multiSubNav && (
                <Box
                  maxW={"360px"}
                  borderLeftWidth={"1px"}
                  borderLeftColor={"gray.500"}
                  pl={4}
                >
                  <Text mb={3} fontSize={"16px"} fontWeight="semibold">
                    فیلتر بر اساس ویژگی های فردی
                  </Text>
                  <SubStreamFilters
                    filters={streamFilters}
                    setFilters={setStreamFilters}
                  />
                </Box>
              )}
              {manageHls && !proccessFilter && (
                <Box
                  maxW={"360px"}
                  borderLeftWidth={"1px"}
                  borderLeftColor={"gray.500"}
                  pl={4}
                  w={"100%"}
                >
                  <Text mb={3} fontSize={"16px"} fontWeight="semibold">
                    مدیریت استریم ها
                  </Text>
                  <HStack mt={6} gap={6} color={"white"} w={"100%"}>
                    <Tooltip label="ریست">
                      <IconButton
                        icon={<MdOutlineResetTv />}
                        colorScheme="blue"
                        onClick={() => handleClickResetStream()}
                      />
                    </Tooltip>
                  </HStack>
                </Box>
              )}

              <VStack flex={1} align={"stretch"} spacing={4}>
                {proccessFilter ? (
                  <Box
                    pl={4}
                    w={"100%"}
                    as={HStack}
                    justifyContent={"space-between"}
                  >
                    <Text
                      fontSize={"16px"}
                      fontWeight="semibold"
                      whiteSpace={"nowrap"}
                    >
                      مدیریت استریم ها
                    </Text>
                    <HStack color={"white"} w={"fit-content"}>
                      <Tooltip label="ریست">
                        <IconButton
                          icon={<MdOutlineResetTv />}
                          colorScheme="blue"
                          onClick={() => handleClickResetStream()}
                        />
                      </Tooltip>
                    </HStack>
                  </Box>
                ) : (
                  <HStack w={"100%"} justifyContent={"space-between"}>
                    <Text
                      textAlign={"start"}
                      w={"100%"}
                      mb={3}
                      fontSize={"16px"}
                      fontWeight="semibold"
                    >
                      فیلتر ویژگی های دوربین
                    </Text>
                    <Tooltip label="فیلتر سریع">
                      {" "}
                      <IconButton
                        icon={<IoFlashOutline />}
                        onClick={() => handleSetFilter()}
                      />
                    </Tooltip>
                  </HStack>
                )}

                <VStack w={"100%"} alignItems={"start"} gap={6}>
                  {!proccess && (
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
                  )}

                  {proccess && proccessFilter && (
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
                          نوع پردازش
                        </Text>
                      </HStack>
                      <CheckboxGroup
                        value={filters.is_streaming?.map(String)}
                        onChange={handleChangeStreaming}
                      >
                        <Stack spacing={3} direction="column">
                          <Checkbox value={"1"}>پردازش برخط</Checkbox>
                        </Stack>
                        <Stack spacing={3} direction="column">
                          <Checkbox value={"0"}>عدم پردازش برخط</Checkbox>
                        </Stack>
                      </CheckboxGroup>
                    </Box>
                  )}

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
                    <VStack w={"100%"} alignItems={"start"} gap={0}>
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
                    </VStack>
                  </Box>

                  {!proccessFilter && (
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
                          وضعیت ارسال پیامک
                        </Text>
                      </HStack>
                      <CheckboxGroup
                        value={filters.send_sms}
                        onChange={handleChangeSms}
                      >
                        <HStack>
                          <Checkbox
                            isChecked={filters?.send_sms == "p"}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFilters({ send_sms: "p" });
                              }
                            }}
                          ></Checkbox>
                          <Text>با پیامک</Text>
                        </HStack>
                        <HStack>
                          <Checkbox
                            isChecked={filters?.send_sms == "p1"}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFilters({ send_sms: "p1" });
                              }
                            }}
                          ></Checkbox>
                          <Text>با پیامک1</Text>
                        </HStack>
                        <HStack>
                          <Checkbox
                            isChecked={filters?.send_sms == "p2"}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFilters({ send_sms: "p2" });
                              }
                            }}
                          ></Checkbox>
                          <Text>با پیامک2</Text>
                        </HStack>
                        <HStack>
                          <Checkbox
                            isChecked={filters?.send_sms == "false"}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFilters({ send_sms: "false" });
                              }
                            }}
                          ></Checkbox>
                          <Text>بدون پیامک</Text>
                        </HStack>
                        <HStack>
                          <Checkbox
                            isChecked={filters?.send_sms == "all"}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFilters({ send_sms: "all" });
                              }
                            }}
                          ></Checkbox>
                          <Text>همه</Text>
                        </HStack>
                      </CheckboxGroup>
                    </Box>
                  )}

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
                      <Stack spacing={3} direction="column">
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
                          key={exp?.id}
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
                        گروه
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
                          key={item.id}
                          value={item.id}
                          style={{ background: "#1d2939" }}
                        >
                          {item.label}
                        </option>
                      ))}
                    </Select>
                  </Box>
                </VStack>
              </VStack>
            </HStack>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </VStack>
  );
};

export default SubLayout;
