import { useCallback, useEffect, useRef, useState } from 'react';

export function useFetch(fn) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const fnRef = useRef(fn);

  useEffect(() => {
    fnRef.current = fn;
  });

  const buscar = useCallback(() => {
    setLoading(true);
    setError(null);
    fnRef
      .current()
      .then(resultado => setData(resultado))
      .catch(err => setError(err.message || 'Erro desconhecido'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let ativo = true;
    fnRef
      .current()
      .then(resultado => {
        if (ativo) setData(resultado);
      })
      .catch(err => {
        if (ativo) setError(err.message || 'Erro desconhecido');
      })
      .finally(() => {
        if (ativo) setLoading(false);
      });

    return () => {
      ativo = false;
    };
  }, []);

  return { data, loading, error, refetch: buscar };
}
