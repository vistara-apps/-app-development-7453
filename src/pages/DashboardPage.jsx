import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Clock, ExternalLink, Code, Trash2 } from 'lucide-react'
import { useStore } from '../store/useStore'

export default function DashboardPage() {
  const { user, projects } = useStore()

  // Mock projects for demo
  const mockProjects = [
    {
      id: '1',
      name: 'Landing Page',
      voiceTranscript: 'Create a landing page with a signup form and blue button',
      deployedUrl: 'https://landing-demo.vercel.app',
      status: 'deployed',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: '2',
      name: 'Todo App',
      voiceTranscript: 'Build a simple todo app with add and delete functionality',
      deployedUrl: null,
      status: 'draft',
      createdAt: new Date(Date.now() - 3600000).toISOString(),
    }
  ]

  const allProjects = [...projects, ...mockProjects]

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    return date.toLocaleDateString()
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'deployed': return 'text-accent'
      case 'building': return 'text-yellow-400'
      case 'draft': return 'text-muted'
      default: return 'text-muted'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'deployed': return 'Live'
      case 'building': return 'Building'
      case 'draft': return 'Draft'
      default: return 'Unknown'
    }
  }

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-24 text-center">
        <h1 className="text-3xl font-bold mb-4">Sign in to view your projects</h1>
        <p className="text-muted mb-8">Keep track of all your generated apps in one place</p>
        <button
          onClick={() => useStore.getState().login()}
          className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
        >
          Sign In
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Your Projects</h1>
          <p className="text-muted">
            {user.generationsRemaining} generations remaining • {user.tier} tier
          </p>
        </div>
        
        <Link
          to="/"
          className="mt-4 sm:mt-0 flex items-center space-x-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>New Project</span>
        </Link>
      </div>

      {/* Projects Grid */}
      {allProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allProjects.map((project) => (
            <div
              key={project.id}
              className="bg-surface border border-border rounded-lg p-6 hover:border-primary/30 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-semibold text-lg truncate flex-1">
                  {project.name}
                </h3>
                <span className={`text-sm font-medium ${getStatusColor(project.status)}`}>
                  {getStatusText(project.status)}
                </span>
              </div>

              <p className="text-muted text-sm mb-4 line-clamp-2">
                {project.voiceTranscript}
              </p>

              <div className="flex items-center justify-between text-sm text-muted mb-4">
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{formatDate(project.createdAt)}</span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Link
                  to={`/project/${project.id}`}
                  className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-muted hover:bg-border rounded-md transition-colors"
                >
                  <Code className="w-4 h-4" />
                  <span>View Code</span>
                </Link>

                {project.deployedUrl && (
                  <a
                    href={project.deployedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center p-2 bg-accent hover:bg-accent/90 text-white rounded-md transition-colors"
                    title="View live site"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}

                <button
                  className="flex items-center justify-center p-2 hover:bg-red-500/20 text-red-400 rounded-md transition-colors"
                  title="Delete project"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Code className="w-8 h-8 text-muted" />
          </div>
          <h3 className="text-xl font-semibold mb-2">No projects yet</h3>
          <p className="text-muted mb-6">Start by creating your first voice-generated app</p>
          <Link
            to="/"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>Create First Project</span>
          </Link>
        </div>
      )}

      {/* Usage Stats */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface border border-border rounded-lg p-6">
          <h4 className="font-semibold mb-2">This Month</h4>
          <p className="text-2xl font-bold text-primary">
            {3 - user.generationsRemaining}
          </p>
          <p className="text-sm text-muted">Generations used</p>
        </div>

        <div className="bg-surface border border-border rounded-lg p-6">
          <h4 className="font-semibold mb-2">Total Projects</h4>
          <p className="text-2xl font-bold text-accent">
            {allProjects.length}
          </p>
          <p className="text-sm text-muted">Apps created</p>
        </div>

        <div className="bg-surface border border-border rounded-lg p-6">
          <h4 className="font-semibold mb-2">Deployed</h4>
          <p className="text-2xl font-bold text-yellow-400">
            {allProjects.filter(p => p.status === 'deployed').length}
          </p>
          <p className="text-sm text-muted">Live apps</p>
        </div>
      </div>
    </div>
  )
}