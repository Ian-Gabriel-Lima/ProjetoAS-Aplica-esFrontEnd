import { Link, useLocation } from 'react-router-dom';

export function Finalizar() {
  const { state } = useLocation();
  const pedido = state?.pedido;

  if (!pedido) {
    return (
      <div className="text-center py-20">
        <p className="text-6xl mb-4" aria-hidden="true">❓</p>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Nenhum pedido encontrado
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          Acesse esta página após finalizar uma compra.
        </p>
        <Link
          to="/"
          className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
        >
          Ir para a Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto py-12">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-8 text-center">
        <div className="text-6xl mb-4" aria-hidden="true">✅</div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Pedido Confirmado!
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Seu pedido <strong>#{pedido.id}</strong> foi realizado com sucesso.
        </p>

        <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-5 mb-6 text-left">
          <h2 className="font-semibold text-gray-900 dark:text-white mb-3">Itens do pedido:</h2>
          <ul className="space-y-2" aria-label="Lista de itens do pedido">
            {pedido.itens.map((item, i) => (
              <li key={i} className="flex justify-between text-sm text-gray-700 dark:text-gray-300">
                <span>
                  {item.nome}{' '}
                  <span className="text-gray-500 dark:text-gray-500">×{item.quantidade}</span>
                </span>
                <span>
                  {item.subtotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
              </li>
            ))}
          </ul>
          <div className="border-t border-gray-200 dark:border-gray-700 mt-4 pt-4 flex justify-between font-bold text-gray-900 dark:text-white">
            <span>Total</span>
            <span className="text-green-600 dark:text-green-400">
              {pedido.total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </span>
          </div>
        </div>

        <p className="text-xs text-gray-500 dark:text-gray-500 mb-6">
          Data: {new Date(pedido.data).toLocaleString('pt-BR')}
        </p>

        <Link
          to="/"
          className="inline-block w-full sm:w-auto px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        >
          Continuar comprando
        </Link>
      </div>
    </div>
  );
}
