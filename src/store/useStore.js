import { create } from 'zustand'

export const useStore = create((set, get) => ({
  // User state
  user: null,
  isAuthenticated: false,

  // Projects state
  projects: [],
  currentProject: null,

  // Voice state
  isRecording: false,
  transcript: '',
  isProcessing: false,

  // Generated code
  generatedCode: '',
  deployedUrl: '',

  // Actions
  login: () => {
    // Mock login - in real app would integrate with auth provider
    const mockUser = {
      id: '1',
      email: 'user@example.com',
      displayName: 'Demo User',
      generationsRemaining: 3,
      tier: 'free',
      createdAt: new Date().toISOString()
    }
    set({ user: mockUser, isAuthenticated: true })
  },

  logout: () => {
    set({ user: null, isAuthenticated: false, projects: [], currentProject: null })
  },

  setRecording: (isRecording) => set({ isRecording }),
  setTranscript: (transcript) => set({ transcript }),
  setProcessing: (isProcessing) => set({ isProcessing }),
  setGeneratedCode: (code) => set({ generatedCode: code }),
  setDeployedUrl: (url) => set({ deployedUrl: url }),

  addProject: (project) => {
    const projects = [...get().projects, { ...project, id: Date.now().toString() }]
    set({ projects, currentProject: project })
  },

  updateProject: (id, updates) => {
    const projects = get().projects.map(p => p.id === id ? { ...p, ...updates } : p)
    set({ projects })
    if (get().currentProject?.id === id) {
      set({ currentProject: { ...get().currentProject, ...updates } })
    }
  },

  decrementGenerations: () => {
    const user = get().user
    if (user && user.generationsRemaining > 0) {
      set({
        user: {
          ...user,
          generationsRemaining: user.generationsRemaining - 1
        }
      })
      return true
    }
    return false
  },

  resetDemo: () => {
    set({
      transcript: '',
      generatedCode: '',
      deployedUrl: '',
      isProcessing: false,
      isRecording: false
    })
  }
}))