import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function AddExpense() {
  const navigate = useNavigate();
  const location = useLocation();

  const [groups, setGroups] = useState([]);
  const [groupId, setGroupId] = useState("");

  const [members, setMembers] = useState([]);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("");

  const [category, setCategory] = useState("Food");
  const [splitType, setSplitType] = useState("Equal");

  useEffect(() => {
    const savedGroups =
      JSON.parse(localStorage.getItem("groups")) || [];

    const safeGroups = savedGroups.map((g) => ({
      ...g,
      members: Array.isArray(g.members) ? g.members : [],
      expenses: Array.isArray(g.expenses) ? g.expenses : [],
    }));

    setGroups(safeGroups);

    if (location.state?.groupId) {
      setGroupId(String(location.state.groupId));
    } else if (safeGroups.length > 0) {
      setGroupId(String(safeGroups[0].id));
    }
  }, [location.state]);

  useEffect(() => {
    const group = groups.find(
      (g) => String(g.id) === String(groupId)
    );

    if (!group) {
      setMembers([]);
      setPaidBy("");
      return;
    }

    setMembers(group.members);

    if (group.members.length > 0) {
      setPaidBy(group.members[0]);
    } else {
      setPaidBy("");
    }
  }, [groupId, groups]);

  const addExpense = () => {
    if (members.length === 0) {
      alert("Please add members first.");
      return;
    }

    if (!title.trim()) {
      alert("Enter expense title.");
      return;
    }

    if (!amount || Number(amount) <= 0) {
      alert("Enter valid amount.");
      return;
    }

    const updatedGroups = groups.map((group) => {
      if (String(group.id) === String(groupId)) {
        group.expenses.push({
          id: Date.now(),
          title,
          amount: Number(amount),
          paidBy,
          category,
          splitType,
          date: new Date().toLocaleDateString(),
        });
      }

      return group;
    });

    localStorage.setItem(
      "groups",
      JSON.stringify(updatedGroups)
    );

    alert("Expense Added Successfully");

    navigate("/history");
  };

  return (
    <div className="container">
      <h1>Add Expense</h1>

      <label>Select Group</label>

      <select
        value={groupId}
        onChange={(e) => setGroupId(e.target.value)}
      >
        {groups.map((group) => (
          <option
            key={group.id}
            value={group.id}
          >
            {group.name}
          </option>
        ))}
      </select>

      <label>Expense Name</label>

      <input
        type="text"
        placeholder="Dinner"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <label>Amount</label>

      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
            <label>Paid By</label>

      <select
        value={paidBy}
        onChange={(e) => setPaidBy(e.target.value)}
      >
        {members.map((member) => (
          <option
            key={member}
            value={member}
          >
            {member}
          </option>
        ))}
      </select>

      <label>Category</label>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="Food">🍔 Food</option>
        <option value="Travel">✈ Travel</option>
        <option value="Shopping">🛒 Shopping</option>
        <option value="Rent">🏠 Rent</option>
        <option value="Entertainment">🎬 Entertainment</option>
        <option value="Utilities">💡 Utilities</option>
      </select>

      <label>Split Type</label>

      <select
        value={splitType}
        onChange={(e) => setSplitType(e.target.value)}
      >
        <option value="Equal">Equal Split</option>
        <option value="Exact">Exact Split</option>
        <option value="Percentage">Percentage Split</option>
        <option value="Shares">Share Split</option>
      </select>

      {splitType === "Equal" &&
        amount &&
        members.length > 0 && (

        <div className="preview">

          <h3>Split Preview</h3>

          {members.map((member) => (

            <div
              key={member}
              className="preview-row"
            >

              <span>{member}</span>

              <span>

                ₹{" "}
                {(
                  Number(amount) /
                  members.length
                ).toFixed(2)}

              </span>

            </div>

          ))}

        </div>

      )}

      {splitType === "Exact" && (

        <div className="preview">

          <h3>Exact Split</h3>

          <p>
            Exact Split will be added in
            the next update.
          </p>

        </div>

      )}

      {splitType === "Percentage" && (

        <div className="preview">

          <h3>Percentage Split</h3>

          <p>
            Percentage Split will be added
            in the next update.
          </p>

        </div>

      )}

      {splitType === "Shares" && (

        <div className="preview">

          <h3>Share Split</h3>

          <p>
            Share Split will be added
            in the next update.
          </p>

        </div>

      )}

      <button
        className="primary-btn"
        onClick={addExpense}
      >
        Add Expense
      </button>
          </div>
  );
}

export default AddExpense;