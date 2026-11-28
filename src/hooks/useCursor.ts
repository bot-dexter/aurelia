import { useContext } from 'react';
import { CursorContext } from '../context/cursorContextInstance';

export function useCursor() {
  return useContext(CursorContext);
}
