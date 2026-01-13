import React, { Fragment, useEffect, useState } from "react";
// import ChroplethMap from "../components/map/ChroplethMap";
// import cityShapefile from "../shapefiles/C"
// import Calborz from "../shapefiles/C/Calborz.json";
// import Ctehran from "../shapefiles/C/Ctehran.json";
// import Csemnan from "../shapefiles/C/Csemnan.json";
// import Cfars from "../shapefiles/C/Cfars.json";
// import Cqom from "../shapefiles/C/Cqom.json";
// import Ckermanshah from "../shapefiles/C/Ckermanshah.json";
// import Cisfahan from "../shapefiles/C/Cisfahan.json";
// import Cyazd from "../shapefiles/C/Cyazd.json";
// import Ckerman from "../shapefiles/C/Ckerman.json";
// import Chamadan from "../shapefiles/C/Chamadan.json";
// import Cmarkazi from "../shapefiles/C/Cmarkazi.json";
// import RoutingMap from "../components/map/RoutingMap";
import BasicMap from "../../components/map/BasicMap";
import { GeoJSON, Marker, Polyline } from "react-leaflet";
// import useTehranLocations from "../hooks/useTehranLocations";
import { markerGreenCircle } from "../../components/map/icons";
// import { getTehranOdDestResponse, getTehranOdResponse } from "../api";
import _ from "lodash";
// import { toast } from "react-hot-toast";
import useFlow from "../../components/hooks/useFlow";

import qomShapefile from "../../shapefiles/qom.json";
import tehranShapefile from "../../shapefiles/tehran.json";
import mashhadShapefile from '../../shapefiles/mashhad.json'
import esfahanShapefile from '../../shapefiles/esfahan.json'
import babolShapefile from '../../shapefiles/babol.json'
import shirazShapefile from '../../shapefiles/shiraz.json'
import qazvinShapefile from '../../shapefiles/qazvin.json'
import zanjanShapefile from '../../shapefiles/zanjan.json'
import oromieShapefile from '../../shapefiles/oromie.json'
import kermanShapefile from '../../shapefiles/kerman.json'
import yazdShapefile from '../../shapefiles/yazd.json'
import hamedanShapefile from '../../shapefiles/hamedan.json'
import semnanShapefile from '../../shapefiles/semnan.json'
import kermanshahShapefile from '../../shapefiles/kermanshah.json'
import zahedanShapefile from '../../shapefiles/zahedan.json'
import ahvazShapefile from '../../shapefiles/ahvaz.json'
import arakShapefile from '../../shapefiles/arak.json'
import sariShapefile from '../../shapefiles/sari.json'
import borojerdShapefile from '../../shapefiles/borojerd.json'
import sabzvarShapefile from '../../shapefiles/sabzvar.json'
import kashanShapefile from '../../shapefiles/kashan.json'
import rashtShapefile from '../../shapefiles/rasht.json'
import ilamShapefile from '../../shapefiles/ilam.json'
import shahrkordShapefile from '../../shapefiles/shahrkord.json'
import bojnordShapefile from '../../shapefiles/bojnord.json'
import khoiShapefile from '../../shapefiles/khoi.json'
import { useRef } from "react";
import DatePicker from "react-multi-date-picker";
import { BsCalendar2DateFill } from "react-icons/bs";
import { Box, HStack, Select, Stack, VStack, useDisclosure } from "@chakra-ui/react";
import MainLayout from "../../components/ui/main-layout";
import { BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from "use-query-params";
import Headerpages from "../../components/Headerpages";
import FilterDrawer from "../../components/FilterDrawer";
import SubOd from "../../components/ui/sub-od";
// import LayoutMap from "../../components/LayoutMap";

let qomLocations = qomShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})

