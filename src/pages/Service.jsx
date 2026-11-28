import hill1 from "../assets/hill1.jpg";
import hill2 from "../assets/hill2.jpg";
import hill3 from "../assets/hill3.jpg";
import hill4 from "../assets/hill4.jpg";
import "../assets/css/service.css";

const Service = () => {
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
            image: hill2,
            title: "Mountain Adventures",
            category: "Adventure"
        },
        {
            id: 6,
            image: hill1,
            title: "Nature Photography",
            category: "Photography"
        },
        {
            id: 7,
            image: hill4,
            title: "Beautiful Valleys",
            category: "Nature"
        },
        {
            id: 8,
            image: hill3,
            title: "Explore the Hills",
            category: "Travel"
        }
    ];

    return (
        <>
            {/* Gallery Banner */}
            <section className="gallery-banner">
                <div className="container text-center">
                    <h1>Our Travel Gallery 📸</h1>
                    <p>
                        Explore beautiful mountains, green valleys and
                        unforgettable travel destinations.
                    </p>
                </div>
            </section>

            {/* Gallery Introduction */}
            <section className="gallery-intro">
                <div className="container text-center">
                    <span className="gallery-subtitle">
                        EXPLORE THE BEAUTY OF NATURE
                    </span>
                    <h2>Beautiful Moments & Destinations</h2>
                    <p>
                        Take a look at some beautiful places and get inspired
                        for your next mountain adventure.
                    </p>
                </div>
            </section>

            {/* Gallery Images */}
            <section className="gallery-section">
                <div className="container">
                    <div className="row g-4">
                        {galleryImages.map((item) => (
                            <div className="col-lg-3 col-md-4 col-sm-6" key={item.id}>
                                <div className="gallery-card">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="gallery-card-image"
                                    />

                                    <div className="gallery-overlay">
                                        <span>{item.category}</span>
                                        <h5>{item.title}</h5>
                                    </div>
                                </div>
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
        </>
    );
};

export default Service;