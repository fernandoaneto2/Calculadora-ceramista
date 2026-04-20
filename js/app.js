/* ─── State ──────────────────────────────────────────────────── */
const state = {
  route:       'dashboard',
  routeParams: {},
  configTab:   'forno'
};

/* ─── Esmalte rows (modal state) ─────────────────────────────── */
let _esmalteRows = [];
let _editingPecaId = null;

/* ─── Utilities ──────────────────────────────────────────────── */
function formatCurrency(v) {
  return 'R$ ' + (parseFloat(v) || 0).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
function formatDate(s) {
  if (!s) return '-';
  const d = new Date(s + 'T00:00:00');
  return d.toLocaleDateString('pt-BR');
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
  const fd = new FormData(formEl);
  const obj = {};
  for (const [k, v] of fd.entries()) obj[k] = v;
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
  const overlay = document.getElementById('modal-overlay');
  const box     = document.getElementById('modal-box');
  document.getElementById('modal-content').innerHTML = html;
  overlay.classList.remove('hidden');
  box.style.maxWidth = large ? '780px' : '600px';
  bindModalEvents();
}
function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
  document.getElementById('modal-content').innerHTML = '';
  _esmalteRows  = [];
  _editingPecaId = null;
}

/* ─── Router ─────────────────────────────────────────────────── */
function navigate(route, params = {}) {
  state.route       = route;
  state.routeParams = params || {};
  const hash = route + (params && params.id ? '/' + params.id : '');
  history.pushState(null, '', '#' + hash);
  render();
}

function parseHash() {
  const hash  = window.location.hash.replace('#', '').trim();
  const parts = hash.split('/');
  state.route       = parts[0] || 'dashboard';
  state.routeParams = { id: parts[1] };
}

function updateNavActive() {
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.route === state.route);
  });
  const titles = {
    dashboard:    'Dashboard',
    fornadas:     'Fornadas',
    'nova-fornada': 'Nova Fornada',
    fornada:      'Detalhe da Fornada',
    clientes:     'Clientes',
    relatorios:   'Relatórios',
    config:       'Configurações'
  };
  document.getElementById('top-bar-title').textContent = titles[state.route] || '';
}

