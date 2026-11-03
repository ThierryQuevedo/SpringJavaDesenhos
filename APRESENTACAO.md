# Roteiro Completo para Apresentação Individual ao Professor
**Disciplina:** Programação / Desenvolvimento Web e Backend  
**Tema:** Integração de Frontend com Backend Java Spring Boot utilizando Inteligência Artificial  
**Projeto:** ToonManager (Sistema de Cadastro e Gerenciamento de Desenhos Animados)

---

## 🎯 Visão Geral da Demonstração

Para iniciar a apresentação ao professor:
1. Mostre a aplicação rodando no navegador acessando **`http://localhost:8080/`**.
2. Aponte para o indicador **"API Conectada (8080)"** no topo e o contador de desenhos.
3. Demonstre o **Console de Monitoramento HTTP** na parte inferior da tela: explique que cada clique dispara uma chamada real que é registrada na hora com Método, URL, Status HTTP, Tempo em milissegundos e Payload.
4. Execute ao vivo as operações:
   - **POST**: Cadastre um novo desenho.
   - **GET**: Busque o desenho pelo nome no campo de busca e veja o card detalhado.
   - **PUT**: Clique no botão de editar, altere algum campo e salve pelo modal.
   - **DELETE**: Clique no botão de excluir e confirme.

---

## 📋 Perguntas do Professor e Respostas Detalhadas

---

### 1. Como o frontend realiza uma requisição HTTP ao backend?

**Explicação:**
O frontend utiliza a **Fetch API nativa do JavaScript moderno** em conjunto com a sintaxe assíncrona **`async/await`**.

**Estrutura técnica:**
```javascript
const response = await fetch(url, {
  method: 'POST', // ou GET, PUT, DELETE
  headers: {
    'Content-Type': 'application/json' // Informa que o payload é JSON
  },
  body: JSON.stringify(dados) // Serializa o objeto JS em string JSON
});
```

**Pontos-chave para falar:**
1. **Assincronismo e Promises**: A requisição para a rede não trava a interface gráfica do usuário. O `await` aguarda a resposta do servidor em segundo plano.
2. **Definição da URL**: O frontend monta a URL de destino (ex: `http://localhost:8080/desenho`).
3. **Objeto de Configuração**:
   - `method`: Define qual verbo HTTP será utilizado.
   - `headers`: Define metadados da requisição, como `Content-Type: application/json` para informar que estamos transmitindo dados formatados como JSON.
   - `body`: No caso de POST e PUT, transporta os dados compactados no formato JSON através de `JSON.stringify()`.
4. **Tratamento de Erros**: As chamadas estão protegidas por blocos `try...catch`, tratando tanto erros de rede (backend fora do ar) quanto respostas com códigos HTTP de erro via `response.ok`.

---

### 2. Como são utilizados os verbos HTTP no projeto?

O projeto segue os princípios fundamentais da arquitetura **RESTful**, atribuindo a cada verbo a sua semântica padrão:

| Verbo HTTP | Endpoint | Função no Projeto | Dados Enviados | Código de Retorno |
| :--- | :--- | :--- | :--- | :--- |
| **POST** | `/desenho` | **Criar/Cadastrar** um novo desenho no banco de dados. | JSON no corpo da requisição (*Request Body*) | `200 OK` |
| **GET** | `/desenho?nome=...` | **Consultar** um desenho específico a partir do nome. | Parâmetro na URL (*Query Parameter*) | `200 OK` (objeto) ou `500/404` |
| **GET** | `/desenho/todos` | **Listar** todos os desenhos cadastrados no catálogo. | Nenhum | `200 OK` (array JSON) |
| **PUT** | `/desenho?id=...` | **Atualizar** completamente os dados de um desenho existente pelo ID. | ID na URL (*Query Param*) + novos dados em JSON no *Request Body* | `200 OK` |
| **DELETE** | `/desenho?nome=...` | **Remover/Excluir** o desenho do banco de dados pelo seu nome. | Parâmetro na URL (*Query Parameter*) | `200 OK` |

