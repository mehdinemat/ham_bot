import React, { useEffect, useRef, useState } from "react";
import { AiOutlineCloseCircle, AiTwotoneSetting } from "react-icons/ai";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import useTehranLocations from "../../components/hooks/useTehranLocations";
import _ from "lodash";
import { TbArrowsMinimize } from "react-icons/tb";
import { useLocation } from "react-router";
import 'leaflet/dist/leaflet.css';
import { Box } from "@chakra-ui/react";

let Months = [
  { label: "همه", value: "all" },
  { label: "January", value: "1" },
  { label: "February", value: "2" },
  { label: "March", value: "3" },
  { label: "April", value: "4" },
  { label: "May", value: "5" },
  { label: "June", value: "6" },
  { label: "July", value: "7" },
  { label: "August", value: "8" },
  { label: "September", value: "9" },
  { label: "October", value: "10" },
  { label: "November", value: "11" },
  { label: "December", value: "12" },
];
const position = [51.505, -0.09]


function BasicMap(props) {
  const mapRef = useRef();
  const centerRef = useRef([]);

  const { pathname } = useLocation();

  const { params, setRout, route } = props;

  const {
    locations,
    odLinesDest,
    odLinesOrigin,
    loadOdLines,
    state,
    setState,
  } = useTehranLocations();

  const [isOpen, setIsOpen] = useState(true);

  // const [params, setParams] = useState({
  //   id: "",
  //   year: "",
  //   month: "",
  //   type: "",
  // });

  let originsSum = _.sumBy(props.data?.odLinesOrigin, "flow");
  let destinationSum = _.sumBy(props.data?.odLinesDest, "flow");


 



  useEffect(() => {
    if (mapRef.current == null) return;
    // if (centerRef.current[0] != null && centerRef.current[0][0] == props.center[0] && centerRef.current[0][1] == props.center[1]) return;
    const view = [props.center || [29.606022, 52.537804], props.zoom || 4];
    centerRef.current = view;
    // console.log({view});
    mapRef.current.setView(...view);
  }, [props.center]);

  const handleTest = () => {
    // console.log(params)
    // loadOdLines(params.id, params.year, params.month, params.type);
  };

  return (

    <>

      <Box height="100%" width="100%">
        <MapContainer
          ref={(map) => {
            mapRef.current = map;
          }}
          style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
          center={props.center || [29.606022, 52.537804]}
          zoom={props.zoom || 6}

        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {props.children}
        </MapContainer>
      </Box>
    </>

  );
}

export default BasicMap;
