import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ExternalLink, Download, Edit3 } from 'lucide-react'
import Editor from '@monaco-editor/react'

export default function ProjectPage() {
  const { id } = useParams()

  // Mock project data
  const project = {
    id,
    name: 'Landing Page',
    voiceTranscript: 'Create a landing page with a signup form and blue button',
    deployedUrl: 'https://landing-demo.vercel.app',
    status: 'deployed',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    generatedCode: `import React, { useState } from 'react'

export default function LandingPage() {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    setIsSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to Our App
          </h1>
          <p className="text-lg text-gray-600">
            Transform your ideas into reality
          </p>
        </div>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="relative block w-full px-3 py-3 border border-gray-300 rounded-lg placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter your email address"
              />
            </div>

            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-500 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              Get Started
            </button>
          </form>
        ) : (
          <div className="text-center">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-green-800">
                Thank you for signing up! We'll be in touch soon.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}`,
  }

  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <Link
            to="/dashboard"
            className="flex items-center space-x-1 text-muted hover:text-text transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </Link>
        </div>

        <div className="flex items-center space-x-2">
          {project.deployedUrl && (
            <a
              href={project.deployedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 px-4 py-2 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>View Live</span>
            </a>
          )}
          
          <button className="flex items-center space-x-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors">
            <Edit3 className="w-4 h-4" />
            <span>Edit</span>
          </button>
        </div>
      </div>

      {/* Project Info */}
      <div className="bg-surface border border-border rounded-lg p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="mb-4 md:mb-0">
            <h1 className="text-3xl font-bold mb-2">{project.name}</h1>
            <p className="text-muted">{project.voiceTranscript}</p>
          </div>
          
          <div className="flex items-center space-x-4 text-sm">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              project.status === 'deployed' 
                ? 'bg-accent/20 text-accent' 
                : 'bg-muted text-muted'
            }`}>
              {project.status === 'deployed' ? 'Live' : project.status}
            </span>
            <span className="text-muted">
              {new Date(project.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>

      {/* Code Editor */}
      <div className="bg-surface border border-border rounded-lg overflow-hidden shadow-card">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="text-lg font-semibold">Generated Code</h3>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => {
                navigator.clipboard.writeText(project.generatedCode)
                toast.success('Code copied to clipboard!')
              }}
              className="flex items-center space-x-1 px-3 py-1 bg-muted hover:bg-border rounded-md transition-colors text-sm"
            >
              <Download className="w-4 h-4" />
              <span>Copy</span>
            </button>
          </div>
        </div>

        <div className="h-[600px]">
          <Editor
            height="600px"
            defaultLanguage="javascript"
            value={project.generatedCode}
            theme="vs-dark"
            options={{
              fontSize: 14,
              lineNumbers: 'on',
              minimap: { enabled: true },
              scrollBeyondLastLine: false,
              wordWrap: 'on',
            }}
          />
        </div>
      </div>

      {/* Voice Command History */}
      <div className="mt-8 bg-surface border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Voice Commands</h3>
        <div className="space-y-3">
          <div className="flex items-start space-x-3 p-3 bg-muted/30 rounded-lg">
            <div className="w-2 h-2 bg-primary rounded-full mt-2" />
            <div>
              <p className="text-sm">{project.voiceTranscript}</p>
              <p className="text-xs text-muted">Initial generation</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}