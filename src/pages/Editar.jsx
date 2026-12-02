import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ProductForm } from '../components/ProductForm';
import { Loading } from '../components/Loading';
import { ErrorMessage } from '../components/ErrorMessage';
import { editarProduto, getProduto } from '../services/api';
import { useCarrinho } from '../hooks/useCarrinho';

export function Editar() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [produto, setProduto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erroCarregar, setErroCarregar] = useState(null);
  const [erro, setErro] = useState(null);
  const { atualizarProdutoNoCarrinho } = useCarrinho();

  function carregar() {
    setLoading(true);
    setErroCarregar(null);
    getProduto(id)
      .then(dado => {
        if (!dado) {
          setErroCarregar('Produto não encontrado.');
        } else {
          setProduto(dado);
        }
      })
      .catch(err => setErroCarregar(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    let ativo = true;
    getProduto(id)
      .then(dado => {
        if (!ativo) return;
        if (!dado) {
          setErroCarregar('Produto não encontrado.');
        } else {
          setProduto(dado);
        }
      })
      .catch(err => {
        if (ativo) setErroCarregar(err.message);
      })
      .finally(() => {
        if (ativo) setLoading(false);
      });

    return () => {
      ativo = false;
    };
  }, [id]);

  async function handleSubmit(dados) {
    setSalvando(true);
    setErro(null);
    try {
      const atualizado = await editarProduto(id, { ...dados, id: produto.id });
      atualizarProdutoNoCarrinho(atualizado);
      navigate('/');
    } catch (err) {
      setErro(err.message || 'Erro ao salvar alterações. Tente novamente.');
    } finally {
      setSalvando(false);
    }
  }

  if (loading) return <Loading texto="Carregando produto..." />;
  if (erroCarregar) {
    return (
      <div className="max-w-2xl mx-auto">
        <ErrorMessage mensagem={erroCarregar} onRetry={carregar} />
        <div className="text-center mt-4">
          <Link to="/" className="text-blue-600 dark:text-blue-400 hover:underline">
            Voltar para a Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Editar Produto</h1>
        <Link to="/" className="text-sm text-gray-500 dark:text-gray-400 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded">
          ← Voltar
        </Link>
      </div>
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <ProductForm
          key={produto.id}
          initialValues={produto}
          onSubmit={handleSubmit}
          loading={salvando}
          erro={erro}
          isEditing
        />
      </div>
    </div>
  );
}
