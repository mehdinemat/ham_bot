import { Box, Container, Text, SimpleGrid, Stack, VStack, HStack, IconButton } from '@chakra-ui/react'
import CameraCard from '../../components/card/camera-card'
import { IoIosArrowBack } from "react-icons/io";
import { Link, useParams } from "react-router-dom";
import SubLayout from '../../components/ui/sub-layout';
import { StringParam, useQueryParams, withDefault } from 'use-query-params';
import React, { useState, useRef, useEffect } from 'react'
import useWebSocket, { ReadyState } from "react-use-websocket"

import useSWR from 'swr';

const cams = [
  'cam-khz-2',
  '',
  '',
  '',
  '',
  '',
  // 'cam-khz-4'
]

const Main = () => {

  const [params, setParams] = useState(null)

  const { data: dataMobile, isLoading, error } = useSWR(`/v1/camera_manager/camera_id_lst`, { refreshInterval: 5000 })
  const { data: dataUser, isLoading: isLoadingUser, error: errorUser } = useSWR(`/v1/camera_manager/get_camera_id_to_name?all=true`, { refreshInterval: 5000 })

  // const [filters, setFilters] = useQueryParams({
  //   name: withDefault(StringParam, '') || '',
  //   phone_number: withDefault(StringParam, '') || '',
  //   id: withDefault(StringParam, '') || '',
  //   national_number: withDefault(StringParam, '') || '',
  //   city: withDefault(StringParam, '') || '',
  //   date: withDefault(StringParam, '') || ''
  // })

  // useEffect(() => {
  //   setParams({
  //     name: filters?.name,
  //     phone_number: filters?.phone_number,
  //     id: filters?.id,
  //     national_number: filters?.national_number,
  //     city: filters?.city,
  //     date: filters?.date
  //   })
  // }, [filters])


  const imgRef = useRef()
  const imgRef1 = useRef()
  const canvasRef = useRef()

  const [play, setPlay] = useState(false)
  const [play1, setPlay1] = useState(false)
  const [cameras, setCameras] = useState({})

  const { sendJsonMessage, getWebSocket, sendMessage, readyState } = useWebSocket('wss://api.d.aiengines.ir/camera/base/?authorization=ali110ali', {
    onOpen: () => console.log('connected.'),
    onClose: () => console.log('disconnected'),
    shouldReconnect: (closeEvent) => true,
    onMessage: async (msg) => {
      if (msg.data) {

        const arrayBuffer = msg.data;
        const blobObj = new Blob([arrayBuffer])
        const buf = await blobObj.arrayBuffer();
        var uint8 = new Uint8Array(buf.slice(12, 18));
        var camId = Array.from(uint8.slice(0)).map(function (byte) {
          return ('00' + byte.toString(16)).slice(-2).toUpperCase();
        }).join(':')

        let camera = cameras[camId]
        if (!camera && camId) {
          camera = { play: true }
          setCameras((prev) => ({ ...prev, [camId]: camera }))
        }

        const el = document.getElementById(camId)
        if (el) {
          if (cameras[camId]?.play) {
            // el.src = URL.createObjectURL(blobObj)
          }
        }
        // if(camId == "0C:B8:15:75:4C:1C"){
        //  play && (imgRef.current.src = URL.createObjectURL(blobObj))
        // }else{
        //  play1 && (imgRef1.current.src = URL.createObjectURL(blobObj))
        // }
      }
      // play && (imgRef.current.src = URL.createObjectURL(blobObj))
    }
  });


  useEffect(() => {
    setTimeout(() => {
      sendMessage('WEB_CLIENT')
    }, 100)
  }, [])






  return (
    <HStack w={'100%'}>
      {/* <SubLayout /> */}
      <Text mr={'300px'} color={'white'}>sdgsdgsdg</Text>
    </HStack>

  )
}

export default Main
