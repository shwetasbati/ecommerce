import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./ProductDetails.css";

function ProductDetails() {

    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {

        fetch(`http://localhost:8080/api/products/${id}`)
            .then(response => response.json())
            .then(data => {
                setProduct(data);
            })
            .catch(error => {
                console.error("Error fetching product:", error);
            });

    }, [id]);

    const increaseQuantity = () => {

        if (quantity < product.quantity) {
            setQuantity(quantity + 1);
        }
    };

    const decreaseQuantity = () => {

        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    const addToCart = () => {

        const userId = localStorage.getItem("userId");

        if (!userId) {
    alert("Please register first");
    return;
}

        fetch(
            `http://localhost:8080/api/cart/${userId}/add?productId=${product.id}&quantity=${quantity}`,
            {
                method: "POST"
            }
        )
            .then(response => {

                if (!response.ok) {
                    throw new Error("Failed to add product to cart");
                }

                return response.json();
            })
            .then(() => {
                alert("Product added to cart");
            })
            .catch(error => {
                console.error("Error:", error);
                alert("Could not add product to cart");
            });
    };

    if (!product) {
        return <h2 className="loading">Loading product...</h2>;
    }

    return (

        <div className="product-details">

            <div className="product-image-container">

                <img
                    src={product.image}
                    alt={product.name}
                />

            </div>

            <div className="product-details-info">

                <h1>{product.name}</h1>

                <p className="product-description">
                    {product.description}
                </p>

                <h2>₹{product.price}</h2>

                <p className="available">
                    Available: {product.quantity}
                </p>

                <div className="quantity-section">

                    <span>Quantity:</span>

                    <button
                        onClick={decreaseQuantity}
                        disabled={quantity === 1}
                    >
                        −
                    </button>

                    <span className="quantity-number">
                        {quantity}
                    </span>

                    <button
                        onClick={increaseQuantity}
                        disabled={quantity === product.quantity}
                    >
                        +
                    </button>

                </div>

                <div className="details-buttons">

                    <button
                        className="add-cart-btn"
                        onClick={addToCart}
                    >
                        Add to Cart
                    </button>

                    <Link to="/products">
                        <button className="back-btn">
                            Back to Products
                        </button>
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default ProductDetails;