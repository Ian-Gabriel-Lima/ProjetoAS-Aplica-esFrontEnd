import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCarrinho } from '../hooks/useCarrinho';
import { atualizarEstoque, criarPedido } from '../services/api';

const IMAGEM_FALLBACK = 'https://placehold.co/80x80/e2e8f0/64748b?text=?';

export function Carrinho() {
  const { items, updateQuantidade, removeItem, limparCarrinho, total, totalItens } =
    useCarrinho();
  const navigate = useNavigate();
  const [finalizando, setFinalizando] = useState(false);
  const [erroFinalizar, setErroFinalizar] = useState(null);

  async function handleFinalizarCompra() {
    setFinalizando(true);
    setErroFinalizar(null);
    try {
      const pedido = {
        itens: items.map(item => ({
          produtoId: item.id,
          nome: item.nome,
          quantidade: item.quantidade,
          precoUnitario: item.preco,
          subtotal: parseFloat((item.preco * item.quantidade).toFixed(2)),
        })),
        total: parseFloat(total.toFixed(2)),
        data: new Date().toISOString(),
        status: 'confirmado',
      };

      const pedidoCriado = await criarPedido(pedido);

      await Promise.all(
        items.map(item =>
          atualizarEstoque(item.id, Math.max(0, item.estoque - item.quantidade))
        )
      );

      limparCarrinho();
      navigate('/finalizar', { state: { pedido: pedidoCriado } });
    } catch (err) {
      setErroFinalizar(err.message || 'Erro ao finalizar compra. Tente novamente.');
    } finally {
      setFinalizando(false);
    }
  }

  function handleLimpar() {
    if (window.confirm('Deseja limpar todo o carrinho?')) {
      limparCarrinho();
    }
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-6xl mb-4" aria-hidden="true">🛒</p>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Seu carrinho está vazio
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          Adicione produtos para começar suas compras.
        </p>
        <Link
          to="/"
          className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
        >
          Ver produtos
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Carrinho{' '}
          <span className="text-lg font-normal text-gray-500 dark:text-gray-400">
            ({totalItens} {totalItens === 1 ? 'item' : 'itens'})
          </span>
        </h1>
        <button
          onClick={handleLimpar}
          className="text-sm text-red-600 dark:text-red-400 hover:underline focus:outline-none focus:ring-2 focus:ring-red-400 rounded px-1"
        >
          Limpar carrinho
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 space-y-4" aria-label="Itens do carrinho">
          {items.map(item => {
            const estoqueMaxAtingido = item.quantidade >= item.estoque;
            return (
              <div
                key={item.id}
                className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-4 flex gap-4"
              >
                <img
                  src={item.imagem}
                  alt={`Foto de ${item.nome}`}
                  className="w-20 h-20 object-cover rounded-lg bg-gray-100 dark:bg-gray-800 flex-shrink-0"
                  onError={e => {
                    e.target.onerror = null;
                    e.target.src = IMAGEM_FALLBACK;
                  }}
                />

                <div className="flex-1 min-w-0">
                  <h2 className="font-semibold text-gray-900 dark:text-white text-sm truncate">
                    {item.nome}
                  </h2>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                    Estoque máx.: {item.estoque} un.
                  </p>

                  {estoqueMaxAtingido && (
                    <p
                      role="alert"
                      aria-live="polite"
                      className="text-xs text-amber-600 dark:text-amber-400 mb-2"
                    >
                      ⚠️ Quantidade máxima atingida
                    </p>
                  )}

                  <div className="flex items-center justify-between flex-wrap gap-3 mt-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantidade(item.id, item.quantidade - 1)}
                        disabled={item.quantidade <= 1}
                        aria-disabled={item.quantidade <= 1}
                        aria-label={`Diminuir quantidade de ${item.nome}`}
                        className="w-8 h-8 rounded border border-gray-300 dark:border-gray-600 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors font-bold"
                      >
                        −
                      </button>
                      <span
                        className="text-sm font-semibold text-gray-900 dark:text-white w-7 text-center"
                        aria-label={`Quantidade: ${item.quantidade}`}
                      >
                        {item.quantidade}
                      </span>
                      <button
                        onClick={() => updateQuantidade(item.id, item.quantidade + 1)}
                        disabled={estoqueMaxAtingido}
                        aria-label={`Aumentar quantidade de ${item.nome}`}
                        aria-disabled={estoqueMaxAtingido}
                        className="w-8 h-8 rounded border border-gray-300 dark:border-gray-600 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors font-bold"
                      >
                        +
                      </button>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {item.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} ×{' '}
                          {item.quantidade}
                        </p>
                        <p className="text-sm font-bold text-blue-600 dark:text-blue-400">
                          {(item.preco * item.quantidade).toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL',
                          })}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remover ${item.nome} do carrinho`}
                        className="p-1.5 text-red-500 hover:text-red-700 dark:hover:text-red-300 focus:outline-none focus:ring-2 focus:ring-red-400 rounded transition-colors"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        <aside>
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-6 sticky top-24">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Resumo do pedido
            </h2>

            <div className="space-y-2 mb-4">
              {items.map(item => (
                <div key={item.id} className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                  <span className="truncate max-w-[65%]">
                    {item.nome} ×{item.quantidade}
                  </span>
                  <span className="flex-shrink-0 ml-2">
                    {(item.preco * item.quantidade).toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                    })}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mb-6">
              <div className="flex justify-between font-bold text-gray-900 dark:text-white">
                <span>Total</span>
                <span className="text-blue-600 dark:text-blue-400">
                  {total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
              </div>
            </div>

            {erroFinalizar && (
              <div
                role="alert"
                aria-live="assertive"
                className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm"
              >
                {erroFinalizar}
              </div>
            )}

            <button
              onClick={handleFinalizarCompra}
              disabled={finalizando}
              className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
            >
              {finalizando ? 'Finalizando...' : '✅ Finalizar compra'}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
