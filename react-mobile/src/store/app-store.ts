import { create } from 'zustand'

interface AppState {
  count: number
  note: string
  increment: () => void
  decrement: () => void
  setNote: (note: string) => void
}

export const useAppStore = create<AppState>((set) => ({
  count: 0,
  note: '',
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  setNote: (note) => set({ note }),
}))
