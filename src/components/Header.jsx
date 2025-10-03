import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Mic2, Code, Zap } from 'lucide-react'
import { useStore } from '../store/useStore'

export default function Header() {
  const location = useLocation()
  const { user, logout } = useStore()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <Mic2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">SpeakStack</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors ${
                location.pathname === '/' ? 'bg-primary/20 text-primary' : 'hover:bg-muted'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Generate</span>
            </Link>
            {user && (
              <Link 
                to="/dashboard" 
                className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors ${
                  location.pathname === '/dashboard' ? 'bg-primary/20 text-primary' : 'hover:bg-muted'
                }`}
              >
                <Code className="w-4 h-4" />
                <span>Projects</span>
              </Link>
            )}
          </nav>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-muted">
                  {user.generationsRemaining} generations left
                </span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm">{user.displayName}</span>
                  <button 
                    onClick={logout}
                    className="text-sm text-muted hover:text-text transition-colors"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <button 
                onClick={() => useStore.getState().login()}
                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}