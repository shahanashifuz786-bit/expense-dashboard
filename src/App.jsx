import "./App.css";
import { useState } from "react";
function App() { const [category, setCategory] = useState("");
const [amount, setAmount] = useState("");
const [expenses, setExpenses] = useState([
  { category: "Food", amount: 100 },
  { category: "Travel", amount: 200 },
  { category: "Shopping", amount: 500 },
]);

const addExpense = () => {
  if (category === "" || amount === "") return;

  setExpenses([
    ...expenses,
    {
      category,
      amount: Number(amount),
    },
  ]);

  setCategory("");
  setAmount("");
};
  return (
    <div className="container">
      <h1>DAILY EXPENSE DASHBOARD</h1>

      <div className="card">
        <h2>Add expense</h2>

        <input
  type="text"
  placeholder="Category"
  value={category}
  onChange={(e) => setCategory(e.target.value)}
/>

<input
  type="number"
  placeholder="Amount"
  value={amount}
  onChange={(e) => setAmount(e.target.value)}
/>

<button onClick={addExpense}>
  Add Expense
</button>
      </div>

      <div className="card">
        <h2>Expense Analytics</h2>

        {expenses.map((item, index) => (
  <div key={index}>
    <p>
      {item.category} - ₹{item.amount}
    </p>

    <div
      className="bar"
      style={{
        width: `${Math.min(item.amount / 5, 100)}%`,
      }}
    ></div>
  </div>
))}
      </div>
    </div>
  );
}

export default App; 