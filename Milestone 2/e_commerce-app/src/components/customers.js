
import React, { useState } from "react";

function Customers() {
    const [customers, setCustomers] = useState([]);
    const [customerId, setCustomerId] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [city, setCity] = useState("");
    const [searchId, setSearchId] = useState("");

    const addCustomer = (e) => {
        e.preventDefault();

        const newCustomer = {
            customerId,
            name,
            email,
            city
        };

        setCustomers([...customers, newCustomer]);

        setCustomerId("");
        setName("");
        setEmail("");
        setCity("");
    };

    const searchCustomer = () => {
        const result = customers.filter(
            c => c.customerId === searchId
        );

        if (result.length > 0) {
            setCustomers(result);
        } else {
            alert("Customer not found");
        }
    };

    const deleteCustomer = (id) => {
        setCustomers(customers.filter(c => c.customerId !== id));
    };

    return (
        <div className="section">
            <h2>Customer Management</h2>

            <form onSubmit={addCustomer}>
                <input placeholder="Customer ID" value={customerId}
                    onChange={e => setCustomerId(e.target.value)} required />

                <input placeholder="Name" value={name}
                    onChange={e => setName(e.target.value)} required />

                <input placeholder="Email" type="email" value={email}
                    onChange={e => setEmail(e.target.value)} required />

                <input placeholder="City" value={city}
                    onChange={e => setCity(e.target.value)} required />

                <button type="submit">Add Customer</button>
            </form>

            <div className="search">
                <input placeholder="Search Customer ID"
                    value={searchId}
                    onChange={e => setSearchId(e.target.value)} />

                <button onClick={searchCustomer}>Search</button>
                <button onClick={() => setCustomers(customers)}>Show All</button>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>City</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {customers.map((c, index) => (
                        <tr key={index}>
                            <td>{c.customerId}</td>
                            <td>{c.name}</td>
                            <td>{c.email}</td>
                            <td>{c.city}</td>
                            <td>
                                <button className="delete"
                                    onClick={() => deleteCustomer(c.customerId)}>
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

export default Customers;
