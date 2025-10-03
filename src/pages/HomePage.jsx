import React from 'react'
import VoiceRecorder from '../components/VoiceRecorder'
import CodePreview from '../components/CodePreview'
import DeployStatus from '../components/DeployStatus'
import HeroSection from '../components/HeroSection'
import { useStore } from '../store/useStore'

export default function HomePage() {
  const { transcript, generatedCode, deployedUrl } = useStore()

  return (
    <div className="min-h-screen">
      {!transcript && !generatedCode && <HeroSection />}
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-lg">
        {/* Voice Recording Section */}
        <div className="mb-xl">
          <VoiceRecorder />
        </div>

        {/* Code Preview Section */}
        {(transcript || generatedCode) && (
          <div className="mb-xl">
            <CodePreview />
          </div>
        )}

        {/* Deploy Status Section */}
        {generatedCode && (
          <div className="mb-xl">
            <DeployStatus />
          </div>
        )}
      </div>
    </div>
  )
}