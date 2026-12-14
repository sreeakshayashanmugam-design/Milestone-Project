import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Expense({ addExpense }) {

    const [Product, setProduct] = useState("");
    const [Price, setPrice] = useState("");
    const [type, setType] = useState("expense");

    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault();

        if (Number(Price) <= 0) {
            alert("Enter valid amount");
            return;
        }

        if (type === "expense" && !Product.trim()) {
            alert("Please enter product name");
            return;
        }

        const newTransaction = {
            id: Date.now(),
            Product: type === "income" ? "Income" : Product,
            Price: Number(Price),
            type: type
        };

        addExpense(newTransaction);

        setProduct("");
        setPrice("");

        navigate("/");
    };

    return (
        <center>

            <h2>Add New Transaction</h2>

            <form onSubmit={handleSubmit}>

                <label>Transaction Type</label>

                <br />

                <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                >
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                </select>

                <br /><br />

                {/* Product field only for Expense */}

                {type === "expense" && (
                    <>
                        <label>Product</label>

                        <br />

                        <input
                            type="text"
                            placeholder="Enter product name"
                            value={Product}
                            onChange={(e) =>
                                setProduct(e.target.value)
                            }
                        />

                        <br /><br />
                    </>
                )}

                <label>Amount</label>

                <br />

                <input
                    type="number"
                    placeholder="Enter amount"
                    value={Price}
                    onChange={(e) =>
                        setPrice(e.target.value)
                    }
                    min="0.01"
                    step="0.01"
                    required
                />

                <br /><br />

                <button type="submit">
                    Add {type === "income" ? "Income" : "Expense"}
                </button>

            </form>

            <br />

            <button onClick={() => navigate("/")}>
                Home / Summary
            </button>

            <button onClick={() => navigate("/expense-list")}>
                Expense List
            </button>

        </center>
    );
}

export default Expense;