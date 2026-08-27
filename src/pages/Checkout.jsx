import { useNavigate } from "react-router-dom";

function Checkout() {

    const navigate = useNavigate();

    const userId = localStorage.getItem("userId");

    const placeOrder = async () => {

        if (!userId) {
            navigate("/login");
            return;
        }

        try {

            const response = await fetch(
                `http://localhost:8080/api/orders/${userId}`,
                {
                    method: "POST"
                }
            );

            if (!response.ok) {
                throw new Error("Order failed");
            }

            const order = await response.json();

            alert(
                `Order placed successfully! Order ID: ${order.id}`
            );

            navigate("/orders");

        } catch (error) {

            alert("Unable to place order");

        }
    };

    return (

        <div className="checkout">

            <h1>Checkout</h1>

            <p>
                Click below to place your order.
            </p>

            <button onClick={placeOrder}>
                Place Order
            </button>

        </div>
    );
}

export default Checkout;