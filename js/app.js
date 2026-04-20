/* ─── SVG Icons ──────────────────────────────────────────────── */
const I = {
  home:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
  flame:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
  users:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  chart:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>`,
  gear:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  plus:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  pencil:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  trash:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
  back:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  eye:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  check:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  warning:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  layers:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  // icon wrapper helper (sizes: sm=16, md=20, lg=24)
  _w: (svg, size = 16) => svg.replace('<svg ', `<svg width="${size}" height="${size}" `)
};

/* ─── State ──────────────────────────────────────────────────── */
const state = {
  route:       'dashboard',
  routeParams: {},
  configTab:   'forno'
};

/* ─── Modal piece form state ─────────────────────────────────── */
let _esmalteRows = [];
let _editingPecaId = null;

/* ─── Helpers ────────────────────────────────────────────────── */
function formatCurrency(v) {
  return 'R$ ' + (parseFloat(v) || 0).toFixed(2)
    .replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
function formatDate(s) {
  if (!s) return '-';
  return new Date(s + 'T00:00:00').toLocaleDateString('pt-BR');
}
function tipoFornada(t) {
  return { biscoito: 'Biscoito', esmalte: 'Esmalte', decorativa: 'Decorativa' }[t] || t || '-';
}
function tipoQueima(t) {
  return { oxidacao: 'Oxidação', reducao: 'Redução', raku: 'Raku' }[t] || t || '-';
}
function statusLabel(s) {
  return { aberta: 'Aberta', em_queima: 'Em Queima', concluida: 'Concluída', cancelada: 'Cancelada' }[s] || s || '-';
}
function statusClass(s) {
  return { aberta: 'warning', em_queima: 'info', concluida: 'success', cancelada: 'neutral' }[s] || 'neutral';
}
function occupationColor(pct) {
  if (pct >= 90) return 'var(--danger)';
  if (pct >= 60) return 'var(--success)';
  if (pct >= 30) return 'var(--warning)';
  return 'var(--primary)';
}
function getFormData(formEl) {
  const obj = {};
  for (const [k, v] of new FormData(formEl).entries()) obj[k] = v;
  return obj;
}
function parseNum(v, def = 0) { const n = parseFloat(v); return isNaN(n) ? def : n; }

/* ─── Toast ──────────────────────────────────────────────────── */
function showToast(msg, type = '', duration = 3000) {
  const tc = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.textContent = msg;
  tc.appendChild(el);
  setTimeout(() => el.remove(), duration);
}

/* ─── Modal ──────────────────────────────────────────────────── */
function openModal(html, large = false) {
  document.getElementById('modal-content').innerHTML = html;
  const box = document.getElementById('modal-box');
  box.classList.toggle('modal-lg', large);
  document.getElementById('modal-overlay').classList.remove('hidden');
  bindModalEvents();
  // scroll to top of modal
  box.scrollTop = 0;
}
function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
  document.getElementById('modal-content').innerHTML = '';
  _esmalteRows   = [];
  _editingPecaId = null;
}

/* ─── Router ─────────────────────────────────────────────────── */
function navigate(route, params = {}) {
  state.route       = route;
  state.routeParams = params || {};
  const hash = route + (params && params.id ? '/' + params.id : '');
  history.pushState(null, '', '#' + hash);
  render();
  window.scrollTo(0, 0);
}

function parseHash() {
  const parts = window.location.hash.replace('#', '').trim().split('/');
  state.route       = parts[0] || 'dashboard';
  state.routeParams = { id: parts[1] };
}

/* which nav tab to highlight for a given route */
function routeTab(route) {
  if (['fornada', 'nova-fornada'].includes(route)) return 'fornadas';
  return route;
}

function updateNavActive() {
  const tab = routeTab(state.route);
  document.querySelectorAll('.nav-item').forEach(el => el.classList.toggle('active', el.dataset.route === tab));
  document.querySelectorAll('.bnav-item').forEach(el => el.classList.toggle('active', el.dataset.route === tab));

  const titles = {
    dashboard:      'Dashboard',
    fornadas:       'Fornadas',
    'nova-fornada': 'Nova Fornada',
    fornada:        'Detalhe da Fornada',
    clientes:       'Clientes',
    relatorios:     'Relatórios',
    config:         'Configurações'
  };
  document.getElementById('top-bar-title').textContent = titles[state.route] || '';
}

/* ─── Render ─────────────────────────────────────────────────── */
function render() {
  const vFn = views[state.route];
  document.getElementById('main-content').innerHTML =
    vFn ? vFn(state.routeParams) : '<div class="view"><p>Página não encontrada.</p></div>';
  updateNavActive();
  bindViewEvents();
}

/* ═══════════════════════════════════════════════════════════════
   VIEWS
═══════════════════════════════════════════════════════════════ */
const views = {

  /* ── Dashboard ── */
  dashboard: () => {
    const settings = Storage.getSettings();
    const fornadas = Storage.getFornadas();
    const now      = new Date();

    const abertas  = fornadas.filter(f => f.status === 'aberta' || f.status === 'em_queima').length;
    const thisMo   = fornadas.filter(f => {
      if (!f.data) return false;
      const d = new Date(f.data + 'T00:00:00');
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });

    let totalPecas = 0, totalReceita = 0;
    thisMo.forEach(f => (f.clientes || []).forEach(c => {
      const orc = Calculator.calcularOrcamentoCliente(c, f, settings);
      totalPecas += orc.total_pecas; totalReceita += orc.total_preco;
    }));

    const recent = fornadas.slice(0, 5);

    return `
<div class="view">
  <div class="view-header">
    <h1 class="view-title">Dashboard</h1>
    <button class="btn btn-primary btn-sm" onclick="navigate('nova-fornada')">${I._w(I.plus,14)} Nova Fornada</button>
  </div>

  <div class="stats-grid">
    <div class="stat-card">
      <div class="stat-icon" style="background:#fde8d8;color:var(--primary)">${I._w(I.flame,22)}</div>
      <div><div class="stat-value">${abertas}</div><div class="stat-label">Fornadas Abertas</div></div>
    </div>
    <div class="stat-card">
      <div class="stat-icon" style="background:#d4edda;color:var(--success)">${I._w(I.layers,22)}</div>
      <div><div class="stat-value">${totalPecas}</div><div class="stat-label">Peças no Mês</div></div>
    </div>
    <div class="stat-card">
      <div class="stat-icon" style="background:#fff3cd;color:var(--warning)">${I._w(I.chart,22)}</div>
      <div><div class="stat-value" style="font-size:1.1rem">${formatCurrency(totalReceita)}</div><div class="stat-label">Receita Est. Mês</div></div>
    </div>
    <div class="stat-card">
      <div class="stat-icon" style="background:#d1ecf1;color:#0c5460">${I._w(I.check,22)}</div>
      <div><div class="stat-value">${fornadas.filter(f=>f.status==='concluida').length}</div><div class="stat-label">Concluídas</div></div>
    </div>
  </div>

  <div class="section-header">
    <h2>Fornadas Recentes</h2>
    <button class="btn btn-sm btn-ghost" onclick="navigate('fornadas')">Ver todas</button>
  </div>

  ${recent.length === 0 ? `
    <div class="empty-state">
      <div class="empty-icon">${I._w(I.flame,44)}</div>
      <h3>Nenhuma fornada ainda</h3>
      <p>Crie sua primeira fornada para começar.</p>
      <button class="btn btn-primary" onclick="navigate('nova-fornada')">${I._w(I.plus,16)} Criar Primeira Fornada</button>
    </div>
  ` : `
    <div class="fornada-list">
      ${recent.map(f => _fornadaCard(f, settings)).join('')}
    </div>
    <div class="fornada-table-wrapper card" style="padding:0;overflow:hidden;display:none">
      ${_fornadaTable(recent, settings)}
    </div>
  `}
</div>`;
  },

  /* ── Nova Fornada ── */
  'nova-fornada': () => `
<div class="view">
  <div class="view-header">
    <button class="btn btn-ghost btn-sm" onclick="navigate('fornadas')">${I._w(I.back,18)} Voltar</button>
    <h1 class="view-title">Nova Fornada</h1>
  </div>
  <div class="card form-card">
    <form id="form-nova-fornada">
      <div class="form-row">
        <div class="form-group">
          <label>Data da Fornada</label>
          <input type="date" name="data" required value="${new Date().toISOString().split('T')[0]}">
        </div>
        <div class="form-group">
          <label>Tipo da Fornada</label>
          <select name="tipo_fornada" required>
            <option value="biscoito">Biscoito (1ª queima)</option>
            <option value="esmalte">Esmalte (2ª queima)</option>
            <option value="decorativa">Decorativa (3ª queima)</option>
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Cone / Temperatura</label>
          <select name="temperatura_cone">
            <option value="022">Cone 022 (~600 °C)</option>
            <option value="06" selected>Cone 06 (~1000 °C)</option>
            <option value="04">Cone 04 (~1060 °C)</option>
            <option value="02">Cone 02 (~1120 °C)</option>
            <option value="6">Cone 6 (~1220 °C)</option>
            <option value="9">Cone 9 (~1280 °C)</option>
            <option value="10">Cone 10 (~1300 °C)</option>
          </select>
        </div>
        <div class="form-group">
          <label>Tipo de Queima</label>
          <select name="tipo_queima">
            <option value="oxidacao">Oxidação</option>
            <option value="reducao">Redução</option>
            <option value="raku">Raku</option>
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Duração da Queima (horas)</label>
          <input type="number" name="tempo_queima_horas" value="8" min="1" max="30" step="0.5" required>
        </div>
        <div class="form-group">
          <label>Mão de Obra de Enfornar (horas)</label>
          <input type="number" name="horas_mao_obra_enfornar" value="2" min="0" max="10" step="0.5">
        </div>
      </div>
      <div class="form-row single">
        <div class="form-group">
          <label>Observações</label>
          <textarea name="observacoes" placeholder="Notas sobre esta fornada…" rows="3"></textarea>
        </div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn" onclick="navigate('fornadas')">Cancelar</button>
        <button type="submit" class="btn btn-primary">${I._w(I.plus,16)} Criar Fornada</button>
      </div>
    </form>
  </div>
</div>`,

  /* ── Fornadas list ── */
  fornadas: () => {
    const settings = Storage.getSettings();
    const fornadas = Storage.getFornadas();
    return `
<div class="view">
  <div class="view-header">
    <h1 class="view-title">Fornadas</h1>
    <button class="btn btn-primary btn-sm" onclick="navigate('nova-fornada')">${I._w(I.plus,14)} Nova</button>
  </div>
  ${fornadas.length === 0 ? `
    <div class="empty-state">
      <div class="empty-icon">${I._w(I.flame,48)}</div>
      <h3>Nenhuma fornada ainda</h3>
      <p>Crie uma fornada para calcular preços.</p>
      <button class="btn btn-primary" onclick="navigate('nova-fornada')">${I._w(I.plus,16)} Criar Primeira Fornada</button>
    </div>
  ` : `
    <div class="fornada-list">
      ${fornadas.map(f => _fornadaCard(f, settings)).join('')}
    </div>
    <div class="fornada-table-wrapper card" style="padding:0;overflow:hidden;display:none">
      ${_fornadaTable(fornadas, settings)}
    </div>
  `}
</div>`;
  },

  /* ── Fornada detail ── */
  fornada: (params) => {
    const settings = Storage.getSettings();
    const fornada  = Storage.getFornada(params.id);
    if (!fornada) return `<div class="view"><p>Fornada não encontrada.</p><button class="btn mt-16" onclick="navigate('fornadas')">${I._w(I.back,16)} Voltar</button></div>`;

    const ocp   = Calculator.calcularOcupacaoFornada(fornada, settings);
    const custo = Calculator.calcularCustoFornada(fornada, settings);

    const clientesHtml = (fornada.clientes || []).map(c => {
      const orc = Calculator.calcularOrcamentoCliente(c, fornada, settings);
      return `
<div class="card client-card">
  <div class="card-header">
    <div class="client-header-top">
      <div>
        <div style="font-weight:700;font-size:.97rem">${c.nome}</div>
        ${c.contato ? `<div class="text-muted" style="font-size:.8rem">${c.contato}</div>` : ''}
      </div>
      <div class="d-flex gap-8">
        <button class="btn btn-sm btn-primary btn-icon" onclick="openModalAdicionarPeca('${fornada.id}','${c.id}')" title="Adicionar peça">${I._w(I.plus,16)}</button>
        <button class="btn btn-sm btn-danger btn-icon" onclick="confirmRemoveCliente('${fornada.id}','${c.id}')" title="Remover cliente">${I._w(I.trash,14)}</button>
      </div>
    </div>
    <div class="client-header-meta">
      <span class="text-muted" style="font-size:.82rem">${orc.total_volume.toFixed(2)} L · ${orc.total_pecas} peça(s)</span>
      <span class="client-total">${formatCurrency(orc.total_preco)}</span>
    </div>
  </div>

  ${orc.pecas_calculadas.length === 0 ? `
    <p class="text-muted" style="text-align:center;padding:14px 0;font-size:.9rem">Nenhuma peça. Toque em + para adicionar.</p>
  ` : `
    <!-- Mobile: cards -->
    <div class="piece-cards">
      ${orc.pecas_calculadas.map(pc => _pecaCard(pc, fornada.id, c.id)).join('')}
    </div>
    <!-- Desktop: table -->
    <div class="piece-table-wrapper">
      <table class="table table-sm">
        <thead><tr>
          <th>Tipo</th><th>Qtd</th><th>A×L×P cm</th><th>Vol.</th>
          <th>Argila</th><th>Queima</th><th>Material</th><th>M.O.</th>
          <th>Custo</th><th>Preço Sug.</th><th>/un</th><th></th>
        </tr></thead>
        <tbody>
          ${orc.pecas_calculadas.map(pc => `<tr>
            <td>${pc.peca.tipo||'-'}</td>
            <td>${pc.calculo.quantidade}</td>
            <td>${pc.peca.altura_cm}×${pc.peca.largura_cm}×${pc.peca.profundidade_cm||pc.peca.largura_cm}</td>
            <td>${(pc.calculo.volume_peca*pc.calculo.quantidade).toFixed(2)}L</td>
            <td>${pc.peca.argila_tipo||'-'}${pc.peca.argila_kg?' · '+pc.peca.argila_kg+'kg':''}</td>
            <td>${formatCurrency(pc.calculo.custo_queima)}</td>
            <td>${formatCurrency(pc.calculo.custo_material)}</td>
            <td>${formatCurrency(pc.calculo.custo_mao_obra)}</td>
            <td>${formatCurrency(pc.calculo.custo_total)}</td>
            <td><strong>${formatCurrency(pc.calculo.preco_sugerido)}</strong></td>
            <td class="text-muted">${formatCurrency(pc.calculo.preco_por_un)}</td>
            <td>
              <div class="d-flex gap-8">
                <button class="btn btn-sm btn-icon" onclick="openModalEditarPeca('${fornada.id}','${c.id}','${pc.peca.id}')">${I._w(I.pencil,13)}</button>
                <button class="btn btn-sm btn-danger btn-icon" onclick="confirmRemovePeca('${fornada.id}','${c.id}','${pc.peca.id}')">${I._w(I.trash,13)}</button>
              </div>
            </td>
          </tr>`).join('')}
        </tbody>
        <tfoot><tr>
          <td colspan="3"><strong>Total</strong></td>
          <td><strong>${orc.total_volume.toFixed(2)}L</strong></td>
          <td></td>
          <td colspan="4"><strong>Custo: ${formatCurrency(orc.total_custo)}</strong></td>
          <td colspan="2"><strong>Preço: ${formatCurrency(orc.total_preco)}</strong></td>
          <td></td>
        </tr></tfoot>
      </table>
    </div>
  `}
</div>`;
    }).join('');

    return `
<div class="view">
  <div class="view-header">
    <button class="btn btn-ghost btn-sm" onclick="navigate('fornadas')">${I._w(I.back,18)}</button>
    <h1 class="view-title">Fornada — ${formatDate(fornada.data)}</h1>
    <div class="view-header-actions">
      <span class="badge badge-${statusClass(fornada.status)}">${statusLabel(fornada.status)}</span>
      <button class="btn btn-sm" onclick="openModalStatus('${fornada.id}')">${I._w(I.pencil,13)} Status</button>
    </div>
  </div>

  <div class="grid-2">
    <div class="card">
      <div class="card-header">
        <h3>Informações</h3>
        <button class="btn btn-sm" onclick="openModalEditFornada('${fornada.id}')">${I._w(I.pencil,13)} Editar</button>
      </div>
      <div class="info-grid">
        <div class="info-item"><span class="info-label">Tipo</span><span class="info-value">${tipoFornada(fornada.tipo_fornada)}</span></div>
        <div class="info-item"><span class="info-label">Cone</span><span class="info-value">Cone ${fornada.temperatura_cone||'-'}</span></div>
        <div class="info-item"><span class="info-label">Queima</span><span class="info-value">${tipoQueima(fornada.tipo_queima)}</span></div>
        <div class="info-item"><span class="info-label">Duração</span><span class="info-value">${fornada.tempo_queima_horas||'-'} h</span></div>
      </div>
      ${fornada.observacoes ? `<p class="text-muted mt-16" style="font-size:.85rem">${fornada.observacoes}</p>` : ''}
    </div>

    <div class="card">
      <div class="card-header"><h3>Ocupação do Forno</h3></div>
      <div class="gauge-track">
        <div class="gauge-fill" style="width:${ocp.percentual}%;background:${occupationColor(ocp.percentual)}"></div>
      </div>
      <div class="gauge-info">
        <span class="gauge-percent">${ocp.percentual.toFixed(1)}%</span>
        <span class="gauge-detail">${ocp.volume_ocupado.toFixed(2)} L / ${ocp.capacidade_util} L</span>
      </div>
      <div class="cost-breakdown">
        <h4>Custo desta Fornada</h4>
        <div class="cost-row"><span>Energia (${custo.kWh_consumidos.toFixed(1)} kWh)</span><span>${formatCurrency(custo.energia)}</span></div>
        <div class="cost-row"><span>Desgaste (resistências + placas)</span><span>${formatCurrency(custo.desgaste)}</span></div>
        <div class="cost-row"><span>Mão de obra (enfornar)</span><span>${formatCurrency(custo.mao_obra)}</span></div>
        <div class="cost-row"><span>Custos fixos rateados</span><span>${formatCurrency(custo.fixos)}</span></div>
        <div class="cost-row cost-total"><span>Total da Fornada</span><span>${formatCurrency(custo.total)}</span></div>
      </div>
    </div>
  </div>

  <div class="section-header">
    <h2>Clientes (${(fornada.clientes||[]).length})</h2>
    <button class="btn btn-primary btn-sm" onclick="openModalAdicionarCliente('${fornada.id}')">${I._w(I.plus,14)} Cliente</button>
  </div>

  ${(fornada.clientes||[]).length === 0 ? `
    <div class="empty-state">
      <div class="empty-icon">${I._w(I.users,44)}</div>
      <p>Nenhum cliente nesta fornada ainda.</p>
      <button class="btn btn-primary" onclick="openModalAdicionarCliente('${fornada.id}')">${I._w(I.plus,16)} Adicionar Cliente</button>
    </div>
  ` : clientesHtml}
</div>`;
  },

  /* ── Clientes ── */
  clientes: () => {
    const settings = Storage.getSettings();
    const fornadas = Storage.getFornadas();
    const map = {};
    fornadas.forEach(f => (f.clientes||[]).forEach(c => {
      const key = (c.nome||'').toLowerCase().trim() + '|' + (c.contato||'').trim();
      if (!map[key]) map[key] = { nome: c.nome, contato: c.contato||'', count: 0, pecas: 0, preco: 0 };
      const orc = Calculator.calcularOrcamentoCliente(c, f, settings);
      map[key].count++; map[key].pecas += orc.total_pecas; map[key].preco += orc.total_preco;
    }));
    const clientes = Object.values(map).sort((a,b) => a.nome.localeCompare(b.nome));

    return `
<div class="view">
  <div class="view-header"><h1 class="view-title">Clientes</h1></div>
  ${clientes.length === 0 ? `
    <div class="empty-state">
      <div class="empty-icon">${I._w(I.users,48)}</div>
      <h3>Nenhum cliente ainda</h3>
      <p>Clientes aparecem aqui ao serem adicionados às fornadas.</p>
    </div>
  ` : `
    <div style="display:flex;flex-direction:column;gap:10px">
      ${clientes.map(c => `
        <div class="card" style="margin-bottom:0">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
            <div>
              <div style="font-weight:700;margin-bottom:3px">${c.nome}</div>
              ${c.contato ? `<div class="text-muted" style="font-size:.82rem">${c.contato}</div>` : ''}
            </div>
            <div style="text-align:right;flex-shrink:0">
              <div style="font-weight:700;color:var(--primary);font-size:1rem">${formatCurrency(c.preco)}</div>
              <div class="text-muted" style="font-size:.76rem">${c.count} fornada(s) · ${c.pecas} peça(s)</div>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `}
</div>`;
  },

  /* ── Relatórios ── */
  relatorios: () => {
    const settings = Storage.getSettings();
    const fornadas = Storage.getFornadas();
    const now      = new Date();
    const months   = [];
    for (let i = 2; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push({ label: d.toLocaleDateString('pt-BR',{month:'long',year:'numeric'}), year: d.getFullYear(), month: d.getMonth(), count:0, pecas:0, receita:0, custo:0 });
    }
    fornadas.forEach(f => {
      if (!f.data) return;
      const d  = new Date(f.data + 'T00:00:00');
      const mo = months.find(m => m.year===d.getFullYear() && m.month===d.getMonth());
      if (!mo) return;
      mo.count++;
      (f.clientes||[]).forEach(c => { const o=Calculator.calcularOrcamentoCliente(c,f,settings); mo.pecas+=o.total_pecas; mo.receita+=o.total_preco; mo.custo+=o.total_custo; });
    });

    return `
<div class="view">
  <div class="view-header"><h1 class="view-title">Relatórios</h1></div>

  <div class="section-header"><h2>Últimos 3 Meses</h2></div>
  <div class="grid-3">
    ${months.map(m => {
      const margem = m.receita>0 ? ((m.receita-m.custo)/m.receita)*100 : 0;
      return `<div class="card mb-0">
        <div class="card-title">${m.label}</div>
        <div class="metric"><span class="metric-label">Fornadas</span><span class="metric-value">${m.count}</span></div>
        <div class="metric"><span class="metric-label">Peças</span><span class="metric-value">${m.pecas}</span></div>
        <div class="metric"><span class="metric-label">Receita Est.</span><span class="metric-value text-success">${formatCurrency(m.receita)}</span></div>
        <div class="metric"><span class="metric-label">Custo Total</span><span class="metric-value">${formatCurrency(m.custo)}</span></div>
        <div class="metric"><span class="metric-label">Margem</span><span class="metric-value ${margem>=0?'text-success':'text-danger'}">${margem.toFixed(1)}%</span></div>
      </div>`;
    }).join('')}
  </div>

  <div class="section-header mt-16"><h2>Todas as Fornadas</h2></div>
  ${fornadas.length === 0 ? `<p class="text-muted" style="text-align:center;padding:24px">Nenhuma fornada registrada.</p>` : `
    <div style="display:flex;flex-direction:column;gap:10px">
      ${fornadas.map(f => {
        let tp=0,tr=0,tc=0;
        (f.clientes||[]).forEach(c=>{const o=Calculator.calcularOrcamentoCliente(c,f,settings);tp+=o.total_pecas;tr+=o.total_preco;tc+=o.total_custo;});
        const lucro = tr-tc;
        return `<div class="card" style="margin-bottom:0">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:8px">
            <div>
              <div style="font-weight:700;font-size:.92rem">${formatDate(f.data)} — ${tipoFornada(f.tipo_fornada)}</div>
              <div style="margin-top:4px"><span class="badge badge-${statusClass(f.status)}">${statusLabel(f.status)}</span></div>
            </div>
            <button class="btn btn-sm btn-ghost" onclick="navigate('fornada',{id:'${f.id}'})">${I._w(I.eye,14)}</button>
          </div>
          <div class="info-grid">
            <div class="info-item"><span class="info-label">Peças</span><span class="info-value">${tp}</span></div>
            <div class="info-item"><span class="info-label">Custo Fornada</span><span class="info-value">${formatCurrency(Calculator.calcularCustoFornada(f,settings).total)}</span></div>
            <div class="info-item"><span class="info-label">Receita Est.</span><span class="info-value text-success">${formatCurrency(tr)}</span></div>
            <div class="info-item"><span class="info-label">Lucro Est.</span><span class="info-value ${lucro>=0?'text-success':'text-danger'} font-bold">${formatCurrency(lucro)}</span></div>
          </div>
        </div>`;
      }).join('')}
    </div>
  `}
</div>`;
  },

  /* ── Configurações ── */
  config: () => {
    const s   = Storage.getSettings();
    const tab = state.configTab;
    const tabs = [
      {id:'forno',    label:'Forno'},
      {id:'energia',  label:'Energia & M.O.'},
      {id:'fixos',    label:'Custos Fixos'},
      {id:'materiais',label:'Materiais'},
      {id:'precos',   label:'Margens'}
    ];

    let body = '';

    if (tab === 'forno') body = `
<div class="card form-card">
  <form id="form-config-forno">
    <div class="form-row">
      <div class="form-group"><label>Potência (kW)</label><input type="number" name="potencia_kw" value="${s.forno.potencia_kw}" step="0.1" min="0.1"><small>Total das resistências elétricas</small></div>
      <div class="form-group"><label>Capacidade Total (litros)</label><input type="number" name="capacidade_total_litros" value="${s.forno.capacidade_total_litros}" step="1" min="1"></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label>Capacidade Útil (litros)</label><input type="number" name="capacidade_util_litros" value="${s.forno.capacidade_util_litros}" step="1" min="1"><small>~60–75% do total</small></div>
      <div class="form-group"></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label>Custo das Resistências (R$)</label><input type="number" name="custo_resistencias" value="${s.forno.custo_resistencias}" step="10" min="0"></div>
      <div class="form-group"><label>Vida Útil Resistências (queimas)</label><input type="number" name="vida_util_resistencias_queimas" value="${s.forno.vida_util_resistencias_queimas}" step="10" min="1"></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label>Custo das Placas Refratárias (R$)</label><input type="number" name="custo_placas_refratarias" value="${s.forno.custo_placas_refratarias}" step="10" min="0"></div>
      <div class="form-group"><label>Vida Útil das Placas (queimas)</label><input type="number" name="vida_util_placas_queimas" value="${s.forno.vida_util_placas_queimas}" step="10" min="1"></div>
    </div>
    <div class="form-actions"><button type="submit" class="btn btn-primary">${I._w(I.check,15)} Salvar</button></div>
  </form>
</div>`;

    if (tab === 'energia') body = `
<div class="card form-card">
  <form id="form-config-energia">
    <div class="form-row">
      <div class="form-group"><label>Custo do kWh (R$)</label><input type="number" name="custo_kwh" value="${s.energia.custo_kwh}" step="0.01" min="0"><small>Inclua a bandeira tarifária</small></div>
      <div class="form-group"><label>Valor da Hora de M.O. (R$)</label><input type="number" name="valor_hora" value="${s.mao_de_obra.valor_hora}" step="1" min="0"><small>Seu pró-labore por hora</small></div>
    </div>
    <div class="form-actions"><button type="submit" class="btn btn-primary">${I._w(I.check,15)} Salvar</button></div>
  </form>
</div>`;

    if (tab === 'fixos') body = `
<div class="card form-card">
  <form id="form-config-fixos">
    <div class="form-row">
      <div class="form-group"><label>Total de Custos Fixos por Mês (R$)</label><input type="number" name="custos_fixos_mensais" value="${s.custos_fixos_mensais}" step="10" min="0"><small>Aluguel + luz + internet + manutenção + contador + marketing</small></div>
      <div class="form-group"><label>Média de Fornadas por Mês</label><input type="number" name="media_fornadas_mes" value="${s.media_fornadas_mes}" step="1" min="1"><small>Para rateio por fornada</small></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label>Média de Peças por Mês</label><input type="number" name="media_pecas_mes" value="${s.media_pecas_mes}" step="1" min="1"><small>Para rateio por peça</small></div>
      <div class="form-group"><label>Taxa Mínima de Manuseio por Peça (R$)</label><input type="number" name="taxa_minima_peca" value="${s.taxa_minima_peca}" step="0.5" min="0"></div>
    </div>
    <div class="form-actions"><button type="submit" class="btn btn-primary">${I._w(I.check,15)} Salvar</button></div>
  </form>
</div>`;

    if (tab === 'materiais') body = `
<div class="grid-2">
  <div class="card">
    <div class="card-header">
      <h3>${I._w(I.layers,16)} Argilas</h3>
      <button class="btn btn-sm btn-primary" onclick="openModalMaterial('argila',null)">${I._w(I.plus,13)} Adicionar</button>
    </div>
    ${(s.argilas||[]).map(a => `
      <div class="metric" style="padding:10px 0">
        <div><div style="font-weight:600;font-size:.88rem">${a.nome}</div><div class="text-muted" style="font-size:.78rem">${formatCurrency(a.custo_por_kg)}/kg</div></div>
        <div class="d-flex gap-8">
          <button class="btn btn-sm btn-icon" onclick="openModalMaterial('argila','${a.id}')">${I._w(I.pencil,13)}</button>
          <button class="btn btn-sm btn-danger btn-icon" onclick="removeMaterial('argila','${a.id}')">${I._w(I.trash,13)}</button>
        </div>
      </div>
    `).join('')}
  </div>
  <div class="card">
    <div class="card-header">
      <h3>${I._w(I.layers,16)} Esmaltes</h3>
      <button class="btn btn-sm btn-primary" onclick="openModalMaterial('esmalte',null)">${I._w(I.plus,13)} Adicionar</button>
    </div>
    ${(s.esmaltes||[]).map(e => `
      <div class="metric" style="padding:10px 0">
        <div><div style="font-weight:600;font-size:.88rem">${e.nome}</div><div class="text-muted" style="font-size:.78rem">${formatCurrency(e.custo_por_ml)}/ml</div></div>
        <div class="d-flex gap-8">
          <button class="btn btn-sm btn-icon" onclick="openModalMaterial('esmalte','${e.id}')">${I._w(I.pencil,13)}</button>
          <button class="btn btn-sm btn-danger btn-icon" onclick="removeMaterial('esmalte','${e.id}')">${I._w(I.trash,13)}</button>
        </div>
      </div>
    `).join('')}
  </div>
</div>`;

    if (tab === 'precos') {
      const ex = 50;
      const r  = ex * (1 + s.reserva_quebra_percent/100);
      const m  = r  / (1 - Math.min(s.margem_lucro_percent,99)/100);
      const fi = m  / (1 - Math.min(s.impostos_percent,99)/100);
      body = `
<div class="card form-card">
  <form id="form-config-precos">
    <div class="form-row">
      <div class="form-group"><label>Margem de Lucro (%)</label><input type="number" name="margem_lucro_percent" value="${s.margem_lucro_percent}" step="1" min="0" max="99"><small>Calculada sobre o preço de venda</small></div>
      <div class="form-group"><label>Impostos sobre Faturamento (%)</label><input type="number" name="impostos_percent" value="${s.impostos_percent}" step="0.1" min="0"><small>DAS MEI, Simples Nacional, etc.</small></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label>Taxa Cartão de Crédito (%)</label><input type="number" name="taxa_cartao_credito_percent" value="${s.taxa_cartao_credito_percent}" step="0.1" min="0"></div>
      <div class="form-group"><label>Taxa Cartão de Débito (%)</label><input type="number" name="taxa_cartao_debito_percent" value="${s.taxa_cartao_debito_percent}" step="0.1" min="0"></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label>Reserva para Quebra/Refugo (%)</label><input type="number" name="reserva_quebra_percent" value="${s.reserva_quebra_percent}" step="1" min="0"><small>5–10% recomendado</small></div>
      <div class="form-group"></div>
    </div>
    <div class="info-box">
      <h4>${I._w(I.warning,14)} Exemplo com custo de R$ 50,00</h4>
      <p>+ Reserva ${s.reserva_quebra_percent}% → <strong>${formatCurrency(r)}</strong></p>
      <p>÷ (1 − ${s.margem_lucro_percent}%) → <strong>${formatCurrency(m)}</strong></p>
      <p>÷ (1 − ${s.impostos_percent}%) → Preço final: <strong>${formatCurrency(fi)}</strong></p>
    </div>
    <div class="form-actions"><button type="submit" class="btn btn-primary">${I._w(I.check,15)} Salvar</button></div>
  </form>
</div>`;
    }

    return `
<div class="view">
  <div class="view-header"><h1 class="view-title">Configurações</h1></div>
  <div class="tabs">
    ${tabs.map(t => `<button class="tab ${tab===t.id?'active':''}" onclick="setConfigTab('${t.id}')">${t.label}</button>`).join('')}
  </div>
  ${body}
</div>`;
  }
};

