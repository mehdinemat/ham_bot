import { Stack, Tag, Text, VStack } from '@chakra-ui/react';
import { useEffect, useState } from 'react';

const WebSocketClient = () => {
  const [message, setMessage] = useState(null);
  const [socket, setSocket] = useState(null);
  const [errorList, setErrorList] = useState(['error_one', 'error_two'])

  useEffect(() => {

    const id = "exampleId";

    const socket = new WebSocket('ws://192.168.10.52:6789');

    setSocket(socket);

    socket.onopen = () => {
      console.log('connected');
      socket.send(id);
    };


    socket.onmessage = (event) => {
      setMessage(event.data);
    };

    socket.onclose = () => {
      console.log('onclose');
    };

    socket.onerror = (error) => {
      console.log(`WebSocket error: ${error}`, error);
      // setErrorList([...errorList, error])
    };

    return () => {
      console.log('close');
      socket.close();
    };
  }, []);

  return (
    <Stack>
      <VStack gap={'10px'}>
        {
          errorList?.map((item) => (
            <Tag colorScheme='red' gap={2}>
              {item}
            </Tag>
          ))
        }
      </VStack>
      <Text>{message ? message : 'در حال اتصال'}</Text>
    </Stack>
  );
};

export default WebSocketClient;
