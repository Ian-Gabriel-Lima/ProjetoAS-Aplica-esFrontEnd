import { useRef, useState } from 'react';

export function ProductForm({
  initialValues = {},
  onSubmit,
  isEditing = false,
  loading = false,
  erro = null,
}) {
  const [nome, setNome] = useState(() => initialValues.nome ?? '');
  const [descricao, setDescricao] = useState(() => initialValues.descricao ?? '');
  const [preco, setPreco] = useState(() =>
    initialValues.preco !== undefined ? String(initialValues.preco) : ''
  );
  const [imagem, setImagem] = useState(() => initialValues.imagem ?? '');
  const [estoque, setEstoque] = useState(() =>
    initialValues.estoque !== undefined ? String(initialValues.estoque) : ''
  );
  const [categoria, setCategoria] = useState(() => initialValues.categoria ?? '');
  const [errors, setErrors] = useState({});
  const [imgPreviewErro, setImgPreviewErro] = useState(false);

  const nomeRef = useRef(null);
  const descricaoRef = useRef(null);
  const precoRef = useRef(null);
  const imagemRef = useRef(null);
  const estoqueRef = useRef(null);

  function validate() {
    const errs = {};

    if (!nome || nome.trim().length < 3) {
      errs.nome = 'Nome é obrigatório e deve ter pelo menos 3 caracteres.';
    }
    if (!descricao || !descricao.trim()) {
      errs.descricao = 'Descrição é obrigatória.';
    }
    const precoStr = String(preco).trim();
    const precoNum = Number(precoStr);
    if (!precoStr || isNaN(precoNum) || precoNum <= 0) {
      errs.preco = 'Preço deve ser um número válido maior que zero.';
    }
    const imgTrim = (imagem || '').trim();
    if (!imgTrim || (!imgTrim.startsWith('http://') && !imgTrim.startsWith('https://'))) {
      errs.imagem = 'URL obrigatória e deve começar com http:// ou https://';
    }
    const estoqueStr = String(estoque).trim();
    const estoqueNum = Number(estoqueStr);
    if (estoqueStr === '' || isNaN(estoqueNum) || !Number.isInteger(estoqueNum) || estoqueNum < 0) {
      errs.estoque = 'Estoque deve ser um número inteiro maior ou igual a zero.';
    }

    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);

    if (Object.keys(errs).length > 0) {
      if (errs.nome) nomeRef.current?.focus();
      else if (errs.descricao) descricaoRef.current?.focus();
      else if (errs.preco) precoRef.current?.focus();
      else if (errs.imagem) imagemRef.current?.focus();
      else if (errs.estoque) estoqueRef.current?.focus();
      return;
    }

    onSubmit({
      nome: nome.trim(),
      descricao: descricao.trim(),
      preco: Number(String(preco).trim()),
      imagem: imagem.trim(),
      estoque: parseInt(String(estoque).trim(), 10),
      categoria: categoria.trim() || 'Geral',
    });
  }

  const inputBase =
    'w-full px-3 py-2 border rounded-lg text-gray-900 dark:text-white bg-white dark:bg-gray-800 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 transition-colors';

  const inputClass = field =>
    `${inputBase} ${
      errors[field]
        ? 'border-red-500 dark:border-red-500 focus:ring-red-400'
        : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500'
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {erro && (
        <div
          role="alert"
          aria-live="assertive"
          className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm"
        >
          {erro}
        </div>
      )}

      <div>
        <label htmlFor="nome" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Nome *
        </label>
        <input
          id="nome"
          ref={nomeRef}
          type="text"
          value={nome}
          onChange={e => setNome(e.target.value)}
          className={inputClass('nome')}
          aria-invalid={!!errors.nome}
          aria-describedby={errors.nome ? 'nome-error' : undefined}
          placeholder="Ex: Smartphone Galaxy Pro"
          autoFocus={!isEditing}
        />
        {errors.nome && (
          <p id="nome-error" role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.nome}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="descricao" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Descrição *
        </label>
        <textarea
          id="descricao"
          ref={descricaoRef}
          value={descricao}
          onChange={e => setDescricao(e.target.value)}
          rows={3}
          className={inputClass('descricao')}
          aria-invalid={!!errors.descricao}
          aria-describedby={errors.descricao ? 'descricao-error' : undefined}
          placeholder="Descreva o produto..."
        />
        {errors.descricao && (
          <p id="descricao-error" role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.descricao}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="preco" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Preço (R$) *
          </label>
          <input
            id="preco"
            ref={precoRef}
            type="number"
            step="0.01"
            min="0.01"
            value={preco}
            onChange={e => setPreco(e.target.value)}
            className={inputClass('preco')}
            aria-invalid={!!errors.preco}
            aria-describedby={errors.preco ? 'preco-error' : undefined}
            placeholder="Ex: 299.90"
          />
          {errors.preco && (
            <p id="preco-error" role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.preco}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="estoque" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Estoque *
          </label>
          <input
            id="estoque"
            ref={estoqueRef}
            type="number"
            step="1"
            min="0"
            value={estoque}
            onChange={e => setEstoque(e.target.value)}
            className={inputClass('estoque')}
            aria-invalid={!!errors.estoque}
            aria-describedby={errors.estoque ? 'estoque-error' : undefined}
            placeholder="Ex: 10"
          />
          {errors.estoque && (
            <p id="estoque-error" role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.estoque}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="imagem" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          URL da Imagem *
        </label>
        <input
          id="imagem"
          ref={imagemRef}
          type="url"
          value={imagem}
          onChange={e => {
            setImagem(e.target.value);
            setImgPreviewErro(false);
          }}
          className={inputClass('imagem')}
          aria-invalid={!!errors.imagem}
          aria-describedby={errors.imagem ? 'imagem-error' : undefined}
          placeholder="https://exemplo.com/imagem.jpg"
        />
        {errors.imagem && (
          <p id="imagem-error" role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.imagem}
          </p>
        )}
        {imagem && (imagem.startsWith('http://') || imagem.startsWith('https://')) && !imgPreviewErro && (
          <div className="mt-2">
            <img
              src={imagem}
              alt="Prévia da imagem"
              className="h-24 w-auto rounded-lg border border-gray-200 dark:border-gray-700 object-cover"
              onError={() => setImgPreviewErro(true)}
            />
          </div>
        )}
      </div>

      <div>
        <label htmlFor="categoria" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Categoria
        </label>
        <input
          id="categoria"
          type="text"
          value={categoria}
          onChange={e => setCategoria(e.target.value)}
          className={`${inputBase} border-gray-300 dark:border-gray-600 focus:ring-blue-500`}
          placeholder="Ex: Eletrônicos"
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto px-8 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 transition-colors"
        >
          {loading ? 'Salvando...' : isEditing ? 'Salvar alterações' : 'Cadastrar produto'}
        </button>
      </div>
    </form>
  );
}
