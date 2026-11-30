import { useState } from "react";
import hill1 from "../assets/hill1.jpg";
import hill2 from "../assets/hill2.jpg";
import hill3 from "../assets/hill3.jpg";
import hill4 from "../assets/hill4.jpg";
import hill9 from "../assets/hill9.jpg";
import hill6 from "../assets/hill6.jpg";
import hill7 from "../assets/hill7.jpg";
import hill8 from "../assets/hill8.jpg";
import "../assets/css/service.css";
import "../assets/css/modal.css";

const Service = () => {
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

    const galleryImages = [
        {
            id: 1,
            image: hill1,
            title: "Beautiful Mountains",
            category: "Mountains"
        },
        {
            id: 2,
            image: hill2,
            title: "Peaceful Hill Views",
            category: "Nature"
        },
        {
            id: 3,
            image: hill3,
            title: "Green Landscapes",
            category: "Nature"
        },
        {
            id: 4,
            image: hill4,
            title: "Scenic Hill Stations",
            category: "Travel"
        },
        {
            id: 5,
            image: hill6,
            title: "Mountain Adventures",
            category: "Adventure"
        },
        {
            id: 6,
            image: hill7,
            title: "Nature Photography",
            category: "Photography"
        },
        {
            id: 7,
            image: hill8,
            title: "Beautiful Valleys",
            category: "Nature"
        },
        {
            id: 8,
            image: hill9,
            title: "Explore the Hills",
            category: "Travel"
        }
    ];

    return (
        <>
            {/* Gallery Banner */}
            <section className="gallery-banner">
                <div className="container text-center">
                    <h1>Our Hill Trails Gallery 📸</h1>
                    <p>
                        Explore beautiful mountains, green valleys and
                        unforgettable travel destinations.
                    </p>
                </div>
            </section>


            {/* Gallery Images */}
            <section className="gallery-section">
                <div className="container">
                    <div className="row g-4">
                        {galleryImages.map((item) => (
                            <div className="col-lg-3 col-md-4 col-sm-6" key={item.id}>
                                <button
                                    type="button"
                                    className="gallery-card"
                                    onClick={() => setSelectedPlace(item)}
                                >
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="gallery-card-image"
                                    />

                                    <div className="gallery-overlay">
                                        <span>{item.category}</span>
                                        <h5>{item.title}</h5>
                                    </div>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery CTA */}
            <section className="gallery-cta">
                <div className="container text-center">
                    <h2>Every Journey Creates a Memory! 🌄</h2>
                    <p>
                        Discover your favourite destination and start
                        planning your next adventure.
                    </p>
                    <a href="/contact" className="gallery-cta-btn">
                        Plan Your Trip
                    </a>
                </div>
            </section>

            {/* GALLERY MODAL */}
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

                        <img src={selectedPlace.image} alt={selectedPlace.title} />

                        <div className="modal-details">

                            {/* STEP 1: DETAILS */}
                            {step === "details" && (
                                <>
                                    <h3>{selectedPlace.title}</h3>
                                    <p>Category: {selectedPlace.category}</p>
                                    <button
                                        type="button"
                                        className="gallery-cta-btn enquiry-btn"
                                        onClick={() => setStep("form")}
                                    >
                                        Enquire Now
                                    </button>
                                </>
                            )}

                            {/* STEP 2: ENQUIRY FORM */}
                            {step === "form" && (
                                <form onSubmit={handleSubmit}>
                                    <h4>Enquiry for {selectedPlace.title}</h4>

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

                                    <button type="submit" className="gallery-cta-btn enquiry-btn">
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
                                    <p>Your enquiry form for {selectedPlace.title} is filled in.</p>
                                    <p className="text-muted small">
                                        Demo only: the details are not sent or saved yet.
                                    </p>
                                    <button type="button" className="gallery-cta-btn enquiry-btn" onClick={closeModal}>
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

export default Service;