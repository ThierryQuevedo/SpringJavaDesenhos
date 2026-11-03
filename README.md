# 🎬 ToonManager - Gerenciador de Desenhos Animados
**Avaliação do 4º Bimestre: Integração de Frontend com Backend utilizando Inteligência Artificial**

Este repositório contém a aplicação web completa e integrada para gerenciamento de catálogo de desenhos animados, composta por um backend desenvolvido em **Java com Spring Boot** conectado a um banco de dados relacional **PostgreSQL**, e uma interface **frontend moderna** desenvolvida com auxílio de **Inteligência Artificial (IA)** para consumo de todos os endpoints RESTful.

---

## 🔗 Link do Repositório no GitHub
👉 [https://github.com/ThierryQuevedo/SpringJavaDesenhos.git](https://github.com/ThierryQuevedo/SpringJavaDesenhos.git)

---

## 🛠️ Tecnologias Utilizadas

### Backend
- **Java 25**
- **Spring Boot 3**
  - Spring Web (construção de APIs RESTful)
  - Spring Data JPA (persistência e mapeamento objeto-relacional)
  - Lombok (produtividade com anotações de getters, setters e builder)
- **PostgreSQL 18** (banco de dados relacional)
- **Hibernate** (ORM)
- **Maven** (gerenciador de dependências e build)

### Frontend
- **HTML5 Semântico**
- **CSS3 Moderno** (design responsivo em Dark Mode, animações e layout em Grid e Flexbox)
- **JavaScript Puro (ES6+)**
  - **Fetch API nativa** com funções assíncronas (`async/await`)
  - Console de monitoramento de tráfego HTTP em tempo real (Live DevTools)
  - Modais dinâmicos, notificações flutuantes (Toasts) e manipulação do DOM

---

## 📌 Especificação dos Endpoints RESTful

| Verbo HTTP | Rota / Endpoint | Parâmetros | Corpo da Requisição (Body JSON) | Descrição | Status de Retorno |
| :---: | :--- | :--- | :--- | :--- | :---: |
| `POST` | `/desenho` | N/A | Objeto `Desenho` (JSON) | Cadastra um novo desenho | `200 OK` |
| `GET` | `/desenho` | `?nome={nome}` | N/A | Consulta um desenho pelo nome | `200 OK` (JSON) / `500` |
| `GET` | `/desenho/todos` | N/A | N/A | Lista todos os desenhos cadastrados | `200 OK` (Array) |
| `PUT` | `/desenho` | `?id={id}` | Objeto `Desenho` (JSON) | Atualiza os dados de um desenho por ID | `200 OK` |
| `DELETE` | `/desenho` | `?nome={nome}` | N/A | Exclui um desenho existente pelo nome | `200 OK` |

### Estrutura do Objeto `Desenho` (JSON)
```json
{
  "id": 1,
  "nome": "Bob Esponja",
  "ano_lancamento": 1999,
  "protagonista": "Bob Esponja Calça Quadrada",
  "criador": "Stephen Hillenburg"
}
```

---

## 🚀 Como Executar o Projeto

### 1. Pré-requisitos
- **Java JDK 21+** (recomendado Java 25)
- **PostgreSQL** instalado e em execução na porta `5432` com uma base chamada `cadastro_desenho` (usuário `postgres` e senha `postgres`, conforme `src/main/resources/application.properties`).

### 2. Inicializando o Backend
No terminal, dentro da pasta do projeto `cadastro-desenho`:
```bash
./mvnw spring-boot:run
```
O servidor Tomcat será iniciado na porta **8080**.

### 3. Acessando a Interface Frontend
Após iniciar o backend, basta abrir o seu navegador preferido e acessar:
```
http://localhost:8080/
```
> **Nota:** Os arquivos estáticos do frontend estão configurados em `src/main/resources/static/` para serem servidos nativamente pelo Spring Boot. Caso deseje executar o frontend de forma independente (ex: Live Server na porta 5500), a pasta `frontend/` também está disponível na raiz e o backend já conta com suporte a **CORS** habilitado via `@CrossOrigin(origins = "*")`.

---

## 🤖 Prompt Completo Utilizado para Gerar o Frontend com IA

O documento completo com a estratégia de prompt está registrado em [`PROMPT.md`](file:///Users/mac407/IdeaProjects/cadastro-desenho/PROMPT.md). Abaixo está o texto exato utilizado:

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
- Layout Dashboard Moderno com Dark Mode elegante.
- Badges visuais destacados para cada método HTTP (POST = Verde, GET = Azul, PUT = Amarelo/Laranja, DELETE = Vermelho).
- Componentes:
  1. Barra Superior (Header): Exibição do status da conexão com a API e contador dinâmico de desenhos.
  2. Formulário de Cadastro (POST): Campos validados com botão estilizado.
  3. Consulta por Nome (GET): Campo de busca que exibe um card com os dados do desenho encontrado, além de botões para ação rápida de Edição e Exclusão.
  4. Exclusão por Nome (DELETE): Campo direto para deletar com caixa de diálogo de confirmação.
  5. Catálogo Completo (Tabela): Tabela com todos os desenhos, botões de ação na linha (Editar via PUT e Deletar via DELETE) e botão de atualizar dados.
  6. Modal de Edição (PUT): Modal popup intuitivo com os dados pré-preenchidos para edição rápida sem recarregar a página.
  7. Console de Monitoramento HTTP em Tempo Real (Live DevTools): Um terminal visual interativo no rodapé que registra todas as requisições disparadas pelo frontend (Horário, Verbo HTTP, URL chamada, Status Code retornado, tempo de resposta em ms e payload).
  8. Notificações Toasts: Alertas flutuantes no canto da tela informando sucesso ou erro das operações.

Gere o código completo, limpo, modular e comentado dos arquivos `index.html`, `style.css` e `app.js`.
```

---

## 🎓 Roteiro para Apresentação Individual ao Professor
Para orientar as explicações técnicas durante a avaliação, consulte o documento [`APRESENTACAO.md`](file:///Users/mac407/IdeaProjects/cadastro-desenho/APRESENTACAO.md), contendo as respostas detalhadas para as 6 questões fundamentais:
1. Como o frontend realiza uma requisição HTTP ao backend (`fetch`, `headers`, `body`).
2. Como são utilizados os verbos HTTP (`POST`, `GET`, `PUT`, `DELETE`).
3. Como os dados são enviados do frontend para o backend (Request Body JSON vs Query Params).
4. Como o backend Spring Boot processa a requisição e retorna a resposta (camadas Controller, Service, Repository, JPA e PostgreSQL).
5. Como o frontend recebe e apresenta os dados retornados pelo backend (Promises, parsing JSON e manipulação do DOM).
6. Como o prompt elaborado orientou a IA na geração da interface.

---

## 📂 Estrutura do Projeto

```
cadastro-desenho/
├── pom.xml                                   # Configuração e dependências do Maven
├── PROMPT.md                                 # Prompt completo utilizado para geração com IA
├── APRESENTACAO.md                           # Roteiro de estudo e apresentação ao professor
├── README.md                                 # Documentação oficial do projeto
├── frontend/                                 # Código-fonte desacoplado do frontend
│   ├── index.html                            # Estrutura HTML da página
│   ├── style.css                             # Estilização CSS3 moderna (Dark Mode)
│   └── app.js                                # Lógica em JS ES6 com Fetch API e HTTP Console
└── src/
    ├── main/
    │   ├── java/com/desenho/cadastro_desenho/
    │   │   ├── CadastroDesenhoApplication.java
    │   │   ├── business/
    │   │   │   └── DesenhoService.java       # Camada de regras de negócio
    │   │   ├── controller/
    │   │   │   └── DesenhoController.java    # Endpoints REST e anotação @CrossOrigin
    │   │   └── infrastrucure/
    │   │       ├── entitys/
    │   │       │   └── Desenho.java          # Entidade JPA mapeada para o PostgreSQL
    │   │       └── repository/
    │   │           └── DesenhoRepository.java# Interface Spring Data JPA
    │   └── resources/
    │       ├── application.properties        # Configurações do PostgreSQL e JPA
    │       └── static/                       # Cópia estática servida em http://localhost:8080/
    │           ├── index.html
    │           ├── style.css
    │           └── app.js
    └── test/
```
