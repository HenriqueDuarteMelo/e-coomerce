# 🛍️ Shoply — Mini E-commerce

Loja virtual demonstrativa construída com **React 19**, **TypeScript**, **Tailwind CSS** e **Zustand**. O projeto simula o fluxo completo de compra — da vitrine ao pedido confirmado — e serve como vitrine de boas práticas de front-end.

> ⚠️ Projeto educacional: as compras são simuladas, sem cobrança real.

## ✨ Funcionalidades

- 🏠 **Vitrine com busca, filtros e ordenação** — busca por nome/descrição sincronizada com a URL, filtro por categoria e ordenação por preço/avaliação
- 🔍 **URL compartilhável** — estado de busca e categoria refletidos na query string (`/?q=fone&categoria=Eletrônicos`)
- ❤️ **Lista de favoritos** persistida no `localStorage`
- 🛒 **Carrinho completo** — ajuste de quantidade, remoção e cálculo de frete grátis acima de R$ 300
- 📦 **Checkout com validação** — máscara e validação de CPF/CEP, CPF real com dígito verificador e seleção de pagamento
- ✅ **Confirmação de pedido** com número gerado dinamicamente
- 🔔 **Notificações (toasts)** ao adicionar/remover produtos
- 📱 **Layout responsivo** — da vitrine ao checkout
- 🎨 **Design system próprio** com tema escuro, gradientes e microinterações

## 🧰 Stack

| Camada | Tecnologia |
| --- | --- |
| Framework | [React 19](https://react.dev) |
| Linguagem | [TypeScript](https://www.typescriptlang.org) |
| Estilo | [Tailwind CSS 4](https://tailwindcss.com) |
| Estado global | [Zustand](https://zustand.docs.pmnd.rs) |
| Roteamento | [React Router 7](https://reactrouter.com) |
| Ícones | [Lucide](https://lucide.dev) |
| Build | [Vite](https://vite.dev) |

## 🚀 Como rodar

```bash
# instalar dependências
npm install

# ambiente de desenvolvimento
npm run dev

# build de produção
npm run build

# lint
npm run lint

# visualizar o build localmente
npm run preview
```

## 📁 Estrutura

```
src/
├── components/          # Header, Footer, ProductCard, Toast, ScrollToTop
├── data/products.ts     # catálogo de produtos
├── pages/               # Home, Produto, Carrinho, Checkout, Favoritos, Pedido
├── store/               # Zustand: carrinho, favoritos e toasts (com persistência)
├── types/               # tipos TypeScript
└── utils/               # formatação de moeda (pt-BR)
```

## 🌐 Deploy no GitHub Pages

O projeto usa `HashRouter`, então funciona em qualquer hospedagem estática sem configuração de servidor.

```bash
npm run build
npm i -D gh-pages
```

Adicione ao `package.json`:

```json
{
  "homepage": "https://henriqueduartemelo.github.io/e-coomerce/",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

E publique:

```bash
npm run deploy
```

## 🧑‍💻 Feito com

React • TypeScript • Tailwind CSS • Zustand • Vite — um projeto de portfólio.
