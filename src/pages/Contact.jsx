import { useState } from "react";
import "../assets/css/contact.css";
import "../assets/css/modal.css";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
    });

    const [sentName, setSentName] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        setSentName(formData.name);

        setFormData({
            name: "",
            email: "",
            phone: "",
            subject: "",
            message: ""
        });
    };

    return (
        <>
            {/* Contact Banner */}
            <section className="contact-banner">
                <div className="container text-center">
                    <h1>Contact Us 📞</h1>
                    <p>
                        Have questions or planning your next trip?
                        We would love to hear from you!
                    </p>
                </div>
            </section>

            

            {/* Contact Details and Form */}
            <section className="contact-section">
                <div className="container">
                    <div className="row g-4">

                        {/* Contact Information */}
                        <div className="col-lg-5">
                            <div className="contact-info">
                                <h3>Contact Information</h3>
                                <p>
                                    Feel free to contact us. We are happy
                                    to help you plan a memorable journey.
                                </p>

                                <div className="contact-info-item">
                                    <span>📍</span>
                                    <div>
                                        <h5>Our Location</h5>
                                        <p> Pune Maharashtra, India</p>
                                    </div>
                                </div>

                                <div className="contact-info-item">
                                    <span>📧</span>
                                    <div>
                                        <h5>Email Address</h5>
                                        <p>sonal@gmail.com</p>
                                    </div>
                                </div>

                                <div className="contact-info-item">
                                    <span>📞</span>
                                    <div>
                                        <h5>Phone Number</h5>
                                        <p>+91 8262924381</p>
                                    </div>
                                </div>

                                <div className="contact-info-item">
                                    <span>🕒</span>
                                    <div>
                                        <h5>Working Hours</h5>
                                        <p>Monday - Saturday: 9 AM - 6 PM</p>
                                    </div>
                                </div>

                                <div className="contact-social">
                                    <h5>Follow Us</h5>
                                    <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
                                    <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="col-lg-7">
                            <div className="contact-form-box">
                                <h3>Send Us a Message ✉️</h3>
                                <p>Fill out the form below and we will get back to you.</p>

                                <form onSubmit={handleSubmit}>
                                    <div className="row g-3">

                                        <div className="col-md-6">
                                            <label>Your Name</label>
                                            <input
                                                type="text"
                                                name="name"
                                                className="form-control"
                                                placeholder="Enter your name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label>Email Address</label>
                                            <input
                                                type="email"
                                                name="email"
                                                className="form-control"
                                                placeholder="Enter your email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label>Phone Number</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                className="form-control"
                                                placeholder="Enter your phone number"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label>Subject</label>
                                            <input
                                                type="text"
                                                name="subject"
                                                className="form-control"
                                                placeholder="Enter subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="col-12">
                                            <label>Your Message</label>
                                            <textarea
                                                name="message"
                                                className="form-control"
                                                rows="5"
                                                placeholder="Write your message..."
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                            ></textarea>
                                        </div>

                                        <div className="col-12">
                                            <button type="submit" className="contact-submit-btn">
                                                Send Message →
                                            </button>
                                        </div>

                                    </div>
                                </form>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Map */}
            <section style={{ background: "#ffffff", padding: "50px 0" }}>
                <div className="container">
                    <h2
                        className="text-center mb-4"
                        style={{ color: "#174c36", fontWeight: "bold" }}
                    >
                        Find Us on the Map 📍
                    </h2>

                    <iframe
    title="Lohagad Fort map"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3778.9692571779533!2d73.473281510775!3d18.71019448234711!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2a9e5ec73dc55%3A0x40175d3a5814b5d!2sLohagad%20Fort%2C%20Lohagad%20Trek%20Rd%2C%20Lohagad%2C%20Maharashtra%20410401!5e0!3m2!1sen!2sin!4v1796017721623!5m2!1sen!2sin"
    width="100%"
    height="450"
    style={{ border: 0, borderRadius: "8px" }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
></iframe>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="contact-cta">
                <div className="container text-center">
                    <h2>Your Next Adventure Starts Here! 🏔️</h2>
                    <p>Let's make your next travel experience unforgettable.</p>
                </div>
            </section>

            {/* THANK YOU MODAL */}
            {sentName && (
                <div className="modal-overlay" onClick={() => setSentName("")}>
                    <div className="modal-box" onClick={(e) => e.stopPropagation()}>

                        <button
                            type="button"
                            className="modal-close"
                            aria-label="Close"
                            onClick={() => setSentName("")}
                        >
                            ×
                        </button>

                        <div className="modal-details text-center">
                            <h3>✅ Thank You, {sentName}!</h3>
                            <p>Your message form is complete.</p>
                            <p className="text-muted small">
                                Demo only: the message is not sent or saved yet.
                            </p>
                            <button
                                type="button"
                                className="contact-submit-btn"
                                onClick={() => setSentName("")}
                            >
                                Close
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </>
    );
};

export default Contact;