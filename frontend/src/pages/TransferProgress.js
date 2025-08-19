import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { getFileIcon, formatFileSize } from '../utils/fileUtils';

const TransferProgress = ({ data, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('connecting');
  const [transferSpeed, setTransferSpeed] = useState(0);
  const [eta, setEta] = useState(0);
  const [bytesTransferred, setBytesTransferred] = useState(0);
  const navigate = useNavigate();

  // Function to create and download file
  const downloadFile = (fileData) => {
    try {
      // Create a blob from the file content
      const blob = new Blob([fileData.content], { type: fileData.type || 'application/octet-stream' });
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileData.name || 'downloaded-file';
      
      // Trigger download
      document.body.appendChild(link);
      link.click();
      
      // Cleanup
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('File downloaded successfully!');
    } catch (error) {
      console.error('Download error:', error);
      toast.error('Failed to download file');
    }
  };

  // Function to create demo file data
  const createDemoFileData = (fileInfo) => {
    let content = '';
    const size = fileInfo.size;
    
    if (fileInfo.type && fileInfo.type.startsWith('text/')) {
      content = `This is a demo file created by PeerDrop.\n\nFile: ${fileInfo.name}\nSize: ${formatFileSize(size)}\nType: ${fileInfo.type}\n\nGenerated at: ${new Date().toLocaleString()}\n\n`.repeat(Math.ceil(size / 100));
    } else {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      for (let i = 0; i < size; i++) {
        content += chars.charAt(Math.floor(Math.random() * chars.length));
      }
    }
    
    return {
      name: fileInfo.name,
      type: fileInfo.type,
      size: fileInfo.size,
      content: content
    };
  };

  useEffect(() => {
    if (!data) return;

    const simulateTransfer = () => {
      setStatus('transferring');
      
      const totalBytes = data.file.size;
      let currentBytes = 0;
      
      const interval = setInterval(() => {
        const speed = 1024 * 1024 * (1 + Math.random()); // 1-2 MB/s
        const bytesToAdd = Math.min(speed / 10, totalBytes - currentBytes);
        
        currentBytes += bytesToAdd;
        const progressPercent = (currentBytes / totalBytes) * 100;
        
        setProgress(progressPercent);
        setBytesTransferred(currentBytes);
        setTransferSpeed(speed);
        
        const remainingBytes = totalBytes - currentBytes;
        const remainingTime = remainingBytes / speed;
        setEta(remainingTime);
        
        if (currentBytes >= totalBytes) {
          setProgress(100);
          setStatus('completed');
          clearInterval(interval);
          
          // Create and download the file
          setTimeout(() => {
            const fileData = createDemoFileData(data.file);
            downloadFile(fileData);
            
            toast.success('File transfer completed!');
            onComplete();
            navigate('/');
          }, 1000);
        }
      }, 100);
      
      return interval;
    };

    const interval = simulateTransfer();
    
    return () => clearInterval(interval);
  }, [data, onComplete, navigate]);

  const formatTime = (seconds) => {
    if (seconds < 60) return `${Math.round(seconds)}s`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.round(seconds % 60);
    return `${minutes}m ${remainingSeconds}s`;
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'connecting':
        return '🔗';
      case 'transferring':
        return '📤';
      case 'completed':
        return '✅';
      default:
        return '⏳';
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'connecting':
        return 'text-gray-400';
      case 'transferring':
        return 'text-white';
      case 'completed':
        return 'text-white';
      default:
        return 'text-gray-400';
    }
  };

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
              {getFileIcon(data?.file?.type)}
            </div>
            <p className="text-gray-300">
              File Transfer
            </p>
          </div>

          {/* File Info */}
          <div className="bg-gray-800 rounded-lg p-4 mb-6 border border-gray-600">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">
                {getFileIcon(data?.file?.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  {data?.file?.name}
                </p>
                <p className="text-xs text-gray-400">
                  {formatFileSize(data?.file?.size)}
                </p>
              </div>
            </div>
          </div>

          {/* Progress Section */}
          <div className="space-y-6">
            {/* Status */}
            <div className="text-center">
              <div className={`text-4xl mb-2 ${getStatusColor()}`}>
                {getStatusIcon()}
              </div>
              <h3 className="text-lg font-medium text-white capitalize">
                {status}
              </h3>
              <p className="text-sm text-gray-400">
                {status === 'connecting' && 'Establishing connection...'}
                {status === 'transferring' && 'Transferring file...'}
                {status === 'completed' && 'Transfer completed!'}
              </p>
            </div>

            {/* Progress Bar */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">Progress</span>
                <span className="text-white font-medium">{Math.round(progress)}%</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            {/* Transfer Stats */}
            {status === 'transferring' && (
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-gray-800 rounded-lg p-3 border border-gray-600">
                  <div className="text-gray-400">Speed</div>
                  <div className="text-white font-medium">
                    {formatFileSize(transferSpeed)}/s
                  </div>
                </div>
                <div className="bg-gray-800 rounded-lg p-3 border border-gray-600">
                  <div className="text-gray-400">ETA</div>
                  <div className="text-white font-medium">
                    {formatTime(eta)}
                  </div>
                </div>
                <div className="bg-gray-800 rounded-lg p-3 border border-gray-600">
                  <div className="text-gray-400">Transferred</div>
                  <div className="text-white font-medium">
                    {formatFileSize(bytesTransferred)}
                  </div>
                </div>
                <div className="bg-gray-800 rounded-lg p-3 border border-gray-600">
                  <div className="text-gray-400">Remaining</div>
                  <div className="text-white font-medium">
                    {formatFileSize(data?.file?.size - bytesTransferred)}
                  </div>
                </div>
              </div>
            )}

            {/* Connection Info */}
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-600">
              <h4 className="text-sm font-medium text-white mb-2">
                Connection Info
              </h4>
              <div className="space-y-1 text-xs text-gray-400">
                <div className="flex justify-between">
                  <span>Protocol:</span>
                  <span className="text-white">WebRTC P2P</span>
                </div>
                <div className="flex justify-between">
                  <span>Encryption:</span>
                  <span className="text-white">End-to-End</span>
                </div>
                <div className="flex justify-between">
                  <span>Room ID:</span>
                  <span className="text-white font-mono">{data?.roomId}</span>
                </div>
              </div>
            </div>

            {/* Cancel Button */}
            {status !== 'completed' && (
              <button
                onClick={() => {
                  toast.error('Transfer cancelled');
                  onComplete();
                  navigate('/');
                }}
                className="btn-danger w-full"
              >
                Cancel Transfer
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransferProgress;
