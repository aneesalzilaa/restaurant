import React, { useEffect, useState } from "react";
import "../assets/css/Header.css";
import { FaBars, FaShoppingCart, FaGlobe } from "react-icons/fa";
import { Link } from "react-router-dom";
import Modal from "../UI/Model/model";
import Login from "../Componants/Auth/login";
import { getCategory } from '../services/Category/Category'

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isUserInfoOpen, setIsUserInfoOpen] = useState(false);
    const [cartItems] = useState(3);
    const [formData, setFormData] = useState({});
    const [category, setCategory] = useState([]);
    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const handleConfirmOrder = () => {
        console.log("User data:", formData);
    };

    useEffect(() => {
        const fetchCategory = async () => {
            try {
                const categoryData = await getCategory();
                setCategory(categoryData);
            } catch (error) {
                console.error("Error fetching category:", error);
            }
        };

        fetchCategory();
    }, []);

    return (
        <nav className="navbar">
            <div className="container">
                <Link to="/" className="logo">
                    <img
                        src={require("../assets/img/TesteNest.png")}
                        alt="TasteMest Logo"
                        className="logo-img"
                    />
                </Link>

                <ul className={`nav-menu ${isMenuOpen ? "active" : ""}`}>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About Us</Link></li>
                    <li><Link to="/products">Products</Link></li>
                    <li className="has-dropdown">
                        <span>
                            Category <span className="dropdown-arrow">▼</span>
                        </span>
                        <ul className="dropdown-menu">
                            {category && category.length > 0 ? (
                                category.map((cat) => (
                                    <li key={cat.id}>
                                        <Link to={`/category/${cat.id}`}>{cat.name}</Link>
                                    </li>
                                ))
                            ) : (
                                <li>Loading...</li>
                            )}
                        </ul>
                    </li>
                </ul>

                <div className="nav-controls">
                    <button
                        className="login-button"
                        onClick={() => setIsUserInfoOpen(true)}
                    >
                        Login
                    </button>

                    <Link to="/cart" className="cart-icon">
                        <FaShoppingCart />
                        {cartItems > 0 && <span className="cart-count">{cartItems}</span>}
                    </Link>

                    <Link to="/contact" className="yellow-button">
                        Contact Us
                    </Link>

                    <div className="language-switcher">
                        <FaGlobe className="globe-icon" />
                        <span>EN</span>
                    </div>

                    <div className={`hamburger ${isMenuOpen ? "active" : ""}`} onClick={toggleMenu}>
                        <FaBars />
                    </div>
                </div>
            </div>

            <Modal
                isOpen={isUserInfoOpen}
                onClose={() => setIsUserInfoOpen(false)}
            >
                <Login
                    onLogin={(userData) => {
                        setFormData(userData);
                        handleConfirmOrder();
                        setIsUserInfoOpen(false);
                    }}
                />
            </Modal>
        </nav>
    );
};

export default Navbar;
