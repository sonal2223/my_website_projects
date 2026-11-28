
import { useState } from "react";
import "../assets/css/contact.css";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        alert("Thank you! Your message has been submitted.");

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

            {/* Contact Introduction */}
            <section className="contact-intro">
                <div className="container text-center">
                    <span className="contact-subtitle">GET IN TOUCH</span>
                    <h2>Let's Plan Your Next Adventure</h2>
                    <p>
                        Contact us for travel information, destination
                        suggestions and trip planning assistance.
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
                                        <p>Maharashtra, India</p>
                                    </div>
                                </div>

                                <div className="contact-info-item">
                                    <span>📧</span>
                                    <div>
                                        <h5>Email Address</h5>
                                        <p>hello@example.com</p>
                                    </div>
                                </div>

                                <div className="contact-info-item">
                                    <span>📞</span>
                                    <div>
                                        <h5>Phone Number</h5>
                                        <p>+91 98765 43210</p>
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

            {/* Bottom CTA */}
            <section className="contact-cta">
                <div className="container text-center">
                    <h2>Your Next Adventure Starts Here! 🏔️</h2>
                    <p>Let's make your next travel experience unforgettable.</p>
                </div>
            </section>
        </>
    );
};

export default Contact;
