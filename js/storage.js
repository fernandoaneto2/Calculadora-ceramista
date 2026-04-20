/* ─── Default Settings ───────────────────────────────────────── */
const DEFAULT_SETTINGS = {
  forno: {
    potencia_kw: 5,
    capacidade_total_litros: 120,
    capacidade_util_litros: 80,
    custo_resistencias: 500,
    vida_util_resistencias_queimas: 200,
    custo_placas_refratarias: 300,
    vida_util_placas_queimas: 150
  },
  energia: {
    custo_kwh: 0.85
  },
  mao_de_obra: {
    valor_hora: 50
  },
  custos_fixos_mensais: 800,
  media_fornadas_mes: 4,
  media_pecas_mes: 40,
  margem_lucro_percent: 30,
  impostos_percent: 6,
  taxa_cartao_credito_percent: 4,
  taxa_cartao_debito_percent: 2,
  reserva_quebra_percent: 7,
  taxa_minima_peca: 5,
  argilas: [
    { id: 'a1', nome: 'Grés',           custo_por_kg: 12 },
    { id: 'a2', nome: 'Porcelana',       custo_por_kg: 18 },
    { id: 'a3', nome: 'Faiança',         custo_por_kg: 8  },
    { id: 'a4', nome: 'Argila Vermelha', custo_por_kg: 7  }
  ],
  esmaltes: [
    { id: 'e1', nome: 'Branco Fosco',      custo_por_ml: 0.08 },
    { id: 'e2', nome: 'Transparente',      custo_por_ml: 0.06 },
    { id: 'e3', nome: 'Azul Cobalto',      custo_por_ml: 0.15 },
    { id: 'e4', nome: 'Verde Esmeralda',   custo_por_ml: 0.12 }
  ]
};

/* ─── Storage API ────────────────────────────────────────────── */
const Storage = {
  _prefix: 'ceramista_',

  _key(name) { return this._prefix + name; },

  get(name) {
    try {
      const val = localStorage.getItem(this._key(name));
      return val ? JSON.parse(val) : null;
    } catch { return null; }
  },

  set(name, value) {
    try {
      localStorage.setItem(this._key(name), JSON.stringify(value));
      return true;
    } catch { return false; }
  },

  /* ── Settings ── */
  getSettings() {
    const saved = this.get('settings');
    if (!saved) return JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
    // Merge defaults for missing keys
    return Object.assign({}, JSON.parse(JSON.stringify(DEFAULT_SETTINGS)), saved);
  },

  saveSettings(settings) {
    return this.set('settings', settings);
  },

  /* ── Fornadas ── */
  getFornadas() {
    return this.get('fornadas') || [];
  },

  getFornada(id) {
    return this.getFornadas().find(f => f.id === id) || null;
  },

  saveFornada(fornada) {
    const list = this.getFornadas();
    const idx  = list.findIndex(f => f.id === fornada.id);
    if (idx >= 0) {
      list[idx] = fornada;
    } else {
      list.unshift(fornada);
    }
    return this.set('fornadas', list);
  },

  deleteFornada(id) {
    const list = this.getFornadas().filter(f => f.id !== id);
    return this.set('fornadas', list);
  },

  /* ── Helpers ── */
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 6);
  }
};
