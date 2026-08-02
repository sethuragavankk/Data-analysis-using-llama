import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/ChatWidget/Header/Header'; // Adjust path if Header.jsx is in a parent/different folder
import './ChatRooms.css';

const ChatRooms = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('list');
  const [rooms, setRooms] = useState([]);
  const [joinCode, setJoinCode] = useState('');
  const [roomName, setRoomName] = useState('');
  const [roomDescription, setRoomDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [requestCount, setRequestCount] = useState(0); // If manual request badge is needed
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      navigate('/login');
      return;
    }
    fetchUserRooms();
  }, []);

  const fetchUserRooms = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('authToken');
      const response = await fetch('http://localhost:5000/api/chat/rooms', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setRooms(data.rooms);
      } else {
        setError(data.message || 'Failed to fetch rooms');
      }
    } catch (err) {
      setError('Failed to fetch rooms');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateRoom = async (e) => {
    e.preventDefault();
    if (!roomName.trim()) {
      setError('Room name is required');
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem('authToken');
      const response = await fetch('http://localhost:5000/api/chat/rooms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ name: roomName, description: roomDescription })
      });
      const newRoom = await response.json();

      if (newRoom.success) {
        setRooms([...rooms, newRoom.room]);
        setRoomName('');
        setRoomDescription('');
        setActiveTab('list');
        setError('');
      } else {
        setError(newRoom.message || 'Failed to create room');
      }
    } catch (err) {
      setError('Failed to create room');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinRoom = async (e) => {
    e.preventDefault();
    if (!joinCode.trim()) {
      setError('Room code is required');
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem('authToken');
      const response = await fetch('http://localhost:5000/api/chat/rooms/join', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ code: joinCode.toUpperCase() })
      });
      const room = await response.json();

      if (room.success) {
        setJoinCode('');
        setActiveTab('list');
        setError('');
        fetchUserRooms();
      } else {
        setError(room.message || 'Failed to join room');
      }
    } catch (err) {
      setError('Failed to join room');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteRoom = async (roomId, targetRoomName) => {
    if (!window.confirm(`Are you sure you want to delete "${targetRoomName}"? This action cannot be undone.`)) {
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem('authToken');
      const response = await fetch(`http://localhost:5000/api/chat/rooms/${roomId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();

      if (data.success) {
        setRooms(rooms.filter(room => room._id !== roomId));
        setError('');
      } else {
        setError(data.message || 'Failed to delete room');
      }
    } catch (err) {
      setError('Failed to delete room');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEnterRoom = (roomId) => {
    navigate(`/chat/${roomId}`);
  };

  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div className="app-layout-wrapper">
      {/* Global Header Component */}
      <Header 
        myManualRequestsCount={requestCount}
        onOpenRequests={() => navigate('/dashboard')}
        onLogout={onLogout}
      />

      <main className="chat-rooms-main-content">
        <div className="chat-rooms-container animate-fade">
          
          {/* Page Top Heading & Action Row */}
          <div className="page-heading-row">
            <div>
              <h1>Collaborative Workspaces</h1>
              <p>Analyze data intelligence interactively with your team using Llama 3B instances.</p>
            </div>
            <button className="btn-secondary-action" onClick={() => navigate('/dashboard')}>
              ← Back to Dashboard
            </button>
          </div>

          {/* Interactive Navigation Tabs */}
          <div className="tabs-navigation-wrapper">
            <button
              className={`tab-item-btn ${activeTab === 'list' ? 'active' : ''}`}
              onClick={() => setActiveTab('list')}
            >
              <span className="tab-icon">📂</span> My Workspaces ({rooms.length})
            </button>
            <button
              className={`tab-item-btn ${activeTab === 'join' ? 'active' : ''}`}
              onClick={() => setActiveTab('join')}
            >
              <span className="tab-icon">🔗</span> Join via Code
            </button>
            <button
              className={`tab-item-btn ${activeTab === 'create' ? 'active' : ''}`}
              onClick={() => setActiveTab('create')}
            >
              <span className="tab-icon">✨</span> Create Workspace
            </button>
          </div>

          {error && <div className="error-alert-banner">⚠️ {error}</div>}

          {/* Tab 1: Room List View */}
          {activeTab === 'list' && (
            <div className="tab-pane-content">
              {loading ? (
                <div className="loading-state-container">
                  <div className="spinner-ring"></div>
                  <p>Loading active workspaces...</p>
                </div>
              ) : rooms.length === 0 ? (
                <div className="empty-state-card">
                  <div className="empty-icon">🧠</div>
                  <h3>No Active Workspaces Found</h3>
                  <p>Get started by creating a new AI analysis workspace or joining one with a secure code.</p>
                  <div className="empty-actions">
                    <button className="btn-primary-pro" onClick={() => setActiveTab('create')}>Create Workspace</button>
                    <button className="btn-outline-pro" onClick={() => setActiveTab('join')}>Join Workspace</button>
                  </div>
                </div>
              ) : (
                <div className="rooms-grid-layout">
                  {rooms.map(room => (
                    <div key={room._id} className="room-card-item">
                      {room.creatorId === currentUser.id && (
                        <button
                          className="btn-delete-card-action"
                          onClick={() => handleDeleteRoom(room._id, room.name)}
                          title="Delete room"
                        >
                          🗑️
                        </button>
                      )}
                      
                      <div className="room-card-body">
                        <div className="room-badge-row">
                          <span className="workspace-tag">Llama 3B Instance</span>
                          {room.creatorId === currentUser.id && (
                            <span className="code-badge-pro">Code: {room.code}</span>
                          )}
                        </div>
                        <h3>{room.name}</h3>
                        <p>{room.description || 'No specific description provided for this session workspace.'}</p>
                      </div>

                      <div className="room-card-footer">
                        <span className="members-indicator">👥 {room.members?.length || 1} Active Peer(s)</span>
                        <button
                          className="btn-enter-room-action"
                          onClick={() => handleEnterRoom(room._id)}
                        >
                          Open Workspace →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Join Room View */}
          {activeTab === 'join' && (
            <div className="tab-pane-content form-card-centered">
              <div className="form-card-box">
                <h2>Join an Existing Workspace</h2>
                <p>Enter the 6-character secure code shared by your project team member.</p>
                
                <form onSubmit={handleJoinRoom} className="professional-form">
                  <div className="form-input-group">
                    <label>Secure Room Code</label>
                    <input
                      type="text"
                      value={joinCode}
                      onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                      placeholder="e.g., REV99X"
                      maxLength="6"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-primary-pro full-width"
                    disabled={loading}
                  >
                    {loading ? 'Verifying & Joining...' : 'Access Workspace'}
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* Tab 3: Create Room View */}
          {activeTab === 'create' && (
            <div className="tab-pane-content form-card-centered">
              <div className="form-card-box">
                <h2>Launch New Analysis Workspace</h2>
                <p>Create a fresh environment powered by Llama 3B for data evaluation.</p>
                
                <form onSubmit={handleCreateRoom} className="professional-form">
                  <div className="form-input-group">
                    <label>Workspace Name</label>
                    <input
                      type="text"
                      value={roomName}
                      onChange={(e) => setRoomName(e.target.value)}
                      placeholder="e.g., Q3 Revenue Anomaly Assessment"
                      required
                    />
                  </div>
                  <div className="form-input-group">
                    <label>Description (Optional)</label>
                    <textarea
                      value={roomDescription}
                      onChange={(e) => setRoomDescription(e.target.value)}
                      placeholder="Briefly describe the analytical objective of this room..."
                      rows="3"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-primary-pro full-width"
                    disabled={loading}
                  >
                    {loading ? 'Deploying Instance...' : 'Create & Launch Room'}
                  </button>
                </form>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* Enterprise Footer */}
      <footer className="app-footer-pro">
        <div className="footer-content">
          <p>© 2026 Revenue Lens AI — Enterprise Llama 3B Data Suite. All rights reserved.</p>
          <div className="footer-links">
            <span onClick={() => navigate('/terms')}>Privacy Policy</span>
            <span>•</span>
            <span onClick={() => navigate('/terms')}>Terms of Service</span>
            <span>•</span>
            <span>System Status: Optimal 🟢</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ChatRooms;