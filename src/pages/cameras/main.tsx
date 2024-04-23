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

 






  return (
    <HStack>
      <Text color={'white'} mr={'400px'}>dsfgsd</Text>
    </HStack>

  )
}

export default Main
