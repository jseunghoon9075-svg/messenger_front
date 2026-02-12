
// 타입 먼저
export interface Message {
    chatRoomId: number;
    userId: String;
    content: String;
}

export interface ChatRoom {
    chatRoomId: number;
    chatRoomName: String;
}