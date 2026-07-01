import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {

  const navigate = useNavigate();

  const handleLogin = (e) => {

    e.preventDefault();

    navigate("/dashboard");

  };

  return (

    <div className="login">

      <h1>Login</h1>

      <form onSubmit={handleLogin}>

        <input
          placeholder="Email"
          type="email"
        />

        <input
          placeholder="Password"
          type="password"
        />

        <button>
          Login
        </button>

      </form>

    </div>

  );

}

export default Login;