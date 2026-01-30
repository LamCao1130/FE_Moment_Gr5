import React, {useEffect, useState, useRef} from "react";
import "../styles/chat.css";
import apiChat from "../services/ChatServices.js";
import {formatTime, getUserFromToken} from "../utils/utils.js";
import chatServices from "../services/ChatServices.js";
import {useSignalR} from "../context/SignalRContext.jsx";
import CommunityItem from "../components/CommunityItem.jsx";
import logoImg from '../img/User-icon-Graphics-70077892-1.jpg';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const HugNotification = ({ message }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
            width: '40px', height: '40px',
            borderRadius: '50%', background: '#ffe4e6',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '20px'
        }}>
            🤗
        </div>
        <div>
            <h4 style={{ margin: 0, fontSize: '0.9rem', color: '#333' }}>Thông báo mới</h4>
            <p style={{ margin: 0, fontSize: '0.85rem', color: '#666' }}>{message}</p>
        </div>
    </div>
);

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
                        src={logoImg}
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
                        src={logoImg}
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

    const { connection } = useSignalR();

    useEffect(() => {
        // if (!connection) return;

        if (connection) {
        connection.on("ReceiveHugNotification", (message) => {
            const audio = new Audio('/sounds/pop.mp3');
            audio.play().catch(() => {});

            toast(<HugNotification message={message} />, {
                position: "bottom-left",
                autoClose: 4000,
                hideProgressBar: true,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                style: { borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }
            });
        });

        }

        return () => {
            if (connection) {
                connection.off("ReceiveHugNotification");
            }
        };
    }, [connection]);

    const [communityNotes, setCommunityNotes] = useState([]);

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

        const fetchAllStatus = async () => {
            try {
                const data = await chatServices.getAllStatus();
                if (data) {
                    setCommunityNotes(data);
                }
            } catch (error) {
                console.log(error);
            }
        }
        fetchAllStatus();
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
            <ToastContainer/>
            <section className="chat-sidebar-panel">
                <div
                    className={`my-status-box ${isEditingStatus ? 'editing' : ''}`}
                    onClick={() => !isEditingStatus && setIsEditingStatus(true)}
                >
                    <div className="avatar-wrap">
                        <img src={logoImg} alt="Me" />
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
                            <div>
                            <p className="status-text">{myStatus || "Đang cảm thấy hơi buồn... 🌧️"}</p>
                        <div className="btn-hug" style={{
                            width: "35%",
                        }}>
                            🤗
                        <span className="count">{myStatus.hugCount > 0 ? myStatus.hugCount : 0}</span>
                        </div>
                            </div>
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

                        {communityNotes.length === 0 && (
                            <p style={{padding: 20, color: '#999', textAlign: 'center'}}>
                                Chưa có chia sẻ nào.
                            </p>
                        )}

                        {communityNotes.map((note) => (
                            <CommunityItem
                                key={note.id}
                                note={note}
                            />
                        ))}

                    </div>
                )}
            </section>
            <ChatWindow room={selectedRoom}/>
        </div>
    );
}
