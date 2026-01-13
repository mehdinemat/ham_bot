import {
  Button,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  HStack,
  IconButton,
  SimpleGrid,
  Stack,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  VStack,
  useDisclosure,
} from "@chakra-ui/react";
import React, { useEffect, useRef, useState } from "react";
import BasicMapOffline from "../../components/map/BasicMapOffline";
import BasicMap from "../../components/map/BasicMap";
import SubMap from "../../components/ui/sub-map";
import MainLayout from "../../components/ui/main-layout";
import useQueryParams1 from "../../components/hooks/useQueryParams";
import useRasadCameraLocations from "../../components/hooks/useRasadCameraLocations";
import useLocationHistory from "../../components/hooks/useLocationHistory";
import { Marker, Popup, Polyline } from "react-leaflet";
import useCameraLocations, {
  CAMERA_STATUS,
  CITY,
  PROVINCE,
} from "../../components/hooks/useCameraLocations";
import {
  markerGrayCircle,
  markerGreenCircle,
} from "../../components/map/icons";
import DatePicker from "react-multi-date-picker";
import FilterDrawer from "../../components/FilterDrawer";
import Headerpages from "../../components/Headerpages";
import {
  ArrayParam,
  BooleanParam,
  NumberParam,
  StringParam,
  useQueryParams,
  withDefault,
} from "use-query-params";
import useSWR from "swr";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { getConfig } from "../../config";

