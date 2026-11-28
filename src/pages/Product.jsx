
import { Link } from "react-router-dom";

import hill1 from "../assets/hill1.jpg";
import hill2 from "../assets/hill2.jpg";
import hill3 from "../assets/hill3.jpg";
import hill4 from "../assets/hill4.jpg";

import "../assets/css/product.css";

const Product = () => {

    const destinations = [
        {
            id: 1,
            name: "Manali",
            location: "Himachal Pradesh, India",
            image: hill2,
            description:
                "Enjoy beautiful snow-covered mountains, peaceful valleys and exciting adventure activities.",
            highlights: ["Snowfall", "Adventure", "Mountain Views"],
            bestTime: "October – February"
        },
        {
            id: 2,
            name: "Mahabaleshwar",
            location: "Maharashtra, India",
            image: hill3,
            description:
                "Explore beautiful viewpoints, strawberry farms, waterfalls and green landscapes.",
            highlights: ["Strawberry Farms", "Waterfalls", "Viewpoints"],
            bestTime: "October – June"
        },
        {
            id: 3,
            name: "Munnar",
            location: "Kerala, India",
            image: hill4,
            description:
                "Relax among beautiful tea plantations, misty hills and peaceful natural surroundings.",
            highlights: ["Tea Gardens", "Nature", "Photography"],
            bestTime: "September – March"
        },
        {
            id: 4,
            name: "Ooty",
            location: "Tamil Nadu, India",
            image: hill1,
            description:
                "Discover beautiful gardens, green mountains, scenic lakes and pleasant weather.",
            highlights: ["Botanical Gardens", "Lakes", "Toy Train"],
            bestTime: "October – June"
        }
    ];

    return (
        <>
            {/* DESTINATION BANNER */}
            <section className="destination-banner">
                <div className="container">
                    <h1>Explore Our Destinations</h1>

                    <p>
                        Discover beautiful hill stations and find your
                        perfect mountain getaway.
                    </p>

                    <Link to="/contact" className="destination-banner-btn">
                        Plan Your Trip
                    </Link>
                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="destination-intro">
                <div className="container text-center">

                    <span className="destination-subtitle">
                        DISCOVER BEAUTIFUL PLACES
                    </span>

                    <h2>Popular Hill Destinations</h2>

                    <p>
                        From snowy mountains to green valleys and peaceful
                        tea gardens, explore some of the most beautiful
                        hill stations in India.
                    </p>

                </div>
            </section>

            {/* DESTINATION CARDS */}
            <section className="destination-list">
                <div className="container">

                    <div className="row g-4">

                        {destinations.map((place) => (
                            <div className="col-lg-6 col-md-6" key={place.id}>

                                <div className="place-card">

                                    <div className="place-image-wrapper">
                                        <img
                                            src={place.image}
                                            alt={place.name}
                                            className="place-image"
                                        />
                                    </div>

                                    <div className="place-content">

                                        <span className="place-location">
                                            📍 {place.location}
                                        </span>

                                        <h3>{place.name}</h3>

                                        <p className="place-description">
                                            {place.description}
                                        </p>

                                        <div className="place-highlights">
                                            <h6>✨ Highlights</h6>

                                            <div className="highlight-list">
                                                {place.highlights.map((item, index) => (
                                                    <span key={index}>
                                                        {item}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <p className="best-time">
                                            🗓️ Best Time to Visit:
                                            <strong> {place.bestTime}</strong>
                                        </p>

                                        <Link
                                            to="/contact"
                                            className="place-btn"
                                        >
                                            Plan Your Visit →
                                        </Link>

                                    </div>

                                </div>

                            </div>
                        ))}

                    </div>

                </div>
            </section>

            {/* TRAVEL CTA */}
            <section className="destination-cta">
                <div className="container text-center">

                    <h2>Ready for Your Next Adventure? 🏔️</h2>

                    <p>
                        Choose your favourite destination and start
                        planning your next memorable trip.
                    </p>

                    <Link to="/contact" className="destination-cta-btn">
                        Contact Us
                    </Link>

                </div>
            </section>

        </>
    );
};

export default Product;
