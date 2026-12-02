import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProductForm } from '../components/ProductForm';
import { criarProduto } from '../services/api';

export function Cadastro() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState(null);

  async function handleSubmit(dados) {
    setLoading(true);
    setErro(null);
    try {
      await criarProduto(dados);
      navigate('/');
    } catch (err) {
      setErro(err.message || 'Erro ao cadastrar produto. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Novo Produto</h1>
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <ProductForm onSubmit={handleSubmit} loading={loading} erro={erro} />
      </div>
    </div>
  );
}
