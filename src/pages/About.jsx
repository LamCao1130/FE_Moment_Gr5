import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";

export default function About() {
    return (
        <>
            <Header/>

            <section
                className="hero"
                style={{
                    background: "var(--bg-beige)",
                    paddingBottom: "50px"
                }}
            >
                <div
                    className="hero-content"
                    style={{
                        maxWidth: "800px",
                        margin: "0 auto",
                        textAlign: "center"
                    }}
                >
                    <span className="hero-tagline">Câu chuyện khởi nguồn</span>
                    <h1>Tại sao The Moment ra đời?</h1>

                    <p style={{ marginTop: "20px" }}>
                        Chúng tôi nhận thấy sự "Mất cân bằng cảm xúc mãn tính" ở người trẻ Việt Nam (18-28 tuổi).
                        Giữa áp lực học tập và công việc, các bạn dễ rơi vào trạng thái overthinking hay lo âu.
                        <br/><br/>
                        The Moment ra đời không chỉ là một ứng dụng, mà là một người bạn đồng hành:
                        <b> Khoa học - Trung lập - Bảo mật</b>.
                        Chúng tôi giúp bạn phục hồi sự ổn định cảm xúc trước khi mọi thứ trở nên tồi tệ hơn.
                    </p>
                </div>
            </section>

            <section className="team-section">
                <h2
                    className="section-title"
                    style={{ textAlign: "center" }}
                >
                    Đội ngũ sáng lập (Group 5)
                </h2>

                <p
                    style={{
                        textAlign: "center",
                        color: "var(--text-light)"
                    }}
                >
                    Class: SE1886 - NET | Lecturer: Vũ Hồng Thái
                </p>

                <div className="team-grid">

                    <div className="team-member">
                        <div className="avatar-circle" style={{ backgroundColor: "var(--primary-dark)" }}>D</div>
                        <h4>Nguyễn Đức Thái Dương</h4>
                        <span className="role-badge">CEO (Exec)</span>
                    </div>

                    <div className="team-member">
                        <div className="avatar-circle">L</div>
                        <h4>Cao Hải Lâm</h4>
                        <span className="role-badge">CTO (Tech)</span>
                    </div>

                    <div className="team-member">
                        <div className="avatar-circle">T</div>
                        <h4>Đinh Hải Trường</h4>
                        <span className="role-badge">CPO (Product)</span>
                    </div>

                    <div className="team-member">
                        <div className="avatar-circle">L</div>
                        <h4>Mai Ngọc Duy Linh</h4>
                        <span className="role-badge">COO (Ops)</span>
                    </div>

                    <div className="team-member">
                        <div className="avatar-circle">H</div>
                        <h4>Nguyễn Xuân Hoàn</h4>
                        <span className="role-badge">CMO (Marketing)</span>
                    </div>

                    <div className="team-member">
                        <div className="avatar-circle">T</div>
                        <h4>Nguyễn Văn Tuyên</h4>
                        <span className="role-badge">CFO (Finance)</span>
                    </div>

                </div>
            </section>

            <section
                className="features"
                style={{ background: "var(--white)" }}
            >
                <h2 className="section-title">Giá trị cốt lõi</h2>

                <div className="card-container">

                    <div
                        className="card"
                        style={{
                            border: "none",
                            boxShadow: "none",
                            background: "var(--bg-beige)"
                        }}
                    >
                        <h3>🛡️ Bảo mật & Tin cậy</h3>
                        <p>Mọi dòng nhật ký và cuộc trò chuyện đều được mã hóa tuyệt đối.</p>
                    </div>

                    <div
                        className="card"
                        style={{
                            border: "none",
                            boxShadow: "none",
                            background: "var(--bg-beige)"
                        }}
                    >
                        <h3>⚖️ Khoa học & Trung lập</h3>
                        <p>Công cụ tự chữa lành (Hít thở, Journaling) dựa trên tâm lý học tích cực.</p>
                    </div>

                    <div
                        className="card"
                        style={{
                            border: "none",
                            boxShadow: "none",
                            background: "var(--bg-beige)"
                        }}
                    >
                        <h3>🎯 Cá nhân hóa</h3>
                        <p>Lộ trình hỗ trợ được thiết kế riêng dựa trên "Dự báo cảm xúc".</p>
                    </div>

                </div>
            </section>

            <Footer/>
        </>
    );
}
