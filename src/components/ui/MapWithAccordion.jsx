import React, { useState } from "react";
import {
  Box,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
} from "@chakra-ui/react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix marker icon issue in Leaflet
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

let DefaultIcon = L.icon({
  iconUrl,
  shadowUrl: iconShadow,
});
L.Marker.prototype.options.icon = DefaultIcon;


const ClickHandler = ({ onClick }) => {
  useMapEvents({
    click(e) {
      onClick(e.latlng);
    },
  });
  return null;
};

const MapWithAccordion = ({ clickedPosition, setClickedPosition }) => {

  const handleMapClick = (latlng) => {
    setClickedPosition(latlng);
  };

  return (
    <Box height="180px" width="100%" borderRadius="15px" overflow="hidden">
      <MapContainer center={[clickedPosition.lat, clickedPosition.lng]} zoom={13} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <ClickHandler onClick={handleMapClick} />


        {clickedPosition && (
          <Marker position={[clickedPosition.lat, clickedPosition.lng]}>
            <Popup>
              You clicked here: <br />
              Lat: {clickedPosition?.lat?.toFixed(5)} <br />
              Lng: {clickedPosition?.lng?.toFixed(5)}
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </Box>
  );
};

export default MapWithAccordion;
