import Map from "react-map-gl/maplibre";
import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { createRoot } from "react-dom/client";
import { VStack, Text, Icon } from "@chakra-ui/react";
import { PiSecurityCameraLight } from "react-icons/pi";

// RTL Support
maplibregl.setRTLTextPlugin(
  "https://unpkg.com/@mapbox/mapbox-gl-rtl-text@0.2.3/mapbox-gl-rtl-text.js",
  null,
  true
);

function BasicMapOffline({ center, zoom, markers = [] }) {
  const mapRef = useRef(null);
  const mapLoaded = useRef(false);
  const popupRef = useRef(null);

  const onLoad = () => {
    mapLoaded.current = true;

    const map = mapRef.current.getMap();

    // 🎯 CLICK EVENT
    map.on("click", "markers-layer", (e) => {
      const feature = e.features[0];
      const { coordinates } = feature.geometry;
      const props = feature.properties;

      // Remove old popup
      if (popupRef.current) {
        popupRef.current.remove();
      }

      // Create popup container
      const popupNode = document.createElement("div");
      const root = createRoot(popupNode);
      root.render(
        <VStack spacing={1} align="start" shadow={"sm"} border={"1px"}>
          <Icon as={PiSecurityCameraLight} fontSize={"25px"} />
          <Text fontWeight="bold">شناسه: {props.id}</Text>
          <Text>نام دوربین: {props?.name}</Text>
          <Text>وضعیت: {props?.status}</Text>
          <Text>وضعیت برخط بودن: {props?.type}</Text>
          <Text>نوع: {props?.kind}</Text>
        </VStack>
      );

      // Create popup
      popupRef.current = new maplibregl.Popup({ offset: 15 })
        .setLngLat(coordinates)
        .setDOMContent(popupNode)
        .addTo(map);
    });

    // Change cursor on hover
    map.on("mouseenter", "markers-layer", () => {
      map.getCanvas().style.cursor = "pointer";
    });

    map.on("mouseleave", "markers-layer", () => {
      map.getCanvas().style.cursor = "";
    });
  };

  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (!map || !mapLoaded.current) return;

    const features = markers
      .filter((m) => Number.isFinite(m.lat) && Number.isFinite(m.lon))
      .map((m) => ({
        type: "Feature",
        geometry: {
          type: "Point",
          coordinates: [m.lon, m.lat],
        },
        properties: {
          id: m.id,
          type: m.type,
          data: m.data,
        },
      }));

    const geojson = {
      type: "FeatureCollection",
      features,
    };

    if (map.getSource("markers")) {
      map.getSource("markers").setData(geojson);
      return;
    }

    map.addSource("markers", {
      type: "geojson",
      data: geojson,
    });

    map.addLayer({
      id: "markers-layer",
      type: "circle",
      source: "markers",
      paint: {
        "circle-radius": 7,
        "circle-color": [
          "case",
          ["==", ["get", "type"], "online"],
          "#2ecc71",
          "#7f8c8d",
        ],
        "circle-stroke-width": 1,
        "circle-stroke-color": "#ffffff",
      },
    });
  }, [markers]);

  return (
    <Map
      ref={mapRef}
      onLoad={onLoad}
      mapStyle="http://172.20.1.20:8080/styles/basic/style.json"
      initialViewState={{
        longitude: center?.[1] ?? 51.3439,
        latitude: center?.[0] ?? 35.692,
        zoom: zoom ?? 12,
      }}
      style={{ width: "100%", height: "100%" }}
    />
  );
}

export default BasicMapOffline;
