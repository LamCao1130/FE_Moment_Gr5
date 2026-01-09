import React, {useEffect, useState, useRef} from "react";
import "../styles/chat.css";
import apiChat from "../services/ChatServices.js";
import {formatTime, getUserFromToken} from "../utils/utils.js";
import chatServices from "../services/ChatServices.js";
import {useSignalR} from "../context/SignalRContext.jsx";

const RoomList = ({onSelectRoom, activeRoomId}) => {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRooms = async () => {
            try {
                setLoading(true);
                const data = await apiChat.getAllChat();
                setRooms(data);
            } catch (error) {
                console.error("Lỗi tải danh sách chat:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchRooms();
    }, []);

    if (loading) return <div className="chat-list"><p style={{padding: 20}}>Đang tải danh sách...</p></div>;

    return (
        <div id="list-friends" className="chat-list">
            {rooms.map((room) => (
                <div
                    key={room.roomId}
                    className={`chat-item ${activeRoomId === room.roomId ? 'active' : ''}`}
                    onClick={() => onSelectRoom(room)}
                >
                    <img
                        src="/user.png"
                        alt="User"
                    />
                    <div className="chat-info">
                        <h4>{room.displayName ?? "Người dùng không xác định"}</h4>
                        <p>{room.lastMessage || "Bắt đầu cuộc trò chuyện"}</p>
                        {room.status != null && <div className="friend-status-bubble">{room.status}</div>}
                    </div>
                    <span className="time">
                        {room.lastTime ? new Date(room.lastTime).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit'
                        }) : ""}
                    </span>
                    {room.unreadCount > 0 && (
                        <div className="friend-status-bubble">{room.unreadCount}</div>
                    )}
                </div>
            ))}
        </div>
    );
};

const ChatWindow = ({room}) => {
    const {connection, messages, setMessages, setCurrentRoomId} = useSignalR();
    // const [messages, setMessages] = useState([]);
    const [inputValue, setInputValue] = useState("");
    const messagesEndRef = useRef(null);

    useEffect(() => {
        if (!room) return;
        setCurrentRoomId(room.roomId);

        const joinChatRoom = async () => {
            if (connection && connection.state === "Connected") {
                try {
                    await connection.invoke("JoinRoom", room.roomId.toString());
                } catch (err) {
                    console.error("Lỗi Join Room:", err);
                }
            }
        };
        joinChatRoom();

        const fetchMessages = async () => {
            const ms = await apiChat.getMessages(room.roomId);
            const user = getUserFromToken();
            const userId =
                user[
                    "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"
                    ];

            const formatted = (ms ?? []).map(message => ({
                id: message.messageId,
                content: message.messageContent,
                isMine: Number(message.senderId) === Number(userId),
                time: formatTime(message.createdAt),
            }));
            setMessages(formatted);
        };
        fetchMessages();

        return () => {
            if (connection && connection.state === "Connected") {
                console.log("Rời phòng:", room.roomId);
                connection.invoke("LeaveRoom", room.roomId.toString())
                    .catch(err => console.error("Lỗi Leave Room", err));
            }
            setCurrentRoomId(null);
        };
    }, [room?.roomId]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({behavior: "smooth"});
    }, [messages]);

    const handleSendMessage = async () => {
        if (!inputValue.trim()) return;

        const contentToSend = inputValue;
        setInputValue("");

        const responseData = await chatServices.sendMessage(room.roomId, contentToSend);

        const newMessage = {
            id: responseData.messageId || Date.now(),
            content: contentToSend,
            isMine: true,
            time: formatTime(new Date())
        };

        // setMessages((prevMessages) => [...prevMessages, newMessage]);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') handleSendMessage();
    };

    if (!room) {
        return (
            <section className="chat-window-panel" style={{alignItems: 'center', justifyContent: 'center'}}>
                <p>Chọn một cuộc trò chuyện để bắt đầu</p>
            </section>
        );
    }

    return (
        <section className="chat-window-panel">
            <div className="chat-header">
                <div className="header-user">
                    <img
                        src="/user.png"
                        alt="Avatar"
                    />
                    <div>
                        <h3 id="chatWithName">User {room.userReceiveId || "Unknown"}</h3>
                        <span className="active-status">Đang hoạt động</span>
                    </div>
                </div>
                <div className="header-actions">
                    <button className="icon-btn"><i className="ri-phone-line"></i></button>
                    <button className="icon-btn"><i className="ri-more-2-fill"></i></button>
                </div>
            </div>

            <div className="messages-area" id="messagesArea">
                {messages.map((msg) => (
                    <div key={msg.id} className={`message ${msg.isMine ? 'sent' : 'received'}`}>
                        <p>{msg.content}</p>
                        <span className="msg-time">{msg.time}</span>
                    </div>
                ))}
                <div ref={messagesEndRef}/>
            </div>

            <div className="chat-input-area">
                <button className="attach-btn"><i className="ri-add-circle-line"></i></button>
                <input
                    type="text"
                    placeholder="Nhập tin nhắn..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyPress}
                />
                <button className="send-btn" onClick={handleSendMessage}>
                    {/*<i className="ri-send-plane-fill"></i>*/}
                    <img src="/icons/send.png" alt="send" style={{
                        width: 25,
                    }}/>
                </button>
            </div>
        </section>
    );
};

