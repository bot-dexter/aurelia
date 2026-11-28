import { useState, type ReactNode } from 'react';
import { CursorContext } from './cursorContextInstance';

export function CursorProvider({ children }: { children: ReactNode }) {
  const [cursorLabel, setCursorLabel] = useState('');

  return (
    <CursorContext.Provider value={{ cursorLabel, setCursorLabel }}>
      {children}
    </CursorContext.Provider>
  );
}