let tehranLocations = tehranShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let mashhadLocations = mashhadShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let esfahanLocations = esfahanShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let babolLocation = babolShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let shirazLocation = shirazShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let qazvinLocation = qazvinShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let zanjanLocation = zanjanShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let oromieLocation = oromieShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let kermanLocation = kermanShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let yazdLocation = yazdShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let hamedanLocation = hamedanShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let semnanLocation = semnanShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let kermanshahLocation = kermanshahShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let zahedanLocation = zahedanShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let ahvazLocation = ahvazShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let arakLocation = arakShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let sariLocation = sariShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let borojerdLocation = borojerdShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let sabzvarLocation = sabzvarShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let kashanLocation = kashanShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let rashtLocation = rashtShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let ilamLocation = ilamShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let shahrkordLocation = shahrkordShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let khoiLocation = khoiShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})
let bojnordLocation = bojnordShapefile.features.map((featuer) => {
  return { center: centerOf(featuer.geometry.coordinates[0]), featuer }
})

const OdPanel = (props) => {

  const { isOpen: isOpenFilter, onClose: onCloseFilter, onOpen: onOpenFilter } = useDisclosure()

  const [filters, setFilters] = useQueryParams({
    name: withDefault(StringParam, '') || '',
    phone_number: withDefault(StringParam, '') || '',
    id: withDefault(StringParam, '') || '',
    national_number: withDefault(StringParam, '') || '',
    city: withDefault(StringParam, '') || '',
    date: withDefault(StringParam, '') || '',
    option: withDefault(BooleanParam, 1),
    stream: withDefault(NumberParam, 0),
    stream_id: withDefault(StringParam, ''),
    menu: withDefault(BooleanParam, true),
    township: withDefault(StringParam, '')
  })

  return (
    <>
      {/* <LayoutMap> */}
      <MainLayout>
        <HStack backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'} backgroundSize={'cover'}>
          <FilterDrawer isOpen={isOpenFilter} onClose={onCloseFilter} title={'نمایش حجم تردد بین مناطق شهری'} sidebar={<SubOd />} size="sm" />
          <VStack marginRight={(filters?.menu && window.innerWidth > 900) ? '250px' : '50px'} transition={'.5s'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} overflow={'auto'} justifyContent={'space-between'} h={'100vh'} position={'relative'} >
            <Stack w={'100%'} pt={'20px'} position={'absolute'} zIndex={999} top={0} left={0}>
              <Headerpages filterButton={onOpenFilter} title={'فیلم آنلاین'} />
            </Stack>
            <HStack height={'100vh'}>
              <BasicMap
                center={[34.7, 51.3467]}
                zoom={8}
              // data={state}
              // params={params}
              // setParams={setParams}
              // markId={markId}
              // route={route}
              // setRout={setRout}
              // handle_markerClick={handle_markerClick}
              >
                <RenderMapContent />

              </BasicMap>
            </HStack>
          </VStack>
        </HStack>

      </MainLayout>
      {/* </LayoutMap> */}
    </>
  );
};

