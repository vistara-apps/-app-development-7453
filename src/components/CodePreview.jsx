import React, { useState } from 'react';
import { Eye, Code, Download, ExternalLink, Play } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export default function CodePreview() {
  const { state, dispatch } = useApp();
  const [viewMode, setViewMode] = useState('preview'); // preview, code

  if (!state.codeGenerated || !state.currentProject) {
    return null;
  }

  const handleDeploy = () => {
    if (state.user.generationsRemaining <= 0 && state.user.tier === 'free') {
      // Show payment modal in real app
      alert('You need more generations. Pay $2 to deploy this app or upgrade to Pro.');
      return;
    }

    dispatch({ type: 'START_DEPLOY' });
    
    // Simulate deployment process
    setTimeout(() => {
      dispatch({ 
        type: 'DEPLOY_SUCCESS', 
        payload: { 
          url: `https://${state.currentProject.name.toLowerCase().replace(/\s+/g, '-')}-demo.vercel.app` 
        }
      });
    }, 3000);
  };

  const LivePreview = () => (
    <div className="bg-white text-black p-0 rounded-lg overflow-hidden">
      <div className="min-h-[400px] bg-gradient-to-br from-purple-600 to-blue-600">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-white mb-6">
              Build Amazing Apps Fast
            </h1>
            <p className="text-xl text-purple-100 mb-8">
              Turn your ideas into reality with our powerful platform
            </p>
            
            <div className="max-w-md mx-auto">
              <div className="flex gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg text-black"
                />
                <button className="px-6 py-3 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600">
                  Join Waitlist
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="bg-surface rounded-lg border border-border overflow-hidden">
        {/* Header */}
        <div className="border-b border-border p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">{state.currentProject.name}</h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('preview')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'preview' 
                    ? 'bg-primary text-white' 
                    : 'text-muted hover:text-foreground'
                }`}
              >
                <Eye className="h-4 w-4 inline mr-1" />
                Preview
              </button>
              <button
                onClick={() => setViewMode('code')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'code' 
                    ? 'bg-primary text-white' 
                    : 'text-muted hover:text-foreground'
                }`}
              >
                <Code className="h-4 w-4 inline mr-1" />
                Code
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {viewMode === 'preview' ? (
            <LivePreview />
          ) : (
            <div className="bg-black rounded-lg p-4 overflow-x-auto">
              <pre className="text-green-400 text-sm">
                <code>{state.currentProject.generatedCode}</code>
              </pre>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="border-t border-border p-4">
          <div className="flex flex-col sm:flex-row gap-3 justify-between">
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-muted text-foreground rounded-md hover:bg-muted/80 transition-colors text-sm">
                <Download className="h-4 w-4 inline mr-1" />
                Download
              </button>
              <button className="px-4 py-2 bg-muted text-foreground rounded-md hover:bg-muted/80 transition-colors text-sm">
                <Code className="h-4 w-4 inline mr-1" />
                Copy Code
              </button>
            </div>
            
            <button
              onClick={handleDeploy}
              disabled={state.deployStatus === 'building'}
              className="px-6 py-2 bg-accent text-white rounded-md hover:bg-accent/80 transition-colors font-semibold disabled:opacity-50"
            >
              <Play className="h-4 w-4 inline mr-1" />
              {state.deployStatus === 'building' ? 'Deploying...' : 'Deploy Live'}
            </button>
          </div>
          
          {state.deployStatus === 'building' && (
            <div className="mt-4">
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-accent h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
              </div>
              <p className="text-sm text-muted mt-2">Creating GitHub repo and deploying to Vercel...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}