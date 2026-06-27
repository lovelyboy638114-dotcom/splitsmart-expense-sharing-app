import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  const logout = () => {
    localStorage.removeItem("user");

    alert("Logged out successfully!");

    navigate("/login");
  };

  return (
    <nav className="navbar">

      <div className="logo">
        💰 SplitSmart
      </div>

      <div
        className="user"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
        }}
      >

        <span>
          Welcome,
          <strong> {user?.name || user?.email}</strong>
        </span>

        <button
          onClick={logout}
          className="logout-btn"
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;