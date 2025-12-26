# 🛍️ Vue 3 Shopping List

Uma Single Page Application (SPA) de lista de compras desenvolvida para praticar conceitos modernos de **Vue 3**, **TypeScript** e **UX Mobile-First**.

O projeto foca em código limpo, tipagem estrita e uso de APIs nativas do navegador (como Dialog e LocalStorage).

## ✨ Funcionalidades

- **CRUD Completo:** Adicionar, listar, marcar como concluído e remover itens.
- **Detalhamento:** Suporte para Nome, Quantidade e Observações por item.
- **Persistência de Dados:** Uso de `localStorage` para manter a lista salva mesmo após fechar o navegador.
- **Feedback Visual:** Sistema de Toast Notifications para sucesso, erro e avisos.
- **UX Mobile-First:**
  - Layout responsivo e áreas de toque otimizadas.
  - Modal de adição estilo "Bottom Sheet" em mobile e "Dialog" centralizado em desktop.
  - Animações fluidas de entrada e saída (CSS Transitions).
- **Segurança:** Confirmação nativa antes de limpar toda a lista.

## 🛠️ Tecnologias e Conceitos

- **Framework:** [Vue.js 3](https://vuejs.org/) (Composition API + `<script setup>`)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org/) (Interfaces e Tipagem Estrita)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Estilização:** CSS Puro (Scoped CSS, Variáveis, Flexbox, Animações Keyframes).
- **Ícones:** [RemixIcon](https://remixicon.com/)
- **Padrões de Projeto:**
  - **Composables:** Lógica de estado e persistência isolada em `useShopping.ts`.
  - **Native Dialog:** Uso da tag HTML `<dialog>` para modais acessíveis e performáticos.

## 🚀 Como rodar o projeto

Certifique-se de ter o [Node.js](https://nodejs.org/) instalado.

1. **Clone o repositório:**

```bash
git clone [https://github.com/SEU-USUARIO/shopping-list-vue.git](https://github.com/SEU-USUARIO/shopping-list-vue.git)
cd shopping-list

```

2. **Instale as dependências:**

```bash
npm install

```

3. **Rode o servidor de desenvolvimento:**

```bash
npm run dev

```

4. **Acesse no navegador:**
   Geralmente em `http://localhost:5173`

## 🎨 Detalhes de Implementação

### Modal Híbrido (CSS)

O modal de adicionar itens se adapta ao dispositivo:

- **Mobile:** Surge de baixo para cima (Bottom Sheet) para facilitar o uso com uma mão.
- **Desktop:** Aparece centralizado com efeito de _pop-in_.
  Tudo feito com CSS Media Queries e animações nativas, sem bibliotecas de UI pesadas.

### Gerenciamento de Estado

Não foi necessário usar Pinia ou Vuex. O estado é gerenciado através do _Composable Pattern_ (`useShopping`), que encapsula a reatividade (`ref`) e os efeitos colaterais (`watch` para LocalStorage), mantendo o componente `App.vue` limpo.
