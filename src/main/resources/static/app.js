/**
 * ============================================================================
 * TOONMANAGER - Frontend de Integração com API Java Spring Boot
 * ============================================================================
 * Este script gerencia as interações da interface e realiza as requisições HTTP
 * para os endpoints RESTful do backend Java utilizando a Fetch API.
 * 
 * Verbos HTTP implementados:
 * - POST   /desenho           -> Cadastrar novo desenho
 * - GET    /desenho?nome=...  -> Consultar desenho por nome
 * - GET    /desenho/todos     -> Listar todos os desenhos
 * - PUT    /desenho?id=...    -> Atualizar desenho por ID
 * - DELETE /desenho?nome=...  -> Excluir desenho por nome
 * ============================================================================
 */

// Define a URL base da API (se servido pelo próprio Spring Boot na porta 8080 ou standalone)
const API_BASE_URL = window.location.origin.includes('8080')
  ? '' 
  : 'http://localhost:8080';

// Elementos do DOM
const backendStatusBadge = document.getElementById('backendStatusBadge');
const statusDot = document.getElementById('statusDot');
const statusText = document.getElementById('statusText');
const totalCount = document.getElementById('totalCount');

const formCadastro = document.getElementById('formCadastro');
const formBuscar = document.getElementById('formBuscar');
const formDeletar = document.getElementById('formDeletar');
const formAtualizar = document.getElementById('formAtualizar');

const buscaNomeInput = document.getElementById('buscaNome');
const resultadoBusca = document.getElementById('resultadoBusca');
const resNome = document.getElementById('resNome');
const resId = document.getElementById('resId');
const resAno = document.getElementById('resAno');
const resProtagonista = document.getElementById('resProtagonista');
const resCriador = document.getElementById('resCriador');
const btnEditarResultado = document.getElementById('btnEditarResultado');
const btnDeletarResultado = document.getElementById('btnDeletarResultado');

const tabelaBody = document.getElementById('tabelaBody');
const btnRecarregar = document.getElementById('btnRecarregar');

const consoleBody = document.getElementById('consoleBody');
const btnLimparConsole = document.getElementById('btnLimparConsole');

const modalEdicao = document.getElementById('modalEdicao');
const btnFecharModal = document.getElementById('btnFecharModal');
const btnCancelarEdicao = document.getElementById('btnCancelarEdicao');
const modalIdLabel = document.getElementById('modalIdLabel');
const editId = document.getElementById('editId');
const editNome = document.getElementById('editNome');
const editAno = document.getElementById('editAno');
const editProtagonista = document.getElementById('editProtagonista');
const editCriador = document.getElementById('editCriador');

const toastContainer = document.getElementById('toastContainer');

// Cache local do resultado da busca individual
let currentSearchedDesenho = null;

// ============================================================================
// 1. INICIALIZAÇÃO
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  registrarEventos();
  verificarConexaoBackend();
  carregarCatalogo();
});

function registrarEventos() {
  formCadastro.addEventListener('submit', handleCadastro);
  formBuscar.addEventListener('submit', handleBusca);
  formDeletar.addEventListener('submit', handleDelecaoDireta);
  formAtualizar.addEventListener('submit', handleAtualizacao);
  btnRecarregar.addEventListener('click', carregarCatalogo);

  btnFecharModal.addEventListener('click', fecharModal);
  btnCancelarEdicao.addEventListener('click', fecharModal);
  btnLimparConsole.addEventListener('click', () => {
    consoleBody.innerHTML = '';
  });

  btnEditarResultado.addEventListener('click', () => {
    if (currentSearchedDesenho) abrirModalEdicao(currentSearchedDesenho);
  });

  btnDeletarResultado.addEventListener('click', () => {
    if (currentSearchedDesenho) {
      if (confirm(`Deseja realmente excluir "${currentSearchedDesenho.nome}"?`)) {
        executarDelete(currentSearchedDesenho.nome);
      }
    }
  });
}

