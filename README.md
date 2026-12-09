# O que é o projeto

Este projeto se trata de uma página de registro de contatos, sendo que cada campo é validado com suas respectivas regras. Além disso, o projeto mostra a ligação entre front, back e banco.

# Como instalar e rodar

Para a instalação primeiro é necessário clonar o projeto com `git clone https://github.com/henriqPaulo/ProjetoDS.git`, com o projeto aberto no VS Code abra o terminal (Ctrl + J) e digite `npm run start` para rodar o servidor. Vá para o navegador e abra localhost:3333.

# Como rodar os testes

Para rodar os testes basta abrir o terminal (Ctrl + J) e rodar o comando `node --test`

# Descrição das duas rotas (método, URL, corpo, respostas e status)

## Cadastrar contato

Esta rota utiliza do método `POST` para criar um novo registro de contato na URL /api/contatos.

### Respostas e status

201 - Cadastro realizado com sucesso

400 - Dados do cadastro inválidos

409 - E-mail já cadastrado

500 - Erro interno do servidor

## Listar contatos

Esta rota utiliza o método `GET` para listar os contatos cadastrados com sucesso. Primeiramente os dados são validados antes de serem listados. Aqui o http recebe status 200 como resposta.

# Tabela de regras de validação

|Campo|Regra de validação|
|-|-|
|Telefone|Precisa conter 10 ~ 11 dígitos|
|Nome|Precisa conter mais de 2 caracteres|
|E-mail|Padrão regex com @ e .|
|Data de nascimento|Não pode ser inferior a 1900 nem maior que o ano atual|
|CPF|Padrão de 11 dígitos com ou sem . e -|
|Cidade|Precisa ter menos que 120 caracteres|

# O que você aprendeu e o que foi mais difícil

## O que aprendi

Aprendi a utilizar o git e o github para fazer o controle de versões do projeto, a como subir um servidor web, como fazer a conexão entre front-end, back-end e banco de dados.
Além de fazer a validação correta dos dados, impedindo que dados fora de formatação sejam inseridos no banco ou comandos sql (sql injection). E também como fazer o botão de submit enviar os dados
digitados para a validação e posteriormente rota de inserção de dados.

## O que foi mais difícil

Durante o projeto o que foi mais difícil foi entender o funcionamento dos comandos do Git, o que dificultou o controle de versões.