/* ─── Piece card (mobile) ────────────────────────────────────── */
function _pecaCard(pc, fornadaId, clienteId) {
  const p   = pc.peca;
  const cal = pc.calculo;
  const mat = [p.argila_tipo, ...(p.esmaltes||[]).map(e=>e.nome)].filter(Boolean).join(' · ');
  return `
<div class="piece-card">
  <div class="piece-card-header">
    <div>
      <span class="piece-card-title">${p.tipo||'Sem tipo'}</span>
      <span class="piece-card-qty text-muted"> × ${cal.quantidade}</span>
    </div>
    <div class="piece-card-actions">
      <button class="btn btn-sm btn-icon" onclick="openModalEditarPeca('${fornadaId}','${clienteId}','${p.id}')">${I._w(I.pencil,14)}</button>
      <button class="btn btn-sm btn-danger btn-icon" onclick="confirmRemovePeca('${fornadaId}','${clienteId}','${p.id}')">${I._w(I.trash,14)}</button>
    </div>
  </div>
  <div class="piece-card-meta">
    ${p.altura_cm}×${p.largura_cm}×${p.profundidade_cm||p.largura_cm} cm · ${(cal.volume_peca*cal.quantidade).toFixed(2)} L
    ${mat ? ` · ${mat}` : ''}
  </div>
  <div class="piece-card-costs">
    <span class="piece-cost-pill">Custo ${formatCurrency(cal.custo_total)}</span>
    <span class="piece-cost-pill highlight">Preço ${formatCurrency(cal.preco_sugerido)}</span>
    <span class="piece-cost-pill">${formatCurrency(cal.preco_por_un)}/un</span>
  </div>
</div>`;
}

