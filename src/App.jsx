import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Produto } from './pages/Produto';
import { Carrinho } from './pages/Carrinho';
import { Cadastro } from './pages/Cadastro';
import { Editar } from './pages/Editar';
import { Finalizar } from './pages/Finalizar';
import { Login } from './pages/Login';
import { NotFound } from './pages/NotFound';
import { ProtectedRoute } from './components/ProtectedRoute';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'produto/:id', element: <Produto /> },
      { path: 'carrinho', element: <Carrinho /> },
      {
        path: 'cadastro',
        element: (
          <ProtectedRoute>
            <Cadastro />
          </ProtectedRoute>
        ),
      },
      {
        path: 'editar/:id',
        element: (
          <ProtectedRoute>
            <Editar />
          </ProtectedRoute>
        ),
      },
      { path: 'finalizar', element: <Finalizar /> },
      { path: 'login', element: <Login /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
