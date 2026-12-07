
const BACKEND_HOST = process.env.REACT_APP_BACKEND_HOST ? process.env.REACT_APP_BACKEND_HOST : "localhost"
const BACKEND_PORT = process.env.REACT_APP_BACKEND_PORT ? process.env.REACT_APP_BACKEND_PORT : "8000"

const config = {
  apiBaseUrl: `${BACKEND_PORT === "443" ? "https" : "http"}://${BACKEND_HOST}:${BACKEND_PORT}`
};

export default config;