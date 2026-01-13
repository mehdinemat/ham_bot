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
  Checkbox,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionIcon,
  AccordionPanel,
  Stack,
  RadioGroup,
  Radio,
  Divider,
  Grid,
  Select,
  CheckboxGroup,
} from "@chakra-ui/react";
import {
  ArrayParam,
  BooleanParam,
  StringParam,
  useQueryParams,
  withDefault,
} from "use-query-params";
import { DebouncedInput } from "../base/input";
import SubStreamFilters from "./sub-stream-filters";

// const description = ["dataset"];

// const checkBoxDatasSet = [
//   {
//     cardTitle: "نوع دیتا",
//     groupData: description,
//     checkboxValue: "description",
//   },
// ];

const SubFrame = ({
  multiSubNav,
  frameFilters,
  setFrameFilters,
  UsersList,
  controlFilter = false,
  finalControlFilter = false,
  iranList,
  dataExplain,
  dataGroup,
}) => {
  const [filters, setFilters] = useQueryParams({
    gender: withDefault(BooleanParam, true),
    hijab: withDefault(BooleanParam, true),
    detect: withDefault(BooleanParam, false),
    resolution: withDefault(BooleanParam, false),
    findface: withDefault(BooleanParam, true),
    alavi: withDefault(BooleanParam, true),
    option: withDefault(BooleanParam, 1),
    agent_phone_number: withDefault(StringParam, ""),
    name: withDefault(StringParam, ""),
    has_identity: withDefault(BooleanParam, false),
    shahrood: withDefault(BooleanParam, true),
    rokn: withDefault(BooleanParam, true),
    national_number: withDefault(StringParam, ""),
    city: withDefault(StringParam, ""),
    kind: withDefault(StringParam, "online"),
    online: withDefault(StringParam, "true"),
    video_id: withDefault(StringParam, ""),
    editor_id: withDefault(StringParam, "0"),
    edited_type: withDefault(StringParam, "all"),
    data_type: withDefault(StringParam, "online"),
    send_sms: withDefault(StringParam, "all"),
    province: withDefault(StringParam, ""),
    is_good: withDefault(StringParam, ""),
    explain_id: withDefault(StringParam, ""),
    stream_kind: withDefault(ArrayParam, [0, 1, 2, 3]),
    leader_group_id: withDefault(StringParam, ""),
  });

  const handleChangeKind = (selected) => {
    const result = [];

    if (selected.includes("0")) {
      result.push(0);
    }

    if (selected.includes("1")) {
      result.push(1, 2, 3);
    }

    setFilters({ stream_kind: result });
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

  return (
    <HStack w={"100%"} gap={6} align={"flex-start"}>
      <VStack flex={"1"} align={"stretch"} gap={"20px"}>
        {/* <Text color={'white'} fontSize={'18px'} textAlign={'start'} w={'100%'} _placeholder={{ textColor: 'white' }}>جستجوی پیشرفته</Text> */}
        <Tabs
          color={"white"}
          w={"100%"}
          variant="unstyled"
          colorScheme="green"
          isFitted
        >
          <TabList gap={"10px"}></TabList>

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
                      filters={frameFilters}
                      setFilters={setFrameFilters}
                      UsersList={UsersList}
                      controlFilter={controlFilter}
                      finalControlFilter={finalControlFilter}
                    />
                  </Box>
                )}
                <VStack w={"100%"} gap={4}>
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
                    <Divider my={"10px"} />
                    <HStack w={"100%"} alignItems={"start"}>
                      <Input
                        color={"white"}
                        placeholder="شناسه ویدئو یا شناسه دروبین ..."
                        as={DebouncedInput}
                        onChange={(e) => setFrameFilters({ search2: e })}
                        value={frameFilters?.search2}
                      />
                    </HStack>
                  </Box>
                  <VStack w={"100%"} alignItems={"start"} gap={4}>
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
                          تشخیص ها
                        </Text>
                      </HStack>
                      <Divider my={"10px"} />
                      <HStack w={"100%"}>
                        <HStack mr={4}>
                          <Checkbox
                            isChecked={filters?.gender}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFilters({ gender: true });
                              } else {
                                setFilters({ gender: false });
                              }
                            }}
                          ></Checkbox>
                          <Text fontSize={"xs"}>تشخیص جنسیت</Text>
                        </HStack>
                        <HStack mr={4}>
                          <Checkbox
                            isChecked={filters?.hijab}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFilters({ hijab: true });
                              } else {
                                setFilters({ hijab: false });
                              }
                            }}
                          ></Checkbox>
                          <Text fontSize={"xs"}>تشخیص نوع حجاب</Text>
                        </HStack>
                      </HStack>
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
                          وضعیت ارسال پیامک:
                        </Text>
                      </HStack>
                      <Divider my={"10px"} />
                      <Grid templateColumns="repeat(3, 1fr)" gap={2}>
                        <HStack mr={4}>
                          <Checkbox
                            isChecked={filters?.send_sms == "p"}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFilters({ send_sms: "p" });
                              }
                            }}
                          ></Checkbox>
                          <Text fontSize={"xs"}>با پیامک</Text>
                        </HStack>
                        <HStack mr={4}>
                          <Checkbox
                            isChecked={filters?.send_sms == "p1"}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFilters({ send_sms: "p1" });
                              }
                            }}
                          ></Checkbox>
                          <Text fontSize={"xs"}>با پیامک1</Text>
                        </HStack>
                        <HStack mr={4}>
                          <Checkbox
                            isChecked={filters?.send_sms == "p2"}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFilters({ send_sms: "p2" });
                              }
                            }}
                          ></Checkbox>
                          <Text fontSize={"xs"}>با پیامک2</Text>
                        </HStack>
                        <HStack mr={4}>
                          <Checkbox
                            isChecked={filters?.send_sms == "false"}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFilters({ send_sms: "false" });
                              }
                            }}
                          ></Checkbox>
                          <Text fontSize={"xs"}>بدون پیامک</Text>
                        </HStack>
                        <HStack mr={4}>
                          <Checkbox
                            isChecked={filters?.send_sms == "all"}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFilters({ send_sms: "all" });
                              }
                            }}
                          ></Checkbox>
                          <Text fontSize={"xs"}>همه</Text>
                        </HStack>
                      </Grid>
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
                          داشتن هویت
                        </Text>
                      </HStack>
                      <Divider my={"10px"} />
                      <HStack mr={4}>
                        <Checkbox
                          isChecked={filters?.has_identity}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFilters({ has_identity: true });
                            } else {
                              setFilters({ has_identity: false });
                            }
                          }}
                        ></Checkbox>
                        <Text fontSize={"xs"}>هویت دار</Text>
                      </HStack>

                      <HStack w={"100%"}>
                        <Accordion
                          defaultIndex={[0]}
                          allowMultiple
                          w={"100%"}
                          dir="rtl"
                          border={0}
                        >
                          <AccordionItem borderTop={0} borderBottom={0}>
                            <h2>
                              <AccordionButton
                                px={0}
                                py={0}
                                alignItems={"center"}
                                justifyContent={"center"}
                              >
                                <Box>
                                  <Checkbox
                                    isChecked={filters?.rokn}
                                    onChange={(e) => {
                                      if (e.target.checked) {
                                        setFilters({
                                          alavi: true,
                                          findface: true,
                                          shahrood: true,
                                          rokn: true,
                                        });
                                      } else {
                                        setFilters({
                                          alavi: false,
                                          findface: false,
                                          shahrood: false,
                                          rokn: false,
                                        });
                                      }
                                    }}
                                  ></Checkbox>
                                </Box>
                                <Box
                                  as="span"
                                  flex="1"
                                  textAlign="right"
                                  mr={2}
                                  fontSize={"xs"}
                                  alignItems={"center"}
                                >
                                  تشخیص هویت
                                </Box>
                                <AccordionIcon fontSize={"30px"} />
                              </AccordionButton>
                            </h2>
                            <AccordionPanel
                              pb={4}
                              pt={0}
                              pr={2}
                              as={Stack}
                              gap={2}
                            >
                              <HStack>
                                <Checkbox
                                  isChecked={filters?.alavi}
                                  onChange={(e) => {
                                    if (e.target.checked) {
                                      setFilters({ alavi: true });
                                    } else {
                                      setFilters({ alavi: false });
                                    }
                                  }}
                                ></Checkbox>
                                <Text fontSize={"xs"}>
                                  مدل علوی (دانشگاه شریف)
                                </Text>
                              </HStack>
                              <HStack>
                                <Checkbox
                                  isChecked={filters?.findface}
                                  onChange={(e) => {
                                    if (e.target.checked) {
                                      setFilters({ findface: true });
                                    } else {
                                      setFilters({ findface: false });
                                    }
                                  }}
                                >
                                  {" "}
                                </Checkbox>
                                <Text fontSize={"xs"}>مدل پیدا کردن چهره</Text>
                              </HStack>
                              <HStack>
                                <Checkbox
                                  isChecked={filters?.shahrood}
                                  onChange={(e) => {
                                    if (e.target.checked) {
                                      setFilters({ shahrood: true });
                                    } else {
                                      setFilters({ shahrood: false });
                                    }
                                  }}
                                >
                                  {" "}
                                </Checkbox>
                                <Text fontSize={"xs"}>دانشگاه شاهرود</Text>
                              </HStack>
                              <HStack>
                                <Checkbox
                                  isChecked={filters?.rokn}
                                  onChange={(e) => {
                                    if (e.target.checked) {
                                      setFilters({ rokn: true });
                                    } else {
                                      setFilters({ rokn: false });
                                    }
                                  }}
                                ></Checkbox>
                                <Text fontSize={"xs"}>رکن آبادی</Text>
                              </HStack>
                              <Text>نوع داده:</Text>
                              <RadioGroup
                                onChange={(e) => setFilters({ data_type: e })}
                                value={filters?.data_type}
                              >
                                <Radio value="online">
                                  <Text>برخط بودن:</Text>
                                </Radio>

                                <HStack
                                  mr={4}
                                  opacity={
                                    filters?.data_type == "dataset" ? 0.4 : 1
                                  }
                                  pointerEvents={
                                    filters?.data_type == "dataset"
                                      ? "none"
                                      : "auto"
                                  }
                                >
                                  <Checkbox
                                    isChecked={filters?.kind == "photo-archive"}
                                    onChange={(e) => {
                                      if (e.target.checked) {
                                        setFilters({ kind: "photo-archive" });
                                      } else {
                                        setFilters({ kind: "" });
                                      }
                                    }}
                                  ></Checkbox>
                                  <Text fontSize={"xs"}>
                                    تصویر آفلاین ارسال شده
                                  </Text>
                                </HStack>
                                <HStack
                                  mr={4}
                                  opacity={
                                    filters?.data_type == "dataset" ? 0.4 : 1
                                  }
                                  pointerEvents={
                                    filters?.data_type == "dataset"
                                      ? "none"
                                      : "auto"
                                  }
                                >
                                  {" "}
                                  <Checkbox
                                    isChecked={filters?.kind == "photo-offline"}
                                    onChange={(e) => {
                                      if (e.target.checked) {
                                        setFilters({ kind: "photo-offline" });
                                      } else {
                                        setFilters({ kind: "" });
                                      }
                                    }}
                                  ></Checkbox>
                                  <Text fontSize={"xs"}>
                                    تصویر آفلاین آپلود شده
                                  </Text>
                                </HStack>
                                <HStack
                                  mr={4}
                                  opacity={
                                    filters?.data_type == "dataset" ? 0.4 : 1
                                  }
                                  pointerEvents={
                                    filters?.data_type == "dataset"
                                      ? "none"
                                      : "auto"
                                  }
                                >
                                  <Checkbox
                                    isChecked={filters?.kind == "video-archive"}
                                    onChange={(e) => {
                                      if (e.target.checked) {
                                        setFilters({ kind: "video-archive" });
                                      } else {
                                        setFilters({ kind: "" });
                                      }
                                    }}
                                  ></Checkbox>
                                  <Text fontSize={"xs"}>
                                    فیلم آفلاین ارسال شده
                                  </Text>
                                </HStack>
                                <HStack
                                  mr={4}
                                  opacity={
                                    filters?.data_type == "dataset" ? 0.4 : 1
                                  }
                                  pointerEvents={
                                    filters?.data_type == "dataset"
                                      ? "none"
                                      : "auto"
                                  }
                                >
                                  <Checkbox
                                    isChecked={filters?.kind == "video-offline"}
                                    onChange={(e) => {
                                      if (e.target.checked) {
                                        setFilters({ kind: "video-offline" });
                                      } else {
                                        setFilters({ kind: "" });
                                      }
                                    }}
                                  ></Checkbox>
                                  <Text fontSize={"xs"}>
                                    فیلم آفلاین آپلود شده
                                  </Text>
                                </HStack>
                                <HStack
                                  mr={4}
                                  opacity={
                                    filters?.data_type == "dataset" ? 0.4 : 1
                                  }
                                  pointerEvents={
                                    filters?.data_type == "dataset"
                                      ? "none"
                                      : "auto"
                                  }
                                >
                                  <Checkbox
                                    isChecked={filters?.kind == "online"}
                                    onChange={(e) => {
                                      if (e.target.checked) {
                                        setFilters({ kind: "online" });
                                      } else {
                                        setFilters({ kind: "" });
                                      }
                                    }}
                                  ></Checkbox>
                                  <Text fontSize={"xs"}>آنلاین</Text>
                                </HStack>
                                <Radio value="dataset">
                                  <Text>دیتاست</Text>
                                </Radio>
                              </RadioGroup>
                            </AccordionPanel>
                          </AccordionItem>
                        </Accordion>
                      </HStack>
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
                        value={filters.stream_kind?.map(String)}
                        onChange={handleChangeKind}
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
                        value={filters?.description}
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

                    {/* {checkBoxDatasSet.map((item) => (
                      <CheckboxGroupCard
                        widthBox="100%"
                        key={item.checkboxValue}
                        title={item.checkboxValue}
                        {...item}
                        filters={filters}
                        setFilters={setFilters}
                      />
                    ))} */}
                  </VStack>
                </VStack>
              </HStack>
            </TabPanel>
            <TabPanel px={0}>
              <VStack>
                <Text textAlign={"start"} w={"100%"} mt={"0px"}>
                  جستجو:
                </Text>
                <Input
                  placeholder="نام و نام خانوادگی عامل"
                  as={DebouncedInput}
                  onChange={(e) => setFilters({ name: e })}
                  size={"sm"}
                />
                <Input
                  placeholder="شماره موبایل عامل"
                  as={DebouncedInput}
                  onChange={(e) => setFilters({ agent_phone_number: e })}
                  size={"sm"}
                />
                <Input
                  as={DebouncedInput}
                  placeholder="شناسه عامل"
                  onChange={(e) => setFilters({ id: e })}
                  size={"sm"}
                />
                <Input
                  as={DebouncedInput}
                  placeholder="کد ملی"
                  onChange={(e) => setFilters({ national_number: e })}
                  size={"sm"}
                />
                <Input
                  as={DebouncedInput}
                  placeholder="استان یا شهرستان عامل"
                  onChange={(e) => setFilters({ city: e })}
                  size={"sm"}
                />
              </VStack>
            </TabPanel>
            <TabPanel>
              <p>three!</p>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </VStack>
    </HStack>
  );
};

export default SubFrame;