/* ─── Render ─────────────────────────────────────────────────── */
function render() {
  const container = document.getElementById('main-content');
  const vFn = views[state.route];
  container.innerHTML = vFn ? vFn(state.routeParams) : '<div class="view"><p>Página não encontrada.</p></div>';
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
      const d = new Date(f.data + 'T00:00:00');
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });

    let totalPecas = 0, totalReceita = 0;
    thisMo.forEach(f => {
      (f.clientes || []).forEach(c => {
        const orc = Calculator.calcularOrcamentoCliente(c, f, settings);
        totalPecas   += orc.total_pecas;
        totalReceita += orc.total_preco;
      });
    });

    const recent = fornadas.slice(0, 6);

    return `
<div class="view">
  <div class="view-header">
    <h1 class="view-title">Dashboard</h1>
    <button class="btn btn-primary" onclick="navigate('nova-fornada')">+ Nova Fornada</button>
  </div>

  <div class="stats-grid">
    <div class="stat-card">
      <div class="stat-icon" style="background:#fde8d8">🔥</div>
      <div class="stat-info">
        <div class="stat-value">${abertas}</div>
        <div class="stat-label">Fornadas em Aberto</div>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-icon" style="background:#d4edda">⚱️</div>
      <div class="stat-info">
        <div class="stat-value">${totalPecas}</div>
        <div class="stat-label">Peças neste Mês</div>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-icon" style="background:#fff3cd">💰</div>
      <div class="stat-info">
        <div class="stat-value" style="font-size:1.2rem">${formatCurrency(totalReceita)}</div>
        <div class="stat-label">Receita Est. do Mês</div>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-icon" style="background:#d1ecf1">📋</div>
      <div class="stat-info">
        <div class="stat-value">${fornadas.filter(f => f.status === 'concluida').length}</div>
        <div class="stat-label">Fornadas Concluídas</div>
      </div>
    </div>
  </div>

  <div class="section-header">
    <h2>Fornadas Recentes</h2>
    <a href="#fornadas" onclick="navigate('fornadas');return false" class="btn btn-sm">Ver todas →</a>
  </div>

  ${recent.length === 0 ? `
    <div class="empty-state">
      <div class="empty-icon">🔥</div>
      <h3>Nenhuma fornada ainda</h3>
      <p>Crie sua primeira fornada para começar.</p>
      <button class="btn btn-primary" onclick="navigate('nova-fornada')">Criar Primeira Fornada</button>
    </div>
  ` : `
    <div class="card" style="padding:0;overflow:hidden">
      <div class="table-wrapper">
        <table class="table">
          <thead>
            <tr>
              <th>Data</th><th>Tipo</th><th>Cone</th>
              <th>Ocupação</th><th>Clientes</th><th>Status</th><th></th>
            </tr>
          </thead>
          <tbody>
            ${recent.map(f => {
              const ocp = Calculator.calcularOcupacaoFornada(f, settings);
              return `<tr>
                <td>${formatDate(f.data)}</td>
                <td>${tipoFornada(f.tipo_fornada)}</td>
                <td>C${f.temperatura_cone || '-'}</td>
                <td>
                  <div class="d-flex align-center gap-8">
                    <div class="progress-bar-mini" style="width:72px">
                      <div class="progress-fill" style="width:${ocp.percentual}%;background:${occupationColor(ocp.percentual)}"></div>
                    </div>
                    <small>${ocp.percentual.toFixed(0)}%</small>
                  </div>
                </td>
                <td>${(f.clientes || []).length}</td>
                <td><span class="badge badge-${statusClass(f.status)}">${statusLabel(f.status)}</span></td>
                <td><button class="btn btn-sm" onclick="navigate('fornada',{id:'${f.id}'})">Ver</button></td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `}
</div>`;
  },

  /* ── Nova Fornada ── */
  'nova-fornada': () => `
<div class="view">
  <div class="view-header">
    <button class="btn btn-ghost" onclick="navigate('fornadas')">← Voltar</button>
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
        <button type="submit" class="btn btn-primary">Criar Fornada</button>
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
    <button class="btn btn-primary" onclick="navigate('nova-fornada')">+ Nova Fornada</button>
  </div>
  ${fornadas.length === 0 ? `
    <div class="empty-state">
      <div class="empty-icon">🔥</div>
      <h3>Nenhuma fornada registrada</h3>
      <p>Crie uma fornada para começar a calcular preços.</p>
      <button class="btn btn-primary" onclick="navigate('nova-fornada')">Criar Primeira Fornada</button>
    </div>
  ` : `
    <div class="card" style="padding:0;overflow:hidden">
      <div class="table-wrapper">
        <table class="table">
          <thead>
            <tr>
              <th>Data</th><th>Tipo</th><th>Cone</th><th>Queima</th>
              <th>Ocupação</th><th>Clientes</th><th>Custo Est.</th><th>Status</th><th>Ações</th>
            </tr>
          </thead>
          <tbody>
            ${fornadas.map(f => {
              const ocp  = Calculator.calcularOcupacaoFornada(f, settings);
              const custo = Calculator.calcularCustoFornada(f, settings);
              return `<tr>
                <td>${formatDate(f.data)}</td>
                <td>${tipoFornada(f.tipo_fornada)}</td>
                <td>C${f.temperatura_cone || '-'}</td>
                <td>${tipoQueima(f.tipo_queima)}</td>
                <td>
                  <div class="d-flex align-center gap-8">
                    <div class="progress-bar-mini" style="width:72px">
                      <div class="progress-fill" style="width:${ocp.percentual}%;background:${occupationColor(ocp.percentual)}"></div>
                    </div>
                    <small>${ocp.percentual.toFixed(0)}%</small>
                  </div>
                </td>
                <td>${(f.clientes || []).length}</td>
                <td>${formatCurrency(custo.total)}</td>
                <td><span class="badge badge-${statusClass(f.status)}">${statusLabel(f.status)}</span></td>
                <td>
                  <div class="d-flex gap-8">
                    <button class="btn btn-sm" onclick="navigate('fornada',{id:'${f.id}'})">Ver</button>
                    <button class="btn btn-sm btn-danger" onclick="confirmDeleteFornada('${f.id}')">×</button>
                  </div>
                </td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `}
</div>`;
  },

  /* ── Fornada detail ── */
  fornada: (params) => {
    const settings = Storage.getSettings();
    const fornada  = Storage.getFornada(params.id);
    if (!fornada) return `<div class="view"><p>Fornada não encontrada.</p> <button class="btn" onclick="navigate('fornadas')">← Voltar</button></div>`;

    const ocp   = Calculator.calcularOcupacaoFornada(fornada, settings);
    const custo = Calculator.calcularCustoFornada(fornada, settings);

    const clientesHtml = (fornada.clientes || []).map(c => {
      const orc = Calculator.calcularOrcamentoCliente(c, fornada, settings);
      return `
<div class="card client-card">
  <div class="card-header">
    <div>
      <h3 style="margin:0">${c.nome}</h3>
      ${c.contato ? `<small class="text-muted">${c.contato}</small>` : ''}
    </div>
    <div class="d-flex gap-8 align-center">
      <span class="text-muted" style="font-size:.85rem">${orc.total_volume.toFixed(2)} L · ${orc.total_pecas} peça(s)</span>
      <strong class="text-primary">${formatCurrency(orc.total_preco)}</strong>
      <button class="btn btn-sm btn-primary" onclick="openModalAdicionarPeca('${fornada.id}','${c.id}')">+ Peça</button>
      <button class="btn btn-sm btn-danger" onclick="confirmRemoveCliente('${fornada.id}','${c.id}')">×</button>
    </div>
  </div>
  ${orc.pecas_calculadas.length === 0 ? `
    <p class="text-muted" style="text-align:center;padding:16px 0">Nenhuma peça adicionada.</p>
  ` : `
    <div class="table-wrapper">
      <table class="table table-sm">
        <thead>
          <tr>
            <th>Tipo</th><th>Qtd</th><th>A×L×P (cm)</th><th>Vol.</th>
            <th>Argila</th><th>Queima</th><th>Material</th><th>M.O.</th>
            <th>Custo Total</th><th>Preço Sug.</th><th>/ unid.</th><th></th>
          </tr>
        </thead>
        <tbody>
          ${orc.pecas_calculadas.map(pc => `<tr>
            <td>${pc.peca.tipo || '-'}</td>
            <td>${pc.calculo.quantidade}</td>
            <td>${pc.peca.altura_cm}×${pc.peca.largura_cm}×${pc.peca.profundidade_cm || pc.peca.largura_cm}</td>
            <td>${(pc.calculo.volume_peca * pc.calculo.quantidade).toFixed(2)} L</td>
            <td>${pc.peca.argila_tipo || '-'}${pc.peca.argila_kg ? ' · '+pc.peca.argila_kg+'kg' : ''}</td>
            <td>${formatCurrency(pc.calculo.custo_queima)}</td>
            <td>${formatCurrency(pc.calculo.custo_material)}</td>
            <td>${formatCurrency(pc.calculo.custo_mao_obra)}</td>
            <td>${formatCurrency(pc.calculo.custo_total)}</td>
            <td><strong>${formatCurrency(pc.calculo.preco_sugerido)}</strong></td>
            <td class="text-muted">${formatCurrency(pc.calculo.preco_por_un)}</td>
            <td>
              <div class="d-flex gap-8">
                <button class="btn btn-sm" onclick="openModalEditarPeca('${fornada.id}','${c.id}','${pc.peca.id}')">✎</button>
                <button class="btn btn-sm btn-danger" onclick="confirmRemovePeca('${fornada.id}','${c.id}','${pc.peca.id}')">×</button>
              </div>
            </td>
          </tr>`).join('')}
        </tbody>
        <tfoot>
          <tr>
            <td colspan="3"><strong>Total</strong></td>
            <td><strong>${orc.total_volume.toFixed(2)} L</strong></td>
            <td></td>
            <td colspan="4"><strong>Custo: ${formatCurrency(orc.total_custo)}</strong></td>
            <td colspan="2"><strong>Preço: ${formatCurrency(orc.total_preco)}</strong></td>
            <td></td>
          </tr>
        </tfoot>
      </table>
    </div>
  `}
</div>`;
    }).join('');

    return `
<div class="view">
  <div class="view-header">
    <button class="btn btn-ghost" onclick="navigate('fornadas')">← Voltar</button>
    <h1 class="view-title">Fornada — ${formatDate(fornada.data)}</h1>
    <span class="badge badge-${statusClass(fornada.status)}">${statusLabel(fornada.status)}</span>
    <button class="btn btn-sm" onclick="openModalStatus('${fornada.id}')">Alterar Status</button>
  </div>

  <div class="grid-2">
    <div class="card">
      <div class="card-header">
        <h3>Informações</h3>
        <button class="btn btn-sm" onclick="openModalEditFornada('${fornada.id}')">Editar</button>
      </div>
      <div class="info-grid">
        <div class="info-item">
          <span class="info-label">Tipo</span>
          <span class="info-value">${tipoFornada(fornada.tipo_fornada)}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Cone</span>
          <span class="info-value">Cone ${fornada.temperatura_cone || '-'}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Queima</span>
          <span class="info-value">${tipoQueima(fornada.tipo_queima)}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Duração</span>
          <span class="info-value">${fornada.tempo_queima_horas || '-'} h</span>
        </div>
      </div>
      ${fornada.observacoes ? `<p class="text-muted mt-16" style="font-size:.88rem">${fornada.observacoes}</p>` : ''}
    </div>

    <div class="card">
      <div class="card-header"><h3>Ocupação do Forno</h3></div>
      <div class="occupation-gauge">
        <div class="gauge-track">
          <div class="gauge-fill" style="width:${ocp.percentual}%;background:${occupationColor(ocp.percentual)}"></div>
        </div>
        <div class="gauge-info">
          <span class="gauge-percent">${ocp.percentual.toFixed(1)}%</span>
          <span class="gauge-detail">${ocp.volume_ocupado.toFixed(2)} L / ${ocp.capacidade_util} L úteis</span>
        </div>
      </div>
      <div class="cost-breakdown">
        <h4>Custo desta Fornada</h4>
        <div class="cost-row"><span>Energia (${custo.kWh_consumidos.toFixed(1)} kWh)</span><span>${formatCurrency(custo.energia)}</span></div>
        <div class="cost-row"><span>Desgaste (resistências + placas)</span><span>${formatCurrency(custo.desgaste)}</span></div>
        <div class="cost-row"><span>Mão de obra (enfornar/desenfornar)</span><span>${formatCurrency(custo.mao_obra)}</span></div>
        <div class="cost-row"><span>Custos fixos rateados</span><span>${formatCurrency(custo.fixos)}</span></div>
        <div class="cost-row cost-total"><span>Total da Fornada</span><span>${formatCurrency(custo.total)}</span></div>
      </div>
    </div>
  </div>

  <div class="section-header">
    <h2>Clientes (${(fornada.clientes || []).length})</h2>
    <button class="btn btn-primary" onclick="openModalAdicionarCliente('${fornada.id}')">+ Adicionar Cliente</button>
  </div>

  ${(fornada.clientes || []).length === 0 ? `
    <div class="empty-state">
      <p>Nenhum cliente nesta fornada ainda.</p>
      <button class="btn btn-primary" onclick="openModalAdicionarCliente('${fornada.id}')">+ Adicionar Cliente</button>
    </div>
  ` : clientesHtml}
</div>`;
  },

  /* ── Clientes ── */
  clientes: () => {
    const settings = Storage.getSettings();
    const fornadas = Storage.getFornadas();

    const map = {};
    fornadas.forEach(f => {
      (f.clientes || []).forEach(c => {
        const key = (c.nome || '').toLowerCase().trim() + '|' + (c.contato || '').trim();
        if (!map[key]) map[key] = { nome: c.nome, contato: c.contato || '', fornadas: 0, pecas: 0, preco: 0 };
        const orc = Calculator.calcularOrcamentoCliente(c, f, settings);
        map[key].fornadas++;
        map[key].pecas  += orc.total_pecas;
        map[key].preco  += orc.total_preco;
      });
    });
    const clientes = Object.values(map).sort((a, b) => a.nome.localeCompare(b.nome));

    return `
<div class="view">
  <div class="view-header"><h1 class="view-title">Clientes</h1></div>
  ${clientes.length === 0 ? `
    <div class="empty-state">
      <div class="empty-icon">👥</div>
      <h3>Nenhum cliente ainda</h3>
      <p>Os clientes aparecem aqui conforme são adicionados às fornadas.</p>
    </div>
  ` : `
    <div class="card" style="padding:0;overflow:hidden">
      <div class="table-wrapper">
        <table class="table">
          <thead>
            <tr><th>Nome</th><th>Contato</th><th>Fornadas</th><th>Peças</th><th>Total em Preços</th></tr>
          </thead>
          <tbody>
            ${clientes.map(c => `<tr>
              <td><strong>${c.nome}</strong></td>
              <td>${c.contato || '-'}</td>
              <td>${c.fornadas}</td>
              <td>${c.pecas}</td>
              <td><strong>${formatCurrency(c.preco)}</strong></td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `}
</div>`;
  },

  /* ── Relatórios ── */
  relatorios: () => {
    const settings = Storage.getSettings();
    const fornadas = Storage.getFornadas();
    const now      = new Date();

    const months = [];
    for (let i = 2; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push({ label: d.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }), year: d.getFullYear(), month: d.getMonth(), count: 0, pecas: 0, receita: 0, custo: 0 });
    }
    fornadas.forEach(f => {
      if (!f.data) return;
      const d  = new Date(f.data + 'T00:00:00');
      const mo = months.find(m => m.year === d.getFullYear() && m.month === d.getMonth());
      if (!mo) return;
      mo.count++;
      (f.clientes || []).forEach(c => {
        const orc = Calculator.calcularOrcamentoCliente(c, f, settings);
        mo.pecas   += orc.total_pecas;
        mo.receita += orc.total_preco;
        mo.custo   += orc.total_custo;
      });
    });

    return `
<div class="view">
  <div class="view-header"><h1 class="view-title">Relatórios</h1></div>

  <div class="section-header"><h2>Resumo dos Últimos 3 Meses</h2></div>
  <div class="grid-3">
    ${months.map(m => {
      const margem = m.receita > 0 ? ((m.receita - m.custo) / m.receita) * 100 : 0;
      return `<div class="card">
        <div class="card-title">${m.label}</div>
        <div class="metric"><span class="metric-label">Fornadas</span><span class="metric-value">${m.count}</span></div>
        <div class="metric"><span class="metric-label">Peças</span><span class="metric-value">${m.pecas}</span></div>
        <div class="metric"><span class="metric-label">Receita Estimada</span><span class="metric-value text-success">${formatCurrency(m.receita)}</span></div>
        <div class="metric"><span class="metric-label">Custo Total</span><span class="metric-value">${formatCurrency(m.custo)}</span></div>
        <div class="metric"><span class="metric-label">Margem</span><span class="metric-value ${margem >= 0 ? 'text-success' : 'text-danger'}">${margem.toFixed(1)}%</span></div>
      </div>`;
    }).join('')}
  </div>

  <div class="section-header mt-16"><h2>Todas as Fornadas</h2></div>
  <div class="card" style="padding:0;overflow:hidden">
    <div class="table-wrapper">
      <table class="table">
        <thead>
          <tr><th>Data</th><th>Tipo</th><th>Status</th><th>Clientes</th><th>Peças</th><th>Custo Fornada</th><th>Receita Est.</th><th>Lucro Est.</th></tr>
        </thead>
        <tbody>
          ${fornadas.length === 0 ? `<tr><td colspan="8" style="text-align:center;padding:32px">Nenhuma fornada.</td></tr>` :
          fornadas.map(f => {
            const cf = Calculator.calcularCustoFornada(f, settings);
            let tp = 0, tr = 0, tc = 0;
            (f.clientes || []).forEach(c => {
              const orc = Calculator.calcularOrcamentoCliente(c, f, settings);
              tp += orc.total_pecas; tr += orc.total_preco; tc += orc.total_custo;
            });
            const lucro = tr - tc;
            return `<tr>
              <td>${formatDate(f.data)}</td>
              <td>${tipoFornada(f.tipo_fornada)}</td>
              <td><span class="badge badge-${statusClass(f.status)}">${statusLabel(f.status)}</span></td>
              <td>${(f.clientes || []).length}</td>
              <td>${tp}</td>
              <td>${formatCurrency(cf.total)}</td>
              <td>${formatCurrency(tr)}</td>
              <td class="${lucro >= 0 ? 'text-success' : 'text-danger'} font-bold">${formatCurrency(lucro)}</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>
  </div>
</div>`;
  },

  /* ── Configurações ── */
  config: () => {
    const s   = Storage.getSettings();
    const tab = state.configTab;
    const tabs = [
      { id:'forno',    label:'Forno' },
      { id:'energia',  label:'Energia & M.O.' },
      { id:'fixos',    label:'Custos Fixos' },
      { id:'materiais',label:'Materiais' },
      { id:'precos',   label:'Margens & Impostos' }
    ];

    let tabContent = '';

    if (tab === 'forno') tabContent = `
<div class="card form-card">
  <h3 style="margin-bottom:20px">Forno</h3>
  <form id="form-config-forno">
    <div class="form-row">
      <div class="form-group">
        <label>Potência (kW)</label>
        <input type="number" name="potencia_kw" value="${s.forno.potencia_kw}" step="0.1" min="0.1">
        <small>Total das resistências elétricas</small>
      </div>
      <div class="form-group">
        <label>Capacidade Total (litros)</label>
        <input type="number" name="capacidade_total_litros" value="${s.forno.capacidade_total_litros}" step="1" min="1">
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label>Capacidade Útil (litros)</label>
        <input type="number" name="capacidade_util_litros" value="${s.forno.capacidade_util_litros}" step="1" min="1">
        <small>~60–75% do total (espaço real para peças)</small>
      </div>
      <div class="form-group"></div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label>Custo das Resistências (R$)</label>
        <input type="number" name="custo_resistencias" value="${s.forno.custo_resistencias}" step="10" min="0">
      </div>
      <div class="form-group">
        <label>Vida Útil Resistências (nº queimas)</label>
        <input type="number" name="vida_util_resistencias_queimas" value="${s.forno.vida_util_resistencias_queimas}" step="10" min="1">
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label>Custo das Placas Refratárias (R$)</label>
        <input type="number" name="custo_placas_refratarias" value="${s.forno.custo_placas_refratarias}" step="10" min="0">
      </div>
      <div class="form-group">
        <label>Vida Útil das Placas (nº queimas)</label>
        <input type="number" name="vida_util_placas_queimas" value="${s.forno.vida_util_placas_queimas}" step="10" min="1">
      </div>
    </div>
    <div class="form-actions">
      <button type="submit" class="btn btn-primary">Salvar</button>
    </div>
  </form>
</div>`;

    if (tab === 'energia') tabContent = `
<div class="card form-card">
  <h3 style="margin-bottom:20px">Energia e Mão de Obra</h3>
  <form id="form-config-energia">
    <div class="form-row">
      <div class="form-group">
        <label>Custo do kWh (R$)</label>
        <input type="number" name="custo_kwh" value="${s.energia.custo_kwh}" step="0.01" min="0">
        <small>Verifique sua conta de energia (inclua bandeira tarifária)</small>
      </div>
      <div class="form-group">
        <label>Valor da Hora de M.O. (R$)</label>
        <input type="number" name="valor_hora" value="${s.mao_de_obra.valor_hora}" step="1" min="0">
        <small>Seu pró-labore por hora trabalhada</small>
      </div>
    </div>
    <div class="form-actions">
      <button type="submit" class="btn btn-primary">Salvar</button>
    </div>
  </form>
</div>`;

    if (tab === 'fixos') tabContent = `
<div class="card form-card">
  <h3 style="margin-bottom:20px">Custos Fixos Mensais</h3>
  <form id="form-config-fixos">
    <div class="form-row">
      <div class="form-group">
        <label>Total de Custos Fixos por Mês (R$)</label>
        <input type="number" name="custos_fixos_mensais" value="${s.custos_fixos_mensais}" step="10" min="0">
        <small>Aluguel + luz + internet + manutenção + contador + marketing</small>
      </div>
      <div class="form-group">
        <label>Média de Fornadas por Mês</label>
        <input type="number" name="media_fornadas_mes" value="${s.media_fornadas_mes}" step="1" min="1">
        <small>Para rateio dos fixos por fornada</small>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label>Média de Peças por Mês</label>
        <input type="number" name="media_pecas_mes" value="${s.media_pecas_mes}" step="1" min="1">
        <small>Para rateio dos fixos por peça</small>
      </div>
      <div class="form-group">
        <label>Taxa Mínima de Manuseio por Peça (R$)</label>
        <input type="number" name="taxa_minima_peca" value="${s.taxa_minima_peca}" step="0.5" min="0">
      </div>
    </div>
    <div class="form-actions">
      <button type="submit" class="btn btn-primary">Salvar</button>
    </div>
  </form>
</div>`;

    if (tab === 'materiais') tabContent = `
<div class="grid-2">
  <div class="card">
    <div class="card-header">
      <h3>Argilas</h3>
      <button class="btn btn-sm btn-primary" onclick="openModalMaterial('argila', null)">+ Adicionar</button>
    </div>
    <table class="table table-sm">
      <thead><tr><th>Nome</th><th>R$/kg</th><th></th></tr></thead>
      <tbody>
        ${(s.argilas || []).map(a => `<tr>
          <td>${a.nome}</td>
          <td>${formatCurrency(a.custo_por_kg)}/kg</td>
          <td>
            <div class="d-flex gap-8">
              <button class="btn btn-sm" onclick="openModalMaterial('argila','${a.id}')">✎</button>
              <button class="btn btn-sm btn-danger" onclick="removeMaterial('argila','${a.id}')">×</button>
            </div>
          </td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>
  <div class="card">
    <div class="card-header">
      <h3>Esmaltes</h3>
      <button class="btn btn-sm btn-primary" onclick="openModalMaterial('esmalte', null)">+ Adicionar</button>
    </div>
    <table class="table table-sm">
      <thead><tr><th>Nome</th><th>R$/ml</th><th></th></tr></thead>
      <tbody>
        ${(s.esmaltes || []).map(e => `<tr>
          <td>${e.nome}</td>
          <td>${formatCurrency(e.custo_por_ml)}/ml</td>
          <td>
            <div class="d-flex gap-8">
              <button class="btn btn-sm" onclick="openModalMaterial('esmalte','${e.id}')">✎</button>
              <button class="btn btn-sm btn-danger" onclick="removeMaterial('esmalte','${e.id}')">×</button>
            </div>
          </td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>
</div>`;

    if (tab === 'precos') {
      const ex = 50;
      const comReserva = ex * (1 + s.reserva_quebra_percent / 100);
      const comMargem  = comReserva / (1 - Math.min(s.margem_lucro_percent, 99) / 100);
      const comImp     = comMargem  / (1 - Math.min(s.impostos_percent, 99) / 100);
      tabContent = `
<div class="card form-card">
  <h3 style="margin-bottom:20px">Margens e Impostos</h3>
  <form id="form-config-precos">
    <div class="form-row">
      <div class="form-group">
        <label>Margem de Lucro (%)</label>
        <input type="number" name="margem_lucro_percent" value="${s.margem_lucro_percent}" step="1" min="0" max="99">
        <small>Calculada sobre o preço de venda (não sobre o custo)</small>
      </div>
      <div class="form-group">
        <label>Impostos sobre Faturamento (%)</label>
        <input type="number" name="impostos_percent" value="${s.impostos_percent}" step="0.1" min="0">
        <small>DAS MEI, Simples Nacional, etc.</small>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label>Taxa Cartão de Crédito (%)</label>
        <input type="number" name="taxa_cartao_credito_percent" value="${s.taxa_cartao_credito_percent}" step="0.1" min="0">
      </div>
      <div class="form-group">
        <label>Taxa Cartão de Débito (%)</label>
        <input type="number" name="taxa_cartao_debito_percent" value="${s.taxa_cartao_debito_percent}" step="0.1" min="0">
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label>Reserva para Quebra/Refugo (%)</label>
        <input type="number" name="reserva_quebra_percent" value="${s.reserva_quebra_percent}" step="1" min="0">
        <small>5–10% recomendado para cobrir perdas na queima</small>
      </div>
      <div class="form-group"></div>
    </div>
    <div class="info-box">
      <h4>Exemplo com custo de R$ 50,00</h4>
      <p>+ Reserva ${s.reserva_quebra_percent}% → <strong>${formatCurrency(comReserva)}</strong></p>
      <p>÷ (1 − ${s.margem_lucro_percent}%) → <strong>${formatCurrency(comMargem)}</strong></p>
      <p>÷ (1 − ${s.impostos_percent}%) → Preço final: <strong>${formatCurrency(comImp)}</strong></p>
    </div>
    <div class="form-actions">
      <button type="submit" class="btn btn-primary">Salvar</button>
    </div>
  </form>
</div>`;
    }

    return `
<div class="view">
  <div class="view-header"><h1 class="view-title">Configurações</h1></div>
  <div class="tabs">
    ${tabs.map(t => `<button class="tab ${tab === t.id ? 'active' : ''}" onclick="setConfigTab('${t.id}')">${t.label}</button>`).join('')}
  </div>
  ${tabContent}
</div>`;
  }
};

/* ═══════════════════════════════════════════════════════════════
   MODALS
═══════════════════════════════════════════════════════════════ */

/* ── Add client to fornada ── */
function openModalAdicionarCliente(fornadaId) {
  openModal(`
<h2 class="modal-title">Adicionar Cliente à Fornada</h2>
<form id="form-add-cliente">
  <div class="form-row">
    <div class="form-group">
      <label>Nome do Cliente *</label>
      <input type="text" name="nome" required placeholder="Ex: Maria Silva" autofocus>
    </div>
    <div class="form-group">
      <label>Contato (WhatsApp / telefone)</label>
      <input type="tel" name="contato" placeholder="(11) 99999-9999">
    </div>
  </div>
  <input type="hidden" name="fornada_id" value="${fornadaId}">
  <div class="form-actions">
    <button type="button" class="btn" onclick="closeModal()">Cancelar</button>
    <button type="submit" class="btn btn-primary">Adicionar</button>
  </div>
</form>`);
}

/* ── Add / edit piece ── */
function openModalAdicionarPeca(fornadaId, clienteId) {
  _esmalteRows   = [];
  _editingPecaId = null;
  openModal(_pecaFormHtml(fornadaId, clienteId, null), true);
}
function openModalEditarPeca(fornadaId, clienteId, pecaId) {
  const fornada = Storage.getFornada(fornadaId);
  const cliente = (fornada?.clientes || []).find(c => c.id === clienteId);
  const peca    = (cliente?.pecas || []).find(p => p.id === pecaId);
  if (!peca) return;
  _esmalteRows   = (peca.esmaltes || []).map(e => ({ id: Date.now() + Math.random(), nome: e.nome, quantidade_ml: e.quantidade_ml }));
  _editingPecaId = pecaId;
  openModal(_pecaFormHtml(fornadaId, clienteId, peca), true);
}

function _pecaFormHtml(fornadaId, clienteId, peca) {
  const s    = Storage.getSettings();
  const v    = peca || {};
  const edit = !!peca;

  const argilaOpts = (s.argilas || []).map(a =>
    `<option value="${a.nome}" ${a.nome === v.argila_tipo ? 'selected' : ''}>${a.nome} (${formatCurrency(a.custo_por_kg)}/kg)</option>`
  ).join('');

  return `
<h2 class="modal-title">${edit ? 'Editar' : 'Adicionar'} Peça</h2>
<form id="form-peca">
  <input type="hidden" name="fornada_id" value="${fornadaId}">
  <input type="hidden" name="cliente_id" value="${clienteId}">
  <div class="form-row">
    <div class="form-group">
      <label>Tipo de Peça *</label>
      <input type="text" name="tipo" required placeholder="Ex: Caneca, Tigela, Prato…" value="${v.tipo || ''}">
    </div>
    <div class="form-group">
      <label>Quantidade *</label>
      <input type="number" name="quantidade" value="${v.quantidade || 1}" min="1" required>
    </div>
  </div>
  <div class="form-row">
    <div class="form-group">
      <label>Altura (cm) *</label>
      <input type="number" name="altura_cm" value="${v.altura_cm || ''}" step="0.1" min="0.1" required placeholder="Ex: 10">
    </div>
    <div class="form-group">
      <label>Largura / Diâmetro (cm) *</label>
      <input type="number" name="largura_cm" value="${v.largura_cm || ''}" step="0.1" min="0.1" required placeholder="Ex: 8">
    </div>
  </div>
  <div class="form-row">
    <div class="form-group">
      <label>Profundidade (cm) <small>(deixe vazio p/ peças redondas)</small></label>
      <input type="number" name="profundidade_cm" value="${v.profundidade_cm || ''}" step="0.1" min="0" placeholder="Opcional">
    </div>
    <div class="form-group">
      <label>Argila</label>
      <select name="argila_tipo">
        <option value="">— Sem argila —</option>
        ${argilaOpts}
      </select>
    </div>
  </div>
  <div class="form-row">
    <div class="form-group">
      <label>Quantidade de Argila (kg)</label>
      <input type="number" name="argila_kg" value="${v.argila_kg || ''}" step="0.05" min="0" placeholder="0.00">
    </div>
    <div class="form-group"></div>
  </div>

  <div class="form-group mb-16">
    <label>Esmaltes Utilizados</label>
    <div id="esmalte-rows" class="esmalte-rows-container"></div>
    <button type="button" class="btn btn-sm add-esmalte-btn" onclick="addEsmalteRow()">+ Adicionar Esmalte</button>
  </div>

  <div class="form-row">
    <div class="form-group">
      <label>Tempo Modelagem (min)</label>
      <input type="number" name="tempo_modelagem_min" value="${v.tempo_modelagem_min || 0}" min="0">
    </div>
    <div class="form-group">
      <label>Tempo Acabamento (min)</label>
      <input type="number" name="tempo_acabamento_min" value="${v.tempo_acabamento_min || 0}" min="0">
    </div>
  </div>
  <div class="form-row">
    <div class="form-group">
      <label>Tempo Esmaltação (min)</label>
      <input type="number" name="tempo_esmaltacao_min" value="${v.tempo_esmaltacao_min || 0}" min="0">
    </div>
    <div class="form-group"></div>
  </div>
  <div class="form-row single">
    <div class="form-group">
      <label>Observações</label>
      <textarea name="observacoes" rows="2" placeholder="Cor específica, referência, etc.">${v.observacoes || ''}</textarea>
    </div>
  </div>
  <div class="form-actions">
    <button type="button" class="btn" onclick="closeModal()">Cancelar</button>
    <button type="submit" class="btn btn-primary">${edit ? 'Salvar' : 'Adicionar Peça'}</button>
  </div>
</form>`;
}

function addEsmalteRow(nome = '', quantidade_ml = '') {
  const s = Storage.getSettings();
  const id = Date.now() + Math.floor(Math.random() * 1000);
  _esmalteRows.push({ id, nome, quantidade_ml });
  _renderEsmalteRows(s);
}
function removeEsmalteRow(id) {
  _esmalteRows = _esmalteRows.filter(r => r.id !== id);
  _renderEsmalteRows(Storage.getSettings());
}
function _renderEsmalteRows(settings) {
  const container = document.getElementById('esmalte-rows');
  if (!container) return;
  container.innerHTML = _esmalteRows.map(row => `
<div class="esmalte-row">
  <select data-eid="${row.id}" data-field="nome" onchange="_updateEsmalteRow(${row.id},'nome',this.value)">
    <option value="">Selecione…</option>
    ${(settings.esmaltes || []).map(e => `<option value="${e.nome}" ${e.nome === row.nome ? 'selected':''}>${e.nome} (${formatCurrency(e.custo_por_ml)}/ml)</option>`).join('')}
  </select>
  <input type="number" placeholder="ml" value="${row.quantidade_ml}" min="0" step="5" onchange="_updateEsmalteRow(${row.id},'quantidade_ml',this.value)">
  <button type="button" class="btn btn-sm btn-danger btn-icon" onclick="removeEsmalteRow(${row.id})">×</button>
</div>`).join('');
}
function _updateEsmalteRow(id, field, value) {
  const row = _esmalteRows.find(r => r.id === id);
  if (row) row[field] = value;
}

/* ── Status change ── */
function openModalStatus(fornadaId) {
  const f = Storage.getFornada(fornadaId);
  if (!f) return;
  openModal(`
<h2 class="modal-title">Alterar Status da Fornada</h2>
<div style="display:flex;flex-direction:column;gap:10px;margin-top:4px">
  ${[['aberta','Aberta','warning'],['em_queima','Em Queima','info'],['concluida','Concluída','success'],['cancelada','Cancelada','neutral']].map(([val, label, cls]) => `
    <button class="btn ${f.status === val ? 'btn-primary' : ''}" style="justify-content:flex-start"
      onclick="setFornadaStatus('${fornadaId}','${val}')">
      <span class="badge badge-${cls}" style="margin-right:8px">${label}</span>
      ${f.status === val ? '✓ Status atual' : ''}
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
  navigate('fornada', { id: fornadaId });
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
    <div class="form-group">
      <label>Data</label>
      <input type="date" name="data" value="${f.data}" required>
    </div>
    <div class="form-group">
      <label>Tipo</label>
      <select name="tipo_fornada">
        <option value="biscoito" ${f.tipo_fornada==='biscoito'?'selected':''}>Biscoito</option>
        <option value="esmalte"  ${f.tipo_fornada==='esmalte' ?'selected':''}>Esmalte</option>
        <option value="decorativa" ${f.tipo_fornada==='decorativa'?'selected':''}>Decorativa</option>
      </select>
    </div>
  </div>
  <div class="form-row">
    <div class="form-group">
      <label>Cone</label>
      <select name="temperatura_cone">
        ${['022','06','04','02','6','9','10'].map(c => `<option value="${c}" ${f.temperatura_cone===c?'selected':''}>${c}</option>`).join('')}
      </select>
    </div>
    <div class="form-group">
      <label>Tipo de Queima</label>
      <select name="tipo_queima">
        <option value="oxidacao" ${f.tipo_queima==='oxidacao'?'selected':''}>Oxidação</option>
        <option value="reducao"  ${f.tipo_queima==='reducao' ?'selected':''}>Redução</option>
        <option value="raku"     ${f.tipo_queima==='raku'    ?'selected':''}>Raku</option>
      </select>
    </div>
  </div>
  <div class="form-row">
    <div class="form-group">
      <label>Duração da Queima (h)</label>
      <input type="number" name="tempo_queima_horas" value="${f.tempo_queima_horas || 8}" step="0.5" min="1">
    </div>
    <div class="form-group">
      <label>M.O. Enfornar (h)</label>
      <input type="number" name="horas_mao_obra_enfornar" value="${f.horas_mao_obra_enfornar || 2}" step="0.5" min="0">
    </div>
  </div>
  <div class="form-row single">
    <div class="form-group">
      <label>Observações</label>
      <textarea name="observacoes" rows="2">${f.observacoes || ''}</textarea>
    </div>
  </div>
  <div class="form-actions">
    <button type="button" class="btn" onclick="closeModal()">Cancelar</button>
    <button type="submit" class="btn btn-primary">Salvar</button>
  </div>
</form>`);
}

/* ── Material (argila/esmalte) ── */
function openModalMaterial(tipo, id) {
  const s    = Storage.getSettings();
  const list = tipo === 'argila' ? (s.argilas || []) : (s.esmaltes || []);
  const item = id ? list.find(x => x.id === id) : null;
  const fieldLabel = tipo === 'argila' ? 'Custo por kg (R$)' : 'Custo por ml (R$)';
  const fieldName  = tipo === 'argila' ? 'custo_por_kg' : 'custo_por_ml';
  const fieldValue = item ? (tipo === 'argila' ? item.custo_por_kg : item.custo_por_ml) : '';
  const step       = tipo === 'argila' ? '0.5' : '0.01';

  openModal(`
<h2 class="modal-title">${item ? 'Editar' : 'Adicionar'} ${tipo === 'argila' ? 'Argila' : 'Esmalte'}</h2>
<form id="form-material">
  <input type="hidden" name="tipo" value="${tipo}">
  <input type="hidden" name="id" value="${id || ''}">
  <div class="form-row single">
    <div class="form-group">
      <label>Nome *</label>
      <input type="text" name="nome" required value="${item?.nome || ''}" placeholder="Ex: Grés, Branco Fosco…" autofocus>
    </div>
  </div>
  <div class="form-row single">
    <div class="form-group">
      <label>${fieldLabel} *</label>
      <input type="number" name="${fieldName}" required value="${fieldValue}" step="${step}" min="0">
    </div>
  </div>
  <div class="form-actions">
    <button type="button" class="btn" onclick="closeModal()">Cancelar</button>
    <button type="submit" class="btn btn-primary">Salvar</button>
  </div>
</form>`);
}
function removeMaterial(tipo, id) {
  if (!confirm('Remover este item?')) return;
  const s    = Storage.getSettings();
  if (tipo === 'argila') s.argilas  = (s.argilas  || []).filter(x => x.id !== id);
  else                   s.esmaltes = (s.esmaltes || []).filter(x => x.id !== id);
  Storage.saveSettings(s);
  render();
  showToast('Item removido.', 'success');
}

/* ═══════════════════════════════════════════════════════════════
   EVENT BINDING
═══════════════════════════════════════════════════════════════ */
function bindViewEvents() {
  /* Nova fornada */
  const formNova = document.getElementById('form-nova-fornada');
  if (formNova) formNova.addEventListener('submit', e => {
    e.preventDefault();
    const data = getFormData(e.target);
    const fornada = {
      id:                    Storage.generateId(),
      data:                  data.data,
      tipo_fornada:          data.tipo_fornada,
      temperatura_cone:      data.temperatura_cone,
      tipo_queima:           data.tipo_queima,
      tempo_queima_horas:    parseNum(data.tempo_queima_horas, 8),
      horas_mao_obra_enfornar: parseNum(data.horas_mao_obra_enfornar, 2),
      observacoes:           data.observacoes || '',
      status:                'aberta',
      clientes:              []
    };
    Storage.saveFornada(fornada);
    showToast('Fornada criada com sucesso!', 'success');
    navigate('fornada', { id: fornada.id });
  });

  /* Config forms */
  const formForno = document.getElementById('form-config-forno');
  if (formForno) formForno.addEventListener('submit', e => {
    e.preventDefault();
    const d = getFormData(e.target);
    const s = Storage.getSettings();
    s.forno.potencia_kw                    = parseNum(d.potencia_kw);
    s.forno.capacidade_total_litros        = parseNum(d.capacidade_total_litros);
    s.forno.capacidade_util_litros         = parseNum(d.capacidade_util_litros);
    s.forno.custo_resistencias             = parseNum(d.custo_resistencias);
    s.forno.vida_util_resistencias_queimas = parseNum(d.vida_util_resistencias_queimas, 1);
    s.forno.custo_placas_refratarias       = parseNum(d.custo_placas_refratarias);
    s.forno.vida_util_placas_queimas       = parseNum(d.vida_util_placas_queimas, 1);
    Storage.saveSettings(s);
    showToast('Configurações do forno salvas.', 'success');
  });

  const formEnergia = document.getElementById('form-config-energia');
  if (formEnergia) formEnergia.addEventListener('submit', e => {
    e.preventDefault();
    const d = getFormData(e.target);
    const s = Storage.getSettings();
    s.energia.custo_kwh          = parseNum(d.custo_kwh);
    s.mao_de_obra.valor_hora     = parseNum(d.valor_hora);
    Storage.saveSettings(s);
    showToast('Energia e M.O. salvos.', 'success');
  });

  const formFixos = document.getElementById('form-config-fixos');
  if (formFixos) formFixos.addEventListener('submit', e => {
    e.preventDefault();
    const d = getFormData(e.target);
    const s = Storage.getSettings();
    s.custos_fixos_mensais = parseNum(d.custos_fixos_mensais);
    s.media_fornadas_mes   = parseNum(d.media_fornadas_mes, 1);
    s.media_pecas_mes      = parseNum(d.media_pecas_mes, 1);
    s.taxa_minima_peca     = parseNum(d.taxa_minima_peca);
    Storage.saveSettings(s);
    showToast('Custos fixos salvos.', 'success');
  });

  const formPrecos = document.getElementById('form-config-precos');
  if (formPrecos) formPrecos.addEventListener('submit', e => {
    e.preventDefault();
    const d = getFormData(e.target);
    const s = Storage.getSettings();
    s.margem_lucro_percent       = parseNum(d.margem_lucro_percent);
    s.impostos_percent           = parseNum(d.impostos_percent);
    s.taxa_cartao_credito_percent = parseNum(d.taxa_cartao_credito_percent);
    s.taxa_cartao_debito_percent  = parseNum(d.taxa_cartao_debito_percent);
    s.reserva_quebra_percent     = parseNum(d.reserva_quebra_percent);
    Storage.saveSettings(s);
    render(); // re-render to update example
    showToast('Margens e impostos salvos.', 'success');
  });
}

function bindModalEvents() {
  /* Add client */
  const formCliente = document.getElementById('form-add-cliente');
  if (formCliente) formCliente.addEventListener('submit', e => {
    e.preventDefault();
    const d       = getFormData(e.target);
    const fornada = Storage.getFornada(d.fornada_id);
    if (!fornada) return;
    fornada.clientes = fornada.clientes || [];
    fornada.clientes.push({
      id:      Storage.generateId(),
      nome:    d.nome.trim(),
      contato: d.contato.trim(),
      pecas:   []
    });
    Storage.saveFornada(fornada);
    closeModal();
    navigate('fornada', { id: d.fornada_id });
    showToast('Cliente adicionado.', 'success');
  });

  /* Add/edit piece */
  const formPeca = document.getElementById('form-peca');
  if (formPeca) formPeca.addEventListener('submit', e => {
    e.preventDefault();
    const d       = getFormData(e.target);
    const fornada = Storage.getFornada(d.fornada_id);
    if (!fornada) return;
    const cliente = (fornada.clientes || []).find(c => c.id === d.cliente_id);
    if (!cliente) return;

    const peca = {
      id:                  _editingPecaId || Storage.generateId(),
      tipo:                d.tipo.trim(),
      quantidade:          parseInt(d.quantidade) || 1,
      altura_cm:           parseNum(d.altura_cm),
      largura_cm:          parseNum(d.largura_cm),
      profundidade_cm:     d.profundidade_cm ? parseNum(d.profundidade_cm) : null,
      argila_tipo:         d.argila_tipo || null,
      argila_kg:           d.argila_kg ? parseNum(d.argila_kg) : null,
      esmaltes:            _esmalteRows.filter(r => r.nome).map(r => ({ nome: r.nome, quantidade_ml: parseNum(r.quantidade_ml) })),
      tempo_modelagem_min:  parseNum(d.tempo_modelagem_min),
      tempo_acabamento_min: parseNum(d.tempo_acabamento_min),
      tempo_esmaltacao_min: parseNum(d.tempo_esmaltacao_min),
      observacoes:          d.observacoes || ''
    };

    if (_editingPecaId) {
      const idx = cliente.pecas.findIndex(p => p.id === _editingPecaId);
      if (idx >= 0) cliente.pecas[idx] = peca;
    } else {
      cliente.pecas = cliente.pecas || [];
      cliente.pecas.push(peca);
    }

    Storage.saveFornada(fornada);
    closeModal();
    navigate('fornada', { id: d.fornada_id });
    showToast(`Peça ${_editingPecaId ? 'atualizada' : 'adicionada'}.`, 'success');
  });

  /* Edit fornada */
  const formEditF = document.getElementById('form-edit-fornada');
  if (formEditF) formEditF.addEventListener('submit', e => {
    e.preventDefault();
    const d = getFormData(e.target);
    const fornada = Storage.getFornada(d.id);
    if (!fornada) return;
    Object.assign(fornada, {
      data:                  d.data,
      tipo_fornada:          d.tipo_fornada,
      temperatura_cone:      d.temperatura_cone,
      tipo_queima:           d.tipo_queima,
      tempo_queima_horas:    parseNum(d.tempo_queima_horas, 8),
      horas_mao_obra_enfornar: parseNum(d.horas_mao_obra_enfornar, 2),
      observacoes:           d.observacoes || ''
    });
    Storage.saveFornada(fornada);
    closeModal();
    navigate('fornada', { id: fornada.id });
    showToast('Fornada atualizada.', 'success');
  });

  /* Material form */
  const formMat = document.getElementById('form-material');
  if (formMat) formMat.addEventListener('submit', e => {
    e.preventDefault();
    const d = getFormData(e.target);
    const s = Storage.getSettings();

    if (d.tipo === 'argila') {
      const item = { nome: d.nome.trim(), custo_por_kg: parseNum(d.custo_por_kg) };
      if (d.id) {
        const idx = s.argilas.findIndex(x => x.id === d.id);
        if (idx >= 0) { item.id = d.id; s.argilas[idx] = item; }
      } else {
        item.id = Storage.generateId();
        s.argilas.push(item);
      }
    } else {
      const item = { nome: d.nome.trim(), custo_por_ml: parseNum(d.custo_por_ml) };
      if (d.id) {
        const idx = s.esmaltes.findIndex(x => x.id === d.id);
        if (idx >= 0) { item.id = d.id; s.esmaltes[idx] = item; }
      } else {
        item.id = Storage.generateId();
        s.esmaltes.push(item);
      }
    }

    Storage.saveSettings(s);
    closeModal();
    render();
    showToast('Material salvo.', 'success');
  });
}

/* ── Confirmations ── */
function confirmDeleteFornada(id) {
  if (!confirm('Excluir esta fornada e todos os seus dados? Esta ação não pode ser desfeita.')) return;
  Storage.deleteFornada(id);
  navigate('fornadas');
  showToast('Fornada excluída.', '');
}
function confirmRemoveCliente(fornadaId, clienteId) {
  if (!confirm('Remover este cliente e todas as suas peças desta fornada?')) return;
  const f = Storage.getFornada(fornadaId);
  if (!f) return;
  f.clientes = (f.clientes || []).filter(c => c.id !== clienteId);
  Storage.saveFornada(f);
  navigate('fornada', { id: fornadaId });
  showToast('Cliente removido.', '');
}
function confirmRemovePeca(fornadaId, clienteId, pecaId) {
  if (!confirm('Remover esta peça?')) return;
  const f = Storage.getFornada(fornadaId);
  const c = (f?.clientes || []).find(c => c.id === clienteId);
  if (!c) return;
  c.pecas = (c.pecas || []).filter(p => p.id !== pecaId);
  Storage.saveFornada(f);
  navigate('fornada', { id: fornadaId });
  showToast('Peça removida.', '');
}

/* ── Config tab switch ── */
function setConfigTab(tab) {
  state.configTab = tab;
  render();
}

/* ═══════════════════════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  /* Route from hash */
  parseHash();

  /* Hash change */
  window.addEventListener('popstate', () => { parseHash(); render(); });

  /* Sidebar nav clicks */
  document.querySelectorAll('.nav-item').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      const route = el.dataset.route;
      if (route) navigate(route);
      // Close on mobile
      document.getElementById('sidebar').classList.remove('open');
    });
  });

  /* Mobile menu toggle */
  document.getElementById('menu-btn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });

  /* Modal close */
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
  });

  render();

  /* First-run hint */
  if (!Storage.get('settings')) {
    setTimeout(() => showToast('Bem-vindo! Configure o forno antes de criar fornadas.', 'info', 5000), 600);
  }
});
