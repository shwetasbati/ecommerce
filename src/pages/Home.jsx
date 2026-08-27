import { Link } from "react-router-dom";

function Home() {

    return (
        <div className="home-page">

            {/* Hero Section */}
            <section className="hero-section">

                <div className="hero-content">

                    <p className="hero-small">
                        WELCOME TO E-SHOP
                    </p>

                    <h1>
                        Shop Smart.
                        <br />
                        Live Better.
                    </h1>

                    <p className="hero-description">
                        Discover quality products at amazing prices.
                        Easy shopping, secure checkout and fast delivery.
                    </p>

                    <Link to="/products">
                        <button className="shop-button">
                            Shop Now →
                        </button>
                    </Link>

                </div>

                <div className="hero-icon">
                    🛒
                </div>

            </section>


            {/* Features Section */}
            <section className="features-section">

                <h2>Why Choose E-Shop?</h2>

                <p className="section-description">
                    Everything you need for a simple and enjoyable
                    shopping experience.
                </p>

                <div className="features-container">

                    <div className="feature-card">

                        <div className="feature-icon">
                            📦
                        </div>

                        <h3>Quality Products</h3>

                        <p>
                            We provide high-quality products
                            at affordable prices.
                        </p>

                    </div>


                    <div className="feature-card">

                        <div className="feature-icon">
                            🛍️
                        </div>

                        <h3>Easy Shopping</h3>

                        <p>
                            Browse products and add them
                            to your cart with ease.
                        </p>

                    </div>


                    <div className="feature-card">

                        <div className="feature-icon">
                            🚚
                        </div>

                        <h3>Fast Delivery</h3>

                        <p>
                            Get your orders delivered
                            quickly and safely.
                        </p>

                    </div>


                    <div className="feature-card">

                        <div className="feature-icon">
                            🔒
                        </div>

                        <h3>Secure Checkout</h3>

                        <p>
                            Your shopping experience
                            is safe and secure.
                        </p>

                    </div>

                </div>

            </section>


            {/* Call To Action */}
            <section className="cta-section">

                <h2>Ready to Start Shopping?</h2>

                <p>
                    Explore our products and find something you love.
                </p>

                <Link to="/products">
                    <button className="cta-button">
                        Explore Products
                    </button>
                </Link>

            </section>

        </div>
    );
}

export default Home;