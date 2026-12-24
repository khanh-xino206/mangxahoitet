// Điểm khởi chạy ứng dụng: nạp CSS toàn cục và gắn component gốc App vào phần tử #root
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
