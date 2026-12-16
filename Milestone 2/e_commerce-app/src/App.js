
import React from "react";
import Customers from "./components/customers";
import Products from "./components/products";
import Orders from "./components/orders";
import "./App.css";

function App() {
    return (
        <div className="App">
            <h1>E-Commerce Management System</h1>

            <Customers />
            <Products />
            <Orders />
        </div>
    );
}

export default App;
