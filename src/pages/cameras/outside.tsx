import { HStack, SimpleGrid, Text, VStack } from '@chakra-ui/react'
import CameraCard from '../../components/card/camera-card'
import Pagination from '../../components/Pagination'
import SubLayout from '../../components/ui/sub-layout'
import React, { useState, useRef, useEffect } from 'react'
import useWebSocket, { ReadyState } from "react-use-websocket"
import MainLayout from '../../components/ui/main-layout'
const OutSide = () => {
  const handlePageChange = (pageNumber) => {
    // setCurrentPage(pageNumber);
    // setFilters({ page: pageNumber })
    // You can also fetch data from backend based on the selected page number
  };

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
            el.src = URL.createObjectURL(blobObj)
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

  const handleTogglePlay = (camId) => {
    console.log(cameras, 'this is cam')
    setCameras({ ...cameras, [camId]: { play: !cameras[camId].play } }
    )
  }

  const handleCapturePicture = () => {

    const height = imgRef.current.clientHeight;
    const width = imgRef.current.clientWidth;

    canvasRef.current.setAttribute("width", width)
    canvasRef.current.setAttribute("height", height)

    const ctx = canvasRef.current.getContext('2d')
    ctx.drawImage(imgRef.current, 0, 0, width, height)
    let URL = canvasRef.current.toDataURL()
  }

  return (
    <MainLayout>
      <HStack>
        <SubLayout />
        <VStack marginRight={'500px'} paddingY={'30px'} px={'20px'} overflowY={'scroll'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} h={'100vh'} gap={'20px'} w={'100%'}>
          <HStack w={'100%'} justifyContent={'space-between'}>
            <Text color={'white'} w={'100%'} textAlign={'start'} fontSize={'22px'}>دوربین های آنلاین خارجی</Text>

          </HStack>
          <VStack h={'100%'} justifyContent={'space-between'} w={'100%'}>
            <SimpleGrid columns={[2, 2, 2]} spacing={8} w={'100%'}  >
              {Object.keys(cameras)?.map(camId =>
                <CameraCard type={'external'} id={camId} />

              )}
            </SimpleGrid>
            {/* <Pagination currentPage={2}
            totalPages={20}
            onPageChange={handlePageChange}
          /> */}
          </VStack>
        </VStack>
      </HStack>
    </MainLayout>

  )
}

export default OutSide
