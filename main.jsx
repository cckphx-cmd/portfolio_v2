import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import BlogPost from './BlogPost.jsx'
import Services from './Services.jsx'
import About from './About.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/services.html" element={<Services />} />
        <Route path="/about.html" element={<About />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
