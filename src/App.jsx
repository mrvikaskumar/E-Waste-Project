import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Pickup from './pages/Pickup'
import Awareness from './pages/Awareness'
import Contact from './pages/Contact'
import Statistics from './pages/Statistics'

export default function App() {
  const [darkMode, setDarkMode] = useState(false)

  return (
    <div className={darkMode ? 'dark bg-gray-900 text-white min-h-screen' : 'bg-gray-100 min-h-screen'}>
      <Router>
        <header className="p-4 flex justify-between items-center bg-green-600 text-white">
          <h1 className="font-bold text-lg">E-Waste Management</h1>
          <div className="flex items-center gap-3">
            <nav className="flex gap-3">
              <Link to="/" className="hover:underline">Home</Link>
              <Link to="/pickup" className="hover:underline">Pickup</Link>
              <Link to="/awareness" className="hover:underline">Awareness</Link>
              <Link to="/statistics" className="hover:underline">Statistics</Link>
              <Link to="/contact" className="hover:underline">Contact</Link>
            </nav>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-3 py-1 bg-white text-green-600 rounded-md"
            >
              {darkMode ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
        </header>

        <main className="p-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pickup" element={<Pickup />} />
            <Route path="/awareness" element={<Awareness />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/statistics" element={<Statistics />} />
          </Routes>
        </main>
      </Router>
    </div>
  )
}
