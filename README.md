# Atividade 5 - Projeto Pizzaria (React + Vite)

Este projeto é uma aplicação web para gerenciamento de pedidos de uma pizzaria, desenvolvida como parte da disciplina de Front-End. A aplicação utiliza o ecossistema React moderno para oferecer uma experiência de usuário dinâmica e responsiva.

## Descrição
A aplicação simula o fluxo de um cliente em uma pizzaria online, permitindo a visualização de produtos, gerenciamento de um carrinho de compras e preenchimento de formulário de contato. O estado do carrinho é persistido localmente, garantindo que os itens não sejam perdidos ao recarregar a página.

## Tecnologias Utilizadas
- React 19: Biblioteca principal para construção da interface.
- Vite: Ferramenta de build e servidor de desenvolvimento ultrarrápido.
- JavaScript (ES6+): Lógica de programação e manipulação de estado.
- CSS3: Estilização customizada da interface.
- ESLint: Ferramenta de análise estática para garantir a qualidade do código.

## Funcionalidades Principais
- Menu Dinâmico: Listagem de pizzas com descrição, preço e imagem.
- Carrinho de Compras: Adição de itens ao carrinho com feedback visual instantâneo.
- Persistência de Dados: Uso de LocalStorage para manter os itens do carrinho salvos no navegador.
- Resumo do Pedido: Modal que exibe todos os itens selecionados e o valor total para confirmação.
- Sistema de Abas: Alternância entre a visualização do menu e o formulário de contato.
- Formulário de Contato: Validação de campos (nome, e-mail e mensagem) com mensagens de erro em tempo real.

## Pré-requisitos
Para rodar este projeto localmente, você precisará ter instalado:
- Node.js (versão 18.0 ou superior recomendada)
- Gerenciador de pacotes npm (já vem com o Node.js)

## Como Executar o Projeto

1. Clone ou baixe os arquivos deste repositório para sua máquina local.
2. Abra o terminal na raiz do projeto.
3. Instale as dependências necessárias executando:
   ```bash
   npm install
   ```
4. Após a instalação, inicie o servidor de desenvolvimento com o comando:
   ```bash
   npm run dev
   ```
5. O terminal exibirá um endereço local (exemplo: http://localhost:5173). Copie este link e cole no seu navegador.

## Estrutura de Pastas
- src/components: Contém todos os componentes modulares da aplicação (Header, Menu, Modais, etc).
- src/assets: Armazena recursos de mídia como imagens e ícones.
- src/App.jsx: Componente raiz que centraliza o estado global da aplicação.
- src/main.jsx: Ponto de entrada que renderiza a aplicação React no DOM.
- public/: Arquivos estáticos acessíveis diretamente pelo navegador.

## Scripts Disponíveis
- npm run dev: Inicia o ambiente de desenvolvimento.
- npm run build: Gera os arquivos otimizados para produção na pasta dist.
- npm run lint: Verifica erros e padrões de código.
- npm run preview: Inicia um servidor local para visualizar o build de produção.

---
Desenvolvido por Márcio Gabriel Schinor Mazega.
