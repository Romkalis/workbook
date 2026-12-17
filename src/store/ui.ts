import { create } from 'zustand';

/** Общее состояние интерфейса, которое нужно разным частям экрана: шапке, меню, крошкам и поиску. */
interface UiState {
  navOpen: boolean;
  searchOpen: boolean;
  /** id раздела или подтемы, которая сейчас на экране */
  activeId: string;
  setNavOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setActiveId: (id: string) => void;
}

export const useUi = create<UiState>()((set) => ({
  navOpen: false,
  searchOpen: false,
  activeId: '',
  setNavOpen: (navOpen) => set({ navOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
  setActiveId: (activeId) => set({ activeId }),
}));
