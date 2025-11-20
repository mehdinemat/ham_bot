import { useState } from "react";
import {
  Box,
  Flex,
  Grid,
  GridItem,
  Text,
  Center,
  Menu,
  MenuItem,
  MenuList,
  useDisclosure,
  IconButton,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  Button,
  VStack,
  FormControl,
  FormLabel,
  Input
} from "@chakra-ui/react";
import { IoAdd } from "react-icons/io5";

export default function Home() {

  const { isOpen: isOpenAdd, onOpen: onOpenAdd, onClose: onCloseAdd } = useDisclosure()


  const data = [
    [
      { x: 'string', y: 'string', box: 'stringb', color: '#ffe5e5' },
      { x: 'string1', y: 'string', box: 'stringb', color: '#e0f7fa' },
      { x: 'string2', y: 'string', box: 'stringb', color: '#ffe0b2' },
      { x: 'string3', y: 'string', box: 'stringb', color: '#e1bee7' },
      { x: 'string4', y: 'string', box: 'stringb', color: '#c8e6c9' },
      { x: 'string5', y: 'string', box: 'stringb', color: '#d1c4e9' },
      { x: 'string6', y: 'string', box: 'stringb', color: '#f8bbd0' },
    ],
    [
      { x: 'string', y: 'string2', box: 'stringb', color: '#e0f2f1' },
      { x: 'string1', y: 'string2', box: 'stringg', color: '#ffccbc' },
      { x: 'string2', y: 'string2', box: 'stringbs', color: '#f0f4c3' },
      { x: 'string3', y: 'string2', box: 'stringb', color: '#dcedc8' },
      { x: 'string4', y: 'string2', box: 'stringbj', color: '#f5f5f5' },
      { x: 'string5', y: 'string2', box: 'stringbf', color: '#fff9c4' },
      { x: 'string6', y: 'string2', box: 'stringbh', color: '#ffebee' },
    ],
  ];

  const headerCols = data[0].map(cell => cell.x);
  const sidebarRows = data.map(row => row[0].y);

  // Context Menu Position + Cell Data
  const [menuPos, setMenuPos] = useState({ x: 0, y: 0 });
  const [activeCell, setActiveCell] = useState(null);
  const { isOpen, onOpen, onClose } = useDisclosure();

  const handleRightClick = (event, cell) => {
    event.preventDefault(); // stop browser menu

    setActiveCell(cell);
    setMenuPos({ x: event.clientX, y: event.clientY });
    onOpen();
  };

  return (
    <>
      <Flex justify="center" p="20px" w="100%">
        <Grid
          templateColumns={`150px repeat(${headerCols.length}, 1fr)`}
          templateRows={`60px repeat(${sidebarRows.length}, 150px)`}
          gap={0}
          border="1px solid #ccc"
          w="100%"
        >
          {/* Empty corner */}
          <GridItem border="1px solid #ccc" bg="white" as={Center} >
            <IconButton icon={<IoAdd size={'25px'} />} colorScheme="gray" onClick={onOpenAdd} />
          </GridItem>

          {/* Header */}
          {headerCols.map((col, i) => (
            <GridItem
              key={i}
              border="1px solid #ccc"
              bg="gray.200"
              as={Center}
              fontWeight="bold"
            >
              {col}
            </GridItem>
          ))}

          {/* Rows */}
          {data.map((row, rowIndex) => (
            <>
              <GridItem
                key={`row-${rowIndex}`}
                border="1px solid #ccc"
                bg="gray.200"
                as={Center}
                fontWeight="bold"
              >
                {sidebarRows[rowIndex]}
              </GridItem>

              {row.map((cell, colIndex) => (
                <GridItem
                  key={`cell-${rowIndex}-${colIndex}`}
                  border="1px solid gray"
                  p="4"
                  bg={cell.color}
                  onContextMenu={(e) => handleRightClick(e, cell)}
                  cursor="pointer"
                >
                  <Text fontSize="lg" fontWeight="bold">
                    {cell.box}
                  </Text>
                </GridItem>
              ))}
            </>
          ))}
        </Grid>
      </Flex>

      {/* Context Menu */}
      {isOpen && (
        <Box
          position="fixed"
          top={menuPos.y}
          left={menuPos.x}
          zIndex={1000}
          bg="white"
          boxShadow="lg"
          borderRadius="md"
          border="1px solid #ccc"
          onMouseLeave={onClose}   // auto-close when leaving
        >
          <Menu isOpen>
            <MenuList>
              <MenuItem onClick={() => alert("Clicked: " + activeCell.box)} role="group">
                <Box w={'20px'} h={'20px'} bgColor={'red'} borderRadius={'3px'} shadow={'sm'} border={'1px'} borderColor={'gray'} ml={'10px'} />
                <Text>غیرممکن</Text>
              </MenuItem>
              <MenuItem onClick={() => alert("Cell X: " + activeCell.x)}>
                <Box w={'20px'} h={'20px'} bgColor={'red'} borderRadius={'3px'} shadow={'sm'} border={'1px'} borderColor={'gray'} ml={'10px'} />
                <Text>بدون پیامک</Text>
              </MenuItem>
              <MenuItem onClick={() => alert("Cell Y: " + activeCell.y)}>
                <Box w={'20px'} h={'20px'} bgColor={'red'} borderRadius={'3px'} shadow={'sm'} border={'1px'} borderColor={'gray'} ml={'10px'} />
                <Text>با پیامک</Text>
              </MenuItem>
              <MenuItem onClick={() => alert("Color: " + activeCell.color)}>
                <Box w={'20px'} h={'20px'} bgColor={'red'} borderRadius={'3px'} shadow={'sm'} border={'1px'} borderColor={'gray'} ml={'10px'} />
                <Text> محل اختلاف</Text>
              </MenuItem>
            </MenuList>
          </Menu>
        </Box>
      )}

      <Modal isOpen={isOpenAdd} onClose={onCloseAdd}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>معضل</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack>
              <FormControl>
                <FormLabel>نام کلاس:</FormLabel>
                <Input />
              </FormControl>
              <FormControl>
                <FormLabel>نام مختصر:</FormLabel>
                <Input />
              </FormControl>
              <FormControl>
                <FormLabel>نام فیلد:</FormLabel>
                <Input />
              </FormControl>
            </VStack>
          </ModalBody>

          <ModalFooter>
            <Button variant='ghost'>ثبت</Button>
            <Button colorScheme='blue' mr={3} onClick={onCloseAdd}>
              بستن
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
