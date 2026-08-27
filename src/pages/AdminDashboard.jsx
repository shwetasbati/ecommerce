import { useEffect, useState } from "react";

function AdminDashboard() {

    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);

    useEffect(() => {

        fetch("http://localhost:8080/api/products")
            .then(response => response.json())
            .then(data => setProducts(data));

        fetch("http://localhost:8080/api/orders")
            .then(response => response.json())
            .then(data => setOrders(data));

    }, []);

    return (

        <div className="admin-dashboard">

            <h1>Admin Dashboard</h1>

            <h2>Products</h2>

            {products.map(product => (

                <div key={product.id}>

                    <strong>
                        {product.name}
                    </strong>

                    <span>
                        ₹{product.price}
                    </span>

                </div>

            ))}

            <h2>Orders</h2>

            {orders.map(order => (

                <div key={order.id}>

                    <strong>
                        Order #{order.id}
                    </strong>

                    <span>
                        ₹{order.totalAmount}
                    </span>

                    <span>
                        {order.status}
                    </span>

                </div>

            ))}

        </div>
    );
}

export default AdminDashboard;