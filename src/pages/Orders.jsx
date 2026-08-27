import { useEffect, useState } from "react";

function Orders() {

    const [orders, setOrders] = useState([]);

    const userId = localStorage.getItem("userId");

    useEffect(() => {

        if (!userId) {
            return;
        }

        fetch(`http://localhost:8080/api/orders/user/${userId}`)
            .then(response => response.json())
            .then(data => {
                setOrders(data);
            })
            .catch(error => {
                console.error("Error fetching orders:", error);
            });

    }, [userId]);

    return (
        <div className="orders-page">

            <h1>My Orders</h1>

            {orders.length === 0 ? (

                <p>No orders found.</p>

            ) : (

                orders.map(order => (

                    <div className="order-card" key={order.id}>

                        <h3>
                            Order #{order.id}
                        </h3>

                        <p>
                            Total: ₹{order.totalAmount}
                        </p>

                        <p>
                            Status: {order.status}
                        </p>

                        <p>
                            Date: {order.orderDate}
                        </p>

                    </div>

                ))

            )}

        </div>
    );
}

export default Orders;