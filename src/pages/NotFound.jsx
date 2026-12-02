import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div className="text-center py-20">
      <p
        className="text-8xl font-extrabold text-gray-200 dark:text-gray-800 select-none mb-2"
        aria-hidden="true"
      >
        404
      </p>
      <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
        Página não encontrada
      </h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">
        O endereço que você digitou não existe ou foi movido.
      </p>
      <Link
        to="/"
        className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
      >
        Voltar para a Home
      </Link>
    </div>
  );
}
