import { useEffect, useState } from "react";

function History() {

  const [expenses, setExpenses] = useState([]);

  useEffect(() => {

    const groups =
      JSON.parse(localStorage.getItem("groups")) || [];

    let all = [];

    groups.forEach(group => {

      group.expenses.forEach(expense => {

        all.push({
          ...expense,
          group: group.name
        });

      });

    });

    setExpenses(all);

  }, []);

  return (

    <div className="container">

      <h1>Expense History</h1>

      {
        expenses.length === 0 ?

          <p>No Expenses Found</p>

          :

          expenses.map(expense => (

            <div
              key={expense.id}
              className="group-card"
            >

              <h3>{expense.title}</h3>

              <p>₹ {expense.amount}</p>

              <p>{expense.category}</p>

              <p>{expense.group}</p>

              <p>{expense.date}</p>

            </div>

          ))

      }

    </div>

  );

}

export default History;