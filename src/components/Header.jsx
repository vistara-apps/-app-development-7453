import React from 'react';
import { Mic, User, Settings, LogOut } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export default function Header({ currentView, onNavigate }) {
  const { state } = useApp();

  return (
    <header className="border-b border-border bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Mic className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="font-bold text-lg">SpeakStack</div>
              <div className="text-xs text-muted -mt-1">Talk your app into existence</div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden sm:flex items-center gap-6">
            <button
              onClick={() => onNavigate('dashboard')}
              className={`text-sm font-medium transition-colors ${
                currentView === 'dashboard' 
                  ? 'text-accent' 
                  : 'text-muted hover:text-foreground'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => onNavigate('builder')}
              className={`text-sm font-medium transition-colors ${
                currentView === 'builder' 
                  ? 'text-accent' 
                  : 'text-muted hover:text-foreground'
              }`}
            >
              Voice Builder
            </button>
            <button className="text-sm font-medium text-muted hover:text-foreground transition-colors">
              Templates
            </button>
          </nav>

          {/* User Menu */}
          <div className="flex items-center gap-4">
            {/* Generation Counter */}
            <div className="hidden sm:block text-sm">
              <span className="text-muted">Generations: </span>
              <span className="font-semibold text-accent">{state.user.generationsRemaining}</span>
            </div>

            {/* User Avatar */}
            <div className="relative group">
              <button className="w-8 h-8 bg-muted rounded-full flex items-center justify-center hover:bg-muted/80 transition-colors">
                <User className="h-4 w-4" />
              </button>
              
              {/* Dropdown Menu */}
              <div className="absolute right-0 top-full mt-2 w-48 bg-surface border border-border rounded-lg shadow-card opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="p-3 border-b border-border">
                  <div className="font-medium text-sm">{state.user.displayName}</div>
                  <div className="text-xs text-muted">{state.user.email}</div>
                  <div className="text-xs text-accent mt-1">
                    {state.user.tier === 'free' ? 'Free Plan' : 'Pro Plan'}
                  </div>
                </div>
                <div className="p-1">
                  <button className="w-full text-left px-3 py-2 text-sm text-muted hover:text-foreground hover:bg-muted rounded-md transition-colors flex items-center gap-2">
                    <Settings className="h-4 w-4" />
                    Settings
                  </button>
                  <button className="w-full text-left px-3 py-2 text-sm text-muted hover:text-foreground hover:bg-muted rounded-md transition-colors flex items-center gap-2">
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}