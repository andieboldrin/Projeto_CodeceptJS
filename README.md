# Projeto de Automação Web com CodeceptJS

## Sobre o projeto

Este projeto foi desenvolvido como exercício prático de automação de testes web durante a trilha **QA Starter**, da plataforma **Qazando**.

O objetivo é aplicar conceitos de automação de testes funcionais utilizando JavaScript, CodeceptJS e Playwright, validando diferentes comportamentos da funcionalidade de login de uma aplicação web.

**Aplicação testada:** https://automationpratice.com.br/

## Tecnologias utilizadas

- **JavaScript** — linguagem utilizada para desenvolver os testes.
- **CodeceptJS** — framework de automação de testes.
- **Playwright** — ferramenta utilizada para interação com o navegador.
- **Chromium** — navegador configurado para execução dos testes.
- **Node.js e npm** — ambiente de execução e gerenciamento de dependências.

## Cenários automatizados

Foram desenvolvidos quatro cenários para validar a funcionalidade de login:

| Cenário | Resultado esperado |
|---|---|
| Login com sucesso | Apresentar a tela de usuário logado. |
| Login informando apenas o e-mail | Apresentar a mensagem "Senha inválida." |
| Login sem informar e-mail e senha | Apresentar a mensagem "E-mail inválido." |
| Login informando apenas a senha | Apresentar a mensagem "E-mail inválido." |

## Resultado da execução

Na execução dos testes, os quatro cenários foram concluídos com sucesso.

- Total de testes: 4
- Aprovados: 4
- Reprovados: 0

## Estrutura do projeto

```text
Projeto_CodeceptJS/
│
├── output/
│   ├── Login_com_sucesso.failed.png
│   ├── Tentando_logar_sem_digitar_e-mail_e_senha.failed.png
│   ├── pagina-inicial.png
│   └── result.json
│
├── tests/
│   └── login_test.js
│
├── .gitignore
├── codecept.conf.js
├── jsconfig.json
├── package.json
├── package-lock.json
└── steps_file.js
```

## Como executar o projeto

### Pré-requisitos

- Node.js instalado.
- npm instalado.
- Git instalado.

### 1. Clonar o repositório

```bash
git clone https://github.com/andieboldrin/Projeto_CodeceptJS.git
```

### 2. Acessar a pasta do projeto

```bash
cd Projeto_CodeceptJS
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Instalar o navegador Chromium do Playwright

```bash
npx playwright install chromium
```

### 5. Executar os testes

```bash
npm test
```

## Aprendizados

Com este projeto, pratiquei:

- Estruturação de testes automatizados com CodeceptJS.
- Utilização do Playwright para automação de navegador.
- Escrita e execução de cenários de teste funcionais.
- Validação de mensagens e comportamentos da funcionalidade de login.
- Organização de arquivos de um projeto de automação.
- Utilização do Git e GitHub para versionamento e publicação do projeto.

## Autora

Andie Boldrin
Projeto desenvolvido como parte dos estudos de Qualidade de Software (QA), na trilha QA Starter da QAzando.

**GitHub:** https://github.com/andieboldrin
**Linkedin:** https://www.linkedin.com/in/andieboldrin/