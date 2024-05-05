import { HStack, IconButton, SimpleGrid, Text, VStack } from '@chakra-ui/react'
import React, { useEffect, useRef, useState } from 'react'
import BasicMap from '../../components/map/BasicMap';

import SubLayout from '../../components/ui/sub-layout'
import MainLayout from '../../components/ui/main-layout'
import useQueryParams from '../../components/hooks/useQueryParams';
import useRasadCameraLocations from '../../components/hooks/useRasadCameraLocations';
import useLocationHistory from '../../components/hooks/useLocationHistory';
import { Marker, Popup, Polyline } from 'react-leaflet';
import useCameraLocations, { CAMERA_STATUS, CITY, PROVINCE } from '../../components/hooks/useCameraLocations';
import { markerGrayCircle, markerGreenCircle } from '../../components/map/icons';
import DatePicker from 'react-multi-date-picker';

const Camera = () => {
  const queryParams = useQueryParams();
  const { cameraLocations } = useRasadCameraLocations();
  const { locationHistory, getLocationHistoryOf } = useLocationHistory();

  const [start_date, set_start_date] = useState();
  const [end_date, set_end_date] = useState();

  const handleChangeDate = (e, text) => {
    let date = e.format();
    if (text == "start") {
        set_start_date(date);
    } else {
        set_end_date(date);
    }
};

const handle_markerClick = (user_id) => {
  if (start_date == null || end_date == null) return;
  const start = new Date(start_date).getTime() / 1000;
  const end = new Date(end_date).getTime() / 1000;
  getLocationHistoryOf(user_id, start, end);
}

if (queryParams == null) return <div></div>


  return (
      <HStack >
     
            {/* {mutate} */}
            <BasicMap
                    center={CITY[queryParams.get("city")]?.center || PROVINCE[queryParams.get("province")]?.center}
                    zoom={CITY[queryParams.get("city")]?.zoom || PROVINCE[queryParams.get("province")]?.zoom}
                >
                    {
                        Object.entries(cameraLocations).map((entry) => {
                            const id = entry[0];
                            const obj = entry[1];

                            const current_time = new Date().getTime();
                            const last_update_time = new Date(obj.updated_at).getTime();

                            const [lat, lon] = obj.coordinates;

                            const is_online = current_time < last_update_time + (15 * 1000);

                            const status = is_online ? CAMERA_STATUS.online : CAMERA_STATUS.offline;

                            const queryStatus = queryParams.get("status");

                            if (queryStatus != null) {
                                if (queryStatus == CAMERA_STATUS.online && !is_online) return;
                                if (queryStatus == CAMERA_STATUS.offline && is_online) return;
                            }
                            return <Marker
                               
                                position={[lat, lon]}
                            >
                                <Popup
                                    closeOnClick={false}
                                >
                                    <div className='flex flex-col'>
                                        <label className='p-1'>{`شناسه : ${id}`}</label>
                                        <label className='p-1'>{`وضعیت : ${status}`}</label>

                                        <div className="flex gap-1 items-center">

                                            <DatePicker
                                                id="end_date"
                                                style={{ width: "120px" }}
                                                // range
                                                onChange={(e) => handleChangeDate(e, "end")}
                                                // value={end_date}
                                                // dateSeparator=" تا "
                                                // calendar={persian}
                                                // locale={persian_fa}
                                                calendarPosition="bottom-right"
                                            />
                                            <label className='whitespace-pre'>تا تاریخ</label>
                                            <DatePicker
                                                id="start_date"
                                                style={{ width: "120px" }}
                                                // range
                                                onChange={(e) => handleChangeDate(e, "start")}
                                                // value={start_date}
                                                // dateSeparator=" تا "
                                                // calendar={persian}
                                                // locale={persian_fa}
                                                calendarPosition="bottom-right"
                                            />
                                            <label className='whitespace-pre'>از تاریخ</label>
                                        </div>
                                        <button
                                            onClick={
                                                (e) => handle_markerClick(obj.user_id)
                                            }
                                            className='bg-blue-600 active:bg-blue-300 p-1 my-2 rounded text-white'>{"نمایش تاریخچه"}</button>
                                    </div>
                                </Popup>
                            </Marker>

                        })
                    }

                    {locationHistory?.length > 0 && <>
                        <Polyline positions={locationHistory || []} weight={3} color={"#4a9eff"} />
                        <SnakeOverlay positions={locationHistory || []} weight={7} />
                    </>}
                </BasicMap>
        
      </HStack>

  )
}

function SnakeOverlay({ positions, weight }) {

  const TAIL = 30;
  const ref = useRef(1);
  const [head, setHead] = useState(ref.current);

  useEffect(() => {
      const interval = setInterval(() => {
          let newHead = ref.current + 1;
          if (newHead == (positions.length + TAIL)) {
              newHead = 1;
          }
          ref.current = newHead
          setHead(ref.current);
      }, 10);
      return () => {
          clearInterval(interval);
      }
  }, [])


  const lines = [];

  for (let i = 0; i < TAIL; i++) {
      const index = head - i;
      const poses = [];

      const startIndex = index - 1;
      const endIndex = head;

      for (let k = startIndex; k < endIndex; k++) {
          if (positions?.[k]) {
              poses.push(positions[k])
          }
      }
      if (poses.length > 0) {
          lines.push(<Polyline weight={weight} positions={poses} color={'#ff3d08'} opacity={0.2} />)
      }
  }

  return lines;

}

export default Camera
