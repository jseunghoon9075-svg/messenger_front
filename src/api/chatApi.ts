import axios from "axios";
import type { Message } from "../types/chat";


const api = axios.create({
    baseURL: "http://localhost:10000/api",
});

export const sendMessage = (message : Message) => {
    return api.post("/chat/messages", message);
};

export const getChatHistory = (roomId: number) => {
    return api.get(`/chat/rooms/${roomId}/messages`);
};

export const getMyRooms = (userId: string) => {
    return api.get(`/chat/rooms?userId=${userId}`);
};