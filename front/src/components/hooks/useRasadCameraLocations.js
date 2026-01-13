import { useEffect, useRef, useState } from "react";
import useSWR from "swr";

export default function useRasadCameraLocations({ filters }) {

  const { data: dataOnline, isLoading: isLoadingOnline } = useSWR(
    `/v2/stream/camera_manager?kind=${filters?.kind}&province=${filters?.province}&city=${filters?.city}`,
    null,
    { refreshInterval: 3000 }
  );

  const cameraLocationRef = useRef({});
  const [cameraLocations, setCameraLocations] = useState({});

  const updateCameraLocations = (state) => {
    const safeState = state || {}; // ensure never null

    cameraLocationRef.current = safeState;
    setCameraLocations(safeState);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (!dataOnline) return;

      const newData = {};
      dataOnline?.forEach((obj) => {
        newData[obj.camera_id] = {
          id: obj.camera_id,
          user_id: obj.id,
          name: obj?.name_1,
          is_streaming: obj?.is_streaming,
          kind: obj?.kind,
          province: obj?.province,
          city: obj?.city,
          status: obj?.status,
          type: "online",
          updated_at: Date.now(),
          coordinates: obj.last_location || obj.location_offline,
        };
      });

      updateCameraLocations({
        // ...(cameraLocationRef.current || {}),
        ...(newData || {}),
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [dataOnline]);

  useEffect(() => {
    const list = dataOnline?.data;
    if (list == null) return;
    const cameras = {};
    list.map((obj) => {
      if (obj.location_offline == null) {
        return;
      }
      cameras[obj.camera_id] = {
        id: obj.camera_id,
        user_id: obj.id,
        name: obj?.name_1,
        is_streaming: obj?.is_streaming,
        kind: obj?.kind,
        province: obj?.province,
        city: obj?.city,
        status: obj?.status,
        type: "ofline",
        updated_at: new Date().getTime(),
        coordinates: obj.last_location || obj.location_offline,
      };
    });
    updateCameraLocations(cameras);
    // initOnlineUserData();
  }, [isLoadingOnline, dataOnline]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      updateCameraLocations({ ...cameraLocationRef.current });
    }, 1000);
    return () => clearTimeout(timeout);
  });

  return {
    cameraLocations,
  };
}
