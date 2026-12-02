import { useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { loginUsuario } from '../services/api';
import { useAuth } from '../hooks/useAuth';

export function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState(null);
  const [errors, setErrors] = useState({});

  const emailRef = useRef(null);
  const senhaRef = useRef(null);

  const destino = location.state?.from?.pathname || '/';

  function validate() {
    const errs = {};
    if (!email || !email.includes('@')) errs.email = 'Informe um e-mail válido.';
    if (!senha || senha.length < 4) errs.senha = 'Senha deve ter pelo menos 4 caracteres.';
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (errs.email) { emailRef.current?.focus(); return; }
    if (errs.senha) { senhaRef.current?.focus(); return; }

    setLoading(true);
    setErro(null);
    try {
      const usuario = await loginUsuario(email, senha);
      login(usuario);
      navigate(destino, { replace: true });
    } catch (err) {
      setErro(err.message || 'Erro ao fazer login.');
    } finally {
      setLoading(false);
    }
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
    <div className="max-w-md mx-auto">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
          Entrar
        </h1>

        {erro && (
          <div
            role="alert"
            aria-live="assertive"
            className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm"
          >
            {erro}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              E-mail *
            </label>
            <input
              id="email"
              ref={emailRef}
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className={inputClass('email')}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
              autoComplete="email"
              placeholder="admin@loja.com"
            />
            {errors.email && (
              <p id="email-error" role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="senha" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Senha *
            </label>
            <input
              id="senha"
              ref={senhaRef}
              type="password"
              value={senha}
              onChange={e => setSenha(e.target.value)}
              className={inputClass('senha')}
              aria-invalid={!!errors.senha}
              aria-describedby={errors.senha ? 'senha-error' : undefined}
              autoComplete="current-password"
              placeholder="admin123"
            />
            {errors.senha && (
              <p id="senha-error" role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.senha}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
          💡 Credenciais de teste:<br />
          <strong>admin@loja.com</strong> / <strong>admin123</strong>
        </p>
      </div>
    </div>
  );
}
