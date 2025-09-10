import { create } from 'zustand'

const useUIStore = create((set) => ({
  // UI states
  isPropertyPanelOpen: true,
  isToolbarOpen: true,
  isMobileMenuOpen: false,
  isEditingMermaid: false,
  
  // Actions
  togglePropertyPanel: () => set((state) => ({ isPropertyPanelOpen: !state.isPropertyPanelOpen })),
  toggleToolbar: () => set((state) => ({ isToolbarOpen: !state.isToolbarOpen })),
  setMobileMenuOpen: (isOpen) => set({ isMobileMenuOpen: isOpen }),
  setEditingMermaid: (isEditing) => set({ isEditingMermaid: isEditing }),
}))

export default useUIStore