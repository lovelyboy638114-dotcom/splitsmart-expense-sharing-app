import { Link } from "react-router-dom";

function Sidebar() {
    return(

        <div className="sidebar">

            <h2>Menu</h2>

            <Link to="/dashboard">Dashboard</Link>

            <Link to="/groups">Groups</Link>

            <Link to="/expense">Add Expense</Link>

            <Link to="/history">History</Link>

            <Link to="/analytics">Analytics</Link>

            <Link to="/settlement">Settlement</Link>

        </div>

    )

}

export default Sidebar;