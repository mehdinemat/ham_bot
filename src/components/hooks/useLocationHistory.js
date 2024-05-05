import { useEffect, useState } from 'react';
import { getLocationHistory } from '../../api';
import gpsHistory from "../../api/samples/trips.json";

const SAMPLE_LOCATION_HISTORY = gpsHistory[0].distance_props.temp_points.map((i) => [i[1], i[0]]);

const useLocationHistory = () => {
    const [locationHistory, setLocationHistory] = useState([]);

    const getLocationHistoryOf = (user_id, start, end) => {
        if (user_id == 33) {
            setLocationHistory(SAMPLE_LOCATION_HISTORY)
            return;
        }
        getLocationHistory(user_id, start, end).then(({ data }) => {
            setLocationHistory(data.data?.map((item) => { return item.location }) || [])
        }).catch((e) => {
            console.log(e);
        })
    }

    useEffect(() => {
        // getRecentLocation().then(({ data }) => {
        //     setLocationHistory(data)
        // }).catch((e) => {
        //     console.log(e);
        // })
    }, [])
    return { locationHistory, getLocationHistoryOf };
};

export default useLocationHistory;