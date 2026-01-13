import {
  Box,
  Text,
  VStack,
  HStack,
  IconButton,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalBody,
  ModalContent,
  Grid,
  GridItem,
  Tabs,
  TabList,
  TabPanels,
  TabPanel,
  useToast,
  Tooltip,
  Spinner,
  Badge,
  Center,
  chakra,
} from "@chakra-ui/react";
import CameraCard from "../../components/card/camera-card";
import { useLocation } from "react-router-dom";
import SubLayout from "../../components/ui/sub-layout";
import {
  ArrayParam,
  BooleanParam,
  NumberParam,
  StringParam,
  useQueryParams,
  withDefault,
} from "use-query-params";
import { useState, useEffect, useMemo } from "react";
import useSWR from "swr";
import MainLayout from "../../components/ui/main-layout";
import DrawerSetting from "../../components/DrawerSetting";
import Player1 from "../../components/players";
import FilterDrawer from "../../components/FilterDrawer";
import Pagination from "../../components/Pagination2";
import useMutation from "swr/mutation";
import { getApi } from "../../components/lib/api";
import Player from "../../components/players";
import { getConfig } from "../../config";
import { AiOutlineFilter } from "react-icons/ai";
import { Resizable } from "re-resizable";
import { CiBoxList } from "react-icons/ci";
import useSWRMutation from "swr/mutation";
import _ from "lodash";
import Iran from "../../../public/Iran.json";
import FilterCamerasDrawer from "../../components/FilterCamerasDrawer";
import { IoRefresh } from "react-icons/io5";
import { PiBatteryEmptyLight } from "react-icons/pi";
import { BsCameraReels } from "react-icons/bs";
import { motion, AnimatePresence } from "framer-motion";

const postRequest = (url, { arg }) => {
  const api = getApi(); // getApi uses getConfig() safely

  return api.post(url, arg, {
    headers: {
      Authorization: "Bearer " + localStorage.getItem("tokencameratracker"),
    },
  });
};

const MotionStack = chakra(motion.div);

