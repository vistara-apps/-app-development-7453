import React, { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, MessageCircle } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export default function VoiceRecorder() {
  const { state, dispatch } = useApp();
  const [hasPermission, setHasPermission] = useState(false);
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    // Check microphone permission
    navigator.mediaDevices.getUserMedia({ audio: true })
      .then(() => setHasPermission(true))
      .catch(() => setHasPermission(false));
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      
      const chunks = [];
      mediaRecorder.ondataavailable = (event) => {
        chunks.push(event.data);
      };
      
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/wav' });
        // Simulate speech-to-text processing
        simulateTranscription(blob);
      };
      
      mediaRecorder.start();
      dispatch({ type: 'START_RECORDING' });
      
      // Simulate real-time transcript updates
      setTimeout(() => {
        dispatch({ type: 'UPDATE_TRANSCRIPT', payload: 'I want to build a landing page...' });
      }, 1000);
      
      setTimeout(() => {
        dispatch({ type: 'UPDATE_TRANSCRIPT', payload: 'I want to build a landing page with a hero section and email signup form' });
      }, 2500);
      
    } catch (error) {
      console.error('Failed to start recording:', error);
      alert('Failed to access microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    dispatch({ type: 'STOP_RECORDING' });
    
    // Simulate AI clarification after 1 second
    setTimeout(() => {
      dispatch({ 
        type: 'START_CLARIFICATION', 
        payload: 'What should the main headline say? And what color scheme would you prefer?' 
      });
    }, 1000);
  };

  const simulateTranscription = (audioBlob) => {
    // In real app, this would send to OpenAI Whisper API
    console.log('Audio blob size:', audioBlob.size);
  };

  const handleClarificationResponse = () => {
    // Simulate user responding to clarification
    dispatch({ type: 'END_CLARIFICATION' });
    
    // Generate code after clarification
    setTimeout(() => {
      const generatedCode = `import React from 'react';

export default function LandingPage() {
  const [email, setEmail] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Email submitted:', email);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-600">
      <div className="container mx-auto px-4 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Build Amazing Apps Fast
          </h1>
          <p className="text-xl text-purple-100 mb-8">
            Turn your ideas into reality with our powerful platform
          </p>
          
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600"
              >
                Join Waitlist
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}`;

      dispatch({ 
        type: 'GENERATE_CODE', 
        payload: { 
          name: 'Landing Page App',
          code: generatedCode
        }
      });
    }, 1500);
  };

  if (!hasPermission) {
    return (
      <div className="text-center py-lg">
        <div className="bg-surface rounded-lg p-lg border border-border">
          <MicOff className="h-12 w-12 text-muted mx-auto mb-4" />
          <p className="text-muted mb-4">Microphone access required</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/80"
          >
            Grant Permission
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="text-center py-lg">
      <div className="mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
          Speak your idea
        </h1>
        <p className="text-lg text-muted max-w-2xl mx-auto">
          Describe your app in plain language. Our AI will ask clarifying questions and generate working code in seconds.
        </p>
      </div>

      {/* Voice Input Interface */}
      <div className="max-w-md mx-auto mb-8">
        {state.clarificationMode ? (
          <div className="bg-surface rounded-lg p-6 border border-border">
            <MessageCircle className="h-8 w-8 text-accent mx-auto mb-4" />
            <p className="text-sm text-muted mb-4">AI is asking:</p>
            <p className="font-medium mb-6">{state.clarificationQuestion}</p>
            <button
              onClick={handleClarificationResponse}
              className="w-full px-4 py-3 bg-accent text-white rounded-lg font-semibold hover:bg-accent/80 transition-colors"
            >
              Answer via Voice
            </button>
          </div>
        ) : (
          <div className="relative">
            <button
              onClick={state.isRecording ? stopRecording : startRecording}
              className={`
                w-32 h-32 rounded-full border-4 transition-all duration-300 mx-auto flex items-center justify-center
                ${state.isRecording 
                  ? 'bg-red-500 border-red-400 shadow-glow animate-pulse-glow' 
                  : 'bg-primary border-primary hover:bg-primary/80'
                }
              `}
            >
              <Mic className="h-12 w-12 text-white" />
            </button>
            
            {state.isRecording && (
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
                <div className="voice-waveform">
                  <div className="bar"></div>
                  <div className="bar"></div>
                  <div className="bar"></div>
                  <div className="bar"></div>
                  <div className="bar"></div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Live Transcript */}
      {state.transcript && (
        <div className="max-w-2xl mx-auto">
          <div className="bg-surface rounded-lg p-6 border border-border">
            <h3 className="text-sm font-semibold text-muted mb-3">Live transcript:</h3>
            <p className="text-left">{state.transcript}</p>
            {state.isRecording && (
              <div className="mt-3 text-sm text-accent">Listening...</div>
            )}
          </div>
        </div>
      )}

      {/* Usage Stats */}
      <div className="mt-8 text-sm text-muted">
        <p>Generations remaining: <span className="text-accent font-semibold">{state.user.generationsRemaining}</span></p>
        <p className="mt-1">
          {state.user.tier === 'free' ? (
            <>Need more? <button className="text-accent hover:underline">Upgrade to Pro</button> or pay $2 per generation</>
          ) : (
            'Unlimited generations with Pro'
          )}
        </p>
      </div>
    </div>
  );
}