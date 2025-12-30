import {
  GridItem,
  HStack,
  IconButton,
  SimpleGrid,
  Skeleton,
  Stack,
  Tooltip,
  VStack,
  useDisclosure,
} from "@chakra-ui/react";
import React, { useEffect, useMemo, useState } from "react";
import CameraCard from "../../components/card/camera-card";
import Pagination from "../../components/Pagination2";
import SubLayout from "../../components/ui/sub-layout";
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
import { CiBoxList } from "react-icons/ci";
import { AiOutlineFilter } from "react-icons/ai";
import { IoSearch } from "react-icons/io5";
import { MdOutlineVideoCameraFront } from "react-icons/md";
import _ from "lodash";
import Iran from "../../../public/Iran.json";
import FilterCamerasDrawer from "../../components/FilterCamerasDrawer";

const Tagged = () => {
  const {
    isOpen: isOpenResult,
    onOpen: onOpenResult,
    onClose: onCloseResult,
  } = useDisclosure();

  const { isOpen, onOpen, onClose } = useDisclosure();

  const { data: dataExplain, isLoading: isLoadingExplain } =
  useSWR(`/v2/stream/explains`);

  const [filters, setFilters] = useQueryParams({
    size: withDefault(NumberParam, 6),
    name: withDefault(StringParam, ""),
    phone_number: withDefault(StringParam, ""),
    id: withDefault(StringParam, ""),
    date: withDefault(StringParam, ""),
    page: withDefault(NumberParam, 1),
    option: withDefault(BooleanParam, 1),
    menu: withDefault(BooleanParam, true),
    force_analyze: withDefault(BooleanParam, false),
    sort_field: withDefault(StringParam, ""),
    is_good: withDefault(StringParam, ""),
    online: withDefault(ArrayParam, [1, 0]),
    search: withDefault(StringParam, ""),
    kind: withDefault(ArrayParam, [0, 1]),
    status: withDefault(StringParam, ""),
    search2: withDefault(StringParam, ""),
    camera_selected: withDefault(StringParam, ""),
    province: withDefault(StringParam, ""),
    city: withDefault(StringParam, ""),
    is_streaming: withDefault(ArrayParam, [1, 0]),
    leader_group_id: withDefault(StringParam, ""),
    explain_id: withDefault(StringParam , '')
  });
  const [mounted, setMounted] = useState(false);
  const [isStreaming, setStreaming] = useState(false);
  const [params, setParams] = useState("");
  const [kind, setKind] = useState(false);
  const [windowSize, setWindowSize] = useState("");

  const IranList = useMemo(() => _.groupBy(Iran, "province"), [Iran]);

  useEffect(() => {
    const next = {
      page: filters?.page,
      online: filters?.online?.toString(),
      kind: filters?.kind?.toString(),
      leader_group_id: filters?.leader_group_id,
      search:
        filters?.camera_selected?.toString() || filters?.search2?.toString(),
    };

    if (!_.isEqual(next, params)) {
      setParams(next);
    }
  }, [filters]);

  useEffect(() => {
    setWindowSize(window.innerWidth);
  }, []);

  const { data: dataArchive1, isLoading: isLoadingArchive } = useSWR(
    `/v2/stream/archive_medias?${new URLSearchParams(params)}${
      filters?.is_good?.toString() == ""
        ? ""
        : `&is_good=${filters?.is_good?.toString()}`
    }&limit=6&province=${filters?.province || ""}&city=${filters?.city || ""}${filters?.explain_id == '' ? '': `&explain_id=${filters?.explain_id?.toString()}`}`
  );

  const { data: dataCameraStream, isLoading: isLoadingCameraStream } = useSWR(
    `/v2/stream/?is_streaming=${filters?.is_streaming?.toString()}&kind=${filters?.kind?.toString()}${
      filters?.status && `&status=${filters?.status}`
    }${
      filters?.online && `&online=${filters?.online}`
    }&limit=700&search_param=${filters?.search || ""}`,
    null,
    { refreshInterval: false, revalidateOnFocus: false }
  );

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

  return (
    <MainLayout>
      <HStack
        className="taggedBg"
        backgroundColor={"#f1f5f9"}
        backgroundImage={"../../public/Group.png"}
      >
        {/* <SubLayout /> */}
        <FilterDrawer
          isOpen={isOpen}
          onClose={onClose}
          title={"فیلم آفلاین برچسب خورده"}
          size="sm"
          sidebar={
            <SubLayout
              mounted={mounted}
              setMounted={setMounted}
              setStreaming={setStreaming}
              isStreaming={isStreaming}
              setKind={setKind}
              kind={kind}
              iranList={IranList}
              dataGroup={dataGroup}
              dataExplain={dataExplain}
            />
          }
        />

        <VStack
          marginRight={
            filters?.menu && window.innerWidth > 900 ? "250px" : "50px"
          }
          transition={".5s"}
          paddingY={"20px"}
          px={"20px"}
          sx={{ "::-webkit-scrollbar": { display: "none" } }}
          w={"100%"}
          gap={"20px"}
          overflow={"hidden"}
          justifyContent={"space-between"}
          h={"100vh"}
          alignItems={"stretch"}
        >
          <VStack
            w="100%"
            h="calc(100vh - 25px)"
            alignItems="stretch"
            spacing={4}
          >
            <VStack
              w={"100%"}
              flex={1}
              alignItems={"stretch"}
              spacing={4}
              overflowY={"auto"}
              overflowX={"hidden"}
            >
              <HStack>
                <Headerpages
                  filterButton={onOpen}
                  title={"فیلم آفلاین برچسب خورده"}
                />
                <Tooltip label="پاسخ فیلتر">
                  <IconButton
                    icon={<CiBoxList fontSize={"20px"} />}
                    onClick={() => onOpenResult()}
                    backgroundColor={"#0F172A"}
                    color={"white"}
                    mb={"10px"}
                  />
                </Tooltip>
                <Tooltip label="فیلتر و جستجو">
                  <IconButton
                    mb={"10px"}
                    icon={<AiOutlineFilter fontSize="20px" />}
                    variant="solid"
                    backgroundColor={"#0F172A"}
                    color="white"
                    onClick={onOpen}
                    _hover={{ bg: "blue.700" }}
                  />
                </Tooltip>
              </HStack>
              {isLoadingArchive ? (
                <SimpleGrid
                  columns={[2, 2, 4]}
                  spacing={4}
                  w={"100%"}
                  h={"auto"}
                  paddingY={"20px"}
                  px={"20px"}
                >
                  {Array(6)
                    .fill()
                    .map((item, index) => (
                      <GridItem key={index}>
                        <Skeleton
                          height="150px"
                          w={"100%"}
                          borderRadius={"50px"}
                        />
                        <Skeleton
                          my={2}
                          height="10px"
                          w={"100%"}
                          borderRadius={"50px"}
                        />
                        <Skeleton
                          my={2}
                          height="10px"
                          w={"100%"}
                          borderRadius={"50px"}
                        />
                        <Skeleton
                          my={2}
                          height="10px"
                          w={"100%"}
                          borderRadius={"50px"}
                        />
                        <Stack w={"100%"} alignItems={"center"}>
                          <Skeleton
                            my={2}
                            height="30px"
                            w={"60%"}
                            borderRadius={"50px"}
                          />
                        </Stack>
                      </GridItem>
                    ))}
                </SimpleGrid>
              ) : (
                <SimpleGrid
                  columns={{
                    base: 1,
                    md: 1,
                    lg: 2,
                    xl:
                      windowSize > 1700
                        ? 4
                        : windowSize > 900
                        ? 3
                        : windowSize > 700
                        ? 2
                        : 1,
                  }}
                  spacing={4}
                  w={"100%"}
                >
                  {dataArchive1?.data?.map((item, index) => (
                    <CameraCard
                      type={"tagged"}
                      item={item}
                      key={index + 6 * (filters?.page - 1)}
                    />
                  ))}
                </SimpleGrid>
              )}
            </VStack>
            <Pagination
              currentPage={filters?.page}
              totalPages={Math.ceil(dataArchive1?.total_counts / 6)}
              onPageChange={handlePageChange}
              totalCount={dataArchive1?.total_counts}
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

export default Tagged;
