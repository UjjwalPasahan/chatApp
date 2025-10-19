import { useEffect } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useChat } from '../../../context/ChatContext';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const { users, selectedUser, selectUser, fetchUsers } = useChat();

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(u => u.username !== user?.username);

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="header-content">
          <h2>Chat App</h2>
          <button onClick={logout} className="btn-logout">
            Logout
          </button>
        </div>
        <p className="username">Welcome, {user?.username}</p>
      </div>

      <div className="users-list">
        <h3 className="users-title">Users ({filteredUsers.length})</h3>
        {filteredUsers.length === 0 ? (
          <div className="no-users">No other users available</div>
        ) : (
          filteredUsers.map((u) => (
            <div
              key={u._id}
              onClick={() => selectUser(u.username)}
              className={`user-item ${selectedUser === u.username ? 'active' : ''}`}
            >
              <div className="user-avatar">{u.username.charAt(0).toUpperCase()}</div>
              <div className="user-name">{u.username}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Sidebar;