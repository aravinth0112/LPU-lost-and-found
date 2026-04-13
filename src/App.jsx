import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ToastProvider } from './context/ToastContext'
import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Chatbot from './components/Chatbot'
import ProtectedRoute from './components/ProtectedRoute'
import NotificationBanner from './components/NotificationBanner'
import Home from './pages/Home'
import Admin from './pages/Admin'
import Browse from './pages/Browse'
import Login from './pages/Login'
import ReportLost from './pages/ReportLost'
import ReportFound from './pages/ReportFound'
import ItemDetail from './pages/ItemDetail'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Router>
      <AuthProvider>
        <ThemeProvider>
          <ToastProvider>
            <div className="min-h-screen flex flex-col font-inter">
              <NotificationBanner />
            <Navbar />
            <main className="flex-grow">
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
                <Route path="/browse" element={<ProtectedRoute><Browse /></ProtectedRoute>} />
                <Route path="/admin" element={
                  <ProtectedRoute adminOnly>
                    <Admin />
                  </ProtectedRoute>
                } />
                <Route path="/report-lost" element={<ProtectedRoute><ReportLost /></ProtectedRoute>} />
                <Route path="/report-found" element={<ProtectedRoute><ReportFound /></ProtectedRoute>} />
                <Route path="/item/:id" element={<ProtectedRoute><ItemDetail /></ProtectedRoute>} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
            <Chatbot />
          </div>
          </ToastProvider>
        </ThemeProvider>
      </AuthProvider>
    </Router>
  )
}

export default App
