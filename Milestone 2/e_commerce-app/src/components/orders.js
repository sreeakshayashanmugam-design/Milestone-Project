
import React, { useState } from "react";

function Orders() {
    const [orders, setOrders] = useState([]);
    const [orderId, setOrderId] = useState("");
    const [customerId, setCustomerId] = useState("");
    const [productId, setProductId] = useState("");
    const [status, setStatus] = useState("");
    const [searchId, setSearchId] = useState("");

    const addOrder = (e) => {
        e.preventDefault();

        const newOrder = {
            orderId,
            customerId,
            productId,
            status
        };

        setOrders([...orders, newOrder]);

        setOrderId("");
        setCustomerId("");
        setProductId("");
        setStatus("");
    };

    const searchOrder = () => {
        const result = orders.filter(
            o => o.orderId === searchId
        );

        if (result.length > 0) {
            setOrders(result);
        } else {
            alert("Order not found");
        }
    };

    const deleteOrder = (id) => {
        setOrders(orders.filter(o => o.orderId !== id));
    };

    return (
        <div className="section">
            <h2>Order Management</h2>

            <form onSubmit={addOrder}>
                <input placeholder="Order ID" value={orderId}
                    onChange={e => setOrderId(e.target.value)} required />

                <input placeholder="Customer ID" value={customerId}
                    onChange={e => setCustomerId(e.target.value)} required />

                <input placeholder="Product ID" value={productId}
                    onChange={e => setProductId(e.target.value)} required />

                <input placeholder="Status" value={status}
                    onChange={e => setStatus(e.target.value)} required />

                <button type="submit">Add Order</button>
            </form>

            <div className="search">
                <input placeholder="Search Order ID"
                    value={searchId}
                    onChange={e => setSearchId(e.target.value)} />

                <button onClick={searchOrder}>Search</button>
                <button onClick={() => setOrders(orders)}>Show All</button>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Customer ID</th>
                        <th>Product ID</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {orders.map((o, index) => (
                        <tr key={index}>
                            <td>{o.orderId}</td>
                            <td>{o.customerId}</td>
                            <td>{o.productId}</td>
                            <td>{o.status}</td>
                            <td>
                                <button className="delete"
                                    onClick={() => deleteOrder(o.orderId)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Orders;
