import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// StrictMode removed for Recharts compatibility (defaultProps deprecation in React 19)
createRoot(document.getElementById('root')).render(
  <App />
)
