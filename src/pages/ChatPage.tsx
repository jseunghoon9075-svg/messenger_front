

import { useEffect, useState } from 'react';
import type { ChatRoom, Message } from '../types/chat';
import { getChatHistory, getMyRooms } from '../api/chatApi';
import { connectSocket, sendSocketMessage } from '../socket/chatSocket';

const ChatPage = () => {

    console.log("ChatPage 렌더됨");
    const roomId = 1;
    const userId = "alslrnf";

    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [rooms, setRooms] = useState<ChatRoom[]>([]);
    const [currentRoomId, setCurrentRoomId] = useState<number | null>(null);


    useEffect(() => {
        getMyRooms(userId).then((res) => {
            setRooms(res.data);
        });
    }, []);

    useEffect(() => {
        if (!currentRoomId) return;

        // 기존 메세지 불러오기
        getChatHistory(currentRoomId).then((res) => {
            setMessages(res.data);
        });

        connectSocket(currentRoomId, (message) => {
            setMessages((prev) => [...prev, message]);
        })
    }, [currentRoomId]);

    const handleSend = () => {
        const message: Message = {
            chatRoomId: currentRoomId!,
            userId,
            content: input,
        }
        sendSocketMessage(message);
        setInput("");
    };

    const handleRoomClick = (roomId: number) => {

        setCurrentRoomId(roomId);
    }


    return (
        <div style={{ display: "flex" }}>
            <div style={{ width: "30%", borderRight: "1px solid gray" }}>
                <h3>채팅방 목록</h3>
                {rooms.map((room) => (
                    <div
                        key={room.chatRoomId}
                        onClick={() => handleRoomClick(room.chatRoomId)}
                        style={{ cursor: "pointer", padding: "10px" }}
                    >
                        {room.chatRoomName}
                    </div>
                ))}
            </div>

            <div style={{ width: "70%", padding: "10px" }}>
                {currentRoomId && (
                    <>
                        <h2>Room {currentRoomId}</h2>
                        {messages.map((message, index) => (
                            <div key={index}>
                                <b>{message.userId}:</b> {message.content}
                            </div>
                        ))}

                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                        />
                        <button onClick={handleSend}>Send</button>
                    </>
                )}
            </div>
        </div>
    );
};

export default ChatPage;