import React, { useState } from 'react'
import MainLayout from '../../components/ui/main-layout'
import { Box, Button, Image, Input, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Stack, Table, Tbody, Td, Th, Thead, Tr, useDisclosure, VStack } from '@chakra-ui/react';
import { BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params';

const Main = () => {

  const [filters, setFilters] = useQueryParams({
    menu: withDefault(BooleanParam, true),
    province: withDefault(StringParam, 'قم'),
    page: withDefault(NumberParam, 1)
  });

  const { isOpen, onOpen, onClose } = useDisclosure();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [people, setPeople] = useState([]);

  const handleSubmit = async () => {
    if (!imageFile || !firstName || !lastName) return;

    const formData = new FormData();
    formData.append('first_name', firstName);
    formData.append('last_name', lastName);
    formData.append('image', imageFile);

    // Send to API (replace with your real endpoint)
    const res = await fetch('/api/submit', {
      method: 'POST',
      body: formData,
    });

    const result = await res.json();
    setPeople([...people, { firstName, lastName, imageUrl: result.imageUrl }]); // Assuming your API returns imageUrl
    onClose();
    setFirstName('');
    setLastName('');
    setImageFile(null);
  };


  return (
    <MainLayout>
      <VStack bgColor={'white'} height={'100%'} marginRight={(filters?.menu && window.innerWidth > 900) ? '250px' : '50px'} transition={'.5s'} paddingY={'20px'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={(filters?.menu && window.innerWidth > 900) ? 'calc( 100% - 250px )':'calc( 100% - 50px )'} gap={'20px'} overflow={'auto'} justifyContent={'space-between'}>
      <Box as={Stack} alignItems={'start'} p={6}  w={'100%'}>
        <Button colorScheme="blue" onClick={onOpen} mb={4}>
          افزودن هویت
        </Button>

        <Table variant={'striped'} w={'100%'}>
          <Thead>
            <Tr>
              <Th>تصویر</Th>
              <Th>نام</Th>
              <Th>نام خانوادگی</Th>
            </Tr>
          </Thead>
          <Tbody>
            {people.map((person, idx) => (
              <Tr key={idx}>
                <Td>
                  <Image boxSize="50px" objectFit="cover" src={person.imageUrl} alt="person" />
                </Td>
                <Td>{person.firstName}</Td>
                <Td>{person.lastName}</Td>
              </Tr>
            ))}
          </Tbody>
        </Table>

        <Modal isOpen={isOpen} onClose={onClose}>
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>افزودن هویت جدید</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <Input
                placeholder="نام"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                mb={3}
              />
              <Input
                placeholder="نام خانوادگی"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                mb={3}
              />
              <Input
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
              />
            </ModalBody>

            <ModalFooter>
              <Button onClick={onClose}>انصراف</Button>
              <Button colorScheme="blue" mr={3} onClick={handleSubmit}>
                ارسال
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </Box>
    </VStack>
    </MainLayout >
  )
}

export default Main
