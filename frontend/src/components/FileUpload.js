import React from 'react';
import { getFileIcon, formatFileSize } from '../utils/fileUtils';

const FileUpload = ({
  selectedFile,
  isDragActive,
  getRootProps,
  getInputProps,
  onGenerateLink,
  onClearFile,
  isGenerating
}) => {
  return (
    <div className="space-y-6">
      {/* Drop Zone */}
      <div className="card">
        <div
          {...getRootProps()}
          className={`drop-zone ${isDragActive ? 'drop-zone-active' : ''} ${
            selectedFile ? 'border-white bg-gray-800' : ''
          }`}
        >
          <input {...getInputProps()} />
          
          {selectedFile ? (
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-3">
                <div className="text-4xl">
                  {getFileIcon(selectedFile.type)}
                </div>
                <div className="text-left">
                  <h3 className="text-lg font-medium text-white">
                    {selectedFile.name}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {formatFileSize(selectedFile.size)}
                  </p>
                </div>
              </div>
              
              <div className="flex justify-center space-x-3">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onGenerateLink();
                  }}
                  disabled={isGenerating}
                  className="btn-success"
                >
                  {isGenerating ? (
                    <div className="flex items-center space-x-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-black"></div>
                      <span>Generating...</span>
                    </div>
                  ) : (
                    'Generate Link'
                  )}
                </button>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onClearFile();
                  }}
                  className="btn-secondary"
                >
                  Clear
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-6xl text-gray-500">
                📁
              </div>
              <div>
                <h3 className="text-xl font-medium text-white mb-2">
                  {isDragActive ? 'Drop your file here' : 'Drag & Drop Files Here'}
                </h3>
                <p className="text-gray-400">
                  or click to browse
                </p>
              </div>
              
              <div className="text-sm text-gray-500 space-y-1">
                <p>Supports: Images, Videos, Documents, Archives</p>
                <p>Max size: 1GB</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* File Info */}
      {selectedFile && (
        <div className="card">
          <h3 className="text-lg font-semibold text-white mb-4">
            File Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300">
                File Name
              </label>
              <p className="mt-1 text-sm text-white font-mono">
                {selectedFile.name}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300">
                File Size
              </label>
              <p className="mt-1 text-sm text-white">
                {formatFileSize(selectedFile.size)}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300">
                File Type
              </label>
              <p className="mt-1 text-sm text-white">
                {selectedFile.type || 'Unknown'}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300">
                Last Modified
              </label>
              <p className="mt-1 text-sm text-white">
                {new Date(selectedFile.lastModified).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
