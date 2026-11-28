
import banner3 from "../assets/banner3.jpg";
import banner2 from "../assets/banner2.jpg";
import banner1 from "../assets/banner1.jpg";
import banner4 from "../assets/banner4.jpg";

import hill1 from "../assets/hill1.jpg";
import hill2 from "../assets/hill2.jpg";
import hill3 from "../assets/hill3.jpg";
import hill4 from "../assets/hill4.jpg";

import "../assets/css/home.css";

const Home = () => {

    const banners = [
        {
            image: banner3,
            title: "Discover the Beauty of Mountains",
            subtitle: "Escape the ordinary and enjoy beautiful nature."
        },
        {
            image: banner2,
            title: "Find Your Peace in Nature",
            subtitle: "Explore beautiful valleys and breathtaking views."
        },
        {
            image: banner1,
            title: "Your Journey Begins Here",
            subtitle: "Create unforgettable memories with every journey."
        },
        {
            image: banner4,
            title: "Adventure Awaits You",
            subtitle: "Discover beautiful destinations and explore nature."
        }
    ];

    const destinations = [
        {
            name: "Manali",
            location: "Himachal Pradesh",
            image: hill2,
            description: "Enjoy snowy peaks, river valleys and adventure activities.",
            price: "₹8,999"
        },
        {
            name: "Mahabaleshwar",
            location: "Maharashtra",
            image: hill3,
            description: "Explore beautiful viewpoints, strawberry farms and forests.",
            price: "₹4,999"
        },
        {
            name: "Munnar",
            location: "Kerala",
            image: hill4,
            description: "Relax among misty mountains and beautiful tea gardens.",
            price: "₹6,999"
        }
    ];

    const features = [
        {
            icon: "🏔️",
            title: "Beautiful Destinations",
            description: "Explore beautiful hill stations and mountain views."
        },
        {
            icon: "💰",
            title: "Affordable Packages",
            description: "Enjoy memorable trips within your budget."
        },
        {
            icon: "🛡️",
            title: "Safe Travel",
            description: "Enjoy comfortable and carefully planned trips."
        },
        {
            icon: "🤝",
            title: "24/7 Support",
            description: "We are always ready to help you."
        }
    ];

    return (
        <>
            

            {/* HERO CAROUSEL */}
            <section id="home" className="hero-section">

                <div
                    id="hillCarousel"
                    className="carousel slide"
                    data-bs-ride="carousel"
                    data-bs-interval="4000"
                >

                    <div className="carousel-indicators">
                        {banners.map((banner, index) => (
                            <button
                                key={index}
                                type="button"
                                data-bs-target="#hillCarousel"
                                data-bs-slide-to={index}
                                className={index === 0 ? "active" : ""}
                                aria-label={`Slide ${index + 1}`}
                            />
                        ))}
                    </div>

                    <div className="carousel-inner">

                        {banners.map((banner, index) => (
                            <div
                                className={`carousel-item ${index === 0 ? "active" : ""}`}
                                key={index}
                            >

                                <img
                                    src={banner.image}
                                    className="hero-image"
                                    alt={banner.title}
                                />

                                <div className="hero-overlay">
                                    <div className="container">
                                        <div className="hero-content">

                                            <h1>{banner.title}</h1>

                                            <p>{banner.subtitle}</p>

                                            <a
                                                href="#destinations"
                                                className="primary-btn"
                                            >
                                                Explore Destinations
                                            </a>

                                        </div>
                                    </div>
                                </div>

                            </div>
                        ))}

                    </div>

                    <button
                        className="carousel-control-prev"
                        type="button"
                        data-bs-target="#hillCarousel"
                        data-bs-slide="prev"
                    >
                        <span className="carousel-control-prev-icon" />
                    </button>

                    <button
                        className="carousel-control-next"
                        type="button"
                        data-bs-target="#hillCarousel"
                        data-bs-slide="next"
                    >
                        <span className="carousel-control-next-icon" />
                    </button>

                </div>
            </section>

            {/* ABOUT SECTION */}
            <section className="about-section" id="about">

                <div className="container">
                    <div className="row align-items-center">

                        <div className="col-md-6 about-content">

                            <h2>About Our Hills</h2>

                            <p>
                                Hill stations are a refreshing escape from
                                busy city life. Enjoy cool weather, green
                                valleys, fresh air and beautiful mountain views.
                            </p>

                            <p>
                                Walk through tea gardens, visit waterfalls
                                and watch the sunrise from scenic viewpoints.
                                There is something to enjoy for everyone.
                            </p>

                            <p>
                                Let us help you plan a comfortable and
                                memorable hill trip.
                            </p>

                            <a href="#destinations" className="secondary-btn">
                                Explore More
                            </a>

                        </div>

                        <div className="col-md-6 mt-4 mt-md-0">
                            <img
                                src={hill1}
                                className="about-image"
                                alt="Beautiful hills"
                            />
                        </div>

                    </div>
                </div>

            </section>

            {/* DESTINATIONS */}
            <section className="destinations-section" id="destinations">

                <div className="container">

                    <div className="section-heading">
                        <h2>Popular Hill Destinations</h2>
                        <p>
                            Explore beautiful places and plan your next trip.
                        </p>
                    </div>

                    <div className="row g-4">

                        {destinations.map((place, index) => (
                            <div className="col-md-4" key={index}>

                                <div className="destination-card">

                                    <img
                                        src={place.image}
                                        alt={place.name}
                                        className="destination-image"
                                    />

                                    <div className="destination-body">

                                        <span className="destination-location">
                                            📍 {place.location}
                                        </span>

                                        <h3>{place.name}</h3>

                                        <p>{place.description}</p>

                                        <h5>Starting from {place.price}</h5>

                                        <a href="#contact" className="destination-link">
                                            Explore More →
                                        </a>

                                    </div>

                                </div>

                            </div>
                        ))}

                    </div>

                </div>

            </section>

            {/* WHY CHOOSE US */}
            <section className="features-section" id="features">

                <div className="container">

                    <div className="section-heading">
                        <h2>Why Choose Us?</h2>
                        <p>
                            We make your travel experience comfortable and memorable.
                        </p>
                    </div>

                    <div className="row g-4">

                        {features.map((feature, index) => (
                            <div className="col-md-3 col-sm-6" key={index}>

                                <div className="feature-card">

                                    <div className="feature-icon">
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

            

            

        </>
    );
};

export default Home;
