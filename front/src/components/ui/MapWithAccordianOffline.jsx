import React, { useEffect, useRef } from "react";
import { Box } from "@chakra-ui/react";
import Map from "react-map-gl/maplibre";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

// ✅ RTL SUPPORT
maplibregl.setRTLTextPlugin(
  "https://unpkg.com/@mapbox/mapbox-gl-rtl-text@0.2.3/mapbox-gl-rtl-text.js",
  null,
  true
);

const MapWithAccordion = ({ clickedPosition, setClickedPosition }) => {
  const mapRef = useRef(null);
  const mapLoaded = useRef(false);

  // ---- MAP LOAD FLAG ----
  const onLoad = () => {
    mapLoaded.current = true;
    drawMarker(); // draw once on load
  };

  // ---- MAP CLICK ----
  const handleMapClick = (e) => {
    const { lng, lat } = e.lngLat;
    setClickedPosition({ lat, lng });
  };

  // ---- DRAW / UPDATE MARKER ----
  const drawMarker = () => {
    const map = mapRef.current?.getMap();
    if (!map || !mapLoaded.current || !clickedPosition?.lat) return;

    const data = {
      type: "Feature",
      geometry: {
        type: "Point",
        coordinates: [clickedPosition.lng, clickedPosition.lat],
      },
    };

    if (map.getSource("selected-point")) {
      map.getSource("selected-point").setData(data);
      return;
    }

    map.addSource("selected-point", {
      type: "geojson",
      data,
    });

    map.addLayer({
      id: "selected-point-layer",
      type: "circle",
      source: "selected-point",
      paint: {
        "circle-radius": 8,
        "circle-color": "#e74c3c",
        "circle-stroke-width": 2,
        "circle-stroke-color": "#ffffff",
      },
    });
  };

  // ---- UPDATE ON POSITION CHANGE ----
  useEffect(() => {
    drawMarker();

    const map = mapRef.current?.getMap();
    if (!map || !clickedPosition?.lat) return;

    map.flyTo({
      center: [clickedPosition.lng, clickedPosition.lat],
      zoom: map.getZoom(),
      speed: 1.2,
    });
  }, [clickedPosition]);

  return (
    <Box height="180px" width="100%" borderRadius="15px" overflow="hidden">
      <Map
        ref={mapRef}
        onLoad={onLoad}
        mapStyle="http://172.20.1.20:8080/styles/basic/style.json"
        initialViewState={{
          longitude: clickedPosition?.lng || 51.3439,
          latitude: clickedPosition?.lat || 35.692,
          zoom: 13,
        }}
        onClick={handleMapClick}
        style={{ width: "100%", height: "100%" }}
      />
    </Box>
  );
};

export default MapWithAccordion;
