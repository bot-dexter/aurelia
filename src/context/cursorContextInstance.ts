import { createContext } from 'react';

export interface CursorContextValue {
  cursorLabel: string;
  setCursorLabel: (label: string) => void;
}

export const CursorContext = createContext<CursorContextValue>({
  cursorLabel: '',
  setCursorLabel: () => {},
});
