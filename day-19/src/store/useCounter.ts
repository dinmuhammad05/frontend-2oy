"use client";
import { create } from "zustand";

type State = {
  count: number;
};

type Actions = {
  increment: () => void;
  decrement: () => void;
  setNumber: (newNumber: number) => void;
};

export const useCountStore = create<State & Actions>((set) => ({
  count: 0,
  increment: () => {
    return set((state) => {
      return { ...state, count: state.count + 1 };
    });
  },
  decrement: () => {
    return set((state) => {
      return { ...state, count: state.count - 1 };
    });
  },
  setNumber: (newNumber) => {
    return set((state) => ({ ...state, count: newNumber }));
  },
}));
