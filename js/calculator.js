/* ─── Calculator ─────────────────────────────────────────────── */
const Calculator = {

  /* Volume da peça em litros (caixa envolvente) */
  calcularVolumePeca(peca) {
    const a = parseFloat(peca.altura_cm)      || 0;
    const l = parseFloat(peca.largura_cm)     || 0;
    const p = parseFloat(peca.profundidade_cm) || l; // round pieces: use largura as diameter
    return (a * l * p) / 1000;
  },

  /* Custo total de uma fornada */
  calcularCustoFornada(fornada, settings) {
    const potencia  = parseFloat(settings.forno.potencia_kw)               || 0;
    const horas     = parseFloat(fornada.tempo_queima_horas)                || 8;
    const kWh       = potencia * horas;
    const energia   = kWh * (parseFloat(settings.energia.custo_kwh)        || 0);

    const desgResist = (parseFloat(settings.forno.custo_resistencias)       || 0)
                     / (parseFloat(settings.forno.vida_util_resistencias_queimas) || 1);
    const desgPlacas = (parseFloat(settings.forno.custo_placas_refratarias) || 0)
                     / (parseFloat(settings.forno.vida_util_placas_queimas)  || 1);
    const desgaste  = desgResist + desgPlacas;

    const horasMO   = parseFloat(fornada.horas_mao_obra_enfornar) || 2;
    const maoObra   = horasMO * (parseFloat(settings.mao_de_obra.valor_hora) || 0);

    const fixos     = (parseFloat(settings.custos_fixos_mensais) || 0)
                    / (parseFloat(settings.media_fornadas_mes)   || 1);

    return {
      energia,
      kWh_consumidos: kWh,
      desgaste,
      mao_obra: maoObra,
      fixos,
      total: energia + desgaste + maoObra + fixos
    };
  },

  /* Ocupação total da fornada */
  calcularOcupacaoFornada(fornada, settings) {
    const capacidade = parseFloat(settings.forno.capacidade_util_litros) || 1;
    let volumeTotal  = 0;

    (fornada.clientes || []).forEach(c => {
      (c.pecas || []).forEach(p => {
        volumeTotal += this.calcularVolumePeca(p) * (parseInt(p.quantidade) || 1);
      });
    });

    return {
      volume_ocupado:  volumeTotal,
      capacidade_util: capacidade,
      percentual:      Math.min((volumeTotal / capacidade) * 100, 100)
    };
  },

  /* Cálculo completo de custo + preço sugerido por item de peça */
  calcularCustoPecaCompleto(peca, fornada, settings) {
    const custoFornada  = this.calcularCustoFornada(fornada, settings);
    const capacidade    = parseFloat(settings.forno.capacidade_util_litros) || 1;
    const quantidade    = parseInt(peca.quantidade) || 1;

    /* ── Queima rateada por volume ── */
    const volumePeca       = this.calcularVolumePeca(peca);
    const percOcupacao     = volumePeca / capacidade;
    const custoQueimaPorUn = percOcupacao * custoFornada.total;
    const custoQueima      = custoQueimaPorUn * quantidade;

    /* ── Material: argila ── */
    const tipoArgila  = (settings.argilas || []).find(a => a.nome === peca.argila_tipo);
    const custoArgila = (parseFloat(peca.argila_kg) || 0)
                      * (parseFloat(tipoArgila?.custo_por_kg) || 0)
                      * quantidade;

    /* ── Material: esmaltes ── */
    const custoEsmaltes = (peca.esmaltes || []).reduce((sum, e) => {
      const te = (settings.esmaltes || []).find(es => es.nome === e.nome);
      return sum + (parseFloat(e.quantidade_ml) || 0) * (parseFloat(te?.custo_por_ml) || 0) * quantidade;
    }, 0);

    const custoMaterial = custoArgila + custoEsmaltes;

    /* ── Mão de obra ── */
    const tempoMin = (parseFloat(peca.tempo_modelagem_min)  || 0)
                   + (parseFloat(peca.tempo_acabamento_min)  || 0)
                   + (parseFloat(peca.tempo_esmaltacao_min)  || 0);
    const custoMO  = (tempoMin / 60) * (parseFloat(settings.mao_de_obra.valor_hora) || 0) * quantidade;

    /* ── Custo fixo por peça ── */
    const custoFixo = ((parseFloat(settings.custos_fixos_mensais) || 0)
                    / (parseFloat(settings.media_pecas_mes) || 1))
                    * quantidade;

    /* ── Taxa mínima ── */
    const taxaMin = (parseFloat(settings.taxa_minima_peca) || 0) * quantidade;

    /* ── Totais ── */
    const custoTotal  = custoQueima + custoMaterial + custoMO + custoFixo + taxaMin;
    const comReserva  = custoTotal * (1 + (parseFloat(settings.reserva_quebra_percent) || 0) / 100);
    const comMargem   = comReserva / (1 - Math.min((parseFloat(settings.margem_lucro_percent) || 0), 99) / 100);
    const precoFinal  = comMargem  / (1 - Math.min((parseFloat(settings.impostos_percent)     || 0), 99) / 100);

    return {
      quantidade,
      volume_peca:         volumePeca,
      percentual_ocupacao: percOcupacao * 100,
      custo_queima:        custoQueima,
      custo_queima_por_un: custoQueimaPorUn,
      custo_material:      custoMaterial,
      custo_mao_obra:      custoMO,
      custo_fixo:          custoFixo,
      taxa_minima:         taxaMin,
      custo_total:         custoTotal,
      com_reserva:         comReserva,
      preco_sugerido:      precoFinal,
      preco_por_un:        precoFinal / quantidade
    };
  },

  /* Orçamento completo de um cliente em uma fornada */
  calcularOrcamentoCliente(cliente, fornada, settings) {
    const pecasCalculadas = (cliente.pecas || []).map(peca => ({
      peca,
      calculo: this.calcularCustoPecaCompleto(peca, fornada, settings)
    }));

    const totalCusto  = pecasCalculadas.reduce((s, pc) => s + pc.calculo.custo_total,    0);
    const totalPreco  = pecasCalculadas.reduce((s, pc) => s + pc.calculo.preco_sugerido, 0);
    const totalVolume = pecasCalculadas.reduce((s, pc) => s + pc.calculo.volume_peca * pc.calculo.quantidade, 0);
    const totalPecas  = pecasCalculadas.reduce((s, pc) => s + pc.calculo.quantidade,     0);

    return { cliente, pecas_calculadas: pecasCalculadas, total_custo: totalCusto, total_preco: totalPreco, total_volume: totalVolume, total_pecas: totalPecas };
  }
};