// ============================================================================
// 2. FUNÇÕES DE REQUISIÇÃO HTTP (FETCH API)
// ============================================================================

/**
 * [POST] /desenho
 * Envia um novo registro para o backend via body JSON.
 */
async function handleCadastro(e) {
  e.preventDefault();

  const novoDesenho = {
    nome: document.getElementById('cadNome').value.trim(),
    ano_lancamento: parseInt(document.getElementById('cadAno').value, 10),
    protagonista: document.getElementById('cadProtagonista').value.trim(),
    criador: document.getElementById('cadCriador').value.trim()
  };

  const url = `${API_BASE_URL}/desenho`;

  try {
    const inicio = performance.now();
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(novoDesenho)
    });
    const tempoMs = Math.round(performance.now() - inicio);

    logHttp('POST', url, response.status, response.statusText, novoDesenho, tempoMs);

    if (response.ok) {
      mostrarToast('Desenho cadastrado com sucesso!', 'success');
      formCadastro.reset();
      carregarCatalogo();
    } else {
      mostrarToast(`Erro ao cadastrar (${response.status}): verifique se o nome já existe.`, 'error');
    }
  } catch (error) {
    logHttp('POST', url, 0, 'Erro de Rede / Conexão', novoDesenho);
    mostrarToast('Erro de conexão ao salvar desenho.', 'error');
    console.error(error);
  }
}

/**
 * [GET] /desenho?nome=...
 * Consulta um desenho específico pelo parâmetro 'nome' na query string.
 */
async function handleBusca(e) {
  e.preventDefault();
  const nome = buscaNomeInput.value.trim();
  if (!nome) return;

  const url = `${API_BASE_URL}/desenho?nome=${encodeURIComponent(nome)}`;

  try {
    const inicio = performance.now();
    const response = await fetch(url, { method: 'GET' });
    const tempoMs = Math.round(performance.now() - inicio);

    if (response.ok) {
      const data = await response.json();
      logHttp('GET', url, response.status, response.statusText, data, tempoMs);

      currentSearchedDesenho = data;
      exibirResultadoBusca(data);
      mostrarToast(`Desenho "${data.nome}" localizado!`, 'info');
    } else {
      logHttp('GET', url, response.status, 'Não Encontrado', null, tempoMs);
      resultadoBusca.classList.add('hidden');
      mostrarToast(`Nenhum desenho encontrado com o nome "${nome}".`, 'error');
    }
  } catch (error) {
    logHttp('GET', url, 0, 'Erro de Rede / Conexão', null);
    resultadoBusca.classList.add('hidden');
    mostrarToast('Falha na requisição de busca.', 'error');
    console.error(error);
  }
}

/**
 * [GET] /desenho/todos
 * Carrega a lista completa de desenhos para exibição na tabela.
 */
async function carregarCatalogo() {
  const url = `${API_BASE_URL}/desenho/todos`;

  try {
    const inicio = performance.now();
    const response = await fetch(url, { method: 'GET' });
    const tempoMs = Math.round(performance.now() - inicio);

    if (response.ok) {
      const desenhos = await response.json();
      logHttp('GET', url, response.status, response.statusText, `Total: ${desenhos.length} registros`, tempoMs);
      renderizarTabela(desenhos);
      atualizarContador(desenhos.length);
      marcarBackendOnline(true);
    } else {
      logHttp('GET', url, response.status, response.statusText, null, tempoMs);
      marcarBackendOnline(false);
    }
  } catch (error) {
    marcarBackendOnline(false);
    tabelaBody.innerHTML = `<tr><td colspan="6" class="table-empty">Não foi possível carregar o catálogo. O backend está rodando?</td></tr>`;
    console.warn('Backend indisponível:', error);
  }
}

/**
 * [PUT] /desenho?id=...
 * Atualiza os dados de um desenho existente pelo parâmetro 'id' com body JSON.
 */
