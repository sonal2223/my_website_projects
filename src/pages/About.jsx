
import { Link } from "react-router-dom";

import hill1 from "../assets/hill1.jpg";
import hill2 from "../assets/hill2.jpg";
import hill3 from "../assets/hill3.jpg";

import "../assets/css/about.css";

const About = () => {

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

            {/* WHY CHOOSE US */}
            <section className="about-features">
                <div className="container">

                    <div className="about-heading">
                        <span>WHY CHOOSE US</span>
                        <h2>What Makes Hill Trails Special?</h2>
                        <p>
                            We want every journey to be simple,
                            enjoyable and memorable.
                        </p>
                    </div>

                    <div className="row g-4">

                        {features.map((feature, index) => (
                            <div className="col-lg-3 col-md-6" key={index}>

                                <div className="about-feature-card">

                                    <div className="about-feature-icon">
                                        {feature.icon}
                                    </div>

                                    <h4>{feature.title}</h4>

                                    <p>{feature.description}</p>

                                </div>

                            </div>
                        ))}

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

                        <div className="col-md-4">
                            <img
                                src={hill1}
                                alt="Mountain landscape"
                                className="gallery-image"
                            />
                        </div>

                        <div className="col-md-4">
                            <img
                                src={hill2}
                                alt="Beautiful hills"
                                className="gallery-image"
                            />
                        </div>

                        <div className="col-md-4">
                            <img
                                src={hill3}
                                alt="Green hill station"
                                className="gallery-image"
                            />
                        </div>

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

        </>
    );
};

export default About;
