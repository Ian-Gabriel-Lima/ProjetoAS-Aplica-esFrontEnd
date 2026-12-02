import { useEffect, useState } from 'react';
import { TemaContext } from './contexts';

export function TemaProvider({ children }) {
  const [tema, setTema] = useState(() => {
    return localStorage.getItem('tema') || 'light';
  });

  useEffect(() => {
    if (tema === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('tema', tema);
  }, [tema]);

  function toggleTema() {
    setTema(prev => (prev === 'light' ? 'dark' : 'light'));
  }

  return (
    <TemaContext.Provider value={{ tema, toggleTema }}>
      {children}
    </TemaContext.Provider>
  );
}
