import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { getFileIcon, formatFileSize, getFileCategory } from '../utils/fileUtils';

const Receiver = ({ onStartTransfer }) => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [fileInfo, setFileInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Extract room ID from URL if not provided via params
    const pathRoomId = window.location.pathname.split('/r/')[1];
    const currentRoomId = roomId || pathRoomId;

    if (!currentRoomId) {
      setError('Invalid link');
      setIsLoading(false);
      return;
    }

    // Try to get file info from localStorage (for demo purposes)
    // In a real app, this would come from the signaling server
    const transferKey = `transfer_${currentRoomId}`;
    const transferData = localStorage.getItem(transferKey);

    if (transferData) {
      try {
        const parsed = JSON.parse(transferData);
        setFileInfo({
          file: parsed.file,
          sender: parsed.sender,
          roomId: currentRoomId
        });
      } catch (error) {
        setError('Invalid transfer data');
      }
    } else {
      // Simulate file info for demo
      setFileInfo({
        file: {
          name: 'demo-file.pdf',
          size: 2.5 * 1024 * 1024, // 2.5 MB
          type: 'application/pdf'
        },
        sender: 'Demo User',
        roomId: currentRoomId
      });
    }

    setIsLoading(false);
  }, [roomId]);

  const handleAccept = () => {
    if (!fileInfo) return;

    toast.success('Starting file transfer...');
    
    // Start the transfer process
    onStartTransfer({
      ...fileInfo,
      isReceiver: true
    });
    
    // Navigate to transfer page
    navigate('/transfer');
  };

  const handleDecline = () => {
    toast.error('Transfer declined');
    // Redirect to home
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-gray-300">Loading file information...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-black">
        <div className="max-w-md w-full">
          <div className="card text-center">
            <div className="text-6xl text-gray-400 mb-4">⚠️</div>
            <h1 className="text-2xl font-bold text-white mb-2">
              Link Not Found
            </h1>
            <p className="text-gray-300 mb-6">
              This transfer link is invalid or has expired.
            </p>
            <button
              onClick={() => navigate('/')}
              className="btn-primary"
            >
              Go to PeerDrop
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-black">
      <div className="max-w-md w-full">
        <div className="card">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">
              PeerDrop
            </h1>
            <div className="text-2xl mb-2">
              {getFileIcon(fileInfo?.file?.type)}
            </div>
            <p className="text-gray-300">
              File Ready to Receive
            </p>
          </div>

          {/* File Information */}
          <div className="bg-gray-800 rounded-lg p-6 mb-6 border border-gray-600">
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-300">
                  File Name
                </label>
                <p className="mt-1 text-lg font-medium text-white">
                  {fileInfo?.file?.name}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300">
                    Size
                  </label>
                  <p className="mt-1 text-sm text-white">
                    {formatFileSize(fileInfo?.file?.size)}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300">
                    Type
                  </label>
                  <p className="mt-1 text-sm text-white">
                    {getFileCategory(fileInfo?.file?.type)}
                  </p>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300">
                  From
                </label>
                <p className="mt-1 text-sm text-white">
                  {fileInfo?.sender}
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={handleAccept}
              className="btn-success w-full py-3 text-lg"
            >
              Accept & Download
            </button>
            <button
              onClick={handleDecline}
              className="btn-secondary w-full py-3 text-lg"
            >
              Decline
            </button>
          </div>

          {/* Security Notice */}
          <div className="mt-6 bg-gray-800 border border-gray-600 rounded-lg p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-white">
                  Secure Transfer
                </h3>
                <div className="mt-2 text-sm text-gray-300">
                  <p>Files are transferred directly between devices.</p>
                  <p>No files are stored on our servers.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Receiver;
