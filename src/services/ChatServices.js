import axiosApi from "../config/AxiosApi.jsx";

const apiChat = {
    getAllChat: async () => {
        const response = await axiosApi.post("/api/chat/all");
        return response.data;
    },

    getMessages: async (roomId, page = 1) => {
        const response = await axiosApi.post(`/api/chat/read/${roomId}`, {
            params: {page, limit: 10}
        });
        return response.data;
    },
    sendMessage: async (roomId, message) => {
        try {
            const response = await axiosApi.post(`/api/chat/send`,
                {roomId: roomId,
                    content: message
                },
            );
            return response.data;
        } catch (error) {
            console.error("Lỗi gửi tin nhắn:", error);
            throw error;
        }
    },
};

export default apiChat;