export default function Chat() {
    const [selectedRoom, setSelectedRoom] = useState(null);
    const [activeTab, setActiveTab] = useState('friends'); // 'friends' | 'community'

    const [myStatus, setMyStatus] = useState("");
    const [isEditingStatus, setIsEditingStatus] = useState(false);

    useEffect(() => {
        const fetchStatus = async () => {
            try {
                const data = await chatServices.getStatus();
                if (data && data.status) {
                    setMyStatus(data.status);
                }
            } catch (error) {
                console.error("Lỗi lấy status:", error);
            }
        };

        fetchStatus();
    }, []);

    const handleSaveStatus = () => {
        chatServices.updateStatus(myStatus.trim());
        setIsEditingStatus(false);
    };

    const handleKeyDownStatus = (e) => {
        if (e.key === 'Enter') {
            handleSaveStatus();
        }
    };

    return (
        <div className="chat-layout">
            <section className="chat-sidebar-panel">
                <div
                    className={`my-status-box ${isEditingStatus ? 'editing' : ''}`}
                    onClick={() => !isEditingStatus && setIsEditingStatus(true)}
                >
                    <div className="avatar-wrap">
                        <img src="/user.png" alt="Me" />
                        <div className="online-dot"></div>
                    </div>
                    <div className="status-content">
                        <span className="status-label">Suy nghĩ của bạn:</span>

                        {isEditingStatus ? (
                            <input
                                type="text"
                                className="status-input-edit"
                                value={myStatus}
                                onChange={(e) => setMyStatus(e.target.value)}
                                onBlur={handleSaveStatus}
                                onKeyDown={handleKeyDownStatus}
                                autoFocus
                                maxLength={60}
                            />
                        ) : (
                            <p className="status-text">{myStatus || "Đang cảm thấy hơi buồn... 🌧️"}</p>
                        )}
                    </div>

                    <i className={`edit-icon ${isEditingStatus ? 'ri-save-3-line' : 'ri-edit-2-line'}`}></i>
                </div>

                <div className="switch-tabs">
                    <button
                        className={`tab-btn ${activeTab === 'friends' ? 'active' : ''}`}
                        onClick={() => setActiveTab('friends')}
                    >
                        Tin nhắn
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'community' ? 'active' : ''}`}
                        onClick={() => setActiveTab('community')}
                    >
                        Cộng đồng 🌍
                    </button>
                </div>

                {activeTab === 'friends' ? (
                    <RoomList
                        onSelectRoom={setSelectedRoom}
                        activeRoomId={selectedRoom?.roomId}
                    />
                ) : (
                    <div id="list-community" className="chat-list">
                        <div className="community-note-card">
                            <div className="note-header">
                                <span className="anon-name">Người lạ #201</span>
                                <span className="time-ago">5p trước</span>
                            </div>
                            <p className="note-text">"Hôm nay mình trượt phỏng vấn lần thứ 3 rồi..."</p>
                            <button className="btn-hug">🤗 Gửi cái ôm</button>
                        </div>
                    </div>
                )}
            </section>
            <ChatWindow room={selectedRoom}/>
        </div>
    );
}
