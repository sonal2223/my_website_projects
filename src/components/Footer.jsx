
import { Link } from "react-router-dom";
import "../assets/css/footer.css";

const Footer = () => {
    return (
        <footer className="hill-footer">

            <div className="container">

                <div className="row g-4">

                    {/* ABOUT SECTION */}
                    <div className="col-md-4">

                        <h3 className="footer-logo">
                            🏔️ Hill Trails
                        </h3>

                        <p>
                            🌿 Explore beautiful hill stations, discover
                            amazing destinations and enjoy unforgettable
                            travel experiences with us.
                        </p>

                    </div>

                    {/* QUICK LINKS */}
                    <div className="col-md-4">

                        <h5>🔗 Quick Links</h5>

                        <ul className="footer-links">

                            <li>
                                <Link to="/home">🏠 Home</Link>
                            </li>

                            <li>
                                <Link to="/product">🏔️ Destinations</Link>
                            </li>

                            <li>
                                <Link to="/about">ℹ️ About Us</Link>
                            </li>

                            <li>
                                <Link to="/service">🖼️ Gallery</Link>
                            </li>

                            <li>
                                <Link to="/contact">📞 Contact Us</Link>
                            </li>

                        </ul>

                    </div>

                    {/* CONTACT SECTION */}
                    <div className="col-md-4">

                        <h5>📍 Contact Information</h5>

                        <p>📧 hello@example.com</p>

                        <p>📞 +91 98765 43210</p>

                        <p>🌍 Maharashtra, India</p>

                        {/* SOCIAL MEDIA */}
                        <h5 className="follow-heading">
                            🌐 Follow Us
                        </h5>

                        <div className="footer-social">

                            <a
                                href="https://www.instagram.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Instagram"
                            >
                                <i className="bi bi-instagram"></i>
                            </a>

                            <a
                                href="https://www.facebook.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Facebook"
                            >
                                <i className="bi bi-facebook"></i>
                            </a>

                            <a
                                href="https://twitter.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Twitter"
                            >
                                <i className="bi bi-twitter-x"></i>
                            </a>

                        </div>

                    </div>

                </div>

                <hr />

                {/* COPYRIGHT */}
                <div className="footer-bottom">

                    <p>
                        © 2026 Hill Trails. All Rights Reserved.
                    </p>

                    <p>
                        💚 Made with love for travel lovers.
                    </p>

                </div>

            </div>

        </footer>
    );
};

export default Footer;
