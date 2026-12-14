import { useNavigate } from "react-router-dom";

function ExpenseList({ expense, deleteExpense }) {

    const navigate = useNavigate();

    return (
        <center>

            <h2>Transaction History</h2>

            <table border="1" cellPadding="10">

                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Amount</th>
                        <th>Type</th>
                        <th>Delete</th>
                    </tr>
                </thead>

                <tbody>

                    {expense.map((item) => (

                        <tr key={item.id}>

                            <td>{item.Product}</td>

                            <td>
                                {item.type === "income" ? "+" : "-"}
                                ₹{item.Price}
                            </td>

                            <td style={{
                                color: item.type === "income"
                                    ? "green"
                                    : "red"
                            }}>
                                {item.type.toUpperCase()}
                            </td>

                            <td>
                                <button
                                    onClick={() => deleteExpense(item.id)}
                                >
                                    Delete
                                </button>
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

            <br />

            <button onClick={() => navigate("/")}>
                Summary
            </button>

            <button onClick={() => navigate("/expense")}>
                Add Transaction
            </button>

        </center>
    );
}

export default ExpenseList;