function RenderMapContent(props) {
  const [filters, setFilters] = useQueryParams({
    city: withDefault(StringParam, '') || 'qom',
  })

  const locRef = useRef({
    data: [qomShapefile],
    selectedLocation: qomLocations
  });



  const { odLinesDest, odLinesOrigin, loadOdLines, inProgress, triggerApi, set_start_date, set_end_date, } = useFlow({ type: props.type, locations: qomLocations });
  const [show_DatePicker, set_show_DatePicker] = useState(false);

  // const [params, setParams] = useState({
  //   id: "",
  //   year: "2019",
  //   month: "all",
  //   type: "all12",
  // });
  // year="2019", month="all", type="all12"
  // const [markId, setMarkId] = useState({ type: props.type });

  const [route, setRout] = useState("origin_destination");

  const handle_EachFeature = (feature, layer) => {
    layer.on({
      click: (e) => {
        console.log(feature);
      },
    });
  };

  useEffect(() => {
    const value = filters?.city;
    switch (value) {
      case "qom":
        locRef.current.data = [qomShapefile];
        locRef.current.selectedLocation = qomLocations
        break;
      case "tehran":
        locRef.current.data = [tehranShapefile];
        locRef.current.selectedLocation = tehranLocations
        break;
      case "mashhad":
        locRef.current.data = [mashhadShapefile];
        locRef.current.selectedLocation = mashhadLocations
        break;
      case "esfahan":
        locRef.current.data = [esfahanShapefile];
        locRef.current.selectedLocation = esfahanLocations
        break;
      case "babol":
        locRef.current.data = [babolShapefile];
        locRef.current.selectedLocation = babolLocation
        break;
      case "shiraz":
        locRef.current.data = [shirazShapefile];
        locRef.current.selectedLocation = shirazLocation
        break;
      case "qazvin":
        locRef.current.data = [qazvinShapefile];
        locRef.current.selectedLocation = qazvinLocation
        break;
      case "zanjan":
        locRef.current.data = [zanjanShapefile];
        locRef.current.selectedLocation = zanjanLocation
        break;
      case "oromie":
        locRef.current.data = [oromieShapefile];
        locRef.current.selectedLocation = oromieLocation
        break;
      case "kerman":
        locRef.current.data = [kermanShapefile];
        locRef.current.selectedLocation = kermanLocation
        break;
      case "yazd":
        locRef.current.data = [yazdShapefile];
        locRef.current.selectedLocation = yazdLocation
        break;
      case "hamedan":
        locRef.current.data = [hamedanShapefile];
        locRef.current.selectedLocation = hamedanLocation
        break;
      case "semnan":
        locRef.current.data = [semnanShapefile];
        locRef.current.selectedLocation = semnanLocation
        break;
      case "kermanshah":
        locRef.current.data = [kermanshahShapefile];
        locRef.current.selectedLocation = kermanshahLocation
        break;
      case "zahedan":
        locRef.current.data = [zahedanShapefile];
        locRef.current.selectedLocation = zahedanLocation
        break;
      case "ahvaz":
        locRef.current.data = [ahvazShapefile];
        locRef.current.selectedLocation = ahvazLocation
        break;
      case "arak":
        locRef.current.data = [arakShapefile];
        locRef.current.selectedLocation = arakLocation
        break;
      case "sari":
        locRef.current.data = [sariShapefile];
        locRef.current.selectedLocation = sariLocation
        break;
      case "borojerd":
        locRef.current.data = [borojerdShapefile];
        locRef.current.selectedLocation = borojerdLocation
        break;
      case "sabzvar":
        locRef.current.data = [sabzvarShapefile];
        locRef.current.selectedLocation = sabzvarLocation
        break;
      case "kashan":
        locRef.current.data = [kashanShapefile];
        locRef.current.selectedLocation = kashanLocation
        break;
      case "rasht":
        locRef.current.data = [rashtShapefile];
        locRef.current.selectedLocation = rashtLocation
        break;
      case "ilam":
        locRef.current.data = [ilamShapefile];
        locRef.current.selectedLocation = ilamLocation
        break;
      case "shahrkord":
        locRef.current.data = [shahrkordShapefile];
        locRef.current.selectedLocation = shahrkordLocation
        break;
      case "khoi":
        locRef.current.data = [khoiShapefile];
        locRef.current.selectedLocation = khoiLocation
        break;
      case "bojnord":
        locRef.current.data = [bojnordShapefile];
        locRef.current.selectedLocation = bojnordLocation
        break;
    }
    triggerApi(value);
  }, [filters.city])

  const handle_markerClick = ({ center, featuer }) => {
    loadOdLines(featuer);
  };

  const handleChangeDate = (e, text) => {
    let date = e.format();
    if (text == "start") {
      set_start_date(date);
    } else {
      set_end_date(date);
    }
  };

  return <>
    {!inProgress &&
      <>
        {locRef.current.data.map((item) => {
          return (
            <GeoJSON
              pathOptions={{
                weight: 1,
                opacity: props.shapeOpacity || 1,
              }}
              onEachFeature={handle_EachFeature}
              data={item}
            />
          );
        })}
        {["origin", "origin_destination"].includes(route) ? (
          <>
            {odLinesOrigin?.map((item) => {
              let sum = _.sumBy(odLinesOrigin, "flow");
              return (
                <React.Fragment key={item.origin + ":" + item.destination}>
                  <Polyline
                    color="#e80c29"
                    positions={[
                      item.latLngorigin,
                      item.latLngDestenation,
                    ]}
                    weight={Math.max((item.flow / sum) * 20, 1)}></Polyline>
                </React.Fragment>
              );
            })}
          </>
        ) : (
          ""
        )}
        {["destination", "origin_destination"].includes(route) ? (
          <>
            {odLinesDest?.map((item) => {
              let sum = _.sumBy(odLinesDest, "flow");
              return (
                <React.Fragment key={item.origin + ":" + item.destination}>
                  <Polyline
                    color="#4f17bf"
                    positions={[
                      (item.latLngorigin),
                      (item.latLngDestenation),
                    ]}
                    weight={(item.flow / sum)}
                  ></Polyline>
                </React.Fragment>
              );
            })}
          </>
        ) : (
          ""
        )}

        {locRef.current.selectedLocation?.map((item) => {

          if (item == null || isNaN(item.center[0]) || isNaN(item.center[1])) return;

          return (
            <>
              <Marker
                eventHandlers={{
                  click: (e) => {
                    // setParams({ ...params, id: item.id });
                    // setMarkId(item.id);
                    handle_markerClick(item);
                  },
                }}
                key={`${item}`}
                icon={markerGreenCircle}
                position={item.center}
              />
            </>
          );
        })}
      </>
    }
    <Box
      style={{ zIndex: 99999, direction: "rtl", fontFamily: "vazir" }} position={'absolute'} top={40} left={4} bg={'white'} rounded={'md'} shadow={1} border={1} borderColor={'gray'} p={2}
      className={`absolute top-20 left-4 bg-white shadow border border-gray-300 p-2 rounded-md flex flex-col ${show_DatePicker ? "block" : "hidden"
        }`} display={show_DatePicker ? 'block' : 'none'}
    >
      <Box display={'flex'} justifyContent={'space-between'} alignItems={'center'} className="flex justify-between items-center">
        <label htmlFor="date">انتخاب بازه زمانی</label>
        <span
          onClick={() => set_show_DatePicker(false)}
          className="text-red-600 cursor-pointer"
        >
          X
        </span>
      </Box>
      <Box display={'flex'} gap={1} className="flex gap-1">
        از
        <DatePicker
          id="start_date"
          style={{ width: "75px" }}
          // range
          onChange={(e) => handleChangeDate(e, "start")}
          // value={start_date}
          // dateSeparator=" تا "
          // calendar={persian}
          // locale={persian_fa}
          calendarPosition="bottom-right"
        />
        تا
        <DatePicker
          id="end_date"
          style={{ width: "75px" }}
          // range
          onChange={(e) => handleChangeDate(e, "end")}
          // value={end_date}
          // dateSeparator=" تا "
          // calendar={persian}
          // locale={persian_fa}
          calendarPosition="bottom-right"
        />
      </Box >
    </Box>
    <Box position={'absolute'} top={20} left={4}
      style={{ zIndex: 400 }}
      className={`absolute top-20 left-4 ${show_DatePicker ? "hidden" : "block"
        }`}
    >
      <button onClick={() => set_show_DatePicker(true)}>
        <BsCalendar2DateFill size={35} />
      </button>
    </Box>
  </>
}

function centerOf(coordinates) {
  let $lat = 0.0;
  let $lon = 0.0;
  for (let i = 0; i < coordinates.length; i++) {
    const $marker = coordinates[i];
    $lat += $marker[1];
    $lon += $marker[0];
  }


  const $centerlat = $lat / coordinates.length;
  const $centerlon = $lon / coordinates.length;


  return [$centerlat, $centerlon];
}

export function parseCoordinates(latLng) {
  const splitted = latLng.split(",");
  return [
    parseFloat(splitted[0].split("(")[1]),
    parseFloat(splitted[1].split(")")[0]),
  ];
}

export default OdPanel;
