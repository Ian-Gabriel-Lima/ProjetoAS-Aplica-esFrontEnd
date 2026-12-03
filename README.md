# ProjetoAS - Mini E-commerce

Projeto da Avaliação Semestral (AS) da disciplina **Aplicações Frontend** (ULBRA - Campus Torres).

## Descrição e Tecnologias

Aplicação frontend em React que simula uma pequena loja virtual consumindo uma API simulada com JSON Server. Permite listar, buscar, cadastrar, editar e excluir produtos, além de gerenciar o carrinho de compras e finalizar pedidos.

Principais tecnologias e versões usadas (conforme `package.json`):
- **React:** `^19.3.1`
- **Vite:** `^8.4.0`
- **react-router-dom:** `^7.6.3`
- **TailwindCSS:** `^3.4.14`
- **json-server:** `0.17.4` (versão fixada no `package.json`; gera IDs numéricos)

---

## Como Rodar o Projeto

Pré-requisitos: Node.js (18+) e npm instalados.

1. Instale as dependências:
```bash
npm install
```

2. Em um terminal, inicie a API simulada (JSON Server):
```bash
npm run server
```
A API ficará rodando em `http://localhost:3001`.

3. Em outro terminal, inicie o frontend:
```bash
npm run dev
```
Acesse no navegador: `http://localhost:5173`

> Para cadastrar ou editar produtos, use o login de teste: `admin@loja.com` / `admin123`.

---

## Estrutura de Pastas e Rotas

```text
ProjetoAS/
├── db.json
├── .env
├── package.json
└── src/
    ├── constants/api.js          # URL base da API
    ├── services/api.js           # Chamadas fetch (GET, POST, PUT, PATCH, DELETE)
    ├── context/                  # Contexts (Carrinho, Auth, Tema)
    ├── hooks/                    # Hooks personalizados (useCarrinho, useAuth, useTema, useFetch)
    ├── components/               # Layout, Header, ProductCard, ProductForm, Loading, ErrorMessage, ProtectedRoute
    └── pages/                    # Home, Produto, Carrinho, Cadastro, Editar, Finalizar, Login, NotFound
```

### Fluxo de navegação entre as rotas
- `/` — **Home**: listagem de produtos
- `/produto/:id` — **Detalhes**: informações completas do produto e botão de adicionar ao carrinho
- `/carrinho` — **Carrinho**: itens adicionados, quantidades, total e finalização
- `/finalizar` — **Confirmação**: resumo do pedido criado
- `/login` — **Login**: autenticação contra `/usuarios`
- `/cadastro` — **Cadastro**: novo produto (rota protegida)
- `/editar/:id` — **Edição**: editar produto existente (rota protegida)
- `*` — **Página 404**: rota coringa para endereços inexistentes

---

## Uso do Context API

O estado global do carrinho foi criado com `createContext` em `src/context/contexts.js` e o `CarrinhoProvider` em `src/context/CarrinhoContext.jsx` (acessado pelo hook `useCarrinho`).

- **Dados guardados:** lista `items` com os dados do produto e `quantidade`, além dos valores calculados `total` (valor geral) e `totalItens` (quantidade total no cabeçalho).
- **Manipulação:** `addItem` (adiciona ou soma até o limite do estoque), `updateQuantidade` (altera entre `1` e o estoque máximo), `removeItem` (remove do carrinho), `limparCarrinho` (esvazia tudo) e `atualizarProdutoNoCarrinho` (ajusta ou remove o item caso o produto seja editado).
- **Componentes que consomem:** `Header` (quantidade no link do carrinho), `Home` (remove item ao excluir produto), `Produto` (adiciona e verifica limite), `Carrinho` (lista e altera quantidades) e `Editar` (sincroniza alterações de estoque).

Também foram criados `AuthContext` (usuário logado) e `TemaContext` (tema claro/escuro).

---

## Consumo da API

A URL base fica em um único lugar (`src/constants/api.js`, lendo `VITE_API_URL` do `.env` com fallback para `http://localhost:3001`), e todas as requisições `fetch` ficam em `src/services/api.js`.

- **GET** `/produtos` e `/produtos/:id` — lista produtos ou busca um produto específico (retorna `null` se der 404)
- **POST** `/produtos` — cadastra um novo produto enviando JSON no `body`
- **PUT** `/produtos/:id` — atualiza um produto existente
- **DELETE** `/produtos/:id` — exclui um produto
- **PATCH** `/produtos/:id` e **POST** `/pedidos` — reduz o estoque e registra o pedido ao finalizar compra

**Tratamento de erros e loading:** enquanto a requisição está em andamento, o componente `Loading` é exibido; se a API estiver desligada ou falhar, o `catch` captura o erro e mostra o componente `ErrorMessage` com o botão **Tentar novamente** (ou mensagem inline nos formulários sem apagar o que foi digitado).

---

## Funcionalidades Implementadas

