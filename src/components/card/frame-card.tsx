import React from 'react'
import { Card, CardHeader, CardBody, CardFooter, Image, Stack, Heading, Text, Divider, ButtonGroup, Button, VStack, HStack, IconButton, Grid, GridItem } from '@chakra-ui/react'
import convertToPersianNumber from '../lib/convertPersianNumber'
import { IoCheckmark, IoDownloadOutline, IoBandageOutline } from "react-icons/io5";
import { AiOutlineDelete } from "react-icons/ai";
import { IoMdLocate } from "react-icons/io";

const cdn = 'https://cdn.d.aiengines.ir/'

const FrameCard = () => {
  return (
    <Card maxW='md' borderRadius={'5px'}>
      <CardBody p={0} as={VStack} backgroundColor={'#404099'} borderRadius={'5px'}>
        <Grid
          h='200px'
          p={'5px'}
          templateRows='repeat(2)'
          templateColumns='repeat(2, 1fr)'
          gap={2}
          height={'100%'}
        >
          <GridItem rowSpan={2} as={Stack} position={'relative'}>
            <Image
              border={'1px'}
              borderColor={'white'}
              w={'200px'}
              h={'100%'}
              fit={'cover'}
              src='https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80'
              alt='Green double couch with wooden legs'
              borderRadius='md'
            />
            <VStack position={'absolute'} bottom={'0'} p={2} w={'100%'} alignItems={'start'}>
              <Text color={'white'}>سوپر رزولوشن</Text>
              <Text color={'white'} fontSize={'xs'}>زمان: {convertToPersianNumber('1402/1/2_20:42:23')}</Text>
              <HStack>
                <Text color={'white'}>حجاب ناقص</Text>
                <Text borderRight={'1px'} pr={'5px'} color={'white'}>زن</Text>
              </HStack>
            </VStack>

          </GridItem>
          <GridItem height={'100%'} as={Stack} position={'relative'}>
            <Image
              height={'100%'}
              border={'1px'}
              borderColor={'white'}
              w={'200px'}
              fit={'cover'}
              src='https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80'
              alt='Green double couch with wooden legs'
              borderRadius='md'
            />
          </GridItem>
          <GridItem height={'100%'} as={Stack} position={'relative'}>
            <Image
              height={'100%'}
              border={'1px'}
              borderColor={'white'}
              w={'200px'}
              fit={'cover'}
              src='https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80'
              alt='Green double couch with wooden legs'
              borderRadius='md'
            />
            <Text position={'absolute'} bottom={'0'} p={2} color={'white'}>سوپر رزولوشن</Text>
          </GridItem>

        </Grid>
      </CardBody>
    </Card>
  )
}

export default FrameCard
