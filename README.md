# ToonManager | API REST + interface web

Aplicação acadêmica de gerenciamento de um catálogo de desenhos animados, desenvolvida para integrar um back-end Java com uma interface web que consome seus endpoints REST. A interface foi desenvolvida com auxílio de IA como parte da atividade.

![Java](https://img.shields.io/badge/Java-25-ED8B00?style=flat-square&logo=openjdk&logoColor=white) ![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.2.0--M2-6DB33F?style=flat-square&logo=springboot&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

## Funcionalidades

- Cadastro e consulta de desenhos animados.
- Listagem, edição e exclusão de registros.
- Integração entre interface web e API através da Fetch API.
- Persistência relacional com Spring Data JPA e PostgreSQL.

## API

| Método | Rota | Finalidade |
| --- | --- | --- |
| POST | `/desenho` | Cadastrar um desenho (JSON) |
| GET | `/desenho?nome=...` | Buscar por nome |
| GET | `/desenho/todos` | Listar desenhos |
| PUT | `/desenho?id=...` | Atualizar por ID (JSON) |
| DELETE | `/desenho?nome=...` | Excluir por nome |

Exemplo de corpo JSON:

```json
{
  "nome": "Desenho de exemplo",
  "ano_lancamento": 2020,
  "protagonista": "Personagem de exemplo",
  "criador": "Estúdio de exemplo"
}
```

## Como executar localmente

O `pom.xml` define Java 25 e Spring Boot 4.2.0-M2 (versão milestone). É necessário ter um JDK compatível, acesso ao Maven por meio do wrapper e um PostgreSQL local de testes.

```bash
git clone https://github.com/ThierryQuevedo/SpringJavaDesenhos.git
cd SpringJavaDesenhos
```

Crie um banco PostgreSQL local separado e configure a URL, usuário e senha correspondentes em `src/main/resources/application.properties` na sua cópia local. Não faça commit de credenciais reais. Em seguida, no Linux ou macOS:

```bash
./mvnw spring-boot:run
```

No Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

Com o servidor iniciado, abra http://localhost:8080/. A interface estática é servida pelo próprio Spring Boot.

## Organização

| Caminho | Responsabilidade |
| --- | --- |
| `src/main/java/` | Controller REST, serviço, entidades e repositório JPA |
| `src/main/resources/static/` | Interface HTML, CSS e JavaScript servida pelo backend |
| `frontend/` | Cópia independente da interface |
| `src/test/` | Estrutura para testes do projeto |

## Contexto acadêmico e desenvolvimento assistido por IA

O projeto foi desenvolvido como atividade de integração entre front-end e back-end. A documentação original da atividade está disponível em [PROMPT.md](PROMPT.md) e [APRESENTACAO.md](APRESENTACAO.md). O uso de IA na interface faz parte do objetivo da atividade e está registrado nesses documentos.

## Próximas melhorias

- Isolar as configurações de banco do código versionado.
- Melhorar a validação e o tratamento de exceções da API.
- Restringir CORS conforme o ambiente de execução.
- Expandir testes automatizados dos endpoints.

Projeto destinado à aprendizagem e execução local, não a uso em produção.
