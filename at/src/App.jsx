import React, { useState } from "react";

function DailyExpenses() {
  const [expenseName, setExpenseName] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);

  // Add expense
  const addExpense = () => {
    const amt = parseFloat(amount);
    if (!expenseName || !amt || amt <= 0) {
      alert("Enter valid name and amount!");
      return;
    }

    const newExpense = {
      id: Date.now(),
      name: expenseName,
      amount: amt,
    };

    setExpenses([...expenses, newExpense]);
    setExpenseName("");
    setAmount("");
  };

  // Calculate total
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  // Delete expense
  const deleteExpense = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "2rem auto",
        padding: "1rem",
        borderRadius: "12px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
        background: "linear-gradient(135deg, #61dafb, #646cff)",
        color: "#fff",
        textAlign: "center",
      }}
    >
      <h2>Daily Expenses Tracker</h2>

      <input
        type="text"
        placeholder="Expense Name"
        value={expenseName}
        onChange={(e) => setExpenseName(e.target.value)}
        style={{
          padding: "8px",
          margin: "8px 0",
          width: "90%",
          borderRadius: "6px",
          border: "none",
        }}
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{
          padding: "8px",
          margin: "8px 0",
          width: "90%",
          borderRadius: "6px",
          border: "none",
        }}
      />
      <br />
      <button
        onClick={addExpense}
        style={{
          padding: "8px 16px",
          margin: "8px 0",
          borderRadius: "6px",
          border: "none",
          background: "#fff",
          color: "#646cff",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        Add Expense
      </button>

      <h3 style={{ marginTop: "20px" }}>Expenses</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {expenses.map((exp) => (
          <li
            key={exp.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              margin: "6px 0",
              padding: "6px 12px",
              borderRadius: "6px",
              background: "#ffffff33",
            }}
          >
            <span>
              {exp.name}: ${exp.amount.toFixed(2)}
            </span>
            <button
              onClick={() => deleteExpense(exp.id)}
              style={{
                background: "#ff4d4d",
                border: "none",
                color: "#fff",
                borderRadius: "6px",
                padding: "4px 8px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <h3>Total: ${total.toFixed(2)}</h3>
    </div>
  );
}

export default DailyExpenses;