async function handleAtualizacao(e) {
  e.preventDefault();

  const id = editId.value;
  const dadosAtualizados = {
    nome: editNome.value.trim(),
    ano_lancamento: parseInt(editAno.value, 10),
    protagonista: editProtagonista.value.trim(),
    criador: editCriador.value.trim()
  };

  const url = `${API_BASE_URL}/desenho?id=${encodeURIComponent(id)}`;

  try {
    const inicio = performance.now();
    const response = await fetch(url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(dadosAtualizados)
    });
    const tempoMs = Math.round(performance.now() - inicio);

    logHttp('PUT', url, response.status, response.statusText, dadosAtualizados, tempoMs);

    if (response.ok) {
      mostrarToast(`Desenho #${id} atualizado com sucesso!`, 'success');
      fecharModal();
      carregarCatalogo();

      // Se o desenho atualizado for o mesmo exibido na busca, atualiza o card
      if (currentSearchedDesenho && currentSearchedDesenho.id == id) {
        currentSearchedDesenho = { id: Number(id), ...dadosAtualizados };
        exibirResultadoBusca(currentSearchedDesenho);
      }
    } else {
      mostrarToast(`Falha ao atualizar desenho #${id}.`, 'error');
    }
  } catch (error) {
    logHttp('PUT', url, 0, 'Erro de Rede / Conexão', dadosAtualizados);
    mostrarToast('Erro ao enviar requisição PUT.', 'error');
    console.error(error);
  }
}

/**
 * [DELETE] /desenho?nome=...
 * Remove um desenho do banco de dados pelo parâmetro 'nome'.
 */
function handleDelecaoDireta(e) {
  e.preventDefault();
  const nome = document.getElementById('deleteNome').value.trim();
  if (!nome) return;

  if (confirm(`Deseja realmente excluir o desenho "${nome}"?`)) {
    executarDelete(nome, () => {
      document.getElementById('deleteNome').value = '';
    });
  }
}

async function executarDelete(nome, callbackSucesso) {
  const url = `${API_BASE_URL}/desenho?nome=${encodeURIComponent(nome)}`;

  try {
    const inicio = performance.now();
    const response = await fetch(url, { method: 'DELETE' });
    const tempoMs = Math.round(performance.now() - inicio);

    logHttp('DELETE', url, response.status, response.statusText, null, tempoMs);

    if (response.ok) {
      mostrarToast(`Desenho "${nome}" excluído com sucesso!`, 'success');
      if (resultadoBusca && !resultadoBusca.classList.contains('hidden') && currentSearchedDesenho?.nome === nome) {
        resultadoBusca.classList.add('hidden');
        currentSearchedDesenho = null;
      }
      if (callbackSucesso) callbackSucesso();
      carregarCatalogo();
    } else {
      mostrarToast(`Falha ao excluir "${nome}". Código: ${response.status}`, 'error');
    }
  } catch (error) {
    logHttp('DELETE', url, 0, 'Erro de Rede / Conexão', null);
    mostrarToast('Erro ao enviar requisição DELETE.', 'error');
    console.error(error);
  }
}

// ============================================================================
// 3. RENDERIZAÇÃO DA INTERFACE & DOM
// ============================================================================

function exibirResultadoBusca(desenho) {
  resNome.textContent = desenho.nome;
  resId.textContent = `ID #${desenho.id}`;
  resAno.textContent = desenho.ano_lancamento;
  resProtagonista.textContent = desenho.protagonista;
  resCriador.textContent = desenho.criador;
  resultadoBusca.classList.remove('hidden');
}

function renderizarTabela(desenhos) {
  if (!desenhos || desenhos.length === 0) {
    tabelaBody.innerHTML = `<tr><td colspan="6" class="table-empty">Nenhum desenho cadastrado no banco de dados.</td></tr>`;
    return;
  }

  tabelaBody.innerHTML = desenhos.map(d => `
    <tr>
      <td><span class="tag-id">#${d.id}</span></td>
      <td><strong>${escapeHtml(d.nome)}</strong></td>
      <td><span class="tag-ano">${d.ano_lancamento}</span></td>
      <td>${escapeHtml(d.protagonista)}</td>
      <td>${escapeHtml(d.criador)}</td>
      <td class="text-right">
        <div class="table-actions">
          <button class="btn-warning-sm" onclick='iniciarEdicaoPorId(${JSON.stringify(d)})' title="Atualizar (PUT)">✏️</button>
          <button class="btn-danger-sm" onclick='confirmarExclusao("${escapeHtml(d.nome)}")' title="Excluir (DELETE)">🗑️</button>
        </div>
      </td>
    </tr>
  `).join('');
}

