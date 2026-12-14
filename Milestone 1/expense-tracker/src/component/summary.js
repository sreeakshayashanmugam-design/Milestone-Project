import { useNavigate } from "react-router-dom";

function Summary({ income, expense, balance }) {

    const navigate = useNavigate();

    return (
        <center>

            <h2>Your Balance</h2>

            <h1>₹{balance.toLocaleString("en-IN")}</h1>

            <h3>SUMMARY</h3>

            <table border="1" cellPadding="15">

                <thead>
                    <tr>
                        <th>Income</th>
                        <th>Expense</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td style={{color:"green"}}>
                            +₹{income.toLocaleString("en-IN")}
                        </td>

                        <td style={{color:"red"}}>
                            -₹{expense.toLocaleString("en-IN")}
                        </td>
                    </tr>
                </tbody>

            </table>

            <br />

            <button onClick={() => navigate("/expense")}>
                Add Transaction
            </button>

            <button onClick={() => navigate("/expense-list")}>
                Expense List
            </button>

        </center>
    );
}

export default Summary;