import { useEffect, useState } from 'react';
import { getProduto } from '../services/api';
import { CarrinhoContext } from './contexts';

export function CarrinhoProvider({ children }) {
  const [items, setItems] = useState([]);
  const [revalidado, setRevalidado] = useState(() => {
    try {
      const salvos = JSON.parse(localStorage.getItem('carrinho') || '[]');
      return salvos.length === 0;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    let ativo = true;
    let salvos = [];
    try {
      salvos = JSON.parse(localStorage.getItem('carrinho') || '[]');
    } catch {
      return;
    }
    if (salvos.length === 0) return;

    Promise.all(
      salvos.map(({ id }) => getProduto(id).catch(() => null))
    ).then(produtos => {
      if (!ativo) return;
      const validos = [];
      salvos.forEach((item, i) => {
        const produto = produtos[i];
        if (!produto || produto.estoque === 0) return;
        const quantidade = Math.min(Math.max(1, item.quantidade), produto.estoque);
        validos.push({ ...produto, quantidade });
      });
      setItems(validos);
      setRevalidado(true);
    });

    return () => {
      ativo = false;
    };
  }, []);

  useEffect(() => {
    if (!revalidado) return;
    localStorage.setItem(
      'carrinho',
      JSON.stringify(items.map(({ id, quantidade }) => ({ id, quantidade })))
    );
  }, [items, revalidado]);

  function addItem(produto) {
    setItems(prev => {
      const existing = prev.find(item => String(item.id) === String(produto.id));
      if (existing) {
        if (existing.quantidade >= produto.estoque) return prev;
        return prev.map(item =>
          String(item.id) === String(produto.id)
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }
      if (produto.estoque <= 0) return prev;
      return [...prev, { ...produto, quantidade: 1 }];
    });
  }

  function removeItem(id) {
    setItems(prev => prev.filter(item => String(item.id) !== String(id)));
  }

  function updateQuantidade(id, quantidade) {
    setItems(prev =>
      prev.map(item => {
        if (String(item.id) !== String(id)) return item;
        const clamped = Math.max(1, Math.min(quantidade, item.estoque));
        return { ...item, quantidade: clamped };
      })
    );
  }

  function limparCarrinho() {
    setItems([]);
  }

  function atualizarProdutoNoCarrinho(produto) {
    setItems(prev => {
      const existing = prev.find(item => String(item.id) === String(produto.id));
      if (!existing) return prev;
      if (produto.estoque <= 0) {
        return prev.filter(item => String(item.id) !== String(produto.id));
      }
      const novaQuantidade = Math.min(existing.quantidade, produto.estoque);
      return prev.map(item =>
        String(item.id) === String(produto.id)
          ? { ...item, ...produto, quantidade: novaQuantidade }
          : item
      );
    });
  }

  const total = items.reduce((acc, item) => acc + item.preco * item.quantidade, 0);
  const totalItens = items.reduce((acc, item) => acc + item.quantidade, 0);

  return (
    <CarrinhoContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantidade,
        limparCarrinho,
        atualizarProdutoNoCarrinho,
        total,
        totalItens,
      }}
    >
      {children}
    </CarrinhoContext.Provider>
  );
}
