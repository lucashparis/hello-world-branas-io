# Hello World — Finanças Pessoais

Fork de estudo do curso Hello World da Branas.io: um controle de finanças pessoais construído passo a passo, do primeiro `console.log` até uma aplicação com API e banco de dados.

O conteúdo original é de [Rodrigo Branas](https://github.com/rodrigobranas), no repositório [rodrigobranas/hello-world](https://github.com/rodrigobranas/hello-world). Para mais informações sobre o curso, acesse https://app.branas.io/hello-world.

## O que este fork muda

Somente a pasta `12`, a versão final:

- dependências atualizadas, sem vulnerabilidades conhecidas no `npm audit` em dezembro de 2026;
- lançamentos inválidos retornam erro 422 em vez de derrubar o servidor;
- um lançamento recém-adicionado pode ser apagado sem recarregar a página;
- idioma, título, região principal e rótulos dos campos para leitores de tela.

As pastas `0` a `11` continuam como nas aulas. As dependências das pastas `9` a `11` têm vulnerabilidades conhecidas: use-as apenas localmente.

## Funcionalidades

- Cadastro e exclusão de receitas e despesas por mês.
- Saldo acumulado de um mês para o outro.
- Juros de 10% sobre saldo negativo e rendimento de 0,5% sobre saldo positivo.
- Gráfico de colunas com o saldo de cada mês.

## Stack

JavaScript sem framework no navegador, Node.js, Express 4, pg-promise 12 e PostgreSQL.

## Como funciona

O navegador carrega os scripts de `12/client`. As classes de domínio (`Lancamento`, `Mes` e `Ano`) calculam os totais, os componentes montam a tela e `LancamentoService` conversa com a API.

No servidor, `main.js` monta as peças: `HttpServer` (Express), `LancamentoController` (rotas), `LancamentoData` (consultas) e `Connection` (PostgreSQL). O mesmo servidor entrega a interface e a API na porta 3000.

## Pastas

| Pasta | Etapa |
|---|---|
| `0` | Hello World |
| `1` | Variáveis e condicionais |
| `2` | Funções |
| `3` | Listas, objetos e laços |
| `4` | Classe de lançamento |
| `5` | Arquivos separados, classe de mês e verificações |
| `6` | Classe de ano |
| `7` | Interface no navegador |
| `8` | Componentes |
| `9` | API com Express e dados em memória |
| `10` | Persistência em PostgreSQL |
| `11` | Servidor separado em classes |
| `12` | Cliente HTTP e serviço no navegador |

## Rodando localmente

Requer Node.js 16 ou superior (testado no 24) e Docker. A partir da pasta `12`:

```bash
docker run -d --name financas-db -e POSTGRES_PASSWORD=123456 -e POSTGRES_DB=app -p 127.0.0.1:5432:5432 postgres:16-alpine
docker cp create.sql financas-db:/tmp/create.sql
docker exec financas-db psql -U postgres -d app -f /tmp/create.sql
npm ci
node main.js
```

Aguarde alguns segundos o banco subir antes de rodar o `create.sql`. Depois abra http://localhost:3000.

Não há variáveis de ambiente: a conexão está em `12/server/Connection.js`, com uma senha de exemplo válida apenas para o banco local.

## Verificações

Não há testes automatizados. Para auditar as dependências:

```bash
npm audit
```

## Licença

O repositório original não declara licença, e este fork não adiciona uma. Os direitos sobre o material do curso são do autor.
