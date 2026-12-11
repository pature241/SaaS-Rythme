import { create } from "zustand";
type UIState = { selectedDate: string; setSelectedDate: (date: string) => void };
export const useUIStore = create<UIState>((set) => ({
  selectedDate: new Date().toLocaleDateString("en-CA"),
  setSelectedDate: (selectedDate) => set({ selectedDate })
}));
