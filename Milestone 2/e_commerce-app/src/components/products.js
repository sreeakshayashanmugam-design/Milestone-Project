
import React, { useState } from "react";

function Products() {
    const [products, setProducts] = useState([]);
    const [productId, setProductId] = useState("");
    const [productname, setProductname] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");
    const [searchId, setSearchId] = useState("");

    const addProduct = (e) => {
        e.preventDefault();

        const newProduct = {
            productId,
            productname,
            category,
            price
        };

        setProducts([...products, newProduct]);

        setProductId("");
        setProductname("");
        setCategory("");
        setPrice("");
    };

    const searchProduct = () => {
        const result = products.filter(
            p => p.productId === searchId
        );

        if (result.length > 0) {
            setProducts(result);
        } else {
            alert("Product not found");
        }
    };

    const deleteProduct = (id) => {
        setProducts(products.filter(p => p.productId !== id));
    };

    return (
        <div className="section">
            <h2>Product Management</h2>

            <form onSubmit={addProduct}>
                <input placeholder="Product ID" value={productId}
                    onChange={e => setProductId(e.target.value)} required />

                <input placeholder="Product Name" value={productname}
                    onChange={e => setProductname(e.target.value)} required />

                <input placeholder="Category" value={category}
                    onChange={e => setCategory(e.target.value)} required />

                <input type="number" placeholder="Price" value={price}
                    onChange={e => setPrice(e.target.value)} required />

                <button type="submit">Add Product</button>
            </form>

            <div className="search">
                <input placeholder="Search Product ID"
                    value={searchId}
                    onChange={e => setSearchId(e.target.value)} />

                <button onClick={searchProduct}>Search</button>
                <button onClick={() => setProducts(products)}>Show All</button>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Product Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map((p, index) => (
                        <tr key={index}>
                            <td>{p.productId}</td>
                            <td>{p.productname}</td>
                            <td>{p.category}</td>
                            <td>₹{p.price}</td>
                            <td>
                                <button className="delete"
                                    onClick={() => deleteProduct(p.productId)}>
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

export default Products;
