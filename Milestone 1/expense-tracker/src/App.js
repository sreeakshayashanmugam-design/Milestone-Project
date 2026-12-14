import './App.css';
import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Summary from "./component/summary";
import Expense from "./component/expense";
import ExpenseList from "./component/expenselist";

function App() {

    const [transactions, setTransactions] = useState([
        { id: 1, Product: "Salary", Price: 20000, type: "income" },
        { id: 2, Product: "Groceries", Price: 500, type: "expense" }
    ]);

    // Add new transaction
    const addExpense = (newTransaction) => {
        setTransactions([...transactions, newTransaction]);
    };

    // Delete transaction
    const deleteExpense = (id) => {
        setTransactions(
            transactions.filter(item => item.id !== id)
        );
    };

    // Calculate income
    const income = transactions
        .filter(item => item.type === "income")
        .reduce((total, item) => total + Number(item.Price), 0);

    // Calculate expense
    const expense = transactions
        .filter(item => item.type === "expense")
        .reduce((total, item) => total + Number(item.Price), 0);

    // Available balance
    const balance = income - expense;

    return (
        <BrowserRouter>
            <center>
                <h1>Expense Tracker</h1>
            </center>

            <Routes>

                <Route
                    path="/"
                    element={
                        <Summary
                            income={income}
                            expense={expense}
                            balance={balance}
                        />
                    }
                />

                <Route
                    path="/expense"
                    element={<Expense addExpense={addExpense} />}
                />

                <Route
                    path="/expense-list"
                    element={
                        <ExpenseList
                            expense={transactions}
                            deleteExpense={deleteExpense}
                        />
                    }
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;