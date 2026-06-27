import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState({});
  const [groups, setGroups] = useState([]);

  const [totalExpense, setTotalExpense] = useState(0);
  const [totalGroups, setTotalGroups] = useState(0);
  const [totalMembers, setTotalMembers] = useState(0);

  useEffect(() => {
    const loggedUser =
      JSON.parse(localStorage.getItem("user")) || {};

    const savedGroups =
      JSON.parse(localStorage.getItem("groups")) || [];

    setUser(loggedUser);
    setGroups(savedGroups);

    setTotalGroups(savedGroups.length);

    let expense = 0;
    let members = 0;

    savedGroups.forEach((group) => {

    const groupMembers = group.members || [];
    const groupExpenses = group.expenses || [];

    members += groupMembers.length;

    groupExpenses.forEach((item) => {
        expense += Number(item.amount || 0);
    });

});
    setTotalExpense(expense);
    setTotalMembers(members);
  }, []);
  useEffect(() => {

    const user =
        JSON.parse(localStorage.getItem("user"));

    if (!user) {
        navigate("/login");
    }

}, []);
useEffect(() => {

    const user =
        JSON.parse(localStorage.getItem("user"));

    if (!user) {
        navigate("/login");
    }

}, [navigate]);

  return (
    <>
      <Navbar />

      <div className="dashboard">

        <Sidebar />

        <div className="content">

          <h1>
            Welcome, {user.name || user.email}
          </h1>

          <p>
            Manage your group expenses easily.
          </p>

          <br />

          <div className="cards">

            <div className="card">
              <h2>₹ {totalExpense}</h2>
              <p>Total Expenses</p>
            </div>

            <div className="card">
              <h2>{totalGroups}</h2>
              <p>Total Groups</p>
            </div>

            <div className="card">
              <h2>{totalMembers}</h2>
              <p>Total Members</p>
            </div>

            <div className="card">
              <h2>₹0</h2>
              <p>Pending Settlement</p>
            </div>

          </div>

          <br />

          <h2>Quick Actions</h2>

          <br />

          <div className="cards">

            <button
              onClick={() => navigate("/groups")}
            >
              Create Group
            </button>

            <button
              onClick={() => navigate("/expense")}
            >
              Add Expense
            </button>

            <button
              onClick={() => navigate("/history")}
            >
              Expense History
            </button>

            <button
              onClick={() => navigate("/analytics")}
            >
              Analytics
            </button>

          </div>

          <br />

          <h2>Your Groups</h2>

          <br />

        {groups.length === 0 ? (
  <div className="card">
    <h3>No Groups Created</h3>

    <br />

    <button onClick={() => navigate("/groups")}>
      Create First Group
    </button>
  </div>
) : (
  groups.map((group) => {
    const members = group.members || [];
    const expenses = group.expenses || [];

    return (
      <div
        key={group.id}
        className="group-card"
      >
        <h3>{group.name}</h3>

        <p>Members : {members.length}</p>

        <p>Expenses : {expenses.length}</p>

        <button
          onClick={() => navigate(`/group/${group.id}`)}
        >
          Open Group
        </button>
      </div>
    );
  })
)}

        </div>
      </div>
    </>
  );
}

export default Dashboard;