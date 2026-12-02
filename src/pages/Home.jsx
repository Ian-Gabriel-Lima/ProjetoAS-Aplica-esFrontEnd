import { useEffect, useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { Loading } from '../components/Loading';
import { ErrorMessage } from '../components/ErrorMessage';
import { excluirProduto, getProdutos } from '../services/api';
import { useCarrinho } from '../hooks/useCarrinho';

export function Home() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [erroExcluir, setErroExcluir] = useState(null);
  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('');
  const [ordenacao, setOrdenacao] = useState('');
  const { removeItem } = useCarrinho();

  function carregar() {
    setLoading(true);
    setError(null);
    getProdutos()
      .then(dados => setProdutos(dados))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    let ativo = true;
    getProdutos()
      .then(dados => {
        if (ativo) setProdutos(dados);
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
  }, []);

  async function handleExcluir(id) {
    setErroExcluir(null);
    try {
      await excluirProduto(id);
      setProdutos(prev => prev.filter(p => String(p.id) !== String(id)));
      removeItem(id);
    } catch {
      setErroExcluir('Erro ao excluir produto. Tente novamente.');
    }
  }

  const categorias = [...new Set(produtos.map(p => p.categoria).filter(Boolean))].sort();

  let produtosFiltrados = produtos
    .filter(p => p.nome.toLowerCase().includes(busca.toLowerCase()))
    .filter(p => !categoria || p.categoria === categoria);

  if (ordenacao === 'preco-asc') {
    produtosFiltrados = [...produtosFiltrados].sort((a, b) => a.preco - b.preco);
  } else if (ordenacao === 'preco-desc') {
    produtosFiltrados = [...produtosFiltrados].sort((a, b) => b.preco - a.preco);
  }

  if (loading) return <Loading />;
  if (error) return <ErrorMessage mensagem={error} onRetry={carregar} />;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Produtos</h1>

      {erroExcluir && (
        <div
          role="alert"
          aria-live="assertive"
          className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm"
        >
          {erroExcluir}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="search"
          placeholder="Buscar produto por nome..."
          value={busca}
          onChange={e => setBusca(e.target.value)}
          aria-label="Buscar produto por nome"
          className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white bg-white dark:bg-gray-800 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
        />

        <select
          value={categoria}
          onChange={e => setCategoria(e.target.value)}
          aria-label="Filtrar por categoria"
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
        >
          <option value="">Todas as categorias</option>
          {categorias.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select
          value={ordenacao}
          onChange={e => setOrdenacao(e.target.value)}
          aria-label="Ordenar por preço"
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
        >
          <option value="">Ordenar por</option>
          <option value="preco-asc">Menor preço</option>
          <option value="preco-desc">Maior preço</option>
        </select>
      </div>

      {produtosFiltrados.length === 0 ? (
        <div className="text-center py-20" role="status">
          <p className="text-5xl mb-4" aria-hidden="true">
            {busca || categoria ? '🔍' : '📦'}
          </p>
          <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">
            {busca || categoria
              ? 'Nenhum produto encontrado para esta busca.'
              : 'Nenhum produto cadastrado ainda.'}
          </p>
          {(busca || categoria || ordenacao) && (
            <button
              onClick={() => { setBusca(''); setCategoria(''); setOrdenacao(''); }}
              className="text-blue-600 dark:text-blue-400 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
            >
              Limpar filtros
            </button>
          )}
        </div>
      ) : (
        <>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4" role="status">
            {produtosFiltrados.length} produto{produtosFiltrados.length !== 1 ? 's' : ''} encontrado{produtosFiltrados.length !== 1 ? 's' : ''}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {produtosFiltrados.map(produto => (
              <ProductCard key={produto.id} produto={produto} onExcluir={handleExcluir} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
