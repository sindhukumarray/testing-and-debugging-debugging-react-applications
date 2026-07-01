import { useEffect, useState } from "react";
import axios from "axios";
import "./UserList.css";

function UserList() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("/users")
      .then((res) => setUsers(res.data))
      .catch(() => setError("Failed to Load Users"));
  }, []);

  return (
    <div className="container">
      <h2>User List</h2>

      {error && <p className="error">{error}</p>}

      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;