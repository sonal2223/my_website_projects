import { useState } from "react";
import { Link } from "react-router-dom";

import hill1 from "../assets/hill1.jpg";
import hill2 from "../assets/hill2.jpg";
import hill3 from "../assets/hill3.jpg";
import hill4 from "../assets/hill4.jpg";

import "../assets/css/product.css";
import "../assets/css/modal.css";

const Product = () => {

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

        const destinations = [
    {
        id: 1,
        name: "Manali",
        location: "Himachal Pradesh, India",
        image: hill3,
        description:
            "Experience snow-covered mountains, beautiful valleys and adventurous activities.",
        highlights: ["Solang Valley", "Rohtang Pass", "Hadimba Temple"],
        bestTime: "October – June"
    },
    {
        id: 2,
        name: "Goa",
        location: "Goa, India",
        image: hill2,
        description:
            "Enjoy beautiful beaches, vibrant nightlife, water sports and Portuguese heritage.",
        highlights: ["Baga Beach", "Fort Aguada", "Calangute Beach"],
        bestTime: "November – February"
    },
    {
        id: 3,
        name: "Jaipur",
        location: "Rajasthan, India",
        image: hill4,
        description:
            "Explore royal palaces, historic forts, colorful markets and rich Rajasthani culture.",
        highlights: ["Hawa Mahal", "Amber Fort", "City Palace"],
        bestTime: "October – March"
    },
    {
        id: 4,
        name: "Kashmir",
        location: "Jammu and Kashmir, India",
        image: hill1,
        description:
            "Discover breathtaking mountains, peaceful lakes, gardens and scenic landscapes.",
        highlights: ["Dal Lake", "Gulmarg", "Pahalgam"],
        bestTime: "March – October"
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

                                        <button
                                            type="button"
                                            className="place-btn enquiry-btn"
                                            onClick={() => setSelectedPlace(place)}
                                        >
                                            Plan Your Visit →
                                        </button>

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
                                        className="place-btn enquiry-btn"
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

                                    <button type="submit" className="place-btn enquiry-btn">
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
                                    <button type="button" className="place-btn enquiry-btn" onClick={closeModal}>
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

export default Product;