/* ─── Fornada card (mobile list) ─────────────────────────────── */
function _fornadaCard(f, settings) {
  const ocp = Calculator.calcularOcupacaoFornada(f, settings);
  return `
<div class="fornada-item" onclick="navigate('fornada',{id:'${f.id}'})">
  <div class="fornada-item-main">
    <div class="fornada-item-date">${formatDate(f.data)}</div>
    <div class="fornada-item-title">${tipoFornada(f.tipo_fornada)} — Cone ${f.temperatura_cone||'-'}</div>
    <div class="fornada-item-meta">
      <span class="badge badge-${statusClass(f.status)}">${statusLabel(f.status)}</span>
      <span class="fornada-item-tag">${(f.clientes||[]).length} cliente(s)</span>
      <span class="fornada-item-tag">${tipoQueima(f.tipo_queima)}</span>
    </div>
  </div>
  <div class="fornada-item-actions">
    <div class="fornada-item-ocp">
      <div class="progress-bar-mini" style="width:52px">
        <div class="progress-fill" style="width:${ocp.percentual}%;background:${occupationColor(ocp.percentual)}"></div>
      </div>
      <span>${ocp.percentual.toFixed(0)}%</span>
    </div>
    <button class="btn btn-sm btn-danger btn-icon" onclick="event.stopPropagation();confirmDeleteFornada('${f.id}')">${I._w(I.trash,13)}</button>
  </div>
</div>`;
}

