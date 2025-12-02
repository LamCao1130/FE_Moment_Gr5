import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/HomePage.css"

export default function Home() {
    return (
        <>
            <Header />

            <section className="hero">
                <div className="hero-content">
                    <h1>
                        Dừng lại một chút,<br />để lắng nghe chính mình.
                    </h1>

                    <p>
                        Không gian an toàn giúp bạn nhận diện, thấu hiểu và điều hòa cảm xúc.
                        Nơi bình yên giữa những áp lực của tuổi trẻ.
                    </p>

                    <div
                        style={{
                            display: "flex",
                            gap: "15px",
                            flexWrap: "wrap"
                        }}
                    >
                        <a href="#" className="btn-cta">Làm bài Test cảm xúc</a>

                        <a
                            href="#"
                            className="btn-login"
                            style={{
                                border: "1px solid #ddd",
                                padding: "10px 25px",
                                borderRadius: "50px"
                            }}
                        >
                            Tìm hiểu thêm
                        </a>
                    </div>
                </div>

                <div className="hero-image">
                    <img
                        src="https://images.unsplash.com/photo-1626970271207-9f9d50757069?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTR8fHdyaXRpbmclMjBqb3VybmFsJTIwYWVzdGhldGljfGVufDB8fDB8fHww"
                        alt="Writing journal minimalist"
                    />
                </div>
            </section>

            <section className="features">
                <h2 className="section-title">Hệ sinh thái cảm xúc</h2>
                <p className="section-subtitle">
                    Ba trụ cột giúp bạn lấy lại cân bằng từ The Moment
                </p>

                <div className="card-container">
                    <div className="card">
                        <div className="card-icon">🌤️</div>
                        <h3>1. Dự báo cảm xúc</h3>
                        <p>
                            Sử dụng bài test chuẩn tâm lý (DASS-21) để gọi tên cảm xúc của bạn.
                            Hệ thống sẽ cá nhân hóa lộ trình hỗ trợ ngay lập tức.
                        </p>
                    </div>

                    <div className="card">
                        <div className="card-icon">🌿</div>
                        <h3>2. Góc bình yên (Serenity Space)</h3>
                        <p>
                            Khoảng trời riêng để bạn viết Nhật ký cảm xúc, tập hít thở sâu
                            và nhận những thông điệp chữa lành mỗi ngày.
                        </p>
                    </div>

                    <div className="card">
                        <div className="card-icon">💬</div>
                        <h3>3. Ngồi xuống kể mình nghe</h3>
                        <p>
                            Kết nối 1-1 với Mạng lưới Người lắng nghe hoặc Chuyên gia tâm lý đã được xác thực.
                            Bảo mật và thấu cảm.
                        </p>
                    </div>
                </div>
            </section>

            <section
                style={{
                    backgroundColor: "var(--accent-pink)",
                    padding: "60px 8%",
                    textAlign: "center",
                    borderRadius: "20px",
                    margin: "0 8% 80px"
                }}
            >
                <h2 style={{ color: "#2F3E46", marginBottom: "20px" }}>
                    Bạn không cô đơn trên hành trình này
                </h2>

                <p
                    style={{
                        marginBottom: "30px",
                        maxWidth: "600px",
                        marginLeft: "auto",
                        marginRight: "auto"
                    }}
                >
                    Tham gia cộng đồng The Moment để cùng nhau đi qua những ngày mưa và chờ nắng lên.
                </p>

                <a
                    href="#"
                    className="btn-cta"
                    style={{
                        backgroundColor: "#2F3E46"
                    }}
                >
                    Đăng ký miễn phí (Freemium)
                </a>
            </section>

            <Footer />
        </>
    );
}
