import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {

    const [cart, setCart] = useState(null);

    const navigate = useNavigate();

    const userId = localStorage.getItem("userId");

   useEffect(() => {

    if (!userId) {
        alert("Please register first");
        navigate("/register");
        return;
    }

    fetch(
        `http://localhost:8080/api/cart/${userId}`
    )
            .then(response => response.json())
            .then(data => {
                setCart(data);
            })
            .catch(error => {
                console.error(error);
            });

    }, [userId, navigate]);

    if (!cart) {
        return <h2>Loading cart...</h2>;
    }

    const total = cart.cartItems.reduce(
        (sum, item) =>
            sum + item.product.price * item.quantity,
        0
    );

    return (

        <div className="cart-page">

            <h1>My Cart</h1>

            {cart.cartItems.length === 0 ? (

                <p>Your cart is empty.</p>

            ) : (

                <>
                    {cart.cartItems.map(item => (

                        <div
                            className="cart-item"
                            key={item.id}
                        >

                            <h3>
                                {item.product.name}
                            </h3>

                            <p>
                                ₹{item.product.price}
                            </p>

                            <p>
                                Quantity: {item.quantity}
                            </p>

                        </div>

                    ))}

                    <h2>
                        Total: ₹{total}
                    </h2>

                    <button
                        onClick={() =>
                            navigate("/checkout")
                        }
                    >
                        Checkout
                    </button>
                </>

            )}

        </div>
    );
}

export default Cart;