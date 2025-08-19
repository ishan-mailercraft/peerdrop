import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Receiver from './pages/Receiver';
import TransferProgress from './pages/TransferProgress';

function App() {
  const [user, setUser] = useState(null);
  const [transferData, setTransferData] = useState(null);

  useEffect(() => {
    // Check if user is logged in
    const savedUser = localStorage.getItem('peerdrop_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (username) => {
    const userData = { username, id: Date.now().toString() };
    setUser(userData);
    localStorage.setItem('peerdrop_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('peerdrop_user');
  };

  const startTransfer = (data) => {
    setTransferData(data);
  };

  const handleTransferComplete = () => {
    setTransferData(null);
  };

  return (
    <Router>
      <div className="min-h-screen bg-black">
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1f2937',
              color: '#ffffff',
              border: '1px solid #4b5563',
              borderRadius: '12px',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.5)',
            },
          }}
        />
        
        <Routes>
          <Route 
            path="/" 
            element={
              user ? (
                <Dashboard 
                  user={user} 
                  onLogout={handleLogout} 
                  onStartTransfer={startTransfer} 
                />
              ) : (
                <Login onLogin={handleLogin} />
              )
            } 
          />
          
          <Route 
            path="/r/:roomId" 
            element={
              <Receiver onStartTransfer={startTransfer} />
            } 
          />
          
          <Route 
            path="/transfer" 
            element={
              transferData ? (
                <TransferProgress 
                  data={transferData} 
                  onComplete={handleTransferComplete} 
                />
              ) : (
                <Navigate to="/" replace />
              )
            } 
          />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
