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
                {
                    roomId: roomId,
                    content: message
                },
            );
            return response.data;
        } catch (error) {
            console.error("Lỗi gửi tin nhắn:", error);
            throw error;
        }
    },
    updateStatus: async (content) => {
        if (content) {
            try {
                const response = await axiosApi.post(`/api/chat/status`, {
                    status: content
                })
                return response.data;
            } catch (error) {
                console.log(error);
                throw error;
            }
        }
    },
    getStatus: async () => {
        const response = await axiosApi.get(`/api/chat/status`);
        return response.data;
    },
    sendHug: async (noteId) => {
        const response = await axiosApi.post(`/api/chat/hug`,{
            statusId: noteId,
        });
        return response.data;
    },
    getAllStatus: async () => {
        const response = await axiosApi.get(`/api/chat/AllStatus`);
        return response.data;
    }
};

export default apiChat;