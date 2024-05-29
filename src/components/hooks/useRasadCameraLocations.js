import { useEffect, useRef, useState } from "react";
import useSWR from "swr";

export default function useRasadCameraLocations() {

    const { data: dataAll, isLoading: isLoadingAll } = useSWR(`/v2/stream/camera_manager?kind=all`, null, { refreshInterval: 3000 })
    const { data: dataOnline, isLoading: isLoadingOnline } = useSWR(`/v2/stream/camera_manager?kind=online&is_stuck_response=true`, null, { refreshInterval: 3000 })

    const cameraLocationRef = useRef({});
    const [cameraLocations, setCameraLocations] = useState({});

    const updateCameraLocations = (state) => {
        cameraLocationRef.current = state;
        setCameraLocations(cameraLocationRef.current);
    }

    useEffect(() => {
        console.log(dataOnline?.data, 'this is online')
        setInterval(() => {
            const list = dataOnline?.data;
            if (dataOnline?.data == null) return;
            console.log(dataOnline?.data)
            const newData = {};
            dataOnline?.data.map((obj) => {
                console.log(obj)
                newData[obj.camera_id] = {
                    id: obj.camera_id,
                    user_id: obj.id,
                    type: 'online',
                    updated_at: new Date().getTime(),
                    coordinates: obj.last_location || obj?.location_offline,
                }
            })
            updateCameraLocations({ ...cameraLocationRef.current, ...newData });
        }, 3000);
    }, [dataOnline?.data])



    useEffect(() => {
        const list = dataAll?.data;
        if (list == null) return;
        const cameras = {};
        console.log(dataAll?.data)
        list.map((obj) => {
            if (obj.location_offline == null) {
                return;
            }
            cameras[obj.camera_id] = {
                id: obj.camera_id,
                user_id: obj.id,
                type: 'ofline',
                updated_at: new Date().getTime(),
                coordinates: obj.last_location || obj.location_offline,
            }
        })
        updateCameraLocations(cameras);
        // initOnlineUserData();

    }, [isLoadingAll])

    useEffect(() => {
        const timeout = setTimeout(() => {
            updateCameraLocations({ ...cameraLocationRef.current });
        }, 1000)
        return () => clearTimeout(timeout)
    })

    return {
        cameraLocations
    };
}