window.iniciarEdicaoPorId = function(desenho) {
  abrirModalEdicao(desenho);
};

window.confirmarExclusao = function(nome) {
  if (confirm(`Tem certeza que deseja excluir o desenho "${nome}"?`)) {
    executarDelete(nome);
  }
};

function abrirModalEdicao(desenho) {
  modalIdLabel.textContent = `#${desenho.id}`;
  editId.value = desenho.id;
  editNome.value = desenho.nome || '';
  editAno.value = desenho.ano_lancamento || '';
  editProtagonista.value = desenho.protagonista || '';
  editCriador.value = desenho.criador || '';

  modalEdicao.classList.remove('hidden');
}

function fecharModal() {
  modalEdicao.classList.add('hidden');
  formAtualizar.reset();
}

function atualizarContador(total) {
  totalCount.textContent = total;
}

function marcarBackendOnline(online) {
  if (online) {
    statusDot.className = 'status-dot online';
    statusText.textContent = 'API Conectada (8080)';
  } else {
    statusDot.className = 'status-dot offline';
    statusText.textContent = 'API Offline (Verifique o Spring)';
  }
}

async function verificarConexaoBackend() {
  try {
    const res = await fetch(`${API_BASE_URL}/desenho/todos`, { method: 'GET' });
    marcarBackendOnline(res.ok);
  } catch (e) {
    marcarBackendOnline(false);
  }
}

// ============================================================================
// 4. CONSOLE VISUAL DE MONITORAMENTO HTTP (DEVTOOLS PARA APRESENTAÇÃO)
// ============================================================================

function logHttp(metodo, url, status, statusText, payload, tempoMs = null) {
  const agora = new Date();
  const timeStr = agora.toTimeString().split(' ')[0];

  const line = document.createElement('div');
  line.className = `console-line ${metodo.toLowerCase()}`;

  let statusClass = 's2xx';
  if (status >= 400 && status < 500) statusClass = 's4xx';
  if (status >= 500 || status === 0) statusClass = 's5xx';

  let statusBadgeHtml = status > 0 
    ? `<span class="status-badge-inline ${statusClass}">${status} ${statusText}</span>` 
    : `<span class="status-badge-inline ${statusClass}">ERRO</span>`;

  let payloadStr = '';
  if (payload) {
    payloadStr = typeof payload === 'object' ? JSON.stringify(payload) : String(payload);
    if (payloadStr.length > 70) payloadStr = payloadStr.substring(0, 67) + '...';
  }

  const tempoStr = tempoMs !== null ? `(${tempoMs}ms)` : '';

  line.innerHTML = `
    <span class="timestamp">[${timeStr}]</span>
    <span class="method">${metodo}</span>
    <span class="url">${escapeHtml(url)}</span>
    ${statusBadgeHtml}
    ${tempoStr ? `<span class="details">${tempoStr}</span>` : ''}
    ${payloadStr ? `<span class="details">Dados: ${escapeHtml(payloadStr)}</span>` : ''}
  `;

  consoleBody.prepend(line);
}

// ============================================================================
// 5. UTILITÁRIOS
// ============================================================================

function mostrarToast(mensagem, tipo = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast ${tipo}`;
  
  let icone = 'ℹ️';
  if (tipo === 'success') icone = '✅';
  if (tipo === 'error') icone = '❌';

  toast.innerHTML = `<span>${icone}</span> <span>${escapeHtml(mensagem)}</span>`;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function escapeHtml(text) {
  if (text === null || text === undefined) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
