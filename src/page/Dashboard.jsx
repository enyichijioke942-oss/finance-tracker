import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate();
    
    const [transactions, setTransactions] = useState(() => {
        return JSON.parse(localStorage.getItem("transactions")) || [];
    });

    const [description, setDescription] = useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState("income");

    useEffect(() => {
        localStorage.setItem(
            "transactions",
            JSON.stringify(transactions)
        );
    }, [transactions]);

    const income = transactions
     .filter(item => item.type === "income")
     .reduce((total, item) => total + item.amount, 0);

    const expenses = transactions
     .filter(item => item.type === "expense")
     .reduce((total, item) => total + item.amount, 0);

    const balance = income - expenses;

    function handleSubmit(e) {
        e.preventDefault();

        const newTransaction = {
            id: Date.now(),
            description: description,
            amount: Number(amount),
            type: type
        };

        setTransactions([...transactions, newTransaction]);
        setDescription("");
        setType("income");
    }

    function deleteTransation(id) {
        setTransactions(
            transactions.filter(item => item.id !== id)
        );
    }

    function formatMoney(value) {
        return new Intl.NumberFormat("en-NG", {
            style: "currency",
            currency: "NGN"
        }).format(value);
    }

    function handleLogout() {
        localStorage.removeItem("isLoggedIn");
        navigate("/login")
    }

    return (
    <div className="dashboard">
        <div className="dashboard-header">
            <h1>My finance Dashboard</h1>
            <button onClick={handleLogout}>Logout</button>
            <div className="summary-cards">
                <div className="card">
                    <h3>Total Balance</h3>
                    <h2>{formatMoney(balance)}</h2>
                </div>

                <div className="card">
                    <h3>Total Income</h3>
                    <h2>{formatMoney(income)}</h2>
                </div>

                <div className="card">
                    <h3>Total Expenses</h3>
                    <h2>{formatMoney(expenses)}</h2>
                </div>
            </div>

            <section className="add-transactiion">
                <h2>Add Transaction</h2>
                <form onSubmit={handleSubmit}>
                    <input
                      type="text"
                      placeholder="Description"
                      value={description}
                      onChange={e => setDescription(e.target.value)}
                      required
                    />

                    <input
                      type="number"
                      placeholder="Amount"
                      value={amount}
                      onChange={e => setAmount(e.target.value)}
                      min="0.01"
                      step="0.01"
                      required
                    />

                   <select
                     value={type}
                     onChange={e => setType(e.target.value)}>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                   </select>

                   <button type="submit">Add Transaction</button>
                </form>
            </section>

            <section className="transactions">
                <h2>Recent Transactions</h2>
                {transactions.length === 0 ? (
                    <p>No transactions yet.</p>
                ) : (
                    transactions.map(item => (
                        <div className="transaction" key={item.id}>
                            <span>{item.description}</span>

                            <span>
                                {item.type === "income" ? "+" : "-"}
                                {formatMoney(item.amount)}
                            </span>

                            <button onClick={() => deleteTransation(item.id)}>Delete</button>
                        </div>
                    ))
                )}
               
            </section> 
        </div>      
    </div>
    );
}

export default Dashboard;