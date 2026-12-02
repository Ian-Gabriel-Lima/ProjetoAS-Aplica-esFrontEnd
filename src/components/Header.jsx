import { Link, NavLink } from 'react-router-dom';
import { useCarrinho } from '../hooks/useCarrinho';
import { useAuth } from '../hooks/useAuth';
import { useTema } from '../hooks/useTema';

export function Header() {
  const { totalItens } = useCarrinho();
  const { usuario, logout } = useAuth();
  const { tema, toggleTema } = useTema();

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-1 ${
      isActive
        ? 'text-blue-600 dark:text-blue-400'
        : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
    }`;

  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/"
            className="text-xl font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
          >
            🛍️ TechStore
          </Link>

          <nav className="hidden sm:flex items-center gap-6" aria-label="Navegação principal">
            <NavLink to="/" end className={navLinkClass}>Home</NavLink>
            <NavLink to="/cadastro" className={navLinkClass}>Novo Produto</NavLink>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTema}
              aria-label={tema === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
              title={tema === 'dark' ? 'Modo claro' : 'Modo escuro'}
              className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
            >
              {tema === 'dark' ? '☀️' : '🌙'}
            </button>

            <NavLink
              to="/carrinho"
              aria-label={`Carrinho com ${totalItens} ${totalItens === 1 ? 'item' : 'itens'}`}
              className={({ isActive }) =>
                `relative flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  isActive
                    ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`
              }
            >
              <span aria-hidden="true" className="text-lg">🛒</span>
              <span className="hidden xs:inline sm:inline">Carrinho</span>
              <span className="bg-blue-600 text-white text-xs font-bold rounded-full min-w-[20px] h-5 flex items-center justify-center px-1.5">
                {totalItens > 99 ? '99+' : totalItens}
              </span>
            </NavLink>

            {usuario ? (
              <div className="flex items-center gap-2 ml-1">
                <span className="hidden sm:block text-sm text-gray-700 dark:text-gray-300">
                  Olá, <strong>{usuario.nome}</strong>
                </span>
                <button
                  onClick={logout}
                  className="text-sm text-red-600 dark:text-red-400 hover:underline focus:outline-none focus:ring-2 focus:ring-red-400 rounded px-1"
                >
                  Sair
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="text-sm text-blue-600 dark:text-blue-400 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-1 ml-1"
              >
                Entrar
              </Link>
            )}
          </div>
        </div>

        <nav className="sm:hidden pb-2 flex gap-5 border-t border-gray-100 dark:border-gray-800 pt-2" aria-label="Navegação mobile">
          <NavLink to="/" end className={navLinkClass}>Home</NavLink>
          <NavLink to="/cadastro" className={navLinkClass}>Novo Produto</NavLink>
          <NavLink to="/carrinho" className={navLinkClass}>Carrinho ({totalItens})</NavLink>
        </nav>
      </div>
    </header>
  );
}
