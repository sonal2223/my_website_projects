import image5 from "../assets/image8.jpg";
import image6 from "../assets/image9.jpg";
import image7 from "../assets/image10.jpg";
import aboutImage from "../assets/image8.jpg"; 
import '../assets/css/home.css'
const headingColor ={
    color: "red",
    backgroundColor:"yellow",
    fontSize:"50"
}
const Home = () => {
    return (
        <>
            {/* Carousel */}
            <section>
                <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
                    <div className="carousel-indicators">
                        <button
                            type="button"
                            data-bs-target="#carouselExampleIndicators"
                            data-bs-slide-to="0"
                            className="active"
                            aria-current="true"
                            aria-label="Slide 1"
                        ></button>
                        <button
                            type="button"
                            data-bs-target="#carouselExampleIndicators"
                            data-bs-slide-to="1"
                            aria-label="Slide 2"
                        ></button>
                        <button
                            type="button"
                            data-bs-target="#carouselExampleIndicators"
                            data-bs-slide-to="2"
                            aria-label="Slide 3"
                        ></button>
                    </div>

                    <div className="carousel-inner">
                        <div className="carousel-item active">
                            <img
                                src={image5}
                                className="d-block w-100"
                                alt="Slide 1"
                                style={{ height: "80vh", objectFit: "cover" }}
                            />
                        </div>
                        <div className="carousel-item">
                            <img
                                src={image6}
                                className="d-block w-100"
                                alt="Slide 2"
                                style={{ height: "80vh", objectFit: "cover" }}
                            />
                        </div>
                        <div className="carousel-item">
                            <img
                                src={image7}
                                className="d-block w-100"
                                alt="Slide 3"
                                style={{ height: "80vh", objectFit: "cover" }}
                            />
                        </div>
                    </div>

                    <button
                        className="carousel-control-prev"
                        type="button"
                        data-bs-target="#carouselExampleIndicators"
                        data-bs-slide="prev"
                    >
                        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Previous</span>
                    </button>
                    <button
                        className="carousel-control-next"
                        type="button"
                        data-bs-target="#carouselExampleIndicators"
                        data-bs-slide="next"
                    >
                        <span className="carousel-control-next-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Next</span>
                    </button>
                </div>
            </section>

            {/* Text + Image */}
            <section className="mt-4 mb-4">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <h1>About Us</h1>
                            <p>
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eveniet iste nam itaque
                                vitae voluptates illum vel odio, nisi dolorum exercitationem, quaerat, saepe vero
                                necessitatibus iusto? Earum doloremque est cumque facere?
                            </p>

                            <p>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci unde fugit ipsum
                                nihil deserunt dolor architecto accusamus tempora voluptate sint ipsam nemo totam,
                                voluptatum earum ullam, magnam, et quisquam cumque.
                            </p>

                            <p>
                                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Beatae consectetur vero
                                placeat qui officiis facilis at culpa tempore similique doloremque! Perspiciatis
                                quam exercitationem corporis! Inventore id enim accusamus totam libero.
                            </p>
                        </div>

                        <div className="col-md-6 p-4">
                            <img src={aboutImage} className="img-fluid rounded" alt="About" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Cards */}
            <section>
                <div className="container">
                    <div className="row">
                        <div className="col-md-4">
                            <div className="card" style={{ width: "18rem" }}>
                                <img src={image5} className="card-img-top" alt="Nature 1" />
                                <div className="card-body">
                                    <h5 className="card-title">Nature1</h5>
                                    <p className="card-text">
                                        Some quick example text to build on the card title and make up the bulk of the card’s content.
                                    </p>
                                    <a href="#" className="btn btn-primary">Go somewhere</a>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card" style={{ width: "18rem" }}>
                                <img src={image6} className="card-img-top" alt="Nature 2" />
                                <div className="card-body">
                                    <h5 className="card-title">Nature 2</h5>
                                    <p className="card-text">
                                        Some quick example text to build on the card title and make up the bulk of the card’s content.
                                    </p>
                                    <a href="#" className="btn btn-primary">Go somewhere</a>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card" style={{ width: "18rem" }}>
                                <img src={image7} className="card-img-top" alt="Nature 3" />
                                <div className="card-body">
                                    <h5 className="card-title">Nature 3</h5>
                                    <p className="card-text">
                                        Some quick example text to build on the card title and make up the bulk of the card’s content.
                                    </p>
                                    <a href="#" className="btn btn-primary">Go somewhere</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section>
                <h1 style={{color:"blue", backgroundColor:"black"}}>This is Inline Css Example</h1>
                <h1 style={headingColor}>This is Internal Css</h1>
                <h1 className="mytext">This is External Css</h1>
            </section>
        </>
    );
};

export default Home