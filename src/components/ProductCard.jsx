import { Link } from "react-router-dom";

function ProductCard({ product, onAddToCart }) {

    return (
        <div className="product-card">

            <img
                src={product.image}
                alt={product.name}
            />

            <h3>{product.name}</h3>

            <p>{product.description}</p>

            <h4>₹{product.price}</h4>

            <p>
                Available: {product.quantity}
            </p>

            <div className="product-buttons">

                <Link to={`/products/${product.id}`}>
                    <button>
                        View Details
                    </button>
                </Link>

                <button
                    onClick={() => onAddToCart(product.id)}
                >
                    Add to Cart
                </button>

            </div>

        </div>
    );
}

export default ProductCard;
