import { useEffect, useState } from "react";

function Settlement() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    calculateSettlement();
  }, []);

  const calculateSettlement = () => {
    const groups = JSON.parse(localStorage.getItem("groups")) || [];

    const balances = {};

    groups.forEach((group) => {
      const expenses = group.expenses || [];

      expenses.forEach((expense) => {
        const members = group.members || [];

        if (members.length === 0) return;

        const share = expense.amount / members.length;

        members.forEach((member) => {
          if (!balances[member]) balances[member] = 0;

          if (member === expense.paidBy) {
            balances[member] += expense.amount - share;
          } else {
            balances[member] -= share;
          }
        });
      });
    });

    const debtors = [];
    const creditors = [];

    Object.keys(balances).forEach((name) => {
      if (balances[name] < -0.01) {
        debtors.push({
          name,
          amount: Math.abs(balances[name]),
        });
      }

      if (balances[name] > 0.01) {
        creditors.push({
          name,
          amount: balances[name],
        });
      }
    });

    const result = [];

    let i = 0;
    let j = 0;

    while (i < debtors.length && j < creditors.length) {
      const pay = Math.min(
        debtors[i].amount,
        creditors[j].amount
      );

      result.push({
        from: debtors[i].name,
        to: creditors[j].name,
        amount: pay.toFixed(2),
        settled: false,
      });

      debtors[i].amount -= pay;
      creditors[j].amount -= pay;

      if (debtors[i].amount < 0.01) i++;
      if (creditors[j].amount < 0.01) j++;
    }

    setTransactions(result);
  };

  const markSettled = (index) => {
    const updated = [...transactions];
    updated[index].settled = true;
    setTransactions(updated);
  };

  return (
    <div className="container">

      <h1>Settlement</h1>

      {transactions.length === 0 ? (
        <div className="card">
          <h3>🎉 Everyone is Settled!</h3>
        </div>
      ) : (
        transactions.map((item, index) => (
          <div
            key={index}
            className="expense-card"
          >
            <div>

              <h3>
                {item.from}
              </h3>

              <p>
                pays <b>{item.to}</b>
              </p>

            </div>

            <div>

              <h2>
                ₹ {item.amount}
              </h2>

              {item.settled ? (
                <button
                  style={{
                    background: "green",
                  }}
                >
                  Settled
                </button>
              ) : (
                <button
                  onClick={() =>
                    markSettled(index)
                  }
                >
                  Mark Settled
                </button>
              )}

            </div>

          </div>
        ))
      )}

    </div>
  );
}

export default Settlement;