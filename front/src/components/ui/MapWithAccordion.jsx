import React, { useEffect, useState } from "react";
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
import { getConfig } from "../../config";

const customIcon = L.icon({
  iconUrl: "/dotonline.png", // If it's in /public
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
  const [validUrl, setValidUrl] = useState(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
  );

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

  useEffect(() => {
    if (!getConfig()?.MAP_LINK) {
      setValidUrl("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png");
      return;
    }

    // Try loading one tile
    const testUrl = getConfig()
      ?.MAP_LINK.replace("{s}", "a")
      .replace("{z}", "1")
      .replace("{x}", "1")
      .replace("{y}", "1");

    fetch(testUrl)
      .then((res) => {
        if (res.ok) setValidUrl(getConfig()?.MAP_LINK);
        else setValidUrl("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png");
      })
      .catch(() =>
        setValidUrl("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png")
      );
  }, [
    getConfig()?.MAP_LINK,
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  ]);

  const url =
    getConfig()?.MAP_LINK ||
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";

  return (
    <Box height="180px" width="100%" borderRadius="15px" overflow="hidden">
      <MapContainer
        center={[clickedPosition.lat, clickedPosition.lng]}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer url={validUrl} />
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