const Main = () => {
  const [firstFetching, setFirstFetching] = useState(false);
  const [firstPage, setFirstPage] = useState(false);
  const { isOpen, onClose, onOpen } = useDisclosure();
  const {
    isOpen: isOpenResult,
    onClose: onCloseResult,
    onOpen: onOpenResult,
  } = useDisclosure();

  const [changePage, setChangePage] = useState(false);

  const [streamCheck, setStreamCheck] = useState(0);
  const [streamList, setStreamList] = useState([]);
  const [mounted, setMounted] = useState(false);
  const [isStreaming, setStreaming] = useState(false);
  const [kind, setKind] = useState(false);
  const [getFilters, setGetFilters] = useState(false);

  const {
    isOpen: isOpenFilter,
    onClose: onCloseFilter,
    onOpen: onOpenFilter,
  } = useDisclosure();
  const {
    isOpen: isOpenModal,
    onClose: onCloseModal,
    onOpen: onOpenModal,
  } = useDisclosure();
  const toast = useToast();

  const [filters, setFilters] = useQueryParams({
    name: withDefault(StringParam, "") || "",
    phone_number: withDefault(StringParam, "") || "",
    id: withDefault(StringParam, "") || "",
    national_number: withDefault(StringParam, "") || "",
    city: withDefault(StringParam, "") || "",
    date: withDefault(StringParam, "") || "",
    option: withDefault(BooleanParam, 1),
    stream: withDefault(NumberParam, 0),
    stream_id: withDefault(StringParam, ""),
    menu: withDefault(BooleanParam, true),
    page: withDefault(NumberParam, 1),
    search: withDefault(StringParam, ""),
    camera_selected: withDefault(StringParam, ""),
    selected_camera: withDefault(StringParam, ""),
    number_camera: withDefault(NumberParam, 0),
    kind: withDefault(ArrayParam, [0, 1]),
    online: withDefault(ArrayParam, [0, 1]),
    is_streaming: withDefault(ArrayParam, [1, 0]),
    camera_type: withDefault(ArrayParam, ["sabet", "mardomi"]),
    leader_group_id: withDefault(StringParam, ""),
    status: withDefault(StringParam, ""),
    stream_selected: withDefault(StringParam, ""),
    is_good: withDefault(StringParam, ""),
    explains: withDefault(ArrayParam, [""]),
    province: withDefault(StringParam, ""),
    explain_id: withDefault(StringParam, ""),
  });

  const IranList = useMemo(() => _.groupBy(Iran, "province"), [Iran]);

  const {
    data: dataCameraStream,
    isLoading,
    mutate,
  } = useSWR(
    getFilters &&
      `/v2/stream/?status=true&search_param=${
        filters?.search || ""
      }&limit=3&page=${filters?.page}&kind=${filters?.kind}&is_streaming=${
        filters?.is_streaming
      }&leader_group_id=${filters?.leader_group_id}${
        filters?.status && `&status=${filters?.status}`
      }${filters?.online && `&online=${filters?.online}`}${
        filters?.is_good?.toString() == ""
          ? ""
          : `&is_good=${filters?.is_good?.toString()}`
      }${
        filters?.explains?.toString()
          ? `&explains=${_?.compact(filters?.explains)?.toString()}`
          : ""
      }&province=${filters?.province || ""}&city=${
        filters?.city || ""
      }&explain_id=${filters?.explain_id}`,
    null,
    {
      revalidateIfStale: false,
      revalidateOnFocus: false,
      refreshInterval: false,
      onSuccess: (data) => {
        if (!changePage && !firstFetching) {
          // setFilters({ camera_selected: data?.data?.[0]?.id });
        }
        setChangePage(true);
        // setFirstFetching(true);
      },
    }
  );

  const { data: dataExplain, isLoading: isLoadingExplain } =
    useSWR(`/v2/stream/explains`);

  const {
    data: dataCameraStream2,
    isLoading: isLoadingStream,
    mutate: mutateStream,
  } = useSWR(
    getFilters &&
      `/v2/stream/?status=true&search_param=${
        filters?.search || ""
      }&kind=${filters?.kind?.toString()}&is_streaming=${filters?.is_streaming?.toString()}&leader_group_id=${
        filters?.leader_group_id
      }${filters?.status && `&status=${filters?.status}`}${
        filters?.online &&
        `&online=${filters?.online}${
          filters?.is_good?.toString() == ""
            ? ""
            : `&is_good=${filters?.is_good?.toString()}`
        }`
      }&limit=700${
        filters?.explains?.toString()
          ? `&explains=${_?.compact(filters?.explains)?.toString()}`
          : ""
      }&province=${filters?.province || ""}&city=${
        filters?.city || ""
      }&explain_id=${filters?.explain_id}`,
    null,
    { refreshInterval: false, revalidateOnFocus: false }
  );

  const {
    data: dataGroup,
    isLoading: isLoadingGroup,
    mutate: mutateGroup,
  } = useSWR(
    `/v2/stream/camera_groups?group_type=${
      filters?.kind?.length > 1
        ? ""
        : filters?.kind == "1"
        ? "mardomi"
        : "sabet"
    }`
  );

  const { data: dataUpdate, mutate: mutateUpdate } = useSWR(
    "/v2/stream/update_hls",
    null,
    {
      refreshInterval: 0,
      refreshWhenHidden: false,
      revalidateOnMount: false,
      revalidateOnFocus: false,
      revalidateIfStale: false,
    }
  );

  const { trigger: triggerReset, isMutating: isMutatingReset } = useSWRMutation(
    `/v2/stream/reset_streams?stream_list_empty=false`,
    postRequest,
    {
      onSuccess: () => {
        toast({
          title: "موفق.",
          description: "عملیات با موفقیت انجام شد",
          status: "success",
          duration: 9000,
          isClosable: true,
        });
      },
    }
  );

  const { leader_group, name_1, city, province } = useMemo(
    () =>
      dataCameraStream?.data?.find?.(
        (item) => item?.id == filters?.camera_selected
      ) || [],
    [dataCameraStream?.data, filters?.camera_selected]
  );

  useEffect(() => {
    if (!isOpenModal) {
      setFilters({ stream_id: "" });
    }
  }, [isOpenModal]);

  const handleEntezamiPageChange = (e) => {
    setFilters({
      camera_selected: dataCameraStream2?.data?.[(e - 1) * 3]?.id,
    });
    setChangePage(true);
    setFilters({ page: e });
  };

  useEffect(() => {
    if (!dataCameraStream2?.data) return;

    const savedFilters = localStorage.getItem("camera_filters");

    if (
      dataCameraStream2?.data &&
      !firstFetching &&
      !filters?.camera_selected
    ) {
      setFirstFetching(true);
      setFirstPage(true);
      setFilters({ camera_selected: dataCameraStream2?.data?.[0]?.id });
    } else if (
      !firstFetching &&
      dataCameraStream2?.data?.find(
        (it) => it?.id == parseInt(filters?.camera_selected)
      )
    ) {
      setFirstFetching(true);
      setFirstPage(true);
      const item = dataCameraStream2?.data.findIndex(
        (cam) => cam.id === parseInt(filters?.camera_selected)
      );

      const { page, number_camera, ...rest } = JSON.parse(savedFilters);
      setFilters({ page: Math?.ceil((item + 1) / 3) });
    } else {
      setFirstPage(true);
      setFilters({ camera_selected: dataCameraStream2?.data?.[0]?.id });
    }
  }, [dataCameraStream2?.data]);

  useEffect(() => {
    if (firstPage) {
      setFilters({ page: Math.ceil(filters?.number_camera / 3) || 1 });
    }
  }, [filters?.number_camera]);

  useEffect(() => {
    if (filters?.search) {
      setFilters({
        selected_camera: dataCameraStream2?.data?.[0]?.id,
        page: 1,
      });
    }
  }, [filters?.search]);

  useEffect(() => {
    // setFilters({ selected_camera: dataCameraStream?.data?.[0]?.id })
  }, [filters]);

  const handleCLickRefresh = () => {
    mutateUpdate();
  };
  const handleClickResetStream = () => {
    triggerReset();
  };

  const location = useLocation();

  useEffect(() => {
    setMounted(false);
    setStreaming(false);
    setKind(false);
  }, [location.pathname]);

  useEffect(() => {
    const savedFilters = localStorage.getItem("camera_filters");
    if (savedFilters) {
      const { page, search, number_camera, ...rest } = JSON.parse(savedFilters);
      setFilters({ ...rest });
    }
    setGetFilters(true);
  }, []);

  useEffect(() => {
    if (filters) {
      localStorage.setItem("camera_filters", JSON.stringify(filters));
    }
  }, [filters]);

  useEffect(() => {
    if (firstFetching) {
      setFilters({ page: 1 });
    }
  }, [
    filters?.kind?.join(","),
    filters?.is_streaming?.join(","),
    filters?.online?.join(","),
  ]);

  return (
    <MainLayout>
      <Grid
        templateColumns="repeat(15, 1fr)"
        w={"100%"}
        h={"100vh"}
        alignItems={"start"}
        pl={"20px"}
        pt={"20px"}
        overflowY={"hidden"}
      >
        <VStack w={"100%"} as={GridItem} colSpan={15} alignItems={"end"}>
          <HStack
            backgroundColor={"#f1f5f9"}
            backgroundImage={"../../public/Group.png"}
            backgroundSize={"cover"}
            w={"100%"}
            height={"98vh"}
            overflowY={"hidden"}
            overflowX={"hidden"}
          >
            <FilterDrawer
              isOpen={isOpenFilter}
              onClose={onCloseFilter}
              title={"فیلم آنلاین"}
              size="sm"
              sidebar={
                <SubLayout
                  dataGroup={dataGroup}
                  mounted={mounted}
                  setMounted={setMounted}
                  setKind={setKind}
                  kind={kind}
                  setStreaming={setStreaming}
                  isStreaming={isStreaming}
                  proccess={true}
                  manageHls={true}
                  handleClickResetStream={handleClickResetStream}
                  handleCLickRefresh={handleCLickRefresh}
                  dataExplain={dataExplain}
                  iranList={IranList}
                />
              }
            />

            <VStack
              marginRight={
                filters?.menu && window.innerWidth > 900 ? "250px" : "50px"
              }
              transition={".5s"}
              pr={"20px"}
              sx={{ "::-webkit-scrollbar": { display: "none" } }}
              w={"100%"}
              gap={"0px"}
              justifyContent={"start"}
              mt={window.innerWidth > 1600 ? "0px" : "0px"}
              height={"100%"}
              overflow={"hidden"}
              alignItems={"stretch"}
            >
              <HStack justifyContent={"space-between"} w={"100%"}>
                <HStack gap={0}>
                  {province && (
                    <HStack gap={0}>
                      <Badge fontSize={"15px"} colorScheme="blue">
                        {province}
                      </Badge>
                      <Text>-</Text>
                    </HStack>
                  )}
                  {city && (
                    <HStack gap={0}>
                      <Badge fontSize={"15px"} colorScheme="blue">
                        {city}
                      </Badge>
                      <Text>-</Text>
                    </HStack>
                  )}
                  {leader_group?.label && (
                    <HStack gap={0}>
                      <Badge fontSize={"15px"} colorScheme="blue">
                        {leader_group?.label}
                      </Badge>
                      <Text>-</Text>
                    </HStack>
                  )}
                  {name_1 && (
                    <HStack gap={0}>
                      <Badge fontSize={"15px"} colorScheme="blue">
                        {name_1}
                      </Badge>
                    </HStack>
                  )}
                </HStack>
                <HStack>
                  {dataCameraStream2?.total && (
                    <HStack>
                      <Text fontWeight={"bold"} fontSize={"15px"}>
                        تعداد دوربین انتخاب شده:
                      </Text>
                      <Text fontWeight={"bold"}>
                        {filters?.camera_selected ? "1" : "0"}
                      </Text>
                      <Text>-</Text>
                      <Text fontWeight={"bold"} fontSize={"15px"}>
                        تعداد کل دوربین ها:
                      </Text>
                      <Text fontWeight={"bold"}>
                        {dataCameraStream2?.total || ""}
                      </Text>
                    </HStack>
                  )}
                  <Tooltip label="رفرش لیست دوربین ها">
                    <IconButton
                      icon={<IoRefresh />}
                      backgroundColor={"#0F172A"}
                      onClick={(e) => {
                        setFirstFetching(true);
                        mutateStream();
                        mutate();
                      }}
                      color={"white"}
                    />
                  </Tooltip>
                  <Tooltip label="پاسخ فیلتر">
                    <IconButton
                      icon={<CiBoxList fontSize={"20px"} />}
                      onClick={onOpenResult}
                      backgroundColor={"#0F172A"}
                      color={"white"}
                    />
                  </Tooltip>
                  <Tooltip label="فیلتر">
                    <IconButton
                      icon={<AiOutlineFilter fontSize={"20px"} />}
                      onClick={onOpenFilter}
                      backgroundColor={"#0F172A"}
                      color={"white"}
                    />
                  </Tooltip>
                </HStack>
              </HStack>
              {/* <Headerpages filterButton={onOpenFilter} title={'فیلم آنلاین'} /> */}
              <Box
                w={"100%"}
                flex={"1"}
                overflowY={"auto"}
                overflowX={"hidden"}
              >
                <Tabs w={"100%"} variant="soft-rounded" colorScheme="blue">
                  <TabList></TabList>

                  <TabPanels>
                    <TabPanel p={0}>
                      {
                        <VStack
                          w={"100%"}
                          justifyContent={"start"}
                          height={"80%"}
                        >
                          {/* <CameraCard type={'entezami'} item={dataCameraStream?.data?.[0]?.hls_url} mutate={mutate} /> */}
                          <HStack w={"100%"} justifyContent={"center"}>
                            {dataCameraStream?.data?.length > 0 ? (
                              <Resizable
                                defaultSize={{
                                  width:
                                    window.innerWidth > 1600 ? "700px" : "70%",
                                }}
                                minWidth={320}
                                style={{
                                  borderBottom: "3px double #CBD5E0",
                                }}
                                enable={{
                                  top: true,
                                  right: true,
                                  bottom: true,
                                  left: true,
                                  topRight: true,
                                  bottomRight: true,
                                  bottomLeft: true,
                                  topLeft: true,
                                }}
                              >
                                <AnimatePresence>
                                  <MotionStack
                                    initial={{ opacity: 0, y: 120 }} // 👈 initial animation
                                    animate={{ opacity: 1, y: 0.9 }} // 👈 enter animation
                                    exit={{ opacity: 0, y: -100 }} // 👈 exit animation
                                    transition={{ duration: 0.5 }}
                                  >
                                    <Box
                                      overflow="hidden"
                                      bg="white"
                                      borderWidth="1px"
                                      borderColor="gray.200"
                                      borderRadius="15px"
                                      boxShadow="sm"
                                      w={"100%"}
                                    >
                                      <Player
                                        src={
                                          dataCameraStream2?.data?.find?.(
                                            (item) =>
                                              item?.id ==
                                              filters?.camera_selected
                                          )?.hls_url
                                        }
                                        width="100%"
                                        main={true}
                                      />
                                    </Box>
                                  </MotionStack>
                                </AnimatePresence>
                              </Resizable>
                            ) : (
                              !isLoading && (
                                <Center as={VStack}>
                                  <BsCameraReels fontSize={"25px"} />
                                  <Text fontWeight={"bold"} fontSize={"25px"}>
                                    دوربینی یافت نشد!
                                  </Text>
                                </Center>
                              )
                            )}
                          </HStack>
                          {isLoading ? (
                            <Spinner />
                          ) : (
                            <AnimatePresence>
                              <Grid
                                templateColumns={[
                                  "1fr",
                                  "repeat(2, 1fr)",
                                  "repeat(3, 1fr)",
                                ]}
                                gap={2}
                                px={2}
                                w="100%"
                              >
                                {dataCameraStream?.data?.map((item) => (
                                  <MotionStack
                                    key={item.id}
                                    initial={{ opacity: 0, y: 120 }} // 👈 initial animation
                                    animate={{ opacity: 1, y: 0.9 }} // 👈 enter animation
                                    exit={{ opacity: 0, y: -100 }} // 👈 exit animation
                                    transition={{ duration: 0.5 }}
                                  >
                                    <CameraCard
                                      type="entezami"
                                      item={item}
                                      mutate={mutate}
                                      setFilters={setFilters}
                                      filters={filters}
                                    />
                                  </MotionStack>
                                ))}
                              </Grid>
                            </AnimatePresence>
                          )}
                        </VStack>
                      }
                    </TabPanel>
                    {/* <TabPanel>

                    <HStack w={'100%'} justifyContent={'space-between'}>
                    
                    </HStack>
              
                  </TabPanel> */}
                  </TabPanels>
                </Tabs>
              </Box>

              <HStack
                w={"100%"}
                alignItems={"center"}
                justifyContent={"center"}
                mt={"10px"}
              >
                <Pagination
                  currentPage={filters?.page}
                  totalPages={Math.ceil(dataCameraStream?.total / 3)}
                  onPageChange={handleEntezamiPageChange}
                  totalCount={dataCameraStream?.total}
                />
              </HStack>
            </VStack>
          </HStack>
        </VStack>
      </Grid>
      <DrawerSetting
        onOpen={onOpen}
        onClose={onClose}
        isOpen={isOpen}
        setFilters={setFilters}
        filters={filters}
        handleClickResetStream={handleClickResetStream}
        handleCLickRefresh={handleCLickRefresh}
      />

      <FilterCamerasDrawer
        isOpen={isOpenResult}
        onClose={onCloseResult}
        filters={filters}
        setFilters={setFilters}
        dataCameraStream={dataCameraStream2}
        isLoading={isLoadingStream}
      />

      <Modal isOpen={isOpenModal} onClose={onCloseModal}>
        <ModalOverlay />
        <ModalContent>
          <ModalBody p={0}>
            <Player1
              src={`${getConfig()?.HLS_BASE_URL}${filters?.stream_id}.m3u8`}
            />
          </ModalBody>
        </ModalContent>
      </Modal>
    </MainLayout>
  );
};

export default Main;
