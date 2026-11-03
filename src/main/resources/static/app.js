// URL base da API Spring Boot
// Se a página estiver rodando na mesma porta 8080 (Spring), usa caminho relativo, senão usa localhost:8080
const API_URL = window.location.port === '8080' ? '/desenho' : 'http://localhost:8080/desenho';

// Elementos do DOM
const formDesenho = document.getElementById('form-desenho');
const formTitulo = document.getElementById('form-titulo');
const inputId = document.getElementById('desenho-id');
const inputNome = document.getElementById('nome');
const inputCriador = document.getElementById('criador');
const inputAno = document.getElementById('ano_lancamento');
const inputProtagonista = document.getElementById('protagonista');
const btnSalvar = document.getElementById('btn-salvar');
const btnCancelar = document.getElementById('btn-cancelar');

const formBusca = document.getElementById('form-busca');
const inputBuscaNome = document.getElementById('busca-nome');
const btnListarTodos = document.getElementById('btn-listar-todos');
const tabelaDesenhos = document.getElementById('tabela-desenhos');
const statusLista = document.getElementById('status-lista');
const alerta = document.getElementById('alerta');

let timeoutAlerta = null;

// ============================================================================
// Funções de Feedback / Alerta
// ============================================================================
function mostrarMensagem(texto, tipo = 'sucesso') {
  clearTimeout(timeoutAlerta);
  alerta.textContent = texto;
  alerta.className = `alerta ${tipo}`;

  timeoutAlerta = setTimeout(() => {
    alerta.className = 'alerta hidden';
  }, 3500);
}

// ============================================================================
// Validação de Campos
// ============================================================================
function validarCampos(dados) {
  if (!dados.nome || dados.nome.trim().length < 2) {
    mostrarMensagem('O nome do desenho deve ter pelo menos 2 caracteres.', 'erro');
    inputNome.focus();
    return false;
  }

  if (!dados.criador || dados.criador.trim().length < 2) {
    mostrarMensagem('Informe o criador do desenho.', 'erro');
    inputCriador.focus();
    return false;
  }

  const ano = parseInt(dados.ano_lancamento, 10);
  const anoAtual = new Date().getFullYear();
  if (isNaN(ano) || ano < 1900 || ano > anoAtual + 5) {
    mostrarMensagem(`O ano de lançamento deve estar entre 1900 e ${anoAtual + 5}.`, 'erro');
    inputAno.focus();
    return false;
  }

  if (!dados.protagonista || dados.protagonista.trim().length < 2) {
    mostrarMensagem('Informe o protagonista do desenho.', 'erro');
    inputProtagonista.focus();
    return false;
  }

  return true;
}

// ============================================================================
// Chamadas à API (Rotas)
// ============================================================================

// GET /desenho/todos - Lista todos os desenhos
async function carregarDesenhos() {
  try {
    const resposta = await fetch(`${API_URL}/todos`);
    if (!resposta.ok) throw new Error('Não foi possível obter a lista de desenhos.');
    
    const desenhos = await resposta.json();
    renderizarTabela(desenhos);
  } catch (erro) {
    renderizarTabela([]);
    mostrarMensagem(erro.message || 'Erro ao conectar à API.', 'erro');
  }
}

// GET /desenho?nome={nome} - Busca um desenho pelo nome
async function buscarDesenhoPorNome(nome) {
  try {
    const url = `${API_URL}?nome=${encodeURIComponent(nome.trim())}`;
    const resposta = await fetch(url);

    if (!resposta.ok) {
      throw new Error(`Desenho "${nome}" não encontrado.`);
    }

    const desenho = await resposta.json();
    renderizarTabela([desenho]);
    mostrarMensagem(`Desenho "${desenho.nome}" encontrado com sucesso!`, 'sucesso');
  } catch (erro) {
    renderizarTabela([]);
    mostrarMensagem(erro.message, 'erro');
  }
}

