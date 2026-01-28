import React, {createContext, useState, useEffect, useContext, useRef} from 'react';
import { HubConnectionBuilder } from '@microsoft/signalr';
import {formatTime, getUserFromToken} from "../utils/utils.js";

const SignalRContext = createContext();

export const SignalRProvider = ({ children }) => {
    const [connection, setConnection] = useState(null);
    const [messages, setMessages] = useState([]);
    const [currentRoomId, setCurrentRoomId] = useState(null);

    const currentRoomIdRef = useRef(null);
    const SIGNALR_URL = `${import.meta.env.VITE_API_BASE_URL}/chat`;

    useEffect(() => {
        currentRoomIdRef.current = currentRoomId;
    }, [currentRoomId]);

    useEffect(() => {
        const newConnection = new HubConnectionBuilder()
            .withUrl(SIGNALR_URL, {
                accessTokenFactory: () => {
                    // Lấy token raw từ localStorage (hoặc nơi bạn lưu token lúc đăng nhập)
                    const token = localStorage.getItem("accessToken");
                    return token || "";
                }
            })
            .withAutomaticReconnect()
            .build();

        setConnection(newConnection);
    }, []);

    useEffect(() => {
        if (connection && connection.state === 'Disconnected') {
            connection.start()
                .then(() => {
                    console.log('Connected!');

                    connection.on('ReceiveMessage', (msg) => {
                        handleReceiveMessage(msg);
                    });
                })
                .catch(e => console.log('Connection failed: ', e));
        }
    }, [connection, currentRoomId]);

    const handleReceiveMessage = (rawMessage) => {

        const user = getUserFromToken();
        const myId = user ? user["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"] : null;
        const activeRoomId = currentRoomIdRef.current;

        if (activeRoomId && String(rawMessage.roomId) === String(activeRoomId)) {

            const formattedMessage = {
                id: rawMessage.id,
                content: rawMessage.messageContent,
                time: formatTime(rawMessage.createdAt || new Date()),
                isMine: (Number(rawMessage.userId) === Number(myId)) || (Number(rawMessage.customerId) === Number(myId))
            };
            setMessages((prev) => {
                if (prev.some(m => m.id === formattedMessage.id)) return prev;
                return [...prev, formattedMessage];
            });
        }
    };

    return (
        <SignalRContext.Provider value={{
            connection,
            messages,
            setMessages,
            setCurrentRoomId,
            currentRoomId
        }}>
            {children}
        </SignalRContext.Provider>
    );
};

export const useSignalR = () => {
    const context = useContext(SignalRContext);

    if (context === undefined) {
        throw new Error("useSignalR must be used within a SignalRProvider");
    }

    return context;
};