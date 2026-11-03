# Prompt Utilizado para Geração do Frontend com Inteligência Artificial

Abaixo está o prompt completo e estruturado utilizado para orientar a IA na concepção e geração do código da interface frontend integrada ao backend Java Spring Boot.

---

```text
Atue como um Engenheiro Frontend Sênior e Especialista em UI/UX.

Preciso que você desenvolva a interface frontend completa para uma aplicação web que gerencia o catálogo de Desenhos Animados. A interface consumirá uma API RESTful já desenvolvida em Java (Spring Boot) conectada a um banco de dados PostgreSQL.

### 1. CONTEXTO E MODELAGEM DE DADOS
A entidade principal no backend é `Desenho`, com os seguintes campos:
- `id` (Integer): Identificador único gerado automaticamente pelo banco de dados.
- `nome` (String, obrigatório e único): Nome do desenho animado (ex: "Tom e Jerry", "Bob Esponja").
- `ano_lancamento` (Integer): Ano de lançamento (ex: 1999).
- `protagonista` (String): Nome do personagem principal (ex: "Bob Esponja Calça Quadrada").
- `criador` (String): Criador ou estúdio (ex: "Stephen Hillenburg").

### 2. ESPECIFICAÇÃO DOS ENDPOINTS E VERBOS HTTP DA API JAVA
A interface deve integrar e consumir com precisão os seguintes endpoints:

1. [POST] /desenho
   - Finalidade: Cadastrar um novo desenho.
   - Headers: `Content-Type: application/json`
   - Request Body (JSON): { "nome": string, "ano_lancamento": number, "protagonista": string, "criador": string }
   - Resposta: HTTP 200 OK (Void).

2. [GET] /desenho?nome={nome}
   - Finalidade: Buscar um desenho específico através do nome (passado como parâmetro de consulta / Query Param).
   - Resposta: HTTP 200 OK com o JSON do desenho encontrado:
     { "id": number, "nome": string, "ano_lancamento": number, "protagonista": string, "criador": string }
     Caso não encontre, o backend retorna erro HTTP 500/404.

3. [GET] /desenho/todos
   - Finalidade: Listar todos os desenhos cadastrados no banco de dados.
   - Resposta: HTTP 200 OK com array JSON contendo os desenhos.

4. [PUT] /desenho?id={id}
   - Finalidade: Atualizar os dados de um desenho existente pelo seu ID.
   - Query Param: `id` (Integer)
   - Headers: `Content-Type: application/json`
   - Request Body (JSON): { "nome": string, "ano_lancamento": number, "protagonista": string, "criador": string }
   - Resposta: HTTP 200 OK (Void).

5. [DELETE] /desenho?nome={nome}
   - Finalidade: Excluir um desenho existente pelo seu nome (Query Param).
   - Resposta: HTTP 200 OK (Void).

### 3. REQUISITOS TÉCNICOS DO FRONTEND
- Tecnologia: HTML5 semântico, CSS3 moderno e JavaScript Puro (Vanilla ES6+ com a Fetch API nativa). Sem dependências pesadas ou frameworks como React/Angular, para garantir código limpo, didático e de fácil explicação técnica em apresentações.
- Integração e Comunicação:
  * Utilizar funções assíncronas com `async/await` e blocos `try...catch` para tratamento de erros.
  * Formatar os dados de requisição com `JSON.stringify()`.
  * Configurar os cabeçalhos apropriados (`Content-Type: application/json`).
  * Codificar parâmetros de URL com `encodeURIComponent()`.
  * Detectar a URL base de forma dinâmica: compatível tanto se servido pelos arquivos estáticos do Spring Boot (`http://localhost:8080/`) quanto se aberto via Live Server (`http://localhost:5500` ou arquivo local).

### 4. REQUISITOS VISUAIS E COMPONENTES DA INTERFACE
- Layout Dashboard Moderno com Dark Mode elegante (paleta com fundo escuro, tipografia nítida e detalhes em cores dos verbos HTTP).
- Badges visuais destacados para cada método HTTP (POST = Verde, GET = Azul, PUT = Amarelo/Laranja, DELETE = Vermelho).
- Componentes:
  1. Barra Superior (Header): Exibição do status da conexão com a API (Online/Offline) e contador dinâmico do total de desenhos cadastrados.
  2. Formulário de Cadastro (POST): Campos validados com botão estilizado.
  3. Consulta por Nome (GET): Campo de busca que exibe um card com os dados do desenho encontrado, além de botões para ação rápida de Edição e Exclusão.
  4. Exclusão por Nome (DELETE): Campo direto para deletar com caixa de diálogo de confirmação.
  5. Catálogo Completo (Tabela/Grid): Tabela com todos os desenhos, botões de ação na linha (Editar via PUT e Deletar via DELETE) e botão de atualizar dados.
  6. Modal de Edição (PUT): Modal popup intuitivo com os dados pré-preenchidos para edição rápida sem recarregar a página.
  7. Console de Monitoramento HTTP em Tempo Real (Live DevTools): Um terminal visual interativo no rodapé que registra todas as requisições disparadas pelo frontend (Horário, Verbo HTTP, URL chamada, Status Code retornado, tempo de resposta em ms e payload). Essencial para demonstração ao professor.
  8. Notificações Toasts: Alertas flutuantes no canto da tela informando sucesso ou erro das operações.

Gere o código completo, limpo, modular e comentado dos arquivos `index.html`, `style.css` e `app.js`.
```
