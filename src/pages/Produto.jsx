import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Loading } from '../components/Loading';
import { ErrorMessage } from '../components/ErrorMessage';
import { getProduto } from '../services/api';
import { useCarrinho } from '../hooks/useCarrinho';

const IMAGEM_FALLBACK = 'https://placehold.co/600x400/e2e8f0/64748b?text=Sem+Imagem';

export function Produto() {
  const { id } = useParams();
  const [produto, setProduto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [adicionado, setAdicionado] = useState(false);
  const { items, addItem } = useCarrinho();

  function carregar() {
    setLoading(true);
    setError(null);
    getProduto(id)
      .then(dado => setProduto(dado))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    let ativo = true;
    getProduto(id)
      .then(dado => {
        if (ativo) setProduto(dado);
      })
      .catch(err => {
        if (ativo) setError(err.message);
      })
      .finally(() => {
        if (ativo) setLoading(false);
      });

    return () => {
      ativo = false;
    };
  }, [id]);

  if (loading) return <Loading texto="Carregando produto..." />;
  if (error) return <ErrorMessage mensagem={error} onRetry={carregar} />;

  if (!produto) {
    return (
      <div className="text-center py-20" role="alert">
        <p className="text-6xl mb-4" aria-hidden="true">🔍</p>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Produto não encontrado
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          O produto com ID {id} não existe ou foi removido.
        </p>
        <Link
          to="/"
          className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
        >
          Voltar para a Home
        </Link>
      </div>
    );
  }

  const itemNoCarrinho = items.find(item => String(item.id) === String(produto.id));
  const quantidadeNoCarrinho = itemNoCarrinho?.quantidade || 0;
  const esgotado = produto.estoque === 0;
  const estoqueMaximoAtingido = !esgotado && quantidadeNoCarrinho >= produto.estoque;

  function handleAddToCart() {
    if (esgotado || estoqueMaximoAtingido) return;
    addItem(produto);
    setAdicionado(true);
    setTimeout(() => setAdicionado(false), 2500);
  }

  function handleImageError(e) {
    e.target.onerror = null;
    e.target.src = IMAGEM_FALLBACK;
  }

  return (
    <div>
      <nav className="mb-6" aria-label="Breadcrumb">
        <Link to="/" className="text-blue-600 dark:text-blue-400 hover:underline text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 rounded">
          ← Voltar para produtos
        </Link>
      </nav>

      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative bg-gray-100 dark:bg-gray-800 min-h-64 md:min-h-96">
            <img
              src={produto.imagem}
              alt={`Foto de ${produto.nome}`}
              className="w-full h-full object-cover"
              onError={handleImageError}
            />
            {esgotado && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <span className="bg-red-500 text-white text-xl font-bold px-6 py-3 rounded-lg">
                  ESGOTADO
                </span>
              </div>
            )}
          </div>

          <div className="p-6 md:p-8 flex flex-col">
            {produto.categoria && (
              <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                {produto.categoria}
              </span>
            )}

            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              {produto.nome}
            </h1>

            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              {produto.descricao}
            </p>

            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-4">
              {produto.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </p>

            <p
              className={`text-sm font-medium mb-2 ${
                esgotado
                  ? 'text-red-600 dark:text-red-400'
                  : produto.estoque <= 2
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-green-600 dark:text-green-400'
              }`}
            >
              {esgotado
                ? '❌ Fora de estoque'
                : produto.estoque <= 2
                ? `⚠️ Apenas ${produto.estoque} unidade${produto.estoque > 1 ? 's' : ''} disponível${produto.estoque > 1 ? 'eis' : ''}`
                : `✅ ${produto.estoque} em estoque`}
            </p>

            {quantidadeNoCarrinho > 0 && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                {quantidadeNoCarrinho} unidade{quantidadeNoCarrinho > 1 ? 's' : ''} no carrinho
              </p>
            )}

            {estoqueMaximoAtingido && (
              <div
                role="alert"
                aria-live="polite"
                className="mb-4 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg text-amber-700 dark:text-amber-400 text-sm"
              >
                ⚠️ Estoque máximo atingido para este produto.
              </div>
            )}

            {adicionado && (
              <div
                role="alert"
                aria-live="polite"
                className="mb-4 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-green-700 dark:text-green-400 text-sm"
              >
                ✅ Produto adicionado ao carrinho!
              </div>
            )}

            <div className="mt-auto flex flex-col sm:flex-row gap-3 pt-4">
              <button
                onClick={handleAddToCart}
                disabled={esgotado || estoqueMaximoAtingido}
                aria-disabled={esgotado || estoqueMaximoAtingido}
                className="flex-1 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
              >
                {esgotado ? 'Esgotado' : estoqueMaximoAtingido ? 'Estoque máximo' : 'Adicionar ao carrinho'}
              </button>
              <Link
                to="/carrinho"
                className="flex-1 text-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-colors"
              >
                Ver carrinho
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
