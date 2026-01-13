import {
  GridItem,
  HStack,
  IconButton,
  SimpleGrid,
  Skeleton,
  Tab,
  TabList,
  Tabs,
  Tooltip,
  VStack,
  useDisclosure,
} from "@chakra-ui/react";
import { useEffect, useMemo, useState } from "react";
import Pagination from "../../components/Pagination2";
import SubFrame from "../../components/ui/sub-frame";
import FaceCard from "../../components/card/face-card";
import {
  ArrayParam,
  BooleanParam,
  NumberParam,
  StringParam,
  useQueryParams,
  withDefault,
} from "use-query-params";
import useSWR from "swr";
import MainLayout from "../../components/ui/main-layout";
import FilterDrawer from "../../components/FilterDrawer";
import Headerpages from "../../components/Headerpages";
import _ from "lodash";
import { CiBoxList } from "react-icons/ci";
import { AiOutlineFilter } from "react-icons/ai";
import FilterCamerasDrawer from "../../components/FilterCamerasDrawer";
import Iran from "../../../public/Iran.json";

const All = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [params, setParams] = useState("");

  const {
    isOpen: isOpenResult,
    onOpen: onOpenResult,
    onClose: onCloseResult,
  } = useDisclosure();

  const [filters, setFilters] = useQueryParams({
    page: withDefault(NumberParam, 1),
    agent_phone_number: withDefault(StringParam, ""),
    name: withDefault(StringParam, ""),
    size: withDefault(NumberParam, 10),
    detect: withDefault(BooleanParam, false),
    option: withDefault(BooleanParam, 1),
    has_identity: withDefault(BooleanParam, false),
    menu: withDefault(BooleanParam, true),
    findface: withDefault(BooleanParam, true),
    polygon: withDefault(ArrayParam, []),
    video_id: withDefault(StringParam, ""),
    tab: withDefault(NumberParam, 0),
    nudities: withDefault(ArrayParam, []),
    gender: withDefault(ArrayParam, []),
    hijab: withDefault(ArrayParam, []),
    classifier: withDefault(ArrayParam, []),
    label_review_model_name: withDefault(StringParam, ""),
    description: withDefault(ArrayParam, []),
    editor_id: withDefault(StringParam, "0"),
    edited_type: withDefault(StringParam, "all"),
    send_sms: withDefault(StringParam, "all"),
    kind: withDefault(StringParam, "online"),
    status: withDefault(StringParam, ""),
    camera_selected: withDefault(StringParam, ""),
    data_type: withDefault(StringParam, "online"),
    online: withDefault(ArrayParam, [1, 0]),
    search: withDefault(StringParam, ""),
    search2: withDefault(StringParam, ""),
    is_streaming: withDefault(ArrayParam, [1]),
    camera_kind: withDefault(ArrayParam, [1, 0]),
    city: withDefault(StringParam, ""),
    province: withDefault(StringParam, ""),
    is_good: withDefault(StringParam, ""),
    explain_id: withDefault(StringParam, ""),
    stream_kind: withDefault(ArrayParam, [0, 1, 2, 3]),
    leader_group_id: withDefault(StringParam, ""),
  });

  const IranList = useMemo(() => _.groupBy(Iran, "province"), [Iran]);

  const {
    data: allFrame,
    isLoading: isLoadingFrame,
    mutate: mutateFilterProcess,
  } = useSWR(
    `/v2/analyze/filter_process?video_id=&${new URLSearchParams(params)}${
      filters?.is_good?.toString() == ""
        ? ""
        : `&is_good=${filters?.is_good?.toString()}`
    }`
  );

  const { data: dataCameraStream, isLoading: isLoadingCameraStream } = useSWR(
    `/v2/stream/?is_streaming=${filters?.is_streaming?.toString()}&kind=${filters?.stream_kind?.toString()}${
      filters?.status && `&status=${filters?.status}`
    }${
      filters?.online && `&online=${filters?.online}`
    }&limit=700&search_param=${filters?.search || ""}`,
    null,
    { refreshInterval: false, revalidateOnFocus: false }
  );

  const { data: UsersList } = useSWR(`/v2/analyze/editor`);

  const ids = useMemo(() => allFrame?.data?.map((it) => it?.id), [allFrame]);

  const { data: smsStatus, mutate: mutateSms } = useSWR(
    `/v2/analyze/sms_status?ids=${ids}`
  );

  const { data: dataExplain } = useSWR(`/v2/stream/explains`);

  const { data: dataGroup } = useSWR(
    `/v2/stream/camera_groups?group_type=${
      filters?.kind?.length > 1
        ? ""
        : filters?.kind == "1"
        ? "mardomi"
        : "sabet"
    }`
  );

  const handlePageChange = (pageNumber) => {
    setFilters({ page: pageNumber });
  };

  useEffect(() => {
    const next = {
      page: filters?.page,
      agent_phone_number: filters?.agent_phone_number,
      name: filters?.name,
      size: filters?.size,
      detect: !filters?.detect,
      has_identity: filters?.has_identity,
      kind: filters?.kind,
      polygon: filters?.polygon?.toString(),
      search: filters?.camera_selected || filters?.search2,
      is_unique: !filters?.tab,
      nudities: filters?.nudities?.toString(),
      gender: filters?.gender?.toString(),
      hijab: filters?.hijab?.toString(),
      classifier: filters?.classifier?.toString(),
      editor_id: filters?.editor_id?.toString(),
      edited_type: filters?.edited_type?.toString(),
      province: filters?.province?.toString(),
      city: filters?.city?.toString(),
      label_review_model_name: filters?.label_review_model_name,
      description:
        filters?.data_type == "dataset" ? filters?.data_type?.toString() : "",
      send_sms: filters?.send_sms?.toString(),
      explain_id: filters?.explain_id?.toString(),
      stream_kind: filters?.stream_kind?.toString(),
      leader_group_id: filters?.leader_group_id,
    };

    if (!_.isEqual(next, params)) {
      setParams(next);
    }
  }, [filters]);

  useEffect(() => {
    if (filters?.data_type === "dataset") setFilters({ tab: 1 });
    else setFilters({ tab: 0 });
  }, [filters?.data_type]);

  return (
    <MainLayout>
      <HStack className="taggedBg" backgroundColor={"#f1f5f9"}>
        <FilterDrawer
          size="xl"
          isOpen={isOpen}
          onClose={onClose}
          title={"تصویر برچسب خورده"}
          sidebar={
            <SubFrame
              multiSubNav
              frameFilters={filters}
              UsersList={UsersList}
              setFrameFilters={setFilters}
              iranList={IranList}
              dataExplain={dataExplain}
              dataGroup={dataGroup}
            />
          }
        />

        <VStack
          marginRight={
            filters?.menu && window.innerWidth > 900 ? "250px" : "50px"
          }
          transition={".5s"}
          minH={"100vh"}
          maxH={"100vh"}
          paddingY={"20px"}
          px={"20px"}
          w={"100%"}
          gap={"20px"}
          overflow={"hidden"}
          align="stretch"
        >
          <VStack
            w="100%"
            h="calc(100vh - 25px)"
            alignItems="stretch"
            spacing={4}
          >
            <VStack w={"100%"} alignItems={"start"} flex={1} overflowY={"auto"}>
              <HStack w={"100%"}>
                <Headerpages
                  filterButton={onOpen}
                  title={"تصویر برچسب خورده"}
                  charge={true}
                  filter={false}
                />
                <Tooltip label="پاسخ فیلتر">
                  <IconButton
                    icon={<CiBoxList fontSize={"20px"} />}
                    onClick={onOpenResult}
                    backgroundColor={"#0F172A"}
                    color={"white"}
                    mb={"10px"}
                  />
                </Tooltip>
                <Tooltip label="فیلتر و جستجو">
                  <IconButton
                    icon={<AiOutlineFilter fontSize="20px" />}
                    variant="solid"
                    backgroundColor={"#0F172A"}
                    color="white"
                    onClick={onOpen}
                    _hover={{ bg: "blue.700" }}
                    mb={"10px"}
                  />
                </Tooltip>
              </HStack>
              <Tabs
                variant="soft-rounded"
                colorScheme="blue"
                onChange={(e) => setFilters({ tab: e })}
              >
                <TabList>
                  {filters?.data_type !== "dataset" && <Tab>منحصر به فرد</Tab>}
                  <Tab>همه</Tab>
                </TabList>
              </Tabs>
              {isLoadingFrame ? (
                <SimpleGrid
                  columns={[2, 2, 4]}
                  spacing={4}
                  w={"100%"}
                  h={"600px"}
                  paddingY={"20px"}
                  px={"20px"}
                >
                  {Array(6)
                    .fill()
                    .map((item, idx) => (
                      <GridItem key={`skeleton-${idx}`}>
                        <HStack w={"100%"} h={"100%"} alignItems={"start"}>
                          <Skeleton
                            height="100%"
                            w={"100%"}
                            borderRadius={"10px"}
                          />
                          <Skeleton
                            height="50%"
                            w={"50%"}
                            borderRadius={"10px"}
                          />
                        </HStack>
                      </GridItem>
                    ))}
                </SimpleGrid>
              ) : (
                <SimpleGrid
                  columns={filters?.findface ? [2, 2, 1] : [1, 2, 2, 3, 4]}
                  spacing={"30px"}
                  w={"100%"}
                  mb={"10px"}
                >
                  {allFrame?.data?.map((item) => (
                    <FaceCard
                      key={item?.id}
                      item={item}
                      mutate={mutateFilterProcess}
                      sms={Object.keys(smsStatus || [])?.includes(item?.id)}
                      smsList={Object?.values(smsStatus?.[item?.id] || [])}
                      smsMutate={mutateSms}
                      labeling={true}
                      smsConfirm={false}
                    />
                  ))}
                </SimpleGrid>
              )}
            </VStack>
            <Pagination
              currentPage={filters?.page}
              totalPages={Math.ceil(allFrame?.total_counts / 10)}
              onPageChange={handlePageChange}
              totalCount={allFrame?.total_counts}
            />
          </VStack>
        </VStack>
      </HStack>

      <FilterCamerasDrawer
        isOpen={isOpenResult}
        onClose={onCloseResult}
        filters={filters}
        setFilters={setFilters}
        dataCameraStream={dataCameraStream}
        isLoading={isLoadingCameraStream}
      />
    </MainLayout>
  );
};

export default All;
