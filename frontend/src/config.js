// Configuration for different environments
const config = {
  development: {
    backendUrl: 'http://localhost:5000',
    environment: 'development'
  },
  production: {
    backendUrl: process.env.REACT_APP_BACKEND_URL || 'https://peerdrop-backend.railway.app',
    environment: 'production'
  }
};

// Get current environment
const environment = process.env.NODE_ENV || 'development';

// Export current config
export default config[environment];
