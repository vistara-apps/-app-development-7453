import React from 'react';
import { CheckCircle, ExternalLink, Smartphone, Copy } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export default function DeployStatus() {
  const { state, dispatch } = useApp();

  if (state.deployStatus !== 'success' || !state.deployedUrl) {
    return null;
  }

  const handleNewProject = () => {
    dispatch({ type: 'RESET_SESSION' });
  };

  const copyUrl = () => {
    navigator.clipboard.writeText(state.deployedUrl);
    // In real app, show toast notification
    alert('URL copied to clipboard!');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="bg-surface rounded-lg border border-border p-8 text-center">
        {/* Success Animation */}
        <div className="mb-6">
          <div className="w-20 h-20 mx-auto bg-accent rounded-full flex items-center justify-center mb-4">
            <CheckCircle className="h-10 w-10 text-white" />
          </div>
          <div className="text-2xl font-bold mb-2">🎉 App Deployed!</div>
          <p className="text-muted">Your app is live and ready to share</p>
        </div>

        {/* Live URL */}
        <div className="bg-black rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between">
            <a
              href={state.deployedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline truncate flex-1 text-left"
            >
              {state.deployedUrl}
            </a>
            <div className="flex gap-2 ml-4">
              <button
                onClick={copyUrl}
                className="p-2 bg-muted rounded-md hover:bg-muted/80"
                title="Copy URL"
              >
                <Copy className="h-4 w-4" />
              </button>
              <a
                href={state.deployedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-primary text-white rounded-md hover:bg-primary/80"
                title="Open in new tab"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* QR Code Placeholder */}
        <div className="mb-6">
          <div className="w-32 h-32 mx-auto bg-white rounded-lg flex items-center justify-center mb-3">
            <div className="w-24 h-24 bg-black rounded grid grid-cols-8 gap-px p-2">
              {Array.from({ length: 64 }).map((_, i) => (
                <div
                  key={i}
                  className={`${Math.random() > 0.5 ? 'bg-white' : 'bg-black'}`}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-muted">
            <Smartphone className="h-4 w-4" />
            Scan for mobile preview
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={handleNewProject}
            className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/80 transition-colors"
          >
            Build Another App
          </button>
          <button className="px-6 py-3 bg-muted text-foreground rounded-lg font-semibold hover:bg-muted/80 transition-colors">
            Share on Social
          </button>
        </div>

        {/* Deploy Stats */}
        <div className="mt-6 pt-6 border-t border-border">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-accent">47s</div>
              <div className="text-sm text-muted">Deploy Time</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-accent">100%</div>
              <div className="text-sm text-muted">Success Rate</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-accent">Global</div>
              <div className="text-sm text-muted">CDN</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}