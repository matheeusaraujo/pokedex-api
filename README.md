# 🧩 Pokédex API

API REST desenvolvida em Node.js para gerenciamento de uma Pokédex personalizada, permitindo autenticação de usuários, captura de Pokémons via integração com a PokeAPI e montagem de times com até 6 Pokémons por usuário.

Este projeto foi desenvolvido como estudo prático de arquitetura backend, regras de negócio e integração com APIs externas.

---

##  Funcionalidades

- Cadastro e autenticação de usuários (JWT)
- Integração com a **PokeAPI**
- Captura de Pokémons por **ID ou nome**
- Cada Pokémon capturado gera um **UUID próprio**
- Listagem dos Pokémons capturados pelo usuário
- Criação e gerenciamento de times
- Limite máximo de **6 Pokémons por time**
- Adição e remoção de Pokémons do time
- Proteção de rotas com middleware de autenticação

---

## Tecnologias Utilizadas

- Node.js
- Express
- TypeScript
- Prisma ORM
- SQLite
- JWT (JSON Web Token)
- Bcrypt
- Axios
- PokeAPI

---

##  Arquitetura

- **MVC (Model - Controller - Routes)**
- Separação clara de responsabilidades
- Regras de negócio aplicadas no backend
- Integração externa desacoplada da base de dados interna

### Conceito principal
Os Pokémons capturados são armazenados com um **UUID próprio**, evitando dependência direta do ID global da PokeAPI e permitindo controle total sobre times e usuários.

---

## Instale as Depedencias 

Execute via Terminal
```bash
npm install
```
## Configure o Ambiente 

Crie um arquivo `.env` na raiz do projeto:
````bash
DATABASE_URL="file:./dev.db"
JWT_SECRET="sua_chave_secreta"
````
## Execute as migrations
````bash
npx prisma migrate dev
````
---

## Autenticação

A API utiliza autenticação via JWT.
Após o login, envie o token no header das requisições protegidas


| Método | Endpoint | Descrição |  
| :--- | :--- | :--- | 
| **`POST`** | `/auth/register` | → Criar usuário
| **`POST`** | `/auth/login` | → Login e geração de token

## Pokémons

| Método | Endpoint | Descrição |  
| :--- | :--- | :--- | 
| **`POST`** | `/pokemons` | → Capturar Pokémon (via PokeAPI)
| **`GET`** | `/pokemons` | → Listar Pokémons capturados
| **`DELETE`** | `/pokemons/:id` | → Remover Pokémon capturado

## Times

| Método | Endpoint | Descrição |  
| :--- | :--- | :--- | 
| **`POST`** | `/teams/add` | → Adciona os Pokemons capturado ao meu time
| **`GET`** | `/teams/me` | → Mostra os Pokemons do meu time
| **`DELETE`** | `/teams/remove/UUID` | → Remove Pokémon com UUID gerado do seu time



## Inicie o Servidor
A API estará disponivel em  http://localhost:3000
```bash
npm run dev
````


