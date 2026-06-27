import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function GroupDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [group, setGroup] = useState(null);
  const [memberName, setMemberName] = useState("");

  useEffect(() => {
    const groups = JSON.parse(localStorage.getItem("groups")) || [];

    const selectedGroup = groups.find(
      (g) => String(g.id) === String(id)
    );

    setGroup(selectedGroup);
  }, [id]);

  const addMember = () => {
    if (!memberName.trim()) {
      alert("Enter member name");
      return;
    }

    const groups = JSON.parse(localStorage.getItem("groups")) || [];

    const updatedGroups = groups.map((g) => {
      if (String(g.id) === String(id)) {
        if (!g.members.includes(memberName)) {
          g.members.push(memberName);
        }
      }
      return g;
    });

    localStorage.setItem("groups", JSON.stringify(updatedGroups));

    const updatedGroup = updatedGroups.find(
      (g) => String(g.id) === String(id)
    );

    setGroup(updatedGroup);
    setMemberName("");
  };

  if (!group) {
    return (
      <div className="container">
        <h2>Group Not Found</h2>
      </div>
    );
  }

  return (
    <div className="container">

      <h1>{group.name}</h1>

      <p>
        Members : {group.members.length}
      </p>

      <p>
        Expenses : {group.expenses.length}
      </p>

      <hr />

      <h2>Add Member</h2>

      <input
        type="text"
        placeholder="Enter member name"
        value={memberName}
        onChange={(e) => setMemberName(e.target.value)}
      />

      <button onClick={addMember}>
        Add Member
      </button>

      <br />
      <br />

      <h2>Members</h2>

      {group.members.length === 0 ? (
        <p>No Members</p>
      ) : (
        group.members.map((member, index) => (
          <div
            className="member-card"
            key={index}
          >
            👤 {member}
          </div>
        ))
      )}

      <br />

      <button
        onClick={() =>
          navigate("/expense", {
            state: { groupId: group.id },
          })
        }
      >
        + Add Expense
      </button>

      <br />
      <br />

      <h2>Expenses</h2>

      {group.expenses.length === 0 ? (
        <p>No Expenses Added</p>
      ) : (
        group.expenses.map((expense) => (
          <div
            key={expense.id}
            className="expense-card"
          >
            <div>
              <h3>{expense.title}</h3>
              <p>{expense.category}</p>
              <small>{expense.date}</small>
            </div>

            <h2>₹ {expense.amount}</h2>
          </div>
        ))
      )}
    </div>
  );
}

export default GroupDetails;