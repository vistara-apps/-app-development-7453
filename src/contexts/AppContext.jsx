import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const initialState = {
  user: {
    id: '1',
    email: 'demo@speakstack.com',
    displayName: 'Demo User',
    generationsRemaining: 3,
    tier: 'free'
  },
  projects: [],
  currentProject: null,
  isRecording: false,
  transcript: '',
  clarificationMode: false,
  clarificationQuestion: '',
  codeGenerated: false,
  deployStatus: 'idle', // idle, building, success, error
  deployedUrl: null
};

function appReducer(state, action) {
  switch (action.type) {
    case 'START_RECORDING':
      return { 
        ...state, 
        isRecording: true, 
        transcript: '',
        clarificationMode: false,
        codeGenerated: false
      };
    
    case 'STOP_RECORDING':
      return { ...state, isRecording: false };
    
    case 'UPDATE_TRANSCRIPT':
      return { ...state, transcript: action.payload };
    
    case 'START_CLARIFICATION':
      return { 
        ...state, 
        clarificationMode: true,
        clarificationQuestion: action.payload 
      };
    
    case 'END_CLARIFICATION':
      return { 
        ...state, 
        clarificationMode: false,
        clarificationQuestion: ''
      };
    
    case 'GENERATE_CODE':
      const newProject = {
        id: Date.now().toString(),
        name: action.payload.name || `Project ${state.projects.length + 1}`,
        voiceTranscript: state.transcript,
        generatedCode: action.payload.code,
        status: 'draft',
        createdAt: new Date().toISOString()
      };
      return {
        ...state,
        projects: [...state.projects, newProject],
        currentProject: newProject,
        codeGenerated: true,
        user: {
          ...state.user,
          generationsRemaining: Math.max(0, state.user.generationsRemaining - 1)
        }
      };
    
    case 'START_DEPLOY':
      return { ...state, deployStatus: 'building' };
    
    case 'DEPLOY_SUCCESS':
      return {
        ...state,
        deployStatus: 'success',
        deployedUrl: action.payload.url,
        currentProject: state.currentProject ? {
          ...state.currentProject,
          status: 'deployed',
          deployedUrl: action.payload.url
        } : null
      };
    
    case 'DEPLOY_ERROR':
      return { ...state, deployStatus: 'error' };
    
    case 'RESET_SESSION':
      return {
        ...state,
        currentProject: null,
        transcript: '',
        codeGenerated: false,
        deployStatus: 'idle',
        deployedUrl: null,
        clarificationMode: false
      };
    
    case 'PAYMENT_SUCCESS':
      return {
        ...state,
        user: {
          ...state.user,
          generationsRemaining: state.user.generationsRemaining + action.payload.generations
        }
      };
    
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Auto-save to localStorage
  useEffect(() => {
    localStorage.setItem('speakstack-state', JSON.stringify({
      user: state.user,
      projects: state.projects
    }));
  }, [state.user, state.projects]);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('speakstack-state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.user) {
          dispatch({ type: 'RESTORE_USER', payload: parsed.user });
        }
        if (parsed.projects) {
          dispatch({ type: 'RESTORE_PROJECTS', payload: parsed.projects });
        }
      } catch (e) {
        console.warn('Failed to restore state:', e);
      }
    }
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}