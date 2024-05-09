import React, { useEffect, useState } from 'react'
import { MapContainer, Marker, Popup, TileLayer, useMap, Polyline, Tooltip } from 'react-leaflet'
import BasicMap from '../../components/map/BasicMap';
import { useLocation, useParams } from "react-router-dom";
import axios from 'axios';
// import { BASE_URL } from '../api';
import useSWR, { mutate } from 'swr';
import { Box } from '@chakra-ui/react';
import { IoAdd } from 'react-icons/io5';
import { markerGrayCircle, markerGreenCircle } from '../../components/map/icons';
import { useSearchParams } from 'react-router-dom';

// import api from '../lib/api';

// const fetcher = url => axios.get(BASE_URL + url, {
//   headers: {
//     Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
//   }
// }).then(res => res.data)

const ShowLoc = ({ id }) => {
  console.log('this is true')
  // const { data: dataCoordin, isLoading: isLoadingCoordin, error: errorCoordin } = useSWR(`/v1/camera_manager/camera_location?video_id=${id}`, { refreshInterval: 5000, populateCache: true })
  const [isMapReady, setMapReady] = useState(false);

  const [searchParams] = useSearchParams();
  console.log(searchParams?.id)
  const { data: dataMultiCoordi, isLoading: isLoadingMultiCoordi, error: errorMultiCoordi } = useSWR((id || searchParams?.id) && `/v1/camera_manager/find_video_from_identity?identity_id=${id || searchParams?.id}`)

  const { data: dataCoordin2, isLoading: isLoadingCoordin2, error: errorCoordin2 } = useSWR(dataMultiCoordi?.data && `/v1/camera_manager/camera_location?video_id=${dataMultiCoordi?.data.toString()}`)



  return (
    <Box alignItems={'center'} justifyContent={'center'} h={'100%'} w={'100%'}>
      {
        (dataCoordin2?.[0]?.location?.lon && <BasicMap center={[dataCoordin2?.[0]?.location?.lat, dataCoordin2?.[0]?.location?.lon]}  zoom={Object.keys(dataCoordin2)?.length > 1 ? 10 : 13}>

          {

            dataCoordin2?.map((item) => (
              <Marker
                icon={markerGreenCircle}
                eventHandlers={{
                }}
                position={[item?.location?.lat, item?.location?.lon]}
              >
                <Popup>کاربر هدف</Popup>
                <Tooltip >
                  <span style={{ textAlign: 'right', width: '50%', display: 'flex' }}> : مختصات جغرافیایی  <br /> {`${item?.location?.lat} - ${item?.location?.lon}`}</span>
                </Tooltip>
              </Marker>
            ))
          }

        </BasicMap>)
        //35.7390767 and 51.4093442
      }
    </Box>
  )
}

export default ShowLoc