**Pontos-chave para falar:**
- **Idempotência**: `GET`, `PUT` e `DELETE` são métodos idempotentes (múltiplas chamadas idênticas produzem o mesmo estado final no servidor), enquanto `POST` não é (cada chamada cria um novo recurso).
- **Semântica REST**: Em vez de criar URLs com ações no nome (como `/cadastrarDesenho` ou `/deletarDesenho`), utilizamos o substantivo `/desenho` e variamos os métodos padrão do protocolo HTTP.

---

### 3. Como os dados são enviados do frontend para o backend?

Existem duas formas principais utilizadas na aplicação:

#### A. Envio no Corpo da Requisição (*Request Body* em formato JSON)
Utilizado nos verbos **POST** e **PUT**.
- No formulário, os inputs do usuário são capturados via JavaScript (`document.getElementById`).
- Um objeto JavaScript é estruturado com as propriedades da entidade (`nome`, `ano_lancamento`, `protagonista`, `criador`).
- A função nativa `JSON.stringify(objeto)` converte esse objeto em uma string no padrão JSON.
- É adicionado o cabeçalho `'Content-Type': 'application/json'` para que o Spring Boot saiba como fazer o parse no backend.

```javascript
// Exemplo no POST e PUT:
const payload = {
  nome: "Bob Esponja",
  ano_lancamento: 1999,
  protagonista: "Bob Esponja Calça Quadrada",
  criador: "Stephen Hillenburg"
};

fetch('/desenho', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(payload)
});
```

#### B. Envio através de Parâmetros de URL (*Query Parameters*)
Utilizado no **GET** (busca por nome), no **DELETE** (exclusão por nome) e no **PUT** (identificação do ID).
- Os valores são passados diretamente na string da URL após o caractere `?` (exemplo: `?nome=Tom%20e%20Jerry` ou `?id=52`).
- No frontend, utiliza-se a função nativa `encodeURIComponent()` para escapar caracteres especiais, espaços e acentuações, garantindo que a URL seja válida e segura contra erros de codificação.

---

### 4. Como o backend processa a requisição e retorna uma resposta?

**Fluxo de Execução no Spring Boot (Camadas MVC):**

```
Navegador (Frontend)
       │ (Requisição HTTP: GET / POST / PUT / DELETE)
       ▼
Servidor Tomcat Embutido (Porta 8080)
       │
       ▼
DispatcherServlet (Roteador Front-Controller do Spring)
       │
       ▼
DesenhoController (@RestController, @RequestMapping("/desenho"))
       │ • Converte JSON para objeto Desenho (@RequestBody)
       │ • Extrai parâmetros da URL (@RequestParam)
       ▼
DesenhoService (@Service - Regra de Negócio)
       │ • Validações
       │ • Atualização de campos com o Builder do Lombok
       ▼
DesenhoRepository (Interface Spring Data JPA)
       │ • Métodos saveAndFlush(), findByNome(), deleteByNome(), findAll()
       ▼
Hibernate / PostgreSQL
       │ • Traduz para comandos SQL (INSERT, SELECT, UPDATE, DELETE)
       ▼
Banco de Dados (Tabela 'desenho')
```

**Etapas explicadas detalhadamente:**
1. **Recepção e Roteamento**: O servidor web Tomcat ouve na porta `8080`. O `DispatcherServlet` do Spring analisa a URI (`/desenho`) e o método HTTP (`POST`, `GET`, etc.) e direciona a execução para o método anotado correspondente no `DesenhoController`.
2. **Desserialização / Data Binding**:
   - Para métodos com `@RequestBody Desenho desenho`, a biblioteca Jackson faz automaticamente a conversão do JSON recebido no corpo da requisição para uma instância da classe Java `Desenho`.
   - Para métodos com `@RequestParam String nome` ou `@RequestParam Integer id`, o Spring extrai o parâmetro diretamente da query string da URL.
