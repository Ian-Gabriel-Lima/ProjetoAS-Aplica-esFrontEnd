import { Link } from 'react-router-dom';

const IMAGEM_FALLBACK =
  'https://placehold.co/400x300/e2e8f0/64748b?text=Sem+Imagem';

export function ProductCard({ produto, onExcluir }) {
  function handleImageError(e) {
    e.target.onerror = null;
    e.target.src = IMAGEM_FALLBACK;
  }

  function handleExcluir() {
    if (window.confirm(`Deseja excluir "${produto.nome}"? Esta ação não pode ser desfeita.`)) {
      onExcluir(produto.id);
    }
  }

  const esgotado = produto.estoque === 0;
  const estoqueBaixo = produto.estoque > 0 && produto.estoque <= 2;

  return (
    <article className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
      <div className="relative aspect-video overflow-hidden bg-gray-100 dark:bg-gray-800">
        <img
          src={produto.imagem}
          alt={`Foto de ${produto.nome}`}
          className="w-full h-full object-cover"
          onError={handleImageError}
          loading="lazy"
        />
        {esgotado && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            Esgotado
          </span>
        )}
        {estoqueBaixo && (
          <span className="absolute top-2 right-2 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded">
            Últimas {produto.estoque} un.
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        {produto.categoria && (
          <span className="text-xs text-blue-600 dark:text-blue-400 font-medium mb-1">
            {produto.categoria}
          </span>
        )}
        <h2 className="font-semibold text-gray-900 dark:text-white text-sm line-clamp-2 mb-1 leading-snug">
          {produto.nome}
        </h2>
        <p className="text-lg font-bold text-blue-600 dark:text-blue-400 mt-auto mb-4">
          {produto.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
        </p>

        <div className="flex flex-col gap-2">
          <Link
            to={`/produto/${produto.id}`}
            className="w-full text-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            Ver detalhes
          </Link>
          <div className="flex gap-2">
            <Link
              to={`/editar/${produto.id}`}
              className="flex-1 text-center px-3 py-1.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-colors"
            >
              Editar
            </Link>
            <button
              onClick={handleExcluir}
              className="flex-1 px-3 py-1.5 border border-red-300 dark:border-red-800 text-red-600 dark:text-red-400 text-sm rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 focus:outline-none focus:ring-2 focus:ring-red-400 transition-colors"
            >
              Excluir
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
