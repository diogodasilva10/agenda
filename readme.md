# Agenda de Contatos

Aplicação Node.js + Express + MongoDB para gerenciar contatos com autenticação.

## Funcionalidades

- Registro e login de usuário
- Sessão de usuário (login obrigatório para acessar contatos)
- CRUD de contatos (criar, editar, excluir, listar)
- Validação de dados no model
- Proteção CSRF em formulários
- Mensagens flash de erro e sucesso

## Estrutura principal

- `server.js`: configura servidor, middlewares, sessão, CSRF e monta rotas
- `routes.js`: define rotas públicas e protegidas
- `src/controllers/`: lógica dos endpoints
- `src/models/`: modelos de dados e validação (Login, Contato, Home)
- `src/middlewares/middleware.js`: middlewares globais, CSRF e autenticação
- `src/views/`: views EJS para interface
- `public/`: arquivos estáticos gerados (CSS, JS)

## Requisitos

- Node.js (>= 16)
- MongoDB local ou remoto

## Configuração

1. Copie `.env.example` para `.env` (se não houver, crie um arquivo `.env` na raiz)
2. Defina a variável:
   - `CONNECTIONSTRING=mongodb://localhost:27017/nomeDoBanco`
3. Instale dependências:
   ```bash
   npm install
   ```

## Como rodar

```bash
npm start
```

Acesse `http://localhost:3000`.

## Rotas principais

- `/` - lista contatos
- `/login/index` - tela de login/registro
- `/login/register` - POST para registrar
- `/login/login` - POST para autenticar
- `/login/logout` - deslogar
- `/contato/index` - página de criação/lista de contatos (proteção login)
- `/contato/register` - POST para criar contato
- `/contato/index/:id` - editar contato
- `/contato/edit/:id` - POST para salvar edição
- `/contato/delete/:id` - excluir contato

## Observações

- A aplicação usa `express-session` + `connect-mongo` para manter sessão no MongoDB.
- Para proteger o CSRF, cada formulário precisa incluir `<input type="hidden" name="_csrf" value="<%= csrfToken %>">`.
- Se quiser usar em produção, adicione variáveis de ambiente seguras, HTTPS e `helmet`.
