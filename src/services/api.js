import { API_BASE_URL } from '../constants/api';

export async function getProdutos() {
  const res = await fetch(`${API_BASE_URL}/produtos`);
  if (!res.ok) throw new Error('Erro ao buscar produtos. Verifique se o servidor está rodando.');
  return res.json();
}

export async function getProduto(id) {
  const res = await fetch(`${API_BASE_URL}/produtos/${id}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error('Erro ao buscar produto. Verifique se o servidor está rodando.');
  return res.json();
}

export async function criarProduto(dados) {
  const res = await fetch(`${API_BASE_URL}/produtos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  if (!res.ok) throw new Error('Erro ao criar produto.');
  return res.json();
}

export async function editarProduto(id, dados) {
  const res = await fetch(`${API_BASE_URL}/produtos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  if (!res.ok) throw new Error('Erro ao editar produto.');
  return res.json();
}

export async function excluirProduto(id) {
  const res = await fetch(`${API_BASE_URL}/produtos/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Erro ao excluir produto.');
  return true;
}

export async function atualizarEstoque(id, novoEstoque) {
  const res = await fetch(`${API_BASE_URL}/produtos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ estoque: novoEstoque }),
  });
  if (!res.ok) throw new Error('Erro ao atualizar estoque.');
  return res.json();
}

export async function criarPedido(pedido) {
  const res = await fetch(`${API_BASE_URL}/pedidos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pedido),
  });
  if (!res.ok) throw new Error('Erro ao criar pedido.');
  return res.json();
}

export async function loginUsuario(email, senha) {
  const res = await fetch(`${API_BASE_URL}/usuarios?email=${encodeURIComponent(email)}`);
  if (!res.ok) throw new Error('Erro ao conectar ao servidor. Verifique se a API está rodando.');
  const usuarios = await res.json();
  const usuario = usuarios.find(u => u.email === email && u.senha === senha);
  if (!usuario) throw new Error('E-mail ou senha inválidos.');
  return usuario;
}
