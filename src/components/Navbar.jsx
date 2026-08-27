import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">

            <div className="logo">
                🛒 E-Shop
            </div>

            <div className="nav-links">

                <Link to="/">Home</Link>

                <Link to="/products">
                    Products
                </Link>

                <Link to="/cart">
                    Cart
                </Link>

                <Link to="/orders">
                    Orders
                </Link>

                

                <Link to="/register">
                    Register
                </Link>

            </div>

        </nav>
    );
}

export default Navbar;