/* ─── Fornada table (desktop list) ──────────────────────────── */
function _fornadaTable(fornadas, settings) {
  return `
<div class="table-wrapper">
  <table class="table">
    <thead><tr>
      <th>Data</th><th>Tipo</th><th>Cone</th><th>Queima</th>
      <th>Ocupação</th><th>Clientes</th><th>Custo Est.</th><th>Status</th><th></th>
    </tr></thead>
    <tbody>
      ${fornadas.map(f => {
        const ocp   = Calculator.calcularOcupacaoFornada(f, settings);
        const custo = Calculator.calcularCustoFornada(f, settings);
        return `<tr>
          <td>${formatDate(f.data)}</td>
          <td>${tipoFornada(f.tipo_fornada)}</td>
          <td>C${f.temperatura_cone||'-'}</td>
          <td>${tipoQueima(f.tipo_queima)}</td>
          <td>
            <div class="d-flex align-center gap-8">
              <div class="progress-bar-mini" style="width:72px">
                <div class="progress-fill" style="width:${ocp.percentual}%;background:${occupationColor(ocp.percentual)}"></div>
              </div>
              <small>${ocp.percentual.toFixed(0)}%</small>
            </div>
          </td>
          <td>${(f.clientes||[]).length}</td>
          <td>${formatCurrency(custo.total)}</td>
          <td><span class="badge badge-${statusClass(f.status)}">${statusLabel(f.status)}</span></td>
          <td>
            <div class="d-flex gap-8">
              <button class="btn btn-sm" onclick="navigate('fornada',{id:'${f.id}'})">${I._w(I.eye,13)} Ver</button>
              <button class="btn btn-sm btn-danger btn-icon" onclick="confirmDeleteFornada('${f.id}')">${I._w(I.trash,13)}</button>
            </div>
          </td>
        </tr>`;
      }).join('')}
    </tbody>
  </table>
</div>`;
}

/* ═══════════════════════════════════════════════════════════════
   MODALS
═══════════════════════════════════════════════════════════════ */

function openModalAdicionarCliente(fornadaId) {
  openModal(`
<h2 class="modal-title">Adicionar Cliente</h2>
<form id="form-add-cliente">
  <input type="hidden" name="fornada_id" value="${fornadaId}">
  <div class="form-row">
    <div class="form-group"><label>Nome do Cliente *</label><input type="text" name="nome" required placeholder="Ex: Maria Silva" autofocus></div>
    <div class="form-group"><label>Contato (WhatsApp)</label><input type="tel" name="contato" placeholder="(11) 99999-9999"></div>
  </div>
  <div class="form-actions">
    <button type="button" class="btn" onclick="closeModal()">Cancelar</button>
    <button type="submit" class="btn btn-primary">${I._w(I.check,15)} Adicionar</button>
  </div>
</form>`);
}

function openModalAdicionarPeca(fornadaId, clienteId) {
  _esmalteRows = []; _editingPecaId = null;
  openModal(_pecaFormHtml(fornadaId, clienteId, null), true);
}
function openModalEditarPeca(fornadaId, clienteId, pecaId) {
  const f = Storage.getFornada(fornadaId);
  const c = (f?.clientes||[]).find(c=>c.id===clienteId);
  const p = (c?.pecas||[]).find(p=>p.id===pecaId);
  if (!p) return;
  _esmalteRows   = (p.esmaltes||[]).map(e=>({id:Date.now()+Math.random(),nome:e.nome,quantidade_ml:e.quantidade_ml}));
  _editingPecaId = pecaId;
  openModal(_pecaFormHtml(fornadaId, clienteId, p), true);
}

function _pecaFormHtml(fornadaId, clienteId, peca) {
  const s    = Storage.getSettings();
  const v    = peca || {};
  const edit = !!peca;
  const argilaOpts = (s.argilas||[]).map(a =>
    `<option value="${a.nome}" ${a.nome===v.argila_tipo?'selected':''}>${a.nome} (${formatCurrency(a.custo_por_kg)}/kg)</option>`
  ).join('');
  return `
<h2 class="modal-title">${edit?'Editar':'Adicionar'} Peça</h2>
<form id="form-peca">
  <input type="hidden" name="fornada_id" value="${fornadaId}">
  <input type="hidden" name="cliente_id" value="${clienteId}">
  <div class="form-row">
    <div class="form-group"><label>Tipo de Peça *</label><input type="text" name="tipo" required placeholder="Ex: Caneca, Tigela…" value="${v.tipo||''}"></div>
    <div class="form-group"><label>Quantidade *</label><input type="number" name="quantidade" value="${v.quantidade||1}" min="1" required></div>
  </div>
  <div class="form-row">
    <div class="form-group"><label>Altura (cm) *</label><input type="number" name="altura_cm" value="${v.altura_cm||''}" step="0.1" min="0.1" required placeholder="Ex: 10"></div>
    <div class="form-group"><label>Largura / Diâmetro (cm) *</label><input type="number" name="largura_cm" value="${v.largura_cm||''}" step="0.1" min="0.1" required placeholder="Ex: 8"></div>
  </div>
  <div class="form-row">
    <div class="form-group"><label>Profundidade (cm) <small style="text-transform:none;font-weight:400">(vazio = peça redonda)</small></label><input type="number" name="profundidade_cm" value="${v.profundidade_cm||''}" step="0.1" min="0" placeholder="Opcional"></div>
    <div class="form-group"><label>Argila</label><select name="argila_tipo"><option value="">— Sem argila —</option>${argilaOpts}</select></div>
  </div>
  <div class="form-row">
    <div class="form-group"><label>Quantidade de Argila (kg)</label><input type="number" name="argila_kg" value="${v.argila_kg||''}" step="0.05" min="0" placeholder="0,00"></div>
    <div class="form-group"></div>
  </div>

  <div class="form-group">
    <label>Esmaltes Utilizados</label>
    <div id="esmalte-rows" class="esmalte-rows-container"></div>
    <button type="button" class="btn btn-sm add-esmalte-btn" onclick="addEsmalteRow()">${I._w(I.plus,13)} Esmalte</button>
  </div>

  <div class="form-row">
    <div class="form-group"><label>Tempo Modelagem (min)</label><input type="number" name="tempo_modelagem_min" value="${v.tempo_modelagem_min||0}" min="0"></div>
    <div class="form-group"><label>Tempo Acabamento (min)</label><input type="number" name="tempo_acabamento_min" value="${v.tempo_acabamento_min||0}" min="0"></div>
  </div>
  <div class="form-row">
    <div class="form-group"><label>Tempo Esmaltação (min)</label><input type="number" name="tempo_esmaltacao_min" value="${v.tempo_esmaltacao_min||0}" min="0"></div>
    <div class="form-group"></div>
  </div>
  <div class="form-row single">
    <div class="form-group"><label>Observações</label><textarea name="observacoes" rows="2" placeholder="Cor específica, referência, etc.">${v.observacoes||''}</textarea></div>
  </div>
  <div class="form-actions">
    <button type="button" class="btn" onclick="closeModal()">Cancelar</button>
    <button type="submit" class="btn btn-primary">${I._w(I.check,15)} ${edit?'Salvar':'Adicionar Peça'}</button>
  </div>
</form>`;
}

function addEsmalteRow(nome='', quantidade_ml='') {
  const s  = Storage.getSettings();
  const id = Date.now() + Math.floor(Math.random()*9999);
  _esmalteRows.push({id, nome, quantidade_ml});
  _renderEsmalteRows(s);
}
function removeEsmalteRow(id) {
  _esmalteRows = _esmalteRows.filter(r => r.id !== id);
  _renderEsmalteRows(Storage.getSettings());
}
function _renderEsmalteRows(settings) {
  const c = document.getElementById('esmalte-rows');
  if (!c) return;
  c.innerHTML = _esmalteRows.map(row => `
<div class="esmalte-row">
  <select onchange="_upERow(${row.id},'nome',this.value)">
    <option value="">Selecione…</option>
    ${(settings.esmaltes||[]).map(e=>`<option value="${e.nome}" ${e.nome===row.nome?'selected':''}>${e.nome} (${formatCurrency(e.custo_por_ml)}/ml)</option>`).join('')}
  </select>
  <input type="number" placeholder="ml" value="${row.quantidade_ml}" min="0" step="5" onchange="_upERow(${row.id},'quantidade_ml',this.value)">
  <button type="button" class="btn btn-sm btn-danger btn-icon" onclick="removeEsmalteRow(${row.id})">${I._w(I.trash,13)}</button>
</div>`).join('');
}
function _upERow(id, field, value) {
  const r = _esmalteRows.find(r => r.id === id);
  if (r) r[field] = value;
}

/* ── Status modal ── */
function openModalStatus(fornadaId) {
  const f = Storage.getFornada(fornadaId);
  if (!f) return;
  const opts = [
    ['aberta',    'Aberta',      'warning'],
    ['em_queima', 'Em Queima',   'info'],
    ['concluida', 'Concluída',   'success'],
    ['cancelada', 'Cancelada',   'neutral']
  ];
  openModal(`
<h2 class="modal-title">Alterar Status</h2>
<div class="status-btn-list">
  ${opts.map(([val,label,cls]) => `
    <button type="button" class="status-btn ${f.status===val?'current':''}" onclick="setFornadaStatus('${fornadaId}','${val}')">
      <span class="badge badge-${cls}">${label}</span>
      <span class="status-btn-label">${f.status===val?'Status atual':''}</span>
      ${f.status===val?`<span class="status-btn-check">${I._w(I.check,18)}</span>`:''}
    </button>
  `).join('')}
</div>`);
}
function setFornadaStatus(fornadaId, status) {
  const f = Storage.getFornada(fornadaId);
  if (!f) return;
  f.status = status;
  Storage.saveFornada(f);
  closeModal();
  navigate('fornada', {id: fornadaId});
  showToast('Status atualizado.', 'success');
}

/* ── Edit fornada ── */
function openModalEditFornada(fornadaId) {
  const f = Storage.getFornada(fornadaId);
  if (!f) return;
  openModal(`
<h2 class="modal-title">Editar Fornada</h2>
<form id="form-edit-fornada">
  <input type="hidden" name="id" value="${f.id}">
  <div class="form-row">
    <div class="form-group"><label>Data</label><input type="date" name="data" value="${f.data}" required></div>
    <div class="form-group"><label>Tipo</label><select name="tipo_fornada">
      <option value="biscoito" ${f.tipo_fornada==='biscoito'?'selected':''}>Biscoito</option>
      <option value="esmalte"  ${f.tipo_fornada==='esmalte' ?'selected':''}>Esmalte</option>
      <option value="decorativa" ${f.tipo_fornada==='decorativa'?'selected':''}>Decorativa</option>
    </select></div>
  </div>
  <div class="form-row">
    <div class="form-group"><label>Cone</label><select name="temperatura_cone">
      ${['022','06','04','02','6','9','10'].map(c=>`<option value="${c}" ${f.temperatura_cone===c?'selected':''}>${c}</option>`).join('')}
    </select></div>
    <div class="form-group"><label>Tipo de Queima</label><select name="tipo_queima">
      <option value="oxidacao" ${f.tipo_queima==='oxidacao'?'selected':''}>Oxidação</option>
      <option value="reducao"  ${f.tipo_queima==='reducao' ?'selected':''}>Redução</option>
      <option value="raku"     ${f.tipo_queima==='raku'    ?'selected':''}>Raku</option>
    </select></div>
  </div>
  <div class="form-row">
    <div class="form-group"><label>Duração da Queima (h)</label><input type="number" name="tempo_queima_horas" value="${f.tempo_queima_horas||8}" step="0.5" min="1"></div>
    <div class="form-group"><label>M.O. Enfornar (h)</label><input type="number" name="horas_mao_obra_enfornar" value="${f.horas_mao_obra_enfornar||2}" step="0.5" min="0"></div>
  </div>
  <div class="form-row single">
    <div class="form-group"><label>Observações</label><textarea name="observacoes" rows="2">${f.observacoes||''}</textarea></div>
  </div>
  <div class="form-actions">
    <button type="button" class="btn" onclick="closeModal()">Cancelar</button>
    <button type="submit" class="btn btn-primary">${I._w(I.check,15)} Salvar</button>
  </div>
</form>`);
}

/* ── Material modal ── */
function openModalMaterial(tipo, id) {
  const s    = Storage.getSettings();
  const list = tipo==='argila' ? (s.argilas||[]) : (s.esmaltes||[]);
  const item = id ? list.find(x=>x.id===id) : null;
  const fn   = tipo==='argila' ? 'custo_por_kg' : 'custo_por_ml';
  const fl   = tipo==='argila' ? 'Custo por kg (R$)' : 'Custo por ml (R$)';
  const fv   = item ? item[fn] : '';
  openModal(`
<h2 class="modal-title">${item?'Editar':'Adicionar'} ${tipo==='argila'?'Argila':'Esmalte'}</h2>
<form id="form-material">
  <input type="hidden" name="tipo" value="${tipo}">
  <input type="hidden" name="id" value="${id||''}">
  <div class="form-row single">
    <div class="form-group"><label>Nome *</label><input type="text" name="nome" required value="${item?.nome||''}" autofocus></div>
  </div>
  <div class="form-row single">
    <div class="form-group"><label>${fl} *</label><input type="number" name="${fn}" required value="${fv}" step="${tipo==='argila'?'0.5':'0.01'}" min="0"></div>
  </div>
  <div class="form-actions">
    <button type="button" class="btn" onclick="closeModal()">Cancelar</button>
    <button type="submit" class="btn btn-primary">${I._w(I.check,15)} Salvar</button>
  </div>
</form>`);
}
function removeMaterial(tipo, id) {
  if (!confirm('Remover este item?')) return;
  const s = Storage.getSettings();
  if (tipo==='argila') s.argilas  = (s.argilas ||[]).filter(x=>x.id!==id);
  else                 s.esmaltes = (s.esmaltes||[]).filter(x=>x.id!==id);
  Storage.saveSettings(s);
  render();
  showToast('Item removido.', 'success');
}

/* ═══════════════════════════════════════════════════════════════
   BIND EVENTS
═══════════════════════════════════════════════════════════════ */
function bindViewEvents() {
  /* Nova fornada */
  const fNova = document.getElementById('form-nova-fornada');
  if (fNova) fNova.addEventListener('submit', e => {
    e.preventDefault();
    const d = getFormData(e.target);
    const f = {
      id: Storage.generateId(), data: d.data,
      tipo_fornada: d.tipo_fornada, temperatura_cone: d.temperatura_cone,
      tipo_queima: d.tipo_queima,
      tempo_queima_horas:    parseNum(d.tempo_queima_horas, 8),
      horas_mao_obra_enfornar: parseNum(d.horas_mao_obra_enfornar, 2),
      observacoes: d.observacoes||'', status: 'aberta', clientes: []
    };
    Storage.saveFornada(f);
    showToast('Fornada criada!', 'success');
    navigate('fornada', {id: f.id});
  });

  /* Config — forno */
  const fForno = document.getElementById('form-config-forno');
  if (fForno) fForno.addEventListener('submit', e => {
    e.preventDefault();
    const d = getFormData(e.target); const s = Storage.getSettings();
    s.forno.potencia_kw                    = parseNum(d.potencia_kw);
    s.forno.capacidade_total_litros        = parseNum(d.capacidade_total_litros);
    s.forno.capacidade_util_litros         = parseNum(d.capacidade_util_litros);
    s.forno.custo_resistencias             = parseNum(d.custo_resistencias);
    s.forno.vida_util_resistencias_queimas = parseNum(d.vida_util_resistencias_queimas, 1);
    s.forno.custo_placas_refratarias       = parseNum(d.custo_placas_refratarias);
    s.forno.vida_util_placas_queimas       = parseNum(d.vida_util_placas_queimas, 1);
    Storage.saveSettings(s); showToast('Forno salvo.', 'success');
  });

  /* Config — energia */
  const fEnerg = document.getElementById('form-config-energia');
  if (fEnerg) fEnerg.addEventListener('submit', e => {
    e.preventDefault();
    const d = getFormData(e.target); const s = Storage.getSettings();
    s.energia.custo_kwh      = parseNum(d.custo_kwh);
    s.mao_de_obra.valor_hora = parseNum(d.valor_hora);
    Storage.saveSettings(s); showToast('Energia e M.O. salvos.', 'success');
  });

  /* Config — fixos */
  const fFixos = document.getElementById('form-config-fixos');
  if (fFixos) fFixos.addEventListener('submit', e => {
    e.preventDefault();
    const d = getFormData(e.target); const s = Storage.getSettings();
    s.custos_fixos_mensais = parseNum(d.custos_fixos_mensais);
    s.media_fornadas_mes   = parseNum(d.media_fornadas_mes, 1);
    s.media_pecas_mes      = parseNum(d.media_pecas_mes, 1);
    s.taxa_minima_peca     = parseNum(d.taxa_minima_peca);
    Storage.saveSettings(s); showToast('Custos fixos salvos.', 'success');
  });

  /* Config — preços */
  const fPrec = document.getElementById('form-config-precos');
  if (fPrec) fPrec.addEventListener('submit', e => {
    e.preventDefault();
    const d = getFormData(e.target); const s = Storage.getSettings();
    s.margem_lucro_percent        = parseNum(d.margem_lucro_percent);
    s.impostos_percent            = parseNum(d.impostos_percent);
    s.taxa_cartao_credito_percent = parseNum(d.taxa_cartao_credito_percent);
    s.taxa_cartao_debito_percent  = parseNum(d.taxa_cartao_debito_percent);
    s.reserva_quebra_percent      = parseNum(d.reserva_quebra_percent);
    Storage.saveSettings(s); render(); showToast('Margens e impostos salvos.', 'success');
  });
}

