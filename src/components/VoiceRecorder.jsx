import React, { useState, useRef, useEffect } from 'react'
import { Mic, MicOff, Square, Play } from 'lucide-react'
import { useStore } from '../store/useStore'
import { transcribeAudio, generateCode } from '../services/aiService'
import toast from 'react-hot-toast'

export default function VoiceRecorder() {
  const {
    isRecording,
    transcript,
    isProcessing,
    user,
    setRecording,
    setTranscript,
    setProcessing,
    setGeneratedCode,
    decrementGenerations
  } = useStore()

  const [audioBlob, setAudioBlob] = useState(null)
  const [showClarification, setShowClarification] = useState(false)
  const [clarificationQuestion, setClarificationQuestion] = useState('')
  const mediaRecorderRef = useRef(null)
  const chunksRef = useRef([])

  const startRecording = async () => {
    if (!user) {
      toast.error('Please sign in to start generating')
      return
    }

    if (user.generationsRemaining <= 0) {
      toast.error('No generations remaining. Please upgrade or purchase more.')
      return
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      mediaRecorderRef.current = new MediaRecorder(stream)
      chunksRef.current = []

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data)
        }
      }

      mediaRecorderRef.current.onstop = async () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/wav' })
        setAudioBlob(blob)
        await handleTranscription(blob)
        
        // Stop all tracks to release microphone
        stream.getTracks().forEach(track => track.stop())
      }

      mediaRecorderRef.current.start()
      setRecording(true)
      toast.success('Recording started! Speak your app idea...')
    } catch (error) {
      toast.error('Microphone access denied')
      console.error('Error accessing microphone:', error)
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setRecording(false)
    }
  }

  const handleTranscription = async (audioBlob) => {
    setProcessing(true)
    try {
      const transcribedText = await transcribeAudio(audioBlob)
      setTranscript(transcribedText)
      
      // Check if clarification is needed (simplified logic)
      if (needsClarification(transcribedText)) {
        const question = generateClarificationQuestion(transcribedText)
        setClarificationQuestion(question)
        setShowClarification(true)
      } else {
        await handleCodeGeneration(transcribedText)
      }
    } catch (error) {
      toast.error('Failed to transcribe audio')
      console.error('Transcription error:', error)
    } finally {
      setProcessing(false)
    }
  }

  const handleCodeGeneration = async (finalTranscript) => {
    setProcessing(true)
    try {
      if (!decrementGenerations()) {
        toast.error('No generations remaining')
        return
      }

      const code = await generateCode(finalTranscript)
      setGeneratedCode(code)
      toast.success('Code generated successfully!')
    } catch (error) {
      toast.error('Failed to generate code')
      console.error('Code generation error:', error)
    } finally {
      setProcessing(false)
    }
  }

  const needsClarification = (text) => {
    const ambiguousTerms = ['button', 'page', 'form', 'app', 'website']
    const hasAmbiguous = ambiguousTerms.some(term => text.toLowerCase().includes(term))
    return hasAmbiguous && text.split(' ').length < 10
  }

  const generateClarificationQuestion = (text) => {
    if (text.toLowerCase().includes('button')) {
      return "What should the button do when clicked?"
    }
    if (text.toLowerCase().includes('form')) {
      return "What fields should the form contain?"
    }
    if (text.toLowerCase().includes('page')) {
      return "What type of page - landing, dashboard, or something else?"
    }
    return "Can you provide more details about the specific functionality?"
  }

  const handleClarificationResponse = async (response) => {
    const enhancedTranscript = `${transcript}. Additional details: ${response}`
    setTranscript(enhancedTranscript)
    setShowClarification(false)
    await handleCodeGeneration(enhancedTranscript)
  }

  return (
    <div className="text-center">
      <div className="mb-8">
        <h2 className="text-3xl font-semibold mb-4">
          {!transcript ? 'Speak your idea' : 'Voice captured!'}
        </h2>
        
        {transcript && (
          <div className="max-w-2xl mx-auto mb-6">
            <div className="bg-surface border border-border rounded-lg p-6">
              <p className="text-muted text-sm mb-2">Your idea:</p>
              <p className="text-lg">{transcript}</p>
            </div>
          </div>
        )}
      </div>

      {/* Voice Recorder Interface */}
      <div className="flex flex-col items-center space-y-6">
        {/* Microphone Button */}
        <div className="relative">
          <button
            onClick={isRecording ? stopRecording : startRecording}
            disabled={isProcessing}
            className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 ${
              isRecording
                ? 'bg-red-500 hover:bg-red-600 glow-effect animate-pulse'
                : isProcessing
                ? 'bg-muted cursor-not-allowed'
                : 'bg-primary hover:bg-primary/90 glow-effect'
            }`}
          >
            {isProcessing ? (
              <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : isRecording ? (
              <Square className="w-12 h-12 text-white" />
            ) : (
              <Mic className="w-12 h-12 text-white" />
            )}
          </button>

          {/* Voice Waveform Animation */}
          {isRecording && (
            <div className="absolute -inset-4 flex items-center justify-center">
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1 bg-primary rounded-full voice-wave"
                    style={{
                      height: `${Math.random() * 20 + 10}px`,
                      animationDelay: `${i * 0.1}s`
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="text-center">
          <p className="text-lg font-medium mb-2">
            {isRecording
              ? 'Recording... Click to stop'
              : isProcessing
              ? 'Processing your idea...'
              : transcript
              ? 'Ready to generate code!'
              : 'Click to start recording'
            }
          </p>
          
          {!isRecording && !isProcessing && !transcript && (
            <p className="text-muted">
              Try saying: "Create a landing page with a signup form and blue button"
            </p>
          )}
        </div>

        {/* Clarification Modal */}
        {showClarification && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-surface border border-border rounded-lg p-6 max-w-md w-full">
              <h3 className="text-xl font-semibold mb-4">Quick clarification</h3>
              <p className="text-muted mb-4">{clarificationQuestion}</p>
              
              <div className="space-y-3">
                <button
                  onClick={() => handleClarificationResponse("Make it a primary action button that submits a form")}
                  className="w-full p-3 bg-primary/20 border border-primary/30 rounded-md hover:bg-primary/30 transition-colors text-left"
                >
                  Submit button for forms
                </button>
                <button
                  onClick={() => handleClarificationResponse("Navigation button that goes to another page")}
                  className="w-full p-3 bg-primary/20 border border-primary/30 rounded-md hover:bg-primary/30 transition-colors text-left"
                >
                  Navigation button
                </button>
                <button
                  onClick={() => handleClarificationResponse("Call-to-action button for marketing")}
                  className="w-full p-3 bg-primary/20 border border-primary/30 rounded-md hover:bg-primary/30 transition-colors text-left"
                >
                  Call-to-action button
                </button>
              </div>

              <button
                onClick={() => {
                  setShowClarification(false)
                  handleCodeGeneration(transcript)
                }}
                className="w-full mt-4 p-2 text-muted hover:text-text transition-colors"
              >
                Skip clarification
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}