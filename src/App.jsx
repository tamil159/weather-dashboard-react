import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("transactions"));
    if (saved) {
      setTransactions(saved);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (e) => {
    e.preventDefault();

    if (text === "" || amount === "") return;

    const newTransaction = {
      id: Date.now(),
      text,
      amount: Number(amount),
    };

    setTransactions([...transactions, newTransaction]);
    setText("");
    setAmount("");
  };

  const deleteTransaction = (id) => {
    setTransactions(
      transactions.filter((item) => item.id !== id)
    );
  };

  const income = transactions
    .filter((item) => item.amount > 0)
    .reduce((acc, item) => acc + item.amount, 0);

  const expense = transactions
    .filter((item) => item.amount < 0)
    .reduce((acc, item) => acc + item.amount, 0);

  const balance = income + expense;

  return (
    <div className="container">
      <h1>💰 Expense Tracker</h1>

      <div className="balance-card">
        <h3>Current Balance</h3>
        <h2>₹ {balance}</h2>
      </div>

      <div className="summary">
        <div className="income">
          <h3>Income</h3>
          <p>₹ {income}</p>
        </div>

        <div className="expense">
          <h3>Expense</h3>
          <p>₹ {Math.abs(expense)}</p>
        </div>
      </div>

      <form onSubmit={addTransaction}>
        <input
          type="text"
          placeholder="Enter Description"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount (+ Income, - Expense)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button>Add Transaction</button>
      </form>

      <h2 className="history-title">Transaction History</h2>

      {transactions.map((item) => (
        <div
          key={item.id}
          className={`transaction ${
            item.amount > 0 ? "plus" : "minus"
          }`}
        >
          <span>{item.text}</span>

          <div>
            ₹ {item.amount}

            <button
              className="delete-btn"
              onClick={() => deleteTransaction(item.id)}
            >
              ✖
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;