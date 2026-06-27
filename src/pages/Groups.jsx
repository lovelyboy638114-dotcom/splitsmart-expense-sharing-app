import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Groups() {
  const navigate = useNavigate();

  const [groups, setGroups] = useState([]);
  const [groupName, setGroupName] = useState("");

  useEffect(() => {
    const savedGroups =
      JSON.parse(localStorage.getItem("groups")) || [];
    setGroups(savedGroups);
  }, []);

  const createGroup = () => {
    if (!groupName.trim()) {
      alert("Enter group name");
      return;
    }

    const newGroup = {
      id: Date.now(),
      name: groupName,
      members: [],
      expenses: [],
      createdAt: new Date().toLocaleDateString(),
    };

    const updatedGroups = [...groups, newGroup];

    setGroups(updatedGroups);

    localStorage.setItem(
      "groups",
      JSON.stringify(updatedGroups)
    );

    setGroupName("");
  };

  return (
    <div className="container">

      <h1>My Groups</h1>

      <div className="group-form">

        <input
          type="text"
          placeholder="Enter Group Name"
          value={groupName}
          onChange={(e) => setGroupName(e.target.value)}
        />

        <button onClick={createGroup}>
          Create Group
        </button>

      </div>

      <br />

      {groups.length === 0 ? (
        <p>No Groups Found</p>
      ) : (
        groups.map((group) => (
          <div
            key={group.id}
            className="group-card"
          >
            <h3>{group.name}</h3>

           <p>Members : {(group.members || []).length}</p>

<p>Expenses : {(group.expenses || []).length}</p>
            <button
              onClick={() =>
                navigate(`/group/${group.id}`)
              }
            >
              Open Group
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Groups;