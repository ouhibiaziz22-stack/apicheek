import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './UserList.css'; // Optional CSS file

const UserList = () => {
  const [listOfUsers, setListOfUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        setListOfUsers(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch users');
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <div className="loading">Loading users...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="user-list-container">
      <h1>User Directory</h1>
      <div className="users-grid">
        {listOfUsers.map((user) => (
          <div key={user.id} className="user-card">
            <div className="user-avatar">
              {/* Initial-based avatar */}
              <span>{user.name.charAt(0).toUpperCase()}</span>
            </div>
            <div className="user-info">
              <h3>{user.name}</h3>
              <p className="username">@{user.username}</p>
              <p className="email">{user.email}</p>
              <p className="location">{user.address.city}</p>
              <p className="company">{user.company.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;
