// File size formatting
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// Get file icon based on MIME type
export const getFileIcon = (mimeType) => {
  if (!mimeType) return '📄';
  
  const type = mimeType.toLowerCase();
  
  // Images
  if (type.startsWith('image/')) {
    return '🖼️';
  }
  
  // Videos
  if (type.startsWith('video/')) {
    return '🎥';
  }
  
  // Audio
  if (type.startsWith('audio/')) {
    return '🎵';
  }
  
  // Documents
  if (type.includes('pdf')) return '📄';
  if (type.includes('word') || type.includes('document')) return '📝';
  if (type.includes('excel') || type.includes('spreadsheet')) return '📊';
  if (type.includes('powerpoint') || type.includes('presentation')) return '📈';
  if (type.includes('text')) return '📄';
  
  // Archives
  if (type.includes('zip') || type.includes('rar') || type.includes('7z')) {
    return '📦';
  }
  
  // Code files
  if (type.includes('javascript') || type.includes('json')) return '📜';
  if (type.includes('html') || type.includes('css')) return '🌐';
  if (type.includes('python') || type.includes('java') || type.includes('cpp')) return '💻';
  
  // Default
  return '📄';
};

// Get file type category
export const getFileCategory = (mimeType) => {
  if (!mimeType) return 'Document';
  
  const type = mimeType.toLowerCase();
  
  if (type.startsWith('image/')) return 'Image';
  if (type.startsWith('video/')) return 'Video';
  if (type.startsWith('audio/')) return 'Audio';
  if (type.includes('pdf')) return 'PDF Document';
  if (type.includes('word') || type.includes('document')) return 'Word Document';
  if (type.includes('excel') || type.includes('spreadsheet')) return 'Spreadsheet';
  if (type.includes('powerpoint') || type.includes('presentation')) return 'Presentation';
  if (type.includes('text')) return 'Text Document';
  if (type.includes('zip') || type.includes('rar') || type.includes('7z')) return 'Archive';
  
  return 'Document';
};

// Validate file size
export const validateFileSize = (file, maxSize = 1024 * 1024 * 1024) => {
  return file.size <= maxSize;
};

// Validate file type
export const validateFileType = (file, allowedTypes = []) => {
  if (allowedTypes.length === 0) return true;
  return allowedTypes.some(type => file.type.startsWith(type));
};

// Generate unique file ID
export const generateFileId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Get file extension
export const getFileExtension = (filename) => {
  return filename.slice((filename.lastIndexOf('.') - 1 >>> 0) + 2);
};

// Check if file is image
export const isImage = (mimeType) => {
  return mimeType && mimeType.startsWith('image/');
};

// Check if file is video
export const isVideo = (mimeType) => {
  return mimeType && mimeType.startsWith('video/');
};

// Check if file is audio
export const isAudio = (mimeType) => {
  return mimeType && mimeType.startsWith('audio/');
};

// Check if file is document
export const isDocument = (mimeType) => {
  return mimeType && (
    mimeType.includes('pdf') ||
    mimeType.includes('word') ||
    mimeType.includes('document') ||
    mimeType.includes('text')
  );
};