const Camera = () => {
  const {
    isOpen: isOpenFilter,
    onClose: onCloseFilter,
    onOpen: onOpenFilter,
  } = useDisclosure();
  const {
    isOpen: isOpenTable,
    onOpen: onOpenTable,
    onClose: onCloseTable,
  } = useDisclosure();
  const { data, isLoading } = useSWR(
    `/v2/stream/camera_number_manager?kind=all`
  );
  const { data: dataOnline, isLoading: isLoadingOnline } = useSWR(
    `/v2/stream/camera_number_manager?kind=online`
  );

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
    province: withDefault(StringParam, ""),
    online: withDefault(StringParam, "all"),
    kind: withDefault(ArrayParam, [0, 1]),
  });

  const queryParams = useQueryParams1();
  const { cameraLocations } = useRasadCameraLocations({ filters, setFilters });
  const { locationHistory, getLocationHistoryOf } = useLocationHistory();

  const [start_date, set_start_date] = useState();
  const [end_date, set_end_date] = useState();

  const handleChangeDate = (e, text) => {
    let date = e.format();
    if (text == "start") {
      set_start_date(date);
    } else {
      set_end_date(date);
    }
  };

  const handle_markerClick = (user_id) => {
    if (start_date == null || end_date == null) return;
    const start = new Date(start_date).getTime() / 1000;
    const end = new Date(end_date).getTime() / 1000;
    getLocationHistoryOf(user_id, start, end);
  };

  if (queryParams == null) return <div></div>;

  return (
    <MainLayout>
      <HStack
        backgroundColor={"#f1f5f9"}
        backgroundImage={"../../public/Group.png"}
        backgroundSize={"cover"}
      >
        <FilterDrawer
          isOpen={isOpenFilter}
          onClose={onCloseFilter}
          title={"گزارشات دوربین"}
          sidebar={<SubMap />}
          size="sm"
        />
        <VStack
          marginRight={
            filters?.menu && window.innerWidth > 900 ? "250px" : "50px"
          }
          transition={".5s"}
          sx={{ "::-webkit-scrollbar": { display: "none" } }}
          w={"100%"}
          overflow={"auto"}
          justifyContent={"space-between"}
          h={"100vh"}
          position={"relative"}
        >
          <Stack
            w={"100%"}
            pt={"20px"}
            position={"absolute"}
            zIndex={999}
            top={0}
            left={0}
          >
            <Headerpages
              filterButton={onOpenFilter}
              title={"گزارشات دوربین"}
              table={true}
              openTable={onOpenTable}
            />
          </Stack>
          <HStack h={"100vh"} w={"100%"} position={"relative"}>
            {!getConfig()?.MAP_LINK ? (
              <BasicMap
                center={
                  CITY[filters?.township]?.center ||
                  PROVINCE[filters?.city]?.center
                }
                zoom={
                  CITY[filters?.township]?.zoom || PROVINCE[filters?.city]?.zoom
                }
              >
                {Object.entries(cameraLocations).map((entry) => {
                  const id = entry[0];
                  const obj = entry[1];
                  if (obj?.type == "online") {
                  }
                  if (!obj?.coordinates) return;
                  const [lat, lon] = obj?.coordinates;

                  if (filters?.online != null) {
                    if (filters?.online == "ofline" && obj?.type == "online")
                      return;
                    if (filters?.online == "online" && obj?.type != "online")
                      return;
                  }
                  return (
                    <Marker
                      zIndexOffset={obj?.type === "online" ? 1000 : 800}
                      key={id}
                      icon={
                        obj?.type == "online"
                          ? markerGreenCircle
                          : markerGrayCircle
                      }
                      position={[lat, lon]}
                    >
                      <Popup closeOnClick={false}>
                        <VStack
                          alignItems={"start"}
                          gap={0}
                          fontFamily={"IranSansXF"}
                        >
                          <Text
                            sx={{ margin: "10px 0 !important" }}
                          >{`شناسه : ${id}`}</Text>
                          <Text
                            sx={{ margin: "10px 0 !important" }}
                          >{`نام دوربین : ${obj?.name}`}</Text>
                          <Text
                            sx={{ margin: "10px 0 !important" }}
                          >{`وضعیت : ${
                            obj?.status ? "فعال" : "غیرفعال"
                          }`}</Text>
                          <Text
                            sx={{ margin: "10px 0 !important" }}
                          >{`وضعیت برخط بودن : ${
                            obj?.is_streaming ? "آنلاین" : "آفلاین"
                          }`}</Text>
                          <Text sx={{ margin: "10px 0 !important" }}>{`نوع : ${
                            obj?.kind == 0 ? "ثابت" : "مردمی"
                          }`}</Text>
                          <Text
                            sx={{ margin: "10px 0 !important" }}
                          >{`استان : ${obj?.province || ""}`}</Text>
                          <Text sx={{ margin: "10px 0 !important" }}>{`شهر : ${
                            obj?.city || ""
                          }`}</Text>

                          <Flex gap={1} alignItems={"center"}>
                            <Text>از تاریخ</Text>
                            <DatePicker
                              id="start_date"
                              style={{ width: "120px" }}
                              onChange={(e) => handleChangeDate(e, "start")}
                              calendarPosition="bottom-right"
                            />
                          </Flex>

                          <Flex gap={1} alignItems={"center"}>
                            <Text>تا تاریخ</Text>
                            <DatePicker
                              id="end_date"
                              style={{ width: "120px" }}
                              onChange={(e) => handleChangeDate(e, "end")}
                              calendarPosition="bottom-right"
                            />
                          </Flex>
                          <Button
                            onClick={() => handle_markerClick(obj.user_id)}
                            bg={"blue.600"}
                            _active={{ backgroundColor: "blue.300" }}
                            p={2}
                            my={2}
                            rounded={"md"}
                            color={"white"}
                            size={"xs"}
                          >
                            نمایش تاریخچه
                          </Button>
                        </VStack>
                      </Popup>
                    </Marker>
                  );
                })}
                {locationHistory?.length > 0 && (
                  <>
                    <Polyline
                      positions={locationHistory || []}
                      weight={3}
                      color={"#4a9eff"}
                    />
                    <SnakeOverlay
                      positions={locationHistory || []}
                      weight={7}
                    />
                  </>
                )}
              </BasicMap>
            ) : (
              <BasicMapOffline
                center={
                  CITY[filters?.township]?.center ||
                  PROVINCE[filters?.city]?.center
                }
                zoom={
                  CITY[filters?.township]?.zoom || PROVINCE[filters?.city]?.zoom
                }
                markers={Object.entries(cameraLocations).map(([id, obj]) => ({
                  id,
                  lat: obj.coordinates?.[0],
                  lon: obj.coordinates?.[1],
                  type: obj.type,
                  data: obj,
                }))}
              >
                {/* {Object.entries(cameraLocations).map((entry) => {
                const id = entry[0];
                const obj = entry[1];
                if (obj?.type == "online") {
                }
                if (!obj?.coordinates) return;
                const [lat, lon] = obj?.coordinates;

                if (filters?.online != null) {
                  if (filters?.online == "ofline" && obj?.type == "online")
                    return;
                  if (filters?.online == "online" && obj?.type != "online")
                    return;
                }
                return (
                  <Marker
                    zIndexOffset={obj?.type === "online" ? 1000 : 800}
                    key={id}
                    icon={
                      obj?.type == "online"
                        ? markerGreenCircle
                        : markerGrayCircle
                    }
                    position={[lat, lon]}
                  >
                    <Popup closeOnClick={false}>
                      <VStack
                        alignItems={"start"}
                        gap={0}
                        fontFamily={"IranSansXF"}
                      >
                        <Text
                          sx={{ margin: "10px 0 !important" }}
                        >{`شناسه : ${id}`}</Text>
                        <Text
                          sx={{ margin: "10px 0 !important" }}
                        >{`نام دوربین : ${obj?.name}`}</Text>
                        <Text sx={{ margin: "10px 0 !important" }}>{`وضعیت : ${
                          obj?.status ? "فعال" : "غیرفعال"
                        }`}</Text>
                        <Text
                          sx={{ margin: "10px 0 !important" }}
                        >{`وضعیت برخط بودن : ${
                          obj?.is_streaming ? "آنلاین" : "آفلاین"
                        }`}</Text>
                        <Text sx={{ margin: "10px 0 !important" }}>{`نوع : ${
                          obj?.kind == 0 ? "ثابت" : "مردمی"
                        }`}</Text>
                        <Text sx={{ margin: "10px 0 !important" }}>{`استان : ${
                          obj?.province || ""
                        }`}</Text>
                        <Text sx={{ margin: "10px 0 !important" }}>{`شهر : ${
                          obj?.city || ""
                        }`}</Text>

                        <Flex gap={1} alignItems={"center"}>
                          <Text>از تاریخ</Text>
                          <DatePicker
                            id="start_date"
                            style={{ width: "120px" }}
                            onChange={(e) => handleChangeDate(e, "start")}
                            calendarPosition="bottom-right"
                            format="YYYY/MM/DD"
                            calendar={persian}
                            locale={persian_fa}
                          />
                        </Flex>

                        <Flex gap={1} alignItems={"center"}>
                          <Text>تا تاریخ</Text>
                          <DatePicker
                            id="end_date"
                            style={{ width: "120px" }}
                            onChange={(e) => handleChangeDate(e, "end")}
                            calendarPosition="bottom-right"
                            format="YYYY/MM/DD"
                            calendar={persian}
                            locale={persian_fa}
                          />
                        </Flex>
                        <Button
                          onClick={() => handle_markerClick(obj.user_id)}
                          bg={"blue.600"}
                          _active={{ backgroundColor: "blue.300" }}
                          p={2}
                          my={2}
                          rounded={"md"}
                          color={"white"}
                          size={"xs"}
                        >
                          نمایش تاریخچه
                        </Button>
                      </VStack>
                    </Popup>
                  </Marker>
                );
              })}
              {locationHistory?.length > 0 && (
                <>
                  <Polyline
                    positions={locationHistory || []}
                    weight={3}
                    color={"#4a9eff"}
                  />
                  <SnakeOverlay positions={locationHistory || []} weight={7} />
                </>
              )} */}
              </BasicMapOffline>
            )}
          </HStack>
        </VStack>
      </HStack>
      <Drawer
        placement="left"
        onClose={onCloseTable}
        isOpen={isOpenTable}
        size={"xl"}
      >
        <DrawerOverlay />
        <DrawerContent>
          <DrawerHeader borderBottomWidth="1px">اطلاعات</DrawerHeader>
          <DrawerBody>
            <TableContainer>
              <Table variant="simple">
                <Thead>
                  <Tr>
                    <Th>استان</Th>
                    <Th>شهر</Th>
                    <Th>آنلاین</Th>
                    <Th>آفلاین</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {data &&
                    Object.keys(data)?.map((item) => (
                      <>
                        <Tr>
                          <Td>{item}</Td>
                          <Td></Td>
                          <Td>{dataOnline?.[item]?.number}</Td>
                          <Td>
                            {data?.[item]?.number -
                              (dataOnline?.[item]?.number || 0)}
                          </Td>
                        </Tr>
                        {Object.keys(data?.[item]?.child)?.map((it) => (
                          <Tr>
                            <Td>{item}</Td>
                            <Td>{it}</Td>
                            <Td>{dataOnline?.[item]?.child?.[it]}</Td>
                            <Td>
                              {data?.[item]?.child?.[it] -
                                (dataOnline?.[item]?.child?.[it] || 0)}
                            </Td>
                          </Tr>
                        ))}
                      </>
                    ))}
                </Tbody>
              </Table>
            </TableContainer>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </MainLayout>
  );
};

function SnakeOverlay({ positions, weight }) {
  const TAIL = 30;
  const ref = useRef(1);
  const [head, setHead] = useState(ref.current);

  useEffect(() => {
    const interval = setInterval(() => {
      let newHead = ref.current + 1;
      if (newHead == positions.length + TAIL) {
        newHead = 1;
      }
      ref.current = newHead;
      setHead(ref.current);
    }, 10);
    return () => {
      clearInterval(interval);
    };
  }, []);

  const lines = [];

  for (let i = 0; i < TAIL; i++) {
    const index = head - i;
    const poses = [];

    const startIndex = index - 1;
    const endIndex = head;

    for (let k = startIndex; k < endIndex; k++) {
      if (positions?.[k]) {
        poses.push(positions[k]);
      }
    }
    if (poses.length > 0) {
      lines.push(
        <Polyline
          weight={weight}
          positions={poses}
          color={"#ff3d08"}
          opacity={0.2}
        />
      );
    }
  }

  return lines;
}

export default Camera;
