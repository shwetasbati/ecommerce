import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";

import Register from "./pages/Register.jsx";
import Products from "./pages/Products.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import Orders from "./pages/Orders.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";

import Navbar from "./components/Navbar.jsx";
import "./App.css";

function App() {
    return (
        <>
            <Navbar />

            <Routes>

                <Route path="/" element={<Home />} />

                

                <Route path="/register" element={<Register />} />

                <Route path="/products" element={<Products />} />

                <Route path="/product/:id" element={<ProductDetails />} />

                <Route path="/cart" element={<Cart />} />

                <Route path="/checkout" element={<Checkout />} />

                <Route path="/orders" element={<Orders />} />

                <Route path="/admin" element={<AdminDashboard />} />

            </Routes>
        </>
    );
}

export default App;