import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {

    const navigate = useNavigate();

    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");

   const handleSignup = () => {

    const users =
        JSON.parse(localStorage.getItem("users")) || [];

    const alreadyExists = users.find(
        (u) => u.email === email
    );

    if (alreadyExists) {
        alert("User already exists");
        return;
    }

    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
    };

    users.push(newUser);

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    alert("Signup Successful");

    navigate("/login");
};

    return(

        <div className="auth-container">

            <div className="auth-card">

                <h1>Create Account</h1>

                <form onSubmit={handleSignup}>

                    <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e)=>setName(e.target.value)}
                    />

                    <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    />

                    <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    />

                    <button>Create Account</button>

                </form>

                <p>

                    Already have account?

                    <Link to="/"> Login</Link>

                </p>

            </div>

        </div>

    )

}

export default Signup;