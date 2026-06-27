import { useEffect, useState } from "react";

function Analytics() {
  const [summary, setSummary] = useState({
    total: 0,
    food: 0,
    travel: 0,
    rent: 0,
    utilities: 0,
    entertainment: 0,
    shopping: 0,
  });

  useEffect(() => {
    const groups = JSON.parse(localStorage.getItem("groups")) || [];

    const data = {
      total: 0,
      food: 0,
      travel: 0,
      rent: 0,
      utilities: 0,
      entertainment: 0,
      shopping: 0,
    };

    groups.forEach(group => {
      group.expenses.forEach(expense => {
        const amount = Number(expense.amount);

        data.total += amount;

        switch (expense.category) {
          case "Food":
            data.food += amount;
            break;

          case "Travel":
            data.travel += amount;
            break;

          case "Rent":
            data.rent += amount;
            break;

          case "Utilities":
            data.utilities += amount;
            break;

          case "Entertainment":
            data.entertainment += amount;
            break;

          case "Shopping":
            data.shopping += amount;
            break;

          default:
            break;
        }
      });
    });

    setSummary(data);
  }, []);

  return (
    <div className="container">

      <h1>Expense Analytics</h1>

      <div className="cards">

        <div className="card">
          <h2>₹ {summary.total}</h2>
          <p>Total Expense</p>
        </div>

        <div className="card">
          <h2>₹ {summary.food}</h2>
          <p>🍔 Food</p>
        </div>

        <div className="card">
          <h2>₹ {summary.travel}</h2>
          <p>✈ Travel</p>
        </div>

        <div className="card">
          <h2>₹ {summary.rent}</h2>
          <p>🏠 Rent</p>
        </div>

        <div className="card">
          <h2>₹ {summary.utilities}</h2>
          <p>💡 Utilities</p>
        </div>

        <div className="card">
          <h2>₹ {summary.entertainment}</h2>
          <p>🎬 Entertainment</p>
        </div>

        <div className="card">
          <h2>₹ {summary.shopping}</h2>
          <p>🛒 Shopping</p>
        </div>

      </div>

    </div>
  );
}

export default Analytics;