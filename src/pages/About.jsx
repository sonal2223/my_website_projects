import { useState } from "react";
import { Link } from "react-router-dom";

import hill1 from "../assets/hill1.jpg";
import hill2 from "../assets/hill2.jpg";
import hill3 from "../assets/hill3.jpg";

import "../assets/css/about.css";
import "../assets/css/modal.css";

const About = () => {

    const [selectedPlace, setSelectedPlace] = useState(null);
    const [step, setStep] = useState("details");

    const closeModal = () => {
        setSelectedPlace(null);
        setStep("details");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStep("done");
    };

    const places = [
        {
            name: "Coorg",
            location: "Karnataka, India",
            image: hill1,
            description: "Enjoy coffee plantations, misty hills and beautiful waterfalls.",
            bestTime: "October – March"
        },
        {
            name: "Darjeeling",
            location: "West Bengal, India",
            image: hill2,
            description: "Visit tea gardens, ride the toy train and enjoy views of Kanchenjunga.",
            bestTime: "March – May, October – December"
        },
        {
            name: "Lonavala",
            location: "Maharashtra, India",
            image: hill3,
            description: "Explore green valleys, forts, caves and monsoon waterfalls.",
            bestTime: "June – February"
        }
    ];

    const features = [
        {
            icon: "🏔️",
            title: "Beautiful Destinations",
            description:
                "Discover amazing hill stations, green valleys and beautiful mountain landscapes."
        },
        {
            icon: "💰",
            title: "Affordable Travel",
            description:
                "Enjoy wonderful travel experiences with budget-friendly trip options."
        },
        {
            icon: "🤝",
            title: "Travel Assistance",
            description:
                "Get helpful guidance to make your journey comfortable and memorable."
        },
        {
            icon: "🌿",
            title: "Nature Experiences",
            description:
                "Explore peaceful surroundings, waterfalls, forests and fresh mountain air."
        }
    ];

    return (
        <>
            {/* ABOUT BANNER */}
            <section className="about-banner">
                <div className="container text-center">
                    <h1>About Hill Trails 🏔️</h1>
                    <p>
                        Discover nature, explore mountains and create
                        beautiful travel memories.
                    </p>

                    <Link to="/home" className="about-home-btn">
                        Explore Home
                    </Link>
                </div>
            </section>

            {/* ABOUT INTRODUCTION */}
            <section className="about-intro">
                <div className="container">
                    <div className="row align-items-center g-4">

                        <div className="col-md-6">
                            <img
                                src={hill1}
                                alt="Beautiful mountain landscape"
                                className="about-main-image"
                            />
                        </div>

                        <div className="col-md-6 about-text">
                            <span className="about-label">
                                WELCOME TO HILL TRAILS
                            </span>

                            <h2>
                                Explore the Beauty of <span>Nature</span>
                            </h2>

                            <p>
                                Welcome to Hill Trails! We are passionate
                                about exploring beautiful hill stations
                                and sharing the beauty of nature with
                                travel lovers.
                            </p>

                            <p>
                                From peaceful valleys and green forests
                                to beautiful waterfalls and mountain views,
                                there are so many wonderful places to explore.
                            </p>

                            <p>
                                Our goal is to help travellers discover
                                beautiful destinations and enjoy memorable
                                journeys with family and friends.
                            </p>

                            <Link to="/product" className="about-btn">
                                Explore Destinations →
                            </Link>
                        </div>

                    </div>
                </div>
            </section>

            {/* MISSION AND VISION */}
            <section className="mission-section">
                <div className="container">

                    <div className="row g-4">

                        <div className="col-md-6">
                            <div className="mission-card">
                                <div className="mission-icon">🎯</div>

                                <h3>Our Mission</h3>

                                <p>
                                    Our mission is to help people discover
                                    beautiful hill destinations and enjoy
                                    comfortable, affordable and memorable
                                    travel experiences.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="mission-card">
                                <div className="mission-icon">🌄</div>

                                <h3>Our Vision</h3>

                                <p>
                                    Our vision is to inspire more people
                                    to explore nature, experience different
                                    destinations and create unforgettable
                                    travel memories.
                                </p>
                            </div>
                        </div>

                    </div>

                </div>
            </section>

            
            {/* EXPLORE PLACES */}
            <section className="about-gallery">
                <div className="container">

                    <div className="about-heading">
                        <span>EXPLORE NATURE</span>
                        <h2>Beautiful Places Await You</h2>
                        <p>
                            Discover the beauty of mountains and
                            enjoy peaceful moments in nature.
                        </p>
                    </div>

                    <div className="row g-4">

                        {places.map((place) => (
                            <div className="col-md-4" key={place.name}>
                                <button
                                    type="button"
                                    className="about-tile"
                                    onClick={() => setSelectedPlace(place)}
                                >
                                    <img src={place.image} alt={place.name} />

                                    <div className="about-tile-info">
                                        <small>📍 {place.location}</small>
                                        <h4>{place.name}</h4>
                                        <span>View Details →</span>
                                    </div>
                                </button>
                            </div>
                        ))}

                    </div>

                </div>
            </section>

            {/* CONTACT CTA */}
            <section className="about-cta">
                <div className="container text-center">

                    <h2>Let's Explore Together! 🌍</h2>

                    <p>
                        Your next beautiful mountain journey is waiting.
                        Start planning your trip today.
                    </p>

                    <Link to="/contact" className="about-cta-btn">
                        Contact Us
                    </Link>

                </div>
            </section>

            {/* DESTINATION MODAL */}
            {selectedPlace && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-box" onClick={(e) => e.stopPropagation()}>

                        <button
                            type="button"
                            className="modal-close"
                            aria-label="Close"
                            onClick={closeModal}
                        >
                            ×
                        </button>

                        <img src={selectedPlace.image} alt={selectedPlace.name} />

                        <div className="modal-details">

                            {/* STEP 1: DETAILS */}
                            {step === "details" && (
                                <>
                                    <h3>{selectedPlace.name}</h3>
                                    <p>📍 {selectedPlace.location}</p>
                                    <p>{selectedPlace.description}</p>
                                    <h6>Best Time to Visit: {selectedPlace.bestTime}</h6>
                                    <button
                                        type="button"
                                        className="about-btn enquiry-btn"
                                        onClick={() => setStep("form")}
                                    >
                                        Enquire Now
                                    </button>
                                </>
                            )}

                            {/* STEP 2: ENQUIRY FORM */}
                            {step === "form" && (
                                <form onSubmit={handleSubmit}>
                                    <h4>Enquiry for {selectedPlace.name}</h4>

                                    <input type="text" className="form-control mb-2" placeholder="Your Name" required />

                                    <input
                                        type="tel"
                                        className="form-control mb-2"
                                        placeholder="10-digit Mobile Number"
                                        pattern="[0-9]{10}"
                                        required
                                    />

                                    <label className="form-label" htmlFor="travelDate">Travel Date</label>
                                    <input id="travelDate" type="date" className="form-control mb-2" required />

                                    <input
                                        type="number"
                                        className="form-control mb-3"
                                        placeholder="Number of Persons"
                                        min="1"
                                        required
                                    />

                                    <button type="submit" className="about-btn enquiry-btn">
                                        Submit
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-link"
                                        onClick={() => setStep("details")}
                                    >
                                        Back
                                    </button>
                                </form>
                            )}

                            {/* STEP 3: THANK YOU */}
                            {step === "done" && (
                                <div className="text-center">
                                    <h3>✅ Thank You!</h3>
                                    <p>Your enquiry form for {selectedPlace.name} is filled in.</p>
                                    <p className="text-muted small">
                                        Demo only: the details are not sent or saved yet.
                                    </p>
                                    <button type="button" className="about-btn enquiry-btn" onClick={closeModal}>
                                        Close
                                    </button>
                                </div>
                            )}

                        </div>

                    </div>
                </div>
            )}

        </>
    );
};

export default About;
