import { useState } from "react";
import "./SignupForm.css";

function SignupForm({ onSignup }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!name || !email) {
      setError("All fields are required");
      return;
    }

    setError("");

    onSignup({ name, email });

  };

  return (
    <form onSubmit={handleSubmit}>

      {error && <p>{error}</p>}

      <input
        placeholder="Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
      />

      <button type="submit">
        Signup
      </button>

    </form>
  );
}

export default SignupForm;