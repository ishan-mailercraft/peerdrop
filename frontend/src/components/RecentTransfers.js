import React, { useState, useEffect } from 'react';
import { getFileIcon, formatFileSize, getFileCategory } from '../utils/fileUtils';

const RecentTransfers = () => {
  const [transfers, setTransfers] = useState([]);

  useEffect(() => {
    // Load recent transfers from localStorage
    const loadTransfers = () => {
      const transferKeys = Object.keys(localStorage).filter(key => 
        key.startsWith('transfer_')
      );
      
      const recentTransfers = transferKeys
        .map(key => {
          try {
            const transfer = JSON.parse(localStorage.getItem(key));
            return {
              ...transfer,
              id: key.replace('transfer_', ''),
              timestamp: transfer.timestamp || Date.now()
            };
          } catch (error) {
            return null;
          }
        })
        .filter(transfer => transfer !== null)
        .sort((a, b) => b.timestamp - a.timestamp)
        .slice(0, 5); // Show only last 5 transfers
      
      setTransfers(recentTransfers);
    };

    loadTransfers();
    
    // Listen for storage changes
    const handleStorageChange = () => {
      loadTransfers();
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const formatTimeAgo = (timestamp) => {
    const now = Date.now();
    const diff = now - timestamp;
    
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const clearTransfer = (transferId) => {
    localStorage.removeItem(`transfer_${transferId}`);
    setTransfers(transfers.filter(t => t.id !== transferId));
  };

  if (transfers.length === 0) {
    return (
      <div className="card">
        <h3 className="text-lg font-semibold text-white mb-4">
          Recent Transfers
        </h3>
        <div className="text-center py-8">
          <div className="text-4xl text-gray-500 mb-4">📁</div>
          <p className="text-gray-400 text-sm">
            No recent transfers
          </p>
          <p className="text-gray-500 text-xs mt-1">
            Your file transfer history will appear here
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-white">
          Recent Transfers
        </h3>
        <button
          onClick={() => {
            const transferKeys = Object.keys(localStorage).filter(key => 
              key.startsWith('transfer_')
            );
            transferKeys.forEach(key => localStorage.removeItem(key));
            setTransfers([]);
          }}
          className="text-sm text-gray-400 hover:text-white"
        >
          Clear all
        </button>
      </div>
      
      <div className="space-y-3">
        {transfers.map((transfer) => (
          <div
            key={transfer.id}
            className="flex items-center space-x-3 p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors border border-gray-700"
          >
            <div className="text-2xl">
              {getFileIcon(transfer.file?.type)}
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {transfer.file?.name || 'Unknown file'}
              </p>
              <div className="flex items-center space-x-2 text-xs text-gray-400">
                <span>{formatFileSize(transfer.file?.size || 0)}</span>
                <span>•</span>
                <span>{getFileCategory(transfer.file?.type)}</span>
                <span>•</span>
                <span>{formatTimeAgo(transfer.timestamp)}</span>
              </div>
            </div>
            
            <button
              onClick={() => clearTransfer(transfer.id)}
              className="text-gray-500 hover:text-gray-300 p-1"
              title="Remove from history"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        ))}
      </div>
      
      {transfers.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-700">
          <p className="text-xs text-gray-500 text-center">
            Transfer history is stored locally on your device
          </p>
        </div>
      )}
    </div>
  );
};

export default RecentTransfers;
