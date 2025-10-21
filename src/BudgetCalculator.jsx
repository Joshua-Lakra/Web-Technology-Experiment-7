import React, { useState } from 'react';
import './BudgetCalculator.css'; // 👈 Make sure to create this file next!

export default function BudgetCalculator() {
  const [income, setIncome] = useState('');
  const [rent, setRent] = useState('');
  const [food, setFood] = useState('');
  const [transport, setTransport] = useState('');
  const [others, setOthers] = useState('');
  const [balance, setBalance] = useState(null);
  const [message, setMessage] = useState('');
  const [color, setColor] = useState('');

  const handleCalculate = () => {
    if (
      income === '' || rent === '' || food === '' ||
      transport === '' || others === ''
    ) {
      alert("Please fill in all the fields.");
      return;
    }

    if (
      income <= 0 || rent < 0 || food < 0 ||
      transport < 0 || others < 0
    ) {
      alert("All values must be positive!");
      return;
    }

    const totalExpenses =
      parseFloat(rent) +
      parseFloat(food) +
      parseFloat(transport) +
      parseFloat(others);

    const remaining = parseFloat(income) - totalExpenses;
    setBalance(remaining);

    if (remaining < 0) {
      setMessage("You are overspending!");
      setColor("red");
    } else {
      setMessage("Good job managing your expenses!");
      setColor("green");
    }
  };

  const handleReset = () => {
    setIncome('');
    setRent('');
    setFood('');
    setTransport('');
    setOthers('');
    setBalance(null);
    setMessage('');
    setColor('');
  };

  return (
    <div className="container">
      <h1>💰 Budget Calculator</h1>

      <div className="input-group">
        <label>Monthly Income:</label>
        <input type="number" value={income} onChange={(e) => setIncome(e.target.value)} />
      </div>

      <div className="input-group">
        <label>Rent / EMI:</label>
        <input type="number" value={rent} onChange={(e) => setRent(e.target.value)} />
      </div>

      <div className="input-group">
        <label>Food Expenses:</label>
        <input type="number" value={food} onChange={(e) => setFood(e.target.value)} />
      </div>

      <div className="input-group">
        <label>Transport Expenses:</label>
        <input type="number" value={transport} onChange={(e) => setTransport(e.target.value)} />
      </div>

      <div className="input-group">
        <label>Other Expenses:</label>
        <input type="number" value={others} onChange={(e) => setOthers(e.target.value)} />
      </div>

      <div className="button-group">
        <button className="calc-btn" onClick={handleCalculate}>Calculate Balance</button>
        <button className="reset-btn" onClick={handleReset}>Reset</button>
      </div>

      {balance !== null && (
        <div className="result" style={{ color: color }}>
          <p>Remaining Balance: ₹{balance}</p>
          <p>{message}</p>
        </div>
      )}
    </div>
  );
}
