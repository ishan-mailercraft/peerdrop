import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import FileUpload from '../components/FileUpload';
import ShareLink from '../components/ShareLink';
import RecentTransfers from '../components/RecentTransfers';

const Dashboard = ({ user, onLogout, onStartTransfer }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [generatedLink, setGeneratedLink] = useState('');
  const [showQR, setShowQR] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const navigate = useNavigate();

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      setSelectedFile(file);
      toast.success(`File selected: ${file.name}`);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif'],
      'video/*': ['.mp4', '.avi', '.mov', '.mkv'],
      'audio/*': ['.mp3', '.wav', '.flac'],
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt'],
      'application/zip': ['.zip'],
      'application/x-rar-compressed': ['.rar']
    },
    maxFiles: 1,
    maxSize: 1024 * 1024 * 1024 // 1GB
  });

  const generateLink = async () => {
    if (!selectedFile) {
      toast.error('Please select a file first');
      return;
    }

    setIsGenerating(true);
    
    try {
      // Generate a unique room ID
      const roomId = Math.random().toString(36).substring(2, 15);
      const link = `${window.location.origin}/r/${roomId}`;
      
      setGeneratedLink(link);
      toast.success('Link generated successfully!');
      
      // Store transfer info for later
      const transferInfo = {
        roomId,
        file: {
          name: selectedFile.name,
          size: selectedFile.size,
          type: selectedFile.type,
          lastModified: selectedFile.lastModified
        },
        sender: user.username,
        timestamp: Date.now()
      };
      
      localStorage.setItem(`transfer_${roomId}`, JSON.stringify(transferInfo));
      
    } catch (error) {
      toast.error('Failed to generate link');
      console.error('Error generating link:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedLink);
      toast.success('Link copied to clipboard!');
    } catch (error) {
      toast.error('Failed to copy link');
    }
  };

  const clearFile = () => {
    setSelectedFile(null);
    setGeneratedLink('');
    setShowQR(false);
  };

  const startTransfer = (data) => {
    onStartTransfer(data);
    navigate('/transfer');
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="bg-black border-b border-gray-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-white">
                PeerDrop
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-white">
                Welcome, {user?.username}!
              </span>
              <button
                onClick={onLogout}
                className="btn-secondary text-sm"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* File Upload Section */}
          <div className="lg:col-span-2 space-y-6">
            <FileUpload
              selectedFile={selectedFile}
              isDragActive={isDragActive}
              getRootProps={getRootProps}
              getInputProps={getInputProps}
              onGenerateLink={generateLink}
              onClearFile={clearFile}
              isGenerating={isGenerating}
            />

            {generatedLink && (
              <ShareLink
                link={generatedLink}
                showQR={showQR}
                onCopyLink={copyToClipboard}
                onToggleQR={() => setShowQR(!showQR)}
              />
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <RecentTransfers />
            
            {/* Quick Stats */}
            <div className="card">
              <h3 className="text-lg font-semibold text-white mb-4">
                Quick Stats
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-300">Files Shared</span>
                  <span className="font-medium text-white">0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Total Transferred</span>
                  <span className="font-medium text-white">0 MB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Active Transfers</span>
                  <span className="font-medium text-white">0</span>
                </div>
              </div>
            </div>

            {/* Help */}
            <div className="card">
              <h3 className="text-lg font-semibold text-white mb-4">
                How it works
              </h3>
              <div className="space-y-3 text-sm text-gray-300">
                <div className="flex items-start space-x-2">
                  <span className="flex-shrink-0 w-6 h-6 bg-white text-black rounded-full flex items-center justify-center text-xs font-medium">
                    1
                  </span>
                  <span>Select or drag a file to upload</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="flex-shrink-0 w-6 h-6 bg-white text-black rounded-full flex items-center justify-center text-xs font-medium">
                    2
                  </span>
                  <span>Generate a shareable link</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="flex-shrink-0 w-6 h-6 bg-white text-black rounded-full flex items-center justify-center text-xs font-medium">
                    3
                  </span>
                  <span>Share the link with anyone</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="flex-shrink-0 w-6 h-6 bg-white text-black rounded-full flex items-center justify-center text-xs font-medium">
                    4
                  </span>
                  <span>File transfers directly P2P</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
