
import { NavLink, Link } from "react-router-dom";
import "../assets/css/header.css";

const Header = () => {
    return (
        <header className="hill-header">
            <nav className="container-fluid d-flex align-items-center">

                <Link to="/home" className="hill-logo">
                    🏔️ Hill Trails
                </Link>

                <div className="hill-nav-links">
                    <NavLink to="/home">Home</NavLink>
                    <NavLink to="/product">Destinations</NavLink>
                    <NavLink to="/about">About</NavLink>
                    <NavLink to="/service">Gallery</NavLink>
                    <NavLink to="/contact">Contact</NavLink>
                </div>

                <Link to="/contact" className="plan-btn">
                    Plan My Trip
                </Link>

            </nav>
        </header>
    );
};

export default Header;