function bindModalEvents() {
  /* Add client */
  const fCli = document.getElementById('form-add-cliente');
  if (fCli) fCli.addEventListener('submit', e => {
    e.preventDefault();
    const d = getFormData(e.target);
    const f = Storage.getFornada(d.fornada_id);
    if (!f) return;
    (f.clientes = f.clientes||[]).push({id: Storage.generateId(), nome: d.nome.trim(), contato: d.contato.trim(), pecas: []});
    Storage.saveFornada(f);
    closeModal(); navigate('fornada', {id: d.fornada_id}); showToast('Cliente adicionado.', 'success');
  });

  /* Add/edit piece */
  const fPeca = document.getElementById('form-peca');
  if (fPeca) fPeca.addEventListener('submit', e => {
    e.preventDefault();
    const d = getFormData(e.target);
    const f = Storage.getFornada(d.fornada_id);
    const c = (f?.clientes||[]).find(c=>c.id===d.cliente_id);
    if (!f||!c) return;
    const peca = {
      id:                   _editingPecaId || Storage.generateId(),
      tipo:                 d.tipo.trim(),
      quantidade:           parseInt(d.quantidade)||1,
      altura_cm:            parseNum(d.altura_cm),
      largura_cm:           parseNum(d.largura_cm),
      profundidade_cm:      d.profundidade_cm ? parseNum(d.profundidade_cm) : null,
      argila_tipo:          d.argila_tipo||null,
      argila_kg:            d.argila_kg ? parseNum(d.argila_kg) : null,
      esmaltes:             _esmalteRows.filter(r=>r.nome).map(r=>({nome:r.nome,quantidade_ml:parseNum(r.quantidade_ml)})),
      tempo_modelagem_min:  parseNum(d.tempo_modelagem_min),
      tempo_acabamento_min: parseNum(d.tempo_acabamento_min),
      tempo_esmaltacao_min: parseNum(d.tempo_esmaltacao_min),
      observacoes:          d.observacoes||''
    };
    if (_editingPecaId) {
      const idx = c.pecas.findIndex(p=>p.id===_editingPecaId);
      if (idx>=0) c.pecas[idx]=peca;
    } else {
      (c.pecas=c.pecas||[]).push(peca);
    }
    Storage.saveFornada(f);
    closeModal(); navigate('fornada',{id:d.fornada_id});
    showToast(`Peça ${_editingPecaId?'atualizada':'adicionada'}.`, 'success');
  });

  /* Edit fornada */
  const fEFo = document.getElementById('form-edit-fornada');
  if (fEFo) fEFo.addEventListener('submit', e => {
    e.preventDefault();
    const d = getFormData(e.target);
    const f = Storage.getFornada(d.id);
    if (!f) return;
    Object.assign(f, {
      data: d.data, tipo_fornada: d.tipo_fornada,
      temperatura_cone: d.temperatura_cone, tipo_queima: d.tipo_queima,
      tempo_queima_horas:    parseNum(d.tempo_queima_horas, 8),
      horas_mao_obra_enfornar: parseNum(d.horas_mao_obra_enfornar, 2),
      observacoes: d.observacoes||''
    });
    Storage.saveFornada(f);
    closeModal(); navigate('fornada',{id:f.id}); showToast('Fornada atualizada.', 'success');
  });

  /* Material */
  const fMat = document.getElementById('form-material');
  if (fMat) fMat.addEventListener('submit', e => {
    e.preventDefault();
    const d = getFormData(e.target); const s = Storage.getSettings();
    const key = d.tipo==='argila' ? 'argilas' : 'esmaltes';
    const fn  = d.tipo==='argila' ? 'custo_por_kg' : 'custo_por_ml';
    const item = {nome: d.nome.trim(), [fn]: parseNum(d[fn])};
    if (d.id) {
      const idx = s[key].findIndex(x=>x.id===d.id);
      if (idx>=0) { item.id=d.id; s[key][idx]=item; }
    } else {
      item.id = Storage.generateId(); s[key].push(item);
    }
    Storage.saveSettings(s);
    closeModal(); render(); showToast('Material salvo.', 'success');
  });
}

/* ─── Confirm helpers ────────────────────────────────────────── */
function confirmDeleteFornada(id) {
  if (!confirm('Excluir esta fornada e todos os dados? Não pode ser desfeito.')) return;
  Storage.deleteFornada(id); navigate('fornadas'); showToast('Fornada excluída.');
}
function confirmRemoveCliente(fornadaId, clienteId) {
  if (!confirm('Remover este cliente e todas as suas peças?')) return;
  const f = Storage.getFornada(fornadaId);
  if (!f) return;
  f.clientes = (f.clientes||[]).filter(c=>c.id!==clienteId);
  Storage.saveFornada(f); navigate('fornada',{id:fornadaId}); showToast('Cliente removido.');
}
function confirmRemovePeca(fornadaId, clienteId, pecaId) {
  if (!confirm('Remover esta peça?')) return;
  const f = Storage.getFornada(fornadaId);
  const c = (f?.clientes||[]).find(c=>c.id===clienteId);
  if (!c) return;
  c.pecas = (c.pecas||[]).filter(p=>p.id!==pecaId);
  Storage.saveFornada(f); navigate('fornada',{id:fornadaId}); showToast('Peça removida.');
}

function setConfigTab(tab) { state.configTab = tab; render(); }

/* ═══════════════════════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  parseHash();
  window.addEventListener('popstate', () => { parseHash(); render(); });

  /* Sidebar nav */
  document.querySelectorAll('.nav-item').forEach(el => {
    el.addEventListener('click', e => { e.preventDefault(); navigate(el.dataset.route); });
  });

  /* Bottom nav */
  document.querySelectorAll('.bnav-item').forEach(el => {
    el.addEventListener('click', () => navigate(el.dataset.route));
  });

  /* Modal close */
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
  });

  render();

  if (!Storage.get('settings')) {
    setTimeout(() => showToast('Bem-vindo! Configure o forno em Configurações antes de começar.', 'info', 5000), 800);
  }
});
