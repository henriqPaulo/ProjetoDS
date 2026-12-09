# O que é o projeto

Este projeto se trata de uma página de registro de contatos, sendo que cada campo é 

# Como instalar e rodar

Para a instalação primeiro é necessário clonar o projeto com `git clone https://github.com/henriqPaulo/ProjetoDS.git`, com o projeto aberto no VS Code abra o terminal (Ctrl + J) e digite `npm run start` para rodar o servidor.
O servidor está aberto em localhost:3333.

# Como rodar os testes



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

||
|-|
||

# O que você aprendeu e o que foi mais difícil

## O que aprendi



## O que foi mais difícil

Durante o projeto o que foi mais difícil foi entender o funcionamento dos comandos do Git, o que dificultou o controle de versões.