- **Regras de estoque:** produtos com estoque `0` exibem o selo **Esgotado** e não podem ser adicionados ao carrinho. Na página de detalhes e no carrinho, a quantidade nunca ultrapassa o estoque (mostrando mensagem de estoque máximo atingido). Ao editar ou excluir um produto, o carrinho é atualizado automaticamente.
- **Validação de formulário:** o componente `ProductForm` (reutilizado no cadastro e na edição) valida:
  - Nome obrigatório com pelo menos 3 caracteres
  - Descrição obrigatória
  - Preço válido maior que zero
  - URL da imagem obrigatória iniciada com `http://` ou `https://`
  - Estoque inteiro maior ou igual a zero
  - Quando há erro, o envio é bloqueado, a mensagem aparece abaixo do campo com `role="alert"` e o foco vai para o primeiro campo inválido usando `useRef`.

---

## Decisões Técnicas e Dificuldades

A principal decisão foi centralizar todo acesso à API em `src/services/api.js` e reutilizar o mesmo componente `ProductForm` para cadastro e edição. Uma dificuldade encontrada foi garantir a comparação correta dos IDs no carrinho entre tipos numéricos e strings vindos da URL (`useParams`), resolvida padronizando com `String(id)`, além de revalidar o carrinho salvo no `localStorage` ao abrir a aplicação para evitar itens excluídos ou com estoque desatualizado.

---

## Declaração de Uso de Ferramentas de IA

Este projeto foi desenvolvido com auxílio do assistente de IA, utilizado para estilização com TailwindCSS, revisão de erros de lint e elaboração da documentação. Todo o código foi revisado e o assistente foi utilizado para fins revisionais e como Ferramenta de desenvolvimento. 

---

## Funcionalidades Opcionais Implementadas

- **Carrinho no `localStorage`:** salva apenas `id` e `quantidade` e revalida contra a API ao carregar.
- **Busca, filtro e ordenação:** busca por nome, filtro por categoria e ordenação por preço na Home.
- **Finalizar compra:** cria pedido via `POST /pedidos`, reduz estoque via `PATCH`, limpa o carrinho e exibe tela de confirmação.
- **Login e rotas protegidas:** login validado em `/usuarios`, nome do usuário e botão sair no cabeçalho, protegendo `/cadastro` e `/editar/:id`.
- **Tema claro e escuro:** alternância com classes `dark:` do Tailwind salva no `localStorage`.

---

## Capturas de Tela

1. **Home com listagem de produtos (incluindo produto esgotado)** — verifica a listagem geral, os botões de ação e o selo **Esgotado** na Cadeira Gamer RGB.

   ![Home com listagem de produtos](./screenshots/Home.png)

2. **Home em tela de celular** — verifica a responsividade do layout em tela de 375px (1 coluna).

   ![Home em tela de celular](./screenshots/Mobile.png)

3. **Detalhes de um produto** — verifica a exibição completa dos dados, estoque disponível e o botão Adicionar ao carrinho.

   ![Detalhes de um produto](./screenshots/ProdDetalhes.png)

4. **Cadastro com formulário preenchido corretamente** — verifica o formulário preenchido com prévia da imagem pronto para envio via POST.

   ![Cadastro com formulário preenchido](./screenshots/CadastroProd.png)

5. **Cadastro com erros de validação exibidos** — verifica as mensagens de erro abaixo dos campos, o bloqueio do envio e o foco no primeiro campo inválido.

   ![Cadastro com erros de validação](./screenshots/ErroCadastroProd.png)

6. **Edição de um produto existente** — verifica o reaproveitamento do formulário preenchido com os dados carregados da API.

   ![Edição de um produto existente](./screenshots/EditarProd.png)

7. **Confirmação de exclusão de um produto** — verifica a caixa de confirmação antes do envio da requisição DELETE.

   ![Confirmação de exclusão de um produto](./screenshots/ExcluirProd.png)

8. **Carrinho com itens adicionados** — verifica quantidades, preço unitário, subtotal, estoque máximo e total geral da compra.

   ![Carrinho com itens adicionados](./screenshots/Carrinho.png)

9. **Carrinho com mensagem de estoque máximo atingido** — verifica o bloqueio do botão `+` e o alerta ao atingir o limite do estoque.

   ![Carrinho com estoque máximo atingido](./screenshots/CarrinhoCheio.png)

10. **Estado de erro da API (JSON Server desligado)** — verifica a mensagem de erro de comunicação e o botão Tentar novamente.

    ![Estado de erro da API](./screenshots/FalhaServer.png)

11. **Página 404** — verifica a rota coringa para endereços inexistentes com link para a Home.

    ![Página 404](./screenshots/Erro404.png)

12. **Login e cabeçalho com usuário logado** — verifica a tela de autenticação (`/login`), sendo que o cabeçalho com `Olá, Admin` e o botão `Sair` aparece após o login (visível nas capturas anteriores).

    ![Tela de Login](./screenshots/Login.png)


Projeto desenvolvido por Ian Gabriel Giannatassio Lima.
disciplina: APLICAÇÕES FRONT END
professor e tutor: Juliano Ramos Matos