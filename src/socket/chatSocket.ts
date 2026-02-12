import { Client } from "@stomp/stompjs";
import type { Message } from "../types/chat";
import SockJS from "sockjs-client";


let stompClient: Client;

export const connectSocket = (
    roomId: number,
    onMessageReceived: (message: Message) => void
) => {
    const socket = new SockJS("http://localhost:10000/ws");

    stompClient = new Client({
        webSocketFactory: () => socket as any,
        reconnectDelay: 5000,
    });

    stompClient.onConnect = () => {
        console.log("Connected to WebSocket");

        stompClient.subscribe(`/topic/room/${roomId}`, (message) => {
            const body: Message = JSON.parse(message.body);
            onMessageReceived(body);
        });
    };
    
    stompClient.activate();
};

export const sendSocketMessage = (message: Message) => {
    if(!stompClient || !stompClient.connected) {
        console.error("STOMP 연결 안 됨");
        return;
    }
    stompClient.publish({
        destination: "/app/chat.send",
        body: JSON.stringify(message),
    });
};

export const disconnectSocket = () => {
    if(stompClient) {
        stompClient.deactivate();
    }
};