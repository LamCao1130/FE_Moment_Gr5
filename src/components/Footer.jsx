export default function Footer() {
    return (
        <footer>
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "1.5fr 1fr 1fr",
                    gap: "40px"
                }}
            >
                <div>
                    <h3
                        style={{
                            color: "var(--primary-dark)",
                            fontSize: "1.5rem"
                        }}
                    >
                        TheMoment.
                    </h3>

                    <p
                        style={{
                            fontSize: "0.9rem",
                            marginTop: "15px"
                        }}
                    >
                        Dự án startup hướng tới cộng đồng (Socio-preneurship) dành cho Gen Z Việt Nam.
                    </p>
                </div>

                <div>
                    <h4>Sản phẩm</h4>
                    <ul
                        style={{
                            marginTop: "15px",
                            lineHeight: "2",
                            fontSize: "0.9rem"
                        }}
                    >
                        <li><a href="#">Test DASS-21</a></li>
                        <li><a href="#">Gói Premium</a></li>
                        <li><a href="#">Đội ngũ chuyên gia</a></li>
                    </ul>
                </div>

                <div>
                    <h4>Liên hệ</h4>
                    <p
                        style={{
                            marginTop: "15px",
                            fontSize: "0.9rem"
                        }}
                    >
                        Email: support@themoment.vn<br />
                        Hotline: 1900 xxxx
                    </p>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2025 TheMoment.</p>
            </div>
        </footer>
    );
}
