export function ErrorMessage({ mensagem, onRetry }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-20"
      role="alert"
      aria-live="assertive"
    >
      <div className="text-6xl mb-4" aria-hidden="true">⚠️</div>
      <p className="text-lg font-semibold text-red-600 dark:text-red-400 mb-2">
        Erro de comunicação
      </p>
      <p className="text-gray-600 dark:text-gray-400 mb-6 text-center max-w-md">
        {mensagem || 'Não foi possível conectar à API. Verifique se o JSON Server está rodando.'}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        >
          Tentar novamente
        </button>
      )}
    </div>
  );
}
