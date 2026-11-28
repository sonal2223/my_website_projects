
import { Route, Routes, Navigate } from 'react-router-dom';

import './App.css';

import Header from './components/Header';
import Footer from './components/Footer';

import Home from './pages/Home';
import Product from './pages/Product';
import Contact from './pages/Contact';
import About from './pages/About';
import Service from './pages/Service';

function App() {
    return (
        <>
            <Header />

            <Routes>
                <Route path="/" element={<Navigate to="/home" replace />} />

                <Route path="/home" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/service" element={<Service />} />
                <Route path="/product" element={<Product />} />
                <Route path="/contact" element={<Contact />} />

                <Route path="*" element={<Navigate to="/home" replace />} />
            </Routes>

            <Footer />
        </>
    );
}

export default App;
