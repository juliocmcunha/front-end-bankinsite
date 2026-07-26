# DevBank 💰

O **DevBank** é uma aplicação web em React que simula as funcionalidades de um banco digital e de uma plataforma de investimentos[cite: 6]. Ele permite o gerenciamento de saldo, controle de economias e a simulação de compra e venda de ativos no mercado financeiro.

---

## 🚀 Funcionalidades Principais

* **Extrato Geral:** Exibe o saldo total em dinheiro disponível na conta corrente do usuário[cite: 6].
* **Cofrinho Inteligente:** Permite ao usuário guardar e retirar dinheiro do saldo principal, mantendo um controle separado para economias ("Meu Cofrinho")[cite: 6, 9].
* **Painel de Investimentos:** Um simulador de Home Broker que permite investir em diversas classes de ativos:
  * **Ações:** Empresas como TechNova, Petrolina, Banco Verde, etc[cite: 7].
  * **FIIs (Fundos Imobiliários):** Fundos como Shopping FII e Tijolo Real[cite: 7].
  * **Criptomoedas:** Ativos digitais como Bitcoin, Ethereum e Solana[cite: 7].
  * O sistema valida automaticamente o saldo em conta durante as compras e a quantidade em carteira (portfólio) durante as vendas[cite: 6].
* **Log de Atividades (Histórico):** Registra e exibe todas as movimentações financeiras[cite: 10]. Mostra o tipo de operação, data/hora, detalhes do ativo e identifica visualmente se a transação foi uma entrada (positiva) ou saída (negativa) de caixa[cite: 6, 10].

---

## 🛠️ Tecnologias e Arquitetura

O projeto foi desenvolvido com foco em componentização e gerenciamento de estado:

* **React (Hooks):** Utilização intensiva do hook `useState` no componente raiz (`App.jsx`) para gerenciar a aba ativa, saldo geral, saldo do cofrinho, portfólio de ativos e o histórico de transações[cite: 6].
* **CSS Modules:** A estilização de componentes específicos (como `Investimentos`, `Cofrinho` e `Historico`) é isolada utilizando CSS Modules (ex: `Cofrinho.module.css`), evitando conflitos de classes no projeto[cite: 8, 9, 10].
* **Dados Simulados (Mock):** Os ativos disponíveis no mercado e seus respectivos preços são carregados a partir de um arquivo de dados local (`data/ativos.js`)[cite: 6, 7].

---

## 📁 Estrutura do Projeto

A organização de diretórios e arquivos foi desenhada da seguinte maneira:

* `main.jsx` / `index.jsx`: Ponto de entrada da aplicação, renderizando o React em *StrictMode*[cite: 5].
* `App.jsx`: Componente central que atua como gerenciador de rotas simuladas (abas) e centralizador das lógicas de negócio e estado[cite: 6].
* `data/ativos.js`: Objeto contendo os arrays estáticos das opções de mercado financeiro[cite: 7].
* `components/Cofrinho.jsx`: Componente responsável por ler e atualizar os dados da reserva financeira[cite: 9].
* `components/Investimentos.jsx`: Interface de visualização de mercado e formulário de compra/venda de ativos[cite: 8].
* `components/Historico.jsx`: Componente de leitura e renderização da lista de transações geradas pelo usuário[cite: 10].

---

## ⚙️ Como Executar o Projeto

1. Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.
2. Faça o clone do repositório.
3. Abra o terminal na pasta raiz do projeto e instale as dependências com o comando:
   ```bash
   npm install