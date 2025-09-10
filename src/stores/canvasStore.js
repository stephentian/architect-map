import { create } from 'zustand'

const useCanvasStore = create((set) => ({
  // Canvas objects
  objects: [],
  // Current selected tool
  currentTool: 'select',
  // Canvas state
  canvas: null,
  // Mermaid code
  mermaidCode: 'graph TD\n  A[Christmas] --> B[Go shopping]\n  B --> C{Let me think}\n  C --> D[Laptop]\n  C --> E[iPhone]\n  C --> F[Car]',
  
  // Actions
  setObjects: (objects) => set({ objects }),
  setCurrentTool: (tool) => set({ currentTool: tool }),
  setCanvas: (canvas) => set({ canvas }),
  setMermaidCode: (code) => set({ mermaidCode: code }),
  addObject: (object) => set((state) => ({ objects: [...state.objects, object] })),
  removeObject: (id) => set((state) => ({ objects: state.objects.filter(obj => obj.id !== id) })),
}))

export default useCanvasStore