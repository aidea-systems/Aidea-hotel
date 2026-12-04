"use client";

import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import { createInitialState, reducer, type DemoAction, type DemoState } from "./state";

interface DemoStore {
  state: DemoState;
  dispatch: Dispatch<DemoAction>;
}

const DemoContext = createContext<DemoStore | null>(null);

/** Holds the demo state in memory. A page reload starts again from the seed data. */
export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, createInitialState);
  const store = useMemo(() => ({ state, dispatch }), [state]);

  return <DemoContext.Provider value={store}>{children}</DemoContext.Provider>;
}

export function useDemo(): DemoStore {
  const store = useContext(DemoContext);
  if (!store) throw new Error("useDemo must be used inside DemoProvider");
  return store;
}

export function now(): string {
  return new Date().toISOString();
}
