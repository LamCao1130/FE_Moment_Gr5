// CommunityItem.jsx (Component con)
import React, { useState } from 'react';
import chatServices from '../services/ChatServices';
import {relativeTime} from "../utils/utils.js";

const CommunityItem = ({ note }) => {
    const [hugCount, setHugCount] = useState(note.hugCount || 0);
    const [isHugged, setIsHugged] = useState(false);

    const handleSendHug = async () => {
        if (isHugged) return;

        setIsHugged(true);
        setHugCount(prev => prev + 1);

        try {
            await chatServices.sendHug(note.id);
        } catch (error) {
            console.error("Lỗi gửi ôm:", error);
            setIsHugged(false);
            setHugCount(prev => prev - 1);
        }
    };

    return (
        <div className="community-note-card">
            <div className="note-header">
                <span className="anon-name">{"Người lạ" + note.id}</span>
                <span className="time-ago">{relativeTime(note.createdAt)}</span>
            </div>
            <p className="note-text">"{note.content}"</p>

            <div className="note-actions">
                <button
                    className={`btn-hug ${isHugged ? 'hugged' : ''}`}
                    onClick={handleSendHug}
                    disabled={isHugged}
                >
                    {isHugged ? "Đã gửi 🤗" : "🤗 Gửi cái ôm"}
                    <span className="count">{hugCount > 0 ? hugCount : ''}</span>
                </button>
            </div>
        </div>
    );
};

export default CommunityItem;