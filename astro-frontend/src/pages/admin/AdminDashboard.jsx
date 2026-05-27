import { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {

  const [users, setUsers] = useState([]);
  const [astrologers, setAstrologers] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [search, setSearch] = useState("");


  // FETCH USERS
  const fetchUsers = async () => {

    const res = await axios.get(
      "http://localhost:5000/api/admin/users"
    );

    setUsers(res.data);
  };


  // FETCH ASTROLOGERS
  const fetchAstrologers = async () => {

    const res = await axios.get(
      "http://localhost:5000/api/admin/astrologers"
    );

    setAstrologers(res.data);
  };


  // TOTAL USERS
  const fetchTotalUsers = async () => {

    const res = await axios.get(
      "http://localhost:5000/api/admin/total-users"
    );

    setTotalUsers(res.data.totalUsers);
  };


  // SEARCH USER
  const handleSearch = async (e) => {

    const value = e.target.value;

    setSearch(value);

    const res = await axios.get(
      `http://localhost:5000/api/admin/search?keyword=${value}`
    );

    setUsers(res.data);
  };


  // DELETE USER
  const deleteUser = async (id) => {

    await axios.delete(
      `http://localhost:5000/api/admin/user/${id}`
    );

    fetchUsers();
  };


  useEffect(() => {

    fetchUsers();
    fetchAstrologers();
    fetchTotalUsers();

  }, []);


  return (

    <div style={{ padding: "20px" }}>

      <h1>Admin Dashboard</h1>

      <h2>Total Users: {totalUsers}</h2>


      <input
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={handleSearch}
        style={{
          padding: "10px",
          width: "300px",
          marginBottom: "20px"
        }}
      />


      <h2>Users List</h2>

      {
        users.map((user) => (

          <div
            key={user._id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "10px"
            }}
          >

            <h3>{user.name}</h3>

            <p>{user.email}</p>

            <p>Role: {user.role}</p>

            <button
              onClick={() => deleteUser(user._id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "8px 15px",
                cursor: "pointer"
              }}
            >
              Delete
            </button>

          </div>

        ))
      }


      <h2>Astrologers List</h2>

      {
        astrologers.map((astro) => (

          <div
            key={astro._id}
            style={{
              border: "1px solid blue",
              padding: "10px",
              marginBottom: "10px"
            }}
          >

            <h3>{astro.name}</h3>

            <p>{astro.email}</p>

          </div>

        ))
      }

    </div>

  );
}

export default AdminDashboard;