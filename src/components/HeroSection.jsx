import React from 'react'
import { Mic2, Code, Zap, Rocket } from 'lucide-react'

export default function HeroSection() {
  return (
    <div className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-bg to-accent/5" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center">
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6">
            Talk your app into{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              existence
            </span>
          </h1>
          
          <p className="text-xl lg:text-2xl text-muted mb-12 max-w-3xl mx-auto">
            Voice-first AI code generator that converts spoken app ideas into 
            deployable starter code in under 60 seconds
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mic2 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Speak Your Idea</h3>
              <p className="text-muted">Describe your app in plain language via voice input</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Code className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-2">AI Generates Code</h3>
              <p className="text-muted">Get functional React components with state management</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Rocket className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Deploy Instantly</h3>
              <p className="text-muted">Auto-deploy to live URL with QR code for mobile preview</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="px-6 py-3 bg-surface border border-border rounded-lg">
              <div className="flex items-center space-x-2 text-sm">
                <Zap className="w-4 h-4 text-accent" />
                <span>Free tier: 3 generations/month</span>
              </div>
            </div>
            <div className="px-6 py-3 bg-surface border border-border rounded-lg">
              <div className="flex items-center space-x-2 text-sm">
                <span>$2/generation or $15/mo unlimited</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}