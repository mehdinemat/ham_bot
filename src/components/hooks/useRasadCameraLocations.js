import { useEffect, useRef, useState } from "react";
import { getAllCameras, getOnlineUsers } from "../../api";
import { NotificationController } from "../utils/notificationController";

export default function useRasadCameraLocations() {

    const cameraLocationRef = useRef({});
    const [cameraLocations, setCameraLocations] = useState({});

    const updateCameraLocations = (state) => {
        cameraLocationRef.current = state;
        setCameraLocations(cameraLocationRef.current);

    }

    function initOnlineUserData() {
        setInterval(() => {
            getOnlineUsers().then(({ data }) => {
                const list = data;
                if (list == null) return;
                const newData = {};
                list.map((obj) => {
                    newData[obj.cam_id] = {
                        id: obj.cam_id,
                        user_id: obj.user_id,
                        updated_at: new Date().getTime(),
                        coordinates: obj.location,
                    }
                })
                updateCameraLocations({ ...cameraLocationRef.current, ...newData });
            }).catch((e) => {
                NotificationController.showError(e.message)
            })
        }, 5000)
    }

    useEffect(() => {
        getAllCameras()
            .then(({ data }) => {
                const list = data;
                if (list == null) return;
                const cameras = {};
                list.map((obj) => {
                    if (obj.location == null) {
                        return;
                    }
                    cameras[obj.cam_id] = {
                        id: obj.cam_id,
                        user_id: obj.user_id,
                        updated_at: obj.timestamp,
                        coordinates: obj.location,
                    }
                })
                updateCameraLocations(cameras);
                initOnlineUserData();
            })
            .catch((e) => {
                NotificationController.showError(e.message)
            })
    }, [])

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