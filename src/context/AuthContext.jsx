import { useState } from 'react';
import { AuthContext } from './contexts';

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('usuario')) || null;
    } catch {
      return null;
    }
  });

  function login(usuarioData) {
    const dados = {
      id: usuarioData.id,
      nome: usuarioData.nome,
      email: usuarioData.email,
    };
    setUsuario(dados);
    localStorage.setItem('usuario', JSON.stringify(dados));
  }

  function logout() {
    setUsuario(null);
    localStorage.removeItem('usuario');
  }

  return (
    <AuthContext.Provider value={{ usuario, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