3. **Camada de Serviço (`DesenhoService`)**: Contém a lógica de negócio. Por exemplo, na atualização (`PUT`), ele busca o registro existente no banco e utiliza o padrão Builder do Lombok (`Desenho.builder()...build()`) para atualizar os campos fornecidos mantendo o ID original.
4. **Camada de Acesso a Dados (`DesenhoRepository`)**: Estende `JpaRepository`. O Spring Data gera em tempo de execução os comandos SQL adequados para o banco PostgreSQL através do Hibernate.
5. **Retorno da Resposta**: O método do controller retorna um `ResponseEntity<T>`, empacotando o status HTTP (ex: `ResponseEntity.ok().build()` para `200 OK`) e, quando aplicável, o objeto de dados serializado em JSON no corpo da resposta HTTP.
6. **Controle de CORS**: A anotação `@CrossOrigin(origins = "*")` no Controller adiciona os cabeçalhos `Access-Control-Allow-Origin: *` na resposta HTTP, permitindo a comunicação segura entre diferentes portas e origens.

---

### 5. Como o frontend recebe e apresenta os dados retornados pelo backend?

**Passo a passo no código JavaScript:**
1. **Leitura da Resposta HTTP**:
   - O objeto retornado por `await fetch(...)` traz o cabeçalho e status da resposta.
   - Verificamos `response.ok` (que é `true` para códigos na faixa 200–299).
2. **Conversão do JSON**:
   - Para requisições que trazem dados (`GET`), chamamos `await response.json()`, que converte o fluxo de bytes JSON recebido em um array ou objeto JavaScript navegável.
3. **Manipulação do DOM**:
   - **Tabela de Desenhos**: A função `renderizarTabela(desenhos)` itera sobre o array recebido com `.map()` e constrói dinamicamente as linhas `<tr>` e células `<td>` da tabela, inserindo no elemento `tbody` via `tabelaBody.innerHTML`.
   - **Card de Busca Individual**: Os dados do desenho localizado são atribuídos diretamente aos nós de texto: `resNome.textContent = data.nome`, `resAno.textContent = data.ano_lancamento`, etc., e a classe `.hidden` é removida para exibir o card com animação suave.
   - **Contador**: Atualiza o número total de itens no badge superior.
4. **Feedback Visual ao Usuário**:
   - **Notificações Toasts**: Mensagens coloridas informam instantaneamente o resultado ("Desenho cadastrado com sucesso!", "Não encontrado", etc.).
   - **Console DevTools Integrado**: A função `logHttp()` insere uma nova linha com o verbo em badge colorido, a URL completa, o tempo de execução e o status HTTP recebido.

---

### 6. Como o prompt elaborado orientou a IA na geração da interface?

**O prompt foi estruturado com base em boas práticas de engenharia de software e de Engenharia de Prompt:**
1. **Definição de Persona e Papel**: Definir que a IA deveria agir como "Engenheiro Frontend Sênior e Especialista em UI/UX" garantiu foco em código limpo, moderno, acessível e sem dependências desnecessárias.
2. **Especificação Completa da Entidade**: Foram fornecidos o nome exato dos atributos em Java (`id`, `nome`, `ano_lancamento`, `protagonista`, `criador`) e seus tipos de dados correspondentes, garantindo compatibilidade estrita entre o formulário e a entidade Java.
3. **Mapeamento Exato dos Endpoints e Verbos**:
   - O prompt especificou claramente cada rota, método HTTP, cabeçalho exigido (`Content-Type: application/json`) e a forma de envio (Body vs Query Param).
   - Isso eliminou ambiguidades, impedindo que a IA tentasse inventar rotas ou utilizar verbos incorretos.
4. **Requisitos Não-Funcionais e Didáticos**:
   - Foi solicitado explicitamente o uso de **HTML5, CSS3 e JavaScript Puro (Vanilla Fetch API)**, pois facilita a explicação linha a linha para o professor durante a avaliação, sem a complexidade de transpiladores ou bibliotecas externas.
   - Foi solicitada a criação de um **Console Visual de Requisições HTTP em Tempo Real**, criando uma ferramenta didática sob medida para comprovar a comunicação client-server na apresentação.
5. **Resiliência e Tratamento de Edge Cases**:
   - O prompt instruiu a IA a lidar com respostas de erro, mensagens amigáveis ao usuário, sanitização contra XSS e compatibilidade de origens com detecção automática de porta.
