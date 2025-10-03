import React, { useState } from 'react'
import { Code, Eye, Copy, Download } from 'lucide-react'
import { useStore } from '../store/useStore'
import Editor from '@monaco-editor/react'
import toast from 'react-hot-toast'

export default function CodePreview() {
  const { transcript, generatedCode, isProcessing } = useStore()
  const [activeTab, setActiveTab] = useState('preview')

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedCode)
      toast.success('Code copied to clipboard!')
    } catch (error) {
      toast.error('Failed to copy code')
    }
  }

  const downloadCode = () => {
    const blob = new Blob([generatedCode], { type: 'text/javascript' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'generated-component.jsx'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    toast.success('Code downloaded!')
  }

  if (!transcript && !generatedCode) return null

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-surface border border-border rounded-lg overflow-hidden shadow-card">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="text-xl font-semibold">Generated Code</h3>
          
          {generatedCode && (
            <div className="flex items-center space-x-2">
              <button
                onClick={copyToClipboard}
                className="flex items-center space-x-1 px-3 py-1 bg-muted hover:bg-border rounded-md transition-colors"
              >
                <Copy className="w-4 h-4" />
                <span className="text-sm">Copy</span>
              </button>
              <button
                onClick={downloadCode}
                className="flex items-center space-x-1 px-3 py-1 bg-muted hover:bg-border rounded-md transition-colors"
              >
                <Download className="w-4 h-4" />
                <span className="text-sm">Download</span>
              </button>
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border">
          <button
            onClick={() => setActiveTab('preview')}
            className={`flex items-center space-x-2 px-4 py-2 transition-colors ${
              activeTab === 'preview'
                ? 'bg-primary/20 text-primary border-b-2 border-primary'
                : 'hover:bg-muted'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>Preview</span>
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`flex items-center space-x-2 px-4 py-2 transition-colors ${
              activeTab === 'code'
                ? 'bg-primary/20 text-primary border-b-2 border-primary'
                : 'hover:bg-muted'
            }`}
          >
            <Code className="w-4 h-4" />
            <span>Code</span>
          </button>
        </div>

        {/* Content */}
        <div className="min-h-[400px]">
          {activeTab === 'preview' && (
            <div className="p-6">
              {isProcessing ? (
                <div className="flex items-center justify-center py-20">
                  <div className="text-center">
                    <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-muted">Generating your code...</p>
                  </div>
                </div>
              ) : generatedCode ? (
                <div className="space-y-4">
                  <div className="p-4 bg-muted/30 rounded-lg border border-border">
                    <p className="text-sm text-muted mb-2">Your request:</p>
                    <p className="text-sm">{transcript}</p>
                  </div>
                  
                  <div className="p-6 bg-white rounded-lg border-2 border-dashed border-border">
                    <div className="text-center text-gray-800">
                      <h4 className="text-lg font-semibold mb-2">Component Preview</h4>
                      <p className="text-sm text-gray-600 mb-4">This is how your generated component would look:</p>
                      
                      {/* Mock preview based on the request */}
                      {transcript.toLowerCase().includes('button') && (
                        <button className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                          {transcript.toLowerCase().includes('submit') ? 'Submit' : 'Click Me'}
                        </button>
                      )}
                      
                      {transcript.toLowerCase().includes('form') && (
                        <form className="max-w-md mx-auto space-y-4">
                          <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                          <button
                            type="submit"
                            className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                          >
                            Sign Up
                          </button>
                        </form>
                      )}

                      {transcript.toLowerCase().includes('landing') && (
                        <div className="text-center space-y-4">
                          <h1 className="text-3xl font-bold text-gray-900">Welcome to Our App</h1>
                          <p className="text-gray-600">Transform your ideas into reality</p>
                          <button className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                            Get Started
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center py-20">
                  <p className="text-muted">Speak your idea to generate code</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'code' && (
            <div className="h-[400px]">
              {generatedCode ? (
                <Editor
                  height="400px"
                  defaultLanguage="javascript"
                  value={generatedCode}
                  theme="vs-dark"
                  options={{
                    readOnly: true,
                    fontSize: 14,
                    lineNumbers: 'on',
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                  }}
                />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <p className="text-muted">No code generated yet</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}