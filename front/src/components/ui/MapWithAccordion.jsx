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

const customIcon = L.icon({
  iconUrl: '/dotonline.png', // If it's in /public
  iconSize: [30, 30], // adjust size as needed
  iconAnchor: [15, 40], // point of the icon which will correspond to marker's location
  popupAnchor: [0, -40], // point from which the popup should open relative to the iconAnchor
});
L.Marker.prototype.options.icon = customIcon;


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

  const UpdateMapCenter = ({ position }) => {
    const map = useMapEvents({});
    React.useEffect(() => {
      if (position?.lat && position?.lng) {
        map.flyTo([position.lat, position.lng], map.getZoom(), {
          animate: true,
          duration: 1.5,
        });
      }
    }, [position]);
    return null;
  };

  return (
    <Box height="180px" width="100%" borderRadius="15px" overflow="hidden">
      <MapContainer center={[clickedPosition.lat, clickedPosition.lng]} zoom={13} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <ClickHandler onClick={handleMapClick} />
        <UpdateMapCenter position={clickedPosition} />

        {clickedPosition && (
          <Marker position={[clickedPosition.lat, clickedPosition.lng]} />
        )}
      </MapContainer>
    </Box>
  );
};

export default MapWithAccordion;
