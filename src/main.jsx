import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: 'hsl(240, 5.9%, 10%)',
            color: 'hsl(0, 0%, 98%)',
            border: '1px solid hsl(240, 3.7%, 20%)',
          },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>,
)