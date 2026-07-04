'use client';

import Lenis from 'lenis';
import { createContext, useContext } from 'react';

export const LenisContext = createContext<Lenis | null>(null);

export function useLenis(): Lenis | null {
  return useContext(LenisContext);
}
