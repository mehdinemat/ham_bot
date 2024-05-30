import chroma from "chroma-js";
import BasicMap from "../../components/map/BasicMap";
import cityShapefile from "../../shapefiles/shahr.json";
import { GeoJSON, Pane } from "react-leaflet";
import useChroplethData, { CHROPLETH_CITY } from "../../components/hooks/useChroplethData";
import { useEffect, useRef, useState } from "react";
// import ChroplethModal from "../components/modal/ChroplethModal";
import DatePicker from "react-multi-date-picker";
import { BsCalendar2DateFill } from "react-icons/bs";
import { useMemo } from "react";
import { useLocation } from "react-router";
import {
  Box, HStack, Select, Stack, Text, VStack, useDisclosure, Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button, Table,
  Thead,
  Tbody,
  Tfoot,
  Tr,
  Th,
  Td,
  TableCaption,
  TableContainer,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  DrawerHeader,
  DrawerBody,
  Input,
  DrawerFooter,
  Drawer,
} from "@chakra-ui/react";
import MainLayout from "../../components/ui/main-layout";
import { BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from "use-query-params";
import Headerpages from "../../components/Headerpages";
import FilterDrawer from "../../components/FilterDrawer";
import SubIdentity from "../../components/ui/sub-identity";
import provinceShapefile from '../../shapefiles/ostan2.json'
import useSWR from "swr";

const FILL_COLOR = "blue";
const FILL_COLOR2 = "green";
const center = [32.1219, 56.3347];
const zoom = 6;

const CameraCityChropleth = (props) => {

  const [filters, setFilters] = useQueryParams({
    name: withDefault(StringParam, '') || '',
    phone_number: withDefault(StringParam, '') || '',
    id: withDefault(StringParam, '') || '',
    national_number: withDefault(StringParam, '') || '',
    city: withDefault(StringParam, 'all') || 'all',
    date: withDefault(StringParam, '') || '',
    option: withDefault(BooleanParam, 1),
    stream: withDefault(NumberParam, 0),
    stream_id: withDefault(StringParam, ''),
    menu: withDefault(BooleanParam, true),
    township: withDefault(StringParam, ''),
    testdata: withDefault(NumberParam, 1)
  })

  const { isOpen: isOpenTable, onOpen: onOpenTable, onClose: onCloseTable } = useDisclosure()

  const { data, isLoading } = useSWR(`/v2/stream/camera_number_manager?kind=online`)

  const { isOpen: isOpenFilter, onClose: onCloseFilter, onOpen: onOpenFilter } = useDisclosure()

  const { showHealthUi } = props;
  const location = useLocation();
  const { chroplethData, set_start_date, set_end_date, testData, setTestData } =
    useChroplethData({
      chropleth: CHROPLETH_CITY,
    });
  const [show_DatePicker, set_show_DatePicker] = useState(false);

  // const { chroplethData } = useChroplethData({ chropleth: CHROPLETH_CITY });

  const [shapefileConfig, setShapefileConfig] = useState({
    show_shapefiles: false,
  });
  const selection = useRef({
    selected_provice: "all",
  });
  const { isOpen, onOpen, onClose } = useDisclosure()

  const [new_data, setNew_data] = useState([]);
  const [onlineData, setOnlineData] = useState([])
  const [countryStatis, setCountryStatis] = useState()

  const [filter_data, setFilter] = useState("All");

  const [ui, setUi] = useState({
    modal_is_open: false,
    modal_data: {
      name: "",
      count: "",
    },
  });

  useEffect(() => {
    refreshShapeFile();
  }, [chroplethData, filter_data, testData]);

  function refreshShapeFile() {
    if (chroplethData.data.length == 0) return;
    setShapefileConfig({ ...shapefileConfig, show_shapefiles: false });
    const timeout = setTimeout(() => {
      setShapefileConfig({ ...shapefileConfig, show_shapefiles: true });
    }, 1000);
    return () => clearTimeout(timeout);
  }

  const handleFilter = () => {
    if (filter_data == "All") {
      setNew_data(convertDataFormat(chroplethData.data));
      setOnlineData(convertDataFormat(chroplethData.data));

    }
    const groupedData = {
      "آسیب کم": [],
      "آسیب زیاد": [],
      سالم: [],
      "با حجاب": [],
      "بی حجاب": [],
    };

    chroplethData.data.data_details?.forEach((item) => {
      const hijabCategory = item.hijab;
      groupedData[hijabCategory].push(item);
    });

    if (filter_data == "Low") {
      setNew_data(convertDataFormat(groupedData["آسیب کم"]));
    }

    if (filter_data == "Very") {
      setNew_data(convertDataFormat(groupedData["آسیب زیاد"]));
    }

    if (filter_data == "Healthy") {
      setNew_data(convertDataFormat(groupedData["سالم"]));
    }
  };

  function convertDataFormat(data) {
    const newFormat = {};
    console.log(Object?.values(data)?.[1]?.child && Object?.keys(Object?.values(data)?.[1]?.child)?.[0], 'thsi is data')
    Object?.values(data)?.map((item, index) => {
      newFormat[Object?.keys(Object?.values(data)?.[index]?.child)?.[0]] = { count: item?.number, tile_ID: Object?.values(data)?.[index]?.child ? Object?.keys(Object?.values(data)?.[index]?.child)?.[0] : '', child: item?.child }
    })
    return newFormat
    // Object.values(data?.map((item, index) => {
    //   console.log(Object.keys(data)?.[index])
    //   newFormat[item.tile_ID] = { count: item.count, tile_ID: item.tile_ID };
    // }));

    // return newFormat;
  }

  useMemo(() => {
    handleFilter();
  }, [chroplethData, filter_data]);



  useEffect(() => {
    selection.current.selected_provice = filters?.city;
    refreshShapeFile();
  }, [filters?.city])

  function closeModal() {
    setUi({
      ...ui,
      modal_is_open: false,
    });
  }

  function openModal(modal_data) {
    setUi({
      ...ui,
      modal_is_open: true,
      modal_data,
    });
  }

  const handle_EachFeature = (feature, layer) => {
    const shapefileKey = feature.properties.Name_1_En;
    const shapeCityfileKey = feature.properties.Ostan_En;
    const count = onlineData?.[shapefileKey]?.count || 0;
    console.log(data?.[shapeCityfileKey]?.child?.[shapefileKey], shapeCityfileKey, 'this is data2')
    const tooltipContent = `شهر: ${feature.properties.Name_1_En}`;

    // const count = new_data[shapefileKey]?.count || 0;
    console.log(onlineData?.[shapefileKey]?.count, shapefileKey, 'this is onlinedata')
    const r = count / 190;
    const scale = chroma.scale(["#eeeeee", "green", FILL_COLOR2]);
    layer.setStyle({ fillColor: scale(r).hex(), fillOpacity: 1 });
    layer.on({
      click: (e) => {

        setCountryStatis({
          ...feature.properties,
          count, city: shapefileKey, online: data?.[shapeCityfileKey]?.child?.[shapefileKey]
        })
        onOpen()
        event.originalEvent.stopPropagation();
      },
      mouseover: (event) => {
        const layer = event.target;
        layer.setStyle({ fillColor: scale(r).hex(), fillOpacity: 1 });
      },
      mouseout: (event) => {
        const layer = event.target;
        layer.setStyle({ fillColor: scale(r).hex(), fillOpacity: .7 });

      },
    });

    layer.bindTooltip(tooltipContent, {
      permanent: false,
      direction: 'center',
      offset: [0, -20],
      opacity: 1,
      className: 'leaflet-tooltip-custom'
    });
  };

  const handle_EachFeature2 = (feature, layer) => {
    const shapefileKey = feature.properties.name_en;
    const count = onlineData[shapefileKey]?.count || 0;

    console.log(shapefileKey, onlineData[shapefileKey]?.count)
    const r = count / 206;

    const scale = chroma.scale(["white", "white", FILL_COLOR]);
    layer.setStyle({ fillColor: scale(0).hex(), fillOpacity: 1 });

  };

  useEffect(() => {
    setTestData(filters?.testdata)
  }, [filters])

  const handleChangeDate = (e, text) => {
    let date = e.format();
    if (text == "start") {
      set_start_date(date);
    } else {
      set_end_date(date);
    }
  };

  const validPaths = [
    "/chropleth/city-identity",
    "/chropleth/country-identity",
  ];
  const isPathValid = validPaths.includes(location.pathname);

  return (
    <MainLayout>
      <HStack backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'} backgroundSize={'cover'}>
        <FilterDrawer isOpen={isOpenFilter} onClose={onCloseFilter} title={'نمایش حجم تردد بین مناطق شهری'} sidebar={<SubIdentity setFilter={setFilter} filter_data={filter_data} testData={testData} />} showHealthUi={showHealthUi} setTestData={setTestData} />
        <VStack marginRight={(filters?.menu && window.innerWidth > 900) ? '250px' : '50px'} transition={'.5s'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} overflow={'auto'} justifyContent={'space-between'} h={'100vh'} position={'relative'} >
          <Stack w={'100%'} pt={'20px'} position={'absolute'} zIndex={999} top={0} left={0} >
            <Headerpages filterButton={onOpenFilter} title={'فیلم آنلاین'} table={true} openTable={onOpenTable} />
          </Stack>
          <HStack h={'100vh'}>
            <BasicMap center={center} zoom={zoom}>
              {shapefileConfig.show_shapefiles && (
                <Pane name="geojson2" style={{ zIndex: 401 }}>
                  <GeoJSON
                    pathOptions={{
                      color: FILL_COLOR,
                      weight: 1.5,
                      opacity: 1,
                      fillOpacity: 1,

                    }}
                    onEachFeature={handle_EachFeature2}
                    data={provinceShapefile}
                  />
                </Pane>
              )}

              {shapefileConfig.show_shapefiles && (
                <Pane name="geojson1" style={{ zIndex: 401 }}>
                  <GeoJSON
                    pathOptions={{
                      color: FILL_COLOR2,
                      weight: .4,
                      opacity: 1, // No border opacity
                      fillOpacity: .5
                    }}
                    onEachFeature={handle_EachFeature}
                    data={filterByProvince(
                      cityShapefile,
                      selection.current.selected_provice
                    )}
                  />
                </Pane>
              )}

              {/* <ChroplethModal isOpen={ui.modal_is_open} closeModal={closeModal}>
        <div class="flex flex-col" style={{ direction: "rtl" }}>
          <div class="overflow-x-auto sm:-mx-6 lg:-mx-8">
            <div class="inline-block min-w-full py-2 sm:px-6 lg:px-8">
              <div class="overflow-hidden">
                <table class="min-w-full text-right text-sm font-light">
                  <thead class="border-b bg-gray-400 font-medium dark:border-neutral-500">
                    <tr>
                      <th scope="col" class="px-6 py-4">
                        نام شهر
                      </th>
                      <th scope="col" class="px-6 py-4">
                        تعداد
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="border-b dark:border-neutral-500">
                      <td class="whitespace-nowrap px-6 py-4 font-medium">
                        {ui.modal_data.Name_1_En}
                      </td>
                      <td class="whitespace-nowrap px-6 py-4">
                        {ui.modal_data.count}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4">
          <button
            type="button"
            className="inline-flex justify-center rounded-md border border-transparent bg-red-100
             px-4 py-2 text-sm font-medium text-red-900 hover:bg-red-200 focus:outline-none
              focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
            onClick={closeModal}
          >
            بازگشت
          </button>
        </div>
      </ChroplethModal> */}
              {isPathValid ? (
                <>
                  <div
                    style={{ zIndex: 500, direction: "rtl" }}
                    className={`absolute top-20 left-4 bg-white shadow border border-gray-300 p-2 rounded-md flex flex-col ${show_DatePicker ? "block" : "hidden"
                      }`}
                  >
                    <div className="flex justify-between items-center">
                      <label htmlFor="date">انتخاب بازه زمانی</label>
                      <span
                        onClick={() => set_show_DatePicker(false)}
                        className="text-red-600 cursor-pointer"
                      >
                        X
                      </span>
                    </div>
                    <div className="flex gap-1">
                      <DatePicker
                        id="start_date"
                        style={{ width: "70px" }}
                        // range
                        onChange={(e) => handleChangeDate(e, "start")}
                        // value={start_date}
                        // dateSeparator=" تا "
                        // calendar={persian}
                        // locale={persian_fa}
                        calendarPosition="bottom-right"
                      />
                      <DatePicker
                        id="end_date"
                        style={{ width: "70px" }}
                        // range
                        onChange={(e) => handleChangeDate(e, "end")}
                        // value={end_date}
                        // dateSeparator=" تا "
                        // calendar={persian}
                        // locale={persian_fa}
                        calendarPosition="bottom-right"
                      />
                    </div>
                  </div>
                  <div
                    style={{ zIndex: 400 }}
                    className={`absolute top-20 left-4 ${show_DatePicker ? "hidden" : "block"
                      }`}
                  >
                    <button onClick={() => set_show_DatePicker(true)}>
                      <BsCalendar2DateFill size={35} />
                    </button>
                  </div>
                </>
              ) : (
                ""
              )}

              <Box
                position={'absolute'} top={36} left={4} bg={'white'} shadow={1} border={1} borderColor={'gray'} p={2} rounded={'md'}
                style={{ zIndex: 400 }}
                className="absolute top-36 left-4 bg-white shadow border border-gray-300 p-2 rounded-md"
              >
              </Box>
            </BasicMap>
          </HStack>
        </VStack>
      </HStack>

      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalCloseButton />
          <ModalBody>
            <TableContainer>
              <Table variant='simple'>
                <Thead>
                  <Tr>
                    <Th>نام شهر</Th>
                    <Th>تعداد</Th>
                    <Th>آنلاین</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  <Tr>
                    <Td>{countryStatis?.city}</Td>
                    <Td>{countryStatis?.count}</Td>
                    <Td>{countryStatis?.online || 0}</Td>
                  </Tr>
                </Tbody>
              </Table>
            </TableContainer>
          </ModalBody>
          <ModalFooter>
            <Button colorScheme='blue' mr={3} onClick={onClose}>
              بستن
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <Drawer placement="left" onClose={onCloseTable} isOpen={isOpenTable} size={'xl'}>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerHeader borderBottomWidth='1px'>اطلاعات</DrawerHeader>
          <DrawerBody>
            <TableContainer>
              <Table variant='simple'>
                <Thead>
                  <Tr>
                    <Th>استان</Th>
                    <Th>شهر</Th>
                    <Th>آنلاین</Th>
                    <Th >آفلاین</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  <Tr>
                    <Td>تهران</Td>
                    <Td></Td>
                    <Td>10</Td>
                    <Td >4</Td>
                  </Tr>
                  <Tr>
                    <Td>تهران</Td>
                    <Td>تهران</Td>
                    <Td>3</Td>
                    <Td >1</Td>
                  </Tr>
                </Tbody>
              </Table>
            </TableContainer>
          </DrawerBody>
        </DrawerContent>
      </Drawer>

    </MainLayout >
  );
};

function filterByProvince(cityShapefile, province) {
  if (province == "all") return cityShapefile;
  const filteredShapefile = {
    type: "FeatureCollection",
    features: cityShapefile.features.filter((feature) => {
      return feature.properties.Ostan_En == province;
    }),
  };
  return filteredShapefile;
}

function getOstanSet() {
  const ostanSet = {};
  cityShapefile.features.map((feature) => {
    ostanSet[feature.properties.Ostan_En] = {
      Ostan_En: feature.properties.Ostan_En,
      Ostan_Fa: feature.properties.Ostan_Fa,
    };
  });
  return ostanSet;
}

export default CameraCityChropleth;
