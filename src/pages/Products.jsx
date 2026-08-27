import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import "./Products.css";

function Products() {

    const [products, setProducts] = useState([]);

    useEffect(() => {

        fetch("http://localhost:8080/api/products")
            .then(response => response.json())
            .then(data => {
                setProducts(data);
            })
            .catch(error => {
                console.error("Error fetching products:", error);
            });

    }, []);

    const addToCart = (productId) => {

        const userId = localStorage.getItem("userId");

       if (!userId) {
    alert("Please register first");
    return;
}

        fetch(
            `http://localhost:8080/api/cart/${userId}/add?productId=${productId}&quantity=1`,
            {
                method: "POST"
            }
        )
            .then(response => response.json())
            .then(() => {
                alert("Product added to cart");
            })
            .catch(error => {
                console.error("Error:", error);
            });
    };

    return (

        <div className="products-page">

            <h1>Our Products</h1>

            <div className="product-grid">

                {products.map(product => (

                    <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={addToCart}
                    />

                ))}

            </div>

        </div>
    );
}

export default Products;