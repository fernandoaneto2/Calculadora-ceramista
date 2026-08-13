# Calculadora Ceramista

Aplicativo web para precificação de peças de cerâmica com rateio inteligente do custo da fornada entre vários clientes. Feito para ceramistas que:

- Vendem **peças próprias** (você faz do zero à entrega)
- Prestam **serviço de queima para terceiros** (várias pessoas na mesma fornada)
- Ou os **dois** ao mesmo tempo

Funciona **100% offline no navegador** — os dados ficam salvos localmente (LocalStorage). Sem servidor, sem cadastro, sem cobrança.

## Como usar

1. Abra `index.html` no navegador (basta clicar duas vezes) — ou publique numa hospedagem estática (Vercel, Netlify, GitHub Pages).
2. Vá em **Configurações** e ajuste tudo às suas condições reais:
   - **Forno**: capacidade útil (litros), potência (kW), custo de resistências e placas, vida útil
   - **Energia**: R$ por kWh (veja na sua conta de luz)
   - **Mão de obra**: valor por hora
   - **Custos fixos mensais** (aluguel, água, internet, depreciação) e média de fornadas/peças por mês
   - **Margens**: lucro, impostos, taxas de cartão, reserva para quebra, taxa mínima por peça
   - **Argilas** e **esmaltes** com custos por kg e por ml
3. Em **Fornadas**, crie uma fornada, adicione clientes e as peças de cada um.
4. O sistema calcula automaticamente:
   - **Ocupação** do forno (% do volume útil)
   - **Custo total** da fornada (energia + desgaste + mão de obra + fixos)
   - **Preço sugerido** por peça e por cliente, com rateio proporcional ao volume ocupado
   - Alerta se a fornada está abaixo da ocupação mínima
5. Em **Relatórios**, acompanhe faturamento, lucro e produção.

## Fórmula de precificação

Para cada peça:

```
volume_peça  = altura × largura × profundidade / 1000  (litros)
% ocupação   = volume_peça / capacidade_útil_forno
custo_queima = % ocupação × custo_total_fornada

custo_material = argila (kg × R$/kg) + esmaltes (ml × R$/ml)
custo_mão_obra = (modelagem + acabamento + esmaltação) minutos × R$/hora
custo_fixo     = custos_mensais / média_peças_mês
taxa_mínima    = manuseio administrativo

subtotal    = custo_queima + material + mão_obra + fixo + taxa_mínima
+ reserva de quebra (%)
+ margem de lucro (%)
+ markup para absorver impostos e taxa de cartão (%)
= preço final
```

Para **queima de terceiros**, só se cobra queima + manuseio + margens (sem material nem mão de obra de modelagem).

## Estrutura

```
index.html          - Estrutura da página
css/style.css       - Estilos
js/storage.js       - Persistência (LocalStorage) e valores padrão
js/calculator.js    - Fórmulas de custo e preço
js/app.js           - Router, views, formulários, modal, toast
```

## Backup dos dados

Como os dados ficam só no navegador, use **Exportar dados (JSON)** em Configurações periodicamente e guarde o arquivo. Se limpar o cache/histórico ou trocar de máquina, use **Importar dados** para restaurar.

## Ajustes que costumam ser esquecidos

- **Bandeira tarifária** da conta de luz muda o R$/kWh — revise mensalmente.
- **Argilas de temperaturas diferentes não podem ir na mesma fornada** — planeje isso na hora de criar a fornada.
- **Peças que só precisam de biscoito** têm rateio diferente de peças com esmalte (dois ciclos de queima).
- Se a fornada não fecha o mínimo de ocupação, o sistema alerta. Você pode: esperar mais peças, cobrar mínimo, ou aceitar prejuízo pontual.

## Licença

Uso livre. Ajuste como quiser para o seu negócio.