// POST /desenho ou PUT /desenho?id={id} - Cadastra ou Atualiza
async function salvarDesenho(evento) {
  evento.preventDefault();

  const dados = {
    nome: inputNome.value.trim(),
    criador: inputCriador.value.trim(),
    ano_lancamento: parseInt(inputAno.value, 10),
    protagonista: inputProtagonista.value.trim()
  };

  if (!validarCampos(dados)) return;

  const idEdicao = inputId.value;
  const isEdicao = Boolean(idEdicao);

  try {
    let url = API_URL;
    let metodo = 'POST';

    // Rota PUT /desenho?id={id}
    if (isEdicao) {
      url = `${API_URL}?id=${encodeURIComponent(idEdicao)}`;
      metodo = 'PUT';
    }

    const resposta = await fetch(url, {
      method: metodo,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(dados)
    });

    if (!resposta.ok) {
      throw new Error(isEdicao ? 'Falha ao atualizar o desenho.' : 'Falha ao cadastrar o desenho.');
    }

    mostrarMensagem(isEdicao ? 'Desenho atualizado com sucesso!' : 'Desenho cadastrado com sucesso!', 'sucesso');
    limparFormulario();
    carregarDesenhos();
  } catch (erro) {
    mostrarMensagem(erro.message || 'Erro ao se comunicar com o servidor.', 'erro');
  }
}

// DELETE /desenho?nome={nome} - Exclui o desenho pelo nome
async function excluirDesenho(nome) {
  const confirmou = confirm(`Deseja realmente excluir o desenho "${nome}"?`);
  if (!confirmou) return;

  try {
    const url = `${API_URL}?nome=${encodeURIComponent(nome)}`;
    const resposta = await fetch(url, {
      method: 'DELETE'
    });

    if (!resposta.ok) {
      throw new Error('Falha ao excluir o desenho.');
    }

    mostrarMensagem(`Desenho "${nome}" excluído com sucesso!`, 'sucesso');

    // Se estávamos editando o mesmo desenho, cancelamos a edição
    if (inputNome.value === nome && inputId.value) {
      limparFormulario();
    }

    carregarDesenhos();
  } catch (erro) {
    mostrarMensagem(erro.message || 'Erro ao excluir.', 'erro');
  }
}

// ============================================================================
// Manipulação da Interface / DOM
// ============================================================================

function renderizarTabela(desenhos) {
  tabelaDesenhos.innerHTML = '';

  if (!desenhos || desenhos.length === 0) {
    statusLista.classList.remove('hidden');
    return;
  }

  statusLista.classList.add('hidden');

  desenhos.forEach((desenho) => {
    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td>${desenho.id}</td>
      <td><strong>${escapeHtml(desenho.nome)}</strong></td>
      <td>${escapeHtml(desenho.criador)}</td>
      <td>${desenho.ano_lancamento}</td>
      <td>${escapeHtml(desenho.protagonista)}</td>
      <td>
        <button type="button" class="btn btn-sm btn-edit" data-id="${desenho.id}">Editar</button>
        <button type="button" class="btn btn-sm btn-delete" data-nome="${escapeHtml(desenho.nome)}">Excluir</button>
      </td>
    `;

    // Botão Editar
    tr.querySelector('.btn-edit').addEventListener('click', () => preencherParaEdicao(desenho));

    // Botão Excluir
    tr.querySelector('.btn-delete').addEventListener('click', () => excluirDesenho(desenho.nome));

    tabelaDesenhos.appendChild(tr);
  });
}

function preencherParaEdicao(desenho) {
  inputId.value = desenho.id;
  inputNome.value = desenho.nome;
  inputCriador.value = desenho.criador;
  inputAno.value = desenho.ano_lancamento;
  inputProtagonista.value = desenho.protagonista;

  formTitulo.textContent = `Editar Desenho #${desenho.id}`;
  btnSalvar.textContent = 'Atualizar';
  btnCancelar.classList.remove('hidden');

  // Rola até o formulário suavemente
  formDesenho.scrollIntoView({ behavior: 'smooth' });
}

function limparFormulario() {
  formDesenho.reset();
  inputId.value = '';
  formTitulo.textContent = 'Novo Desenho';
  btnSalvar.textContent = 'Salvar';
  btnCancelar.classList.add('hidden');
}

function escapeHtml(texto) {
  if (!texto) return '';
  return String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ============================================================================
// Event Listeners
// ============================================================================

formDesenho.addEventListener('submit', salvarDesenho);
btnCancelar.addEventListener('click', limparFormulario);

formBusca.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const termo = inputBuscaNome.value.trim();
  if (!termo) {
    mostrarMensagem('Digite um nome para buscar.', 'erro');
    inputBuscaNome.focus();
    return;
  }
  buscarDesenhoPorNome(termo);
});

btnListarTodos.addEventListener('click', () => {
  inputBuscaNome.value = '';
  carregarDesenhos();
});

// Inicialização: carrega os desenhos ao abrir a página
carregarDesenhos();
