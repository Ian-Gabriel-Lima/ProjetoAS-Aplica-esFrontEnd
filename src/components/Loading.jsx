export function Loading({ texto = 'Carregando...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20" aria-live="polite" aria-busy="true">
      <div
        className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"
        role="status"
        aria-label="Carregando"
      />
      <p className="mt-4 text-gray-600 dark:text-gray-400">{texto}</p>
    </div>
  );
}
