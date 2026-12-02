import { useContext } from 'react';
import { TemaContext } from '../context/contexts';

export function useTema() {
  const ctx = useContext(TemaContext);
  if (!ctx) throw new Error('useTema deve ser usado dentro de TemaProvider');
  return ctx;
}
