import React, { useState } from "react";
import "./App.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

function App() {
  const [expenses, setExpenses] = useState([]);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  const [editIndex, setEditIndex] = useState(null);

  const budget = 30000;

  const colors = [
    "#ff6b6b", "#4ecdc4", "#feca57", "#5f27cd",
    "#48dbfb", "#1dd1a1", "#ff9ff3", "#00d2d3",
    "#ff9f43", "#54a0ff"
  ];

  const getColor = (category) => {
    const unique = [...new Set(expenses.map(e => e.category))];
    const index = unique.indexOf(category);
    return colors[index % colors.length];
  };

  // ✅ ADD / UPDATE
  const handleAdd = () => {
    if (!title || !amount || !category || !date) {
      alert("Fill all fields");
      return;
    }

    const newExpense = {
      title,
      amount: Number(amount),
      category,
      date,
    };

    if (editIndex !== null) {
      const updated = [...expenses];
      updated[editIndex] = newExpense;
      setExpenses(updated);
      setEditIndex(null);
    } else {
      setExpenses([...expenses, newExpense]);
    }

    setTitle("");
    setAmount("");
    setCategory("");
    setDate("");
  };

  // ✅ DELETE
  const handleDelete = (index) => {
    const updated = expenses.filter((_, i) => i !== index);
    setExpenses(updated);
  };

  // ✅ EDIT
  const handleEdit = (index) => {
    const item = expenses[index];
    setTitle(item.title);
    setAmount(item.amount);
    setCategory(item.category);
    setDate(item.date);
    setEditIndex(index);
  };

  // ✅ TOTAL CALCULATIONS
  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const remaining = budget - totalSpent;
  const percent = Math.min((totalSpent / budget) * 100, 100);

  const chartData = expenses.map((item) => ({
    name: item.category,
    value: item.amount,
  }));

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      {/* 💰 BUDGET */}
      <h3>Total Budget: ₹{budget}</h3>
      <p>Spent: ₹{totalSpent}</p>
      <p>Remaining: ₹{remaining}</p>

      {/* 🔥 PROGRESS BAR */}
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${percent}%` }}
        >
          {percent.toFixed(0)}%
        </div>
      </div>

      {/* FORM */}
      <div className="form">
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <input
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button onClick={handleAdd}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      {/* CHART */}
      <h2>Expense Chart</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />

          <Bar dataKey="value">
            {chartData.map((entry, index) => (
              <Cell
                key={index}
                fill={getColor(entry.name)}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* LIST */}
      <h2>All Expenses</h2>

      {expenses.map((item, index) => (
        <div
          key={index}
          className="expense-card"
          style={{ background: getColor(item.category) }}
        >
          <h3>
            {item.title} - ₹{item.amount}
          </h3>

          <p>{item.category}</p>
          <p>{item.date}</p>

          <button
            className="edit"
            onClick={() => handleEdit(index)}
          >
            Edit
          </button>

          <button
            className="delete"
            onClick={() => handleDelete(index)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;