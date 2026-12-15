import { createContext, useContext, type MutableRefObject } from "react";

export const ScrollProgressRefContext =
  createContext<MutableRefObject<number>>({ current: 0 });

export function useScrollProgressRef() {
  return useContext(ScrollProgressRefContext);
}