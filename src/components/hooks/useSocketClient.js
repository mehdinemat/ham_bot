import React, { useEffect, useRef } from 'react';
import { io } from "socket.io-client";
import { BASE_URL } from '../api';


const useSocketClient = (props = { events: {} }) => {

    const socket = useRef();


    useEffect(() => {
        socket.current = io(BASE_URL, {
            reconnectionDelayMax: 10000,
        });
        socket.current.on("connect", () => {
            socket.current.emit("ask_join_rooms", { rooms: ["admins"] })
        })

        Object.keys(props.events).map((key) => {
            socket.current.on(key, props.events[key]);
        });

        socket.current.connect();

        return () => {
            Object.keys(props.events).map((key) => {
                socket.current.off(key, props.events[key]);
            });
        }
    }, []);

    return socket.current;
};

export default useSocketClient;