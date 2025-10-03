import React, { useState } from 'react'
import { Rocket, ExternalLink, Smartphone, Github } from 'lucide-react'
import { useStore } from '../store/useStore'
import { deployToVercel } from '../services/deployService'
import toast from 'react-hot-toast'

export default function DeployStatus() {
  const { generatedCode, deployedUrl, setDeployedUrl, currentProject } = useStore()
  const [isDeploying, setIsDeploying] = useState(false)
  const [deployLogs, setDeployLogs] = useState([])

  const handleDeploy = async () => {
    if (!generatedCode) return

    setIsDeploying(true)
    setDeployLogs(['Starting deployment...'])

    try {
      // Simulate deployment process with logs
      const logs = [
        'Creating GitHub repository...',
        'Uploading code files...',
        'Configuring build settings...',
        'Starting Vercel deployment...',
        'Building application...',
        'Deployment successful!'
      ]

      for (let i = 0; i < logs.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 1000))
        setDeployLogs(prev => [...prev, logs[i]])
      }

      // Mock deployment URL
      const mockUrl = `https://speakstack-${Date.now()}.vercel.app`
      setDeployedUrl(mockUrl)
      toast.success('App deployed successfully!')

    } catch (error) {
      toast.error('Deployment failed')
      setDeployLogs(prev => [...prev, 'Deployment failed: ' + error.message])
    } finally {
      setIsDeploying(false)
    }
  }

  const generateQRCode = (url) => {
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}`
  }

  if (!generatedCode) return null

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-surface border border-border rounded-lg overflow-hidden shadow-card">
        <div className="p-6 border-b border-border">
          <h3 className="text-xl font-semibold flex items-center space-x-2">
            <Rocket className="w-5 h-5" />
            <span>Deploy Your App</span>
          </h3>
          <p className="text-muted mt-2">Get a live URL in under 60 seconds</p>
        </div>

        <div className="p-6">
          {!deployedUrl && !isDeploying && (
            <div className="text-center">
              <button
                onClick={handleDeploy}
                className="px-8 py-4 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors flex items-center space-x-2 mx-auto shadow-glow"
              >
                <Rocket className="w-5 h-5" />
                <span className="font-semibold">Deploy to Vercel</span>
              </button>
              <p className="text-sm text-muted mt-4">
                Auto-creates GitHub repo and deploys to live URL
              </p>
            </div>
          )}

          {isDeploying && (
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
                <span className="font-medium">Deploying your app...</span>
              </div>

              <div className="bg-black/50 rounded-lg p-4 font-mono text-sm max-h-48 overflow-y-auto">
                {deployLogs.map((log, index) => (
                  <div key={index} className="text-green-400 mb-1">
                    <span className="text-gray-500">[{new Date().toLocaleTimeString()}]</span> {log}
                  </div>
                ))}
              </div>

              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="bg-accent h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${(deployLogs.length / 6) * 100}%` }}
                />
              </div>
            </div>
          )}

          {deployedUrl && (
            <div className="space-y-6">
              {/* Success animation */}
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4 success-glow">
                  <Rocket className="w-8 h-8 text-accent" />
                </div>
                <h4 className="text-2xl font-bold text-accent mb-2">🎉 App Deployed!</h4>
                <p className="text-muted">Your app is live and ready to share</p>
              </div>

              {/* Deployment details */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="bg-muted/30 rounded-lg p-4">
                    <h5 className="font-semibold mb-2">Live URL</h5>
                    <div className="flex items-center space-x-2">
                      <a
                        href={deployedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:underline flex-1 truncate"
                      >
                        {deployedUrl}
                      </a>
                      <button
                        onClick={() => window.open(deployedUrl, '_blank')}
                        className="p-2 hover:bg-muted rounded-md transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="bg-muted/30 rounded-lg p-4">
                    <h5 className="font-semibold mb-2">GitHub Repository</h5>
                    <div className="flex items-center space-x-2">
                      <Github className="w-4 h-4 text-muted" />
                      <span className="text-sm text-muted">github.com/user/speakstack-{Date.now()}</span>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(deployedUrl)
                        toast.success('URL copied to clipboard!')
                      }}
                      className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
                    >
                      Copy URL
                    </button>
                    <button
                      onClick={() => window.open(deployedUrl, '_blank')}
                      className="flex-1 px-4 py-2 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors"
                    >
                      Visit Site
                    </button>
                  </div>
                </div>

                <div className="text-center">
                  <h5 className="font-semibold mb-3 flex items-center justify-center space-x-2">
                    <Smartphone className="w-4 h-4" />
                    <span>Mobile Preview</span>
                  </h5>
                  <div className="inline-block p-4 bg-white rounded-lg">
                    <img
                      src={generateQRCode(deployedUrl)}
                      alt="QR Code"
                      className="w-32 h-32"
                    />
                  </div>
                  <p className="text-sm text-muted mt-2">
                    Scan to view on mobile
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}