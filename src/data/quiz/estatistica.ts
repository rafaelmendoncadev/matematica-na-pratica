import { formatNum } from '@/lib/format';
import { almostEqual, mean, median, roundTo } from '@/lib/quiz-engine';
import type { QuestionTemplate } from '@/types/math';

function distinctValues(vals: number[]): boolean {
  for (let i = 0; i < vals.length; i++) {
    if (!Number.isFinite(vals[i])) return false;
    for (let j = i + 1; j < vals.length; j++) {
      if (almostEqual(vals[i], vals[j], 1e-6)) return false;
    }
  }
  return true;
}

export const estatisticaTemplates: QuestionTemplate[] = [
  {
    id: 'est-leitura-barras-percentual',
    moduleId: 'estatistica',
    topicSlug: 'graficos-e-tabelas',
    topicTitle: 'Análise de gráficos e tabelas',
    difficulty: 'facil',
    generate: (rng) => {
      const presets = [
        [20, 30, 15, 35],
        [25, 15, 40, 20],
        [18, 22, 35, 25],
        [12, 28, 36, 24],
        [16, 24, 12, 28],
        [15, 30, 25, 10],
      ];
      const base = rng.pick(presets);
      const mult = rng.pick([1, 2] as const);
      const values = base.map((v) => v * mult);
      const total = values.reduce((a, b) => a + b, 0);

      const themes = [
        {
          title: 'Esporte favorito dos estudantes',
          labels: ['Futebol', 'Vôlei', 'Basquete', 'Natação'],
          yLabel: 'Estudantes',
          unit: ' alunos',
        },
        {
          title: 'Material reciclado na gincana (kg)',
          labels: ['Papel', 'Plástico', 'Vidro', 'Metal'],
          yLabel: 'Massa (kg)',
          unit: ' kg',
        },
        {
          title: 'Meio de transporte utilizado até a escola',
          labels: ['Ônibus', 'A pé', 'Carro', 'Bicicleta'],
          yLabel: 'Pessoas',
          unit: ' pessoas',
        },
      ];
      const theme = rng.pick(themes);
      const targetIdx = rng.int(0, 3);
      const targetVal = values[targetIdx];
      const targetLabel = theme.labels[targetIdx];

      const ans = roundTo((targetVal / total) * 100, 1);
      const d1 = targetVal;
      const maxVal = Math.max(...values);
      const d2 = roundTo((targetVal / maxVal) * 100, 1);
      const otherIdx = (targetIdx + 1) % 4;
      const d3 = roundTo((values[otherIdx] / total) * 100, 1);

      return {
        signature: `est-barras-${theme.title}-${values.join('-')}-${targetIdx}`,
        statement: `O gráfico abaixo mostra o resultado de um levantamento sobre **${theme.title.toLowerCase()}**. Que porcentagem do total representa a categoria **${targetLabel}**?`,
        diagram: {
          kind: 'bar-chart',
          title: theme.title,
          data: theme.labels.map((label, idx) => ({
            label,
            value: values[idx],
            highlight: idx === targetIdx,
          })),
          yLabel: theme.yLabel,
          allowTogglePie: true,
        },
        correctOption: `${formatNum(ans, 1)}%`,
        correctValue: ans,
        expectedValue: ans,
        distractors: [
          {
            text: `${formatNum(d1, 1)}%`,
            value: d1,
            whyWrong: `Você usou diretamente a frequência absoluta ($${d1}$) como se já fosse uma porcentagem. Só seriam iguais se o total geral fosse $100$.`,
          },
          {
            text: `${formatNum(d2, 1)}%`,
            value: d2,
            whyWrong: `Você dividiu $${targetVal}$ pelo maior valor do gráfico ($${maxVal}$) em vez de dividir pela soma total de todas as categorias ($${total}$).`,
          },
          {
            text: `${formatNum(d3, 1)}%`,
            value: d3,
            whyWrong: `Esse percentual corresponde à categoria ${theme.labels[otherIdx]} ($${values[otherIdx]}$ de $${total}$), e não a ${targetLabel}.`,
          },
        ],
        shortExplanation: `Somando todas as barras obtemos o total $${total}$. Dividindo ${targetLabel} ($${targetVal}$) por $${total}$: $\\frac{${targetVal}}{${total}} \\cdot 100\\% = ${formatNum(ans, 1)}\\%$.`,
        formula: {
          label: 'Frequência relativa percentual',
          latex: 'f_r(\\%) = \\frac{f_i}{N} \\cdot 100\\%',
        },
        fullSteps: [
          `Some os valores de todas as $4$ barras: $${values.join(' + ')} = ${total}$.`,
          `Leia o valor da barra de ${targetLabel}: $${targetVal}$.`,
          `Calcule a porcentagem: $\\frac{${targetVal}}{${total}} \\cdot 100\\% = ${formatNum(ans, 1)}\\%$.`,
        ],
        tip: 'Para converter um valor de gráfico de barras em porcentagem, some TODAS as barras para achar o denominador $N$.',
        verify: () =>
          almostEqual(ans * 10, Math.round(ans * 10), 1e-6) &&
          distinctValues([ans, d1, d2, d3]),
      };
    },
  },
  {
    id: 'est-grafico-setores-angulo',
    moduleId: 'estatistica',
    topicSlug: 'graficos-e-tabelas',
    topicTitle: 'Análise de gráficos e tabelas',
    difficulty: 'medio',
    generate: (rng) => {
      const distributions = [
        [40, 25, 20, 15],
        [35, 30, 20, 15],
        [45, 25, 20, 10],
        [30, 25, 25, 20],
        [50, 20, 15, 15],
      ];
      const pcts = rng.pick(distributions);
      const themes = [
        { title: 'Distribuição de gastos mensais', labels: ['Moradia', 'Alimentação', 'Transporte', 'Lazer'] },
        { title: 'Preferência de área no vestibular', labels: ['Exatas', 'Humanas', 'Biológicas', 'Artes'] },
      ];
      const theme = rng.pick(themes);
      const idx = rng.int(0, 3);
      const pct = pcts[idx];
      const targetLabel = theme.labels[idx];

      const ans = Math.round((pct / 100) * 360);
      const d1 = pct;
      const d2 = Math.round((pct / 100) * 180);
      const d3 = 360 - ans;

      return {
        signature: `est-setores-${theme.title}-${pcts.join('-')}-${idx}`,
        statement: `O gráfico de setores mostra o resultado percentual da pesquisa **${theme.title.toLowerCase()}**. Qual é a medida do ângulo central, em graus, do setor correspondente a **${targetLabel}** ($${pct}\\%$)?`,
        diagram: {
          kind: 'pie-chart',
          title: theme.title,
          data: theme.labels.map((label, i) => ({
            label,
            value: pcts[i],
          })),
          showPercent: true,
        },
        correctOption: `${ans}°`,
        correctValue: ans,
        expectedValue: ans,
        distractors: [
          {
            text: `${d1}°`,
            value: d1,
            whyWrong: `Você repetiu o valor da porcentagem ($${pct}$) diretamente em graus, esquecendo que o círculo inteiro tem $360^\\circ$ e não $100^\\circ$.`,
          },
          {
            text: `${d2}°`,
            value: d2,
            whyWrong: `Você calculou $${pct}\\%$ de $180^\\circ$ (meia volta), em vez de calcular sobre a circunferência completa de $360^\\circ$.`,
          },
          {
            text: `${d3}°`,
            value: d3,
            whyWrong: `Você calculou o ângulo complementar ($360^\\circ - ${ans}^\\circ = ${d3}^\\circ$), correspondente a todas as outras categorias juntas.`,
          },
        ],
        shortExplanation: `Como $100\\%$ equivale a $360^\\circ$, calculamos $\\frac{${pct}}{100} \\cdot 360^\\circ = ${ans}^\\circ$.`,
        formula: {
          label: 'Ângulo central do setor',
          latex: '\\theta = \\frac{p}{100} \\cdot 360^\\circ',
        },
        fullSteps: [
          `Identifique a porcentagem da categoria ${targetLabel}: $${pct}\\%$.`,
          `Como o círculo completo tem $360^\\circ$, multiplique a fração percentual por $360^\\circ$.`,
          `$\\theta = \\frac{${pct}}{100} \\cdot 360^\\circ = ${ans}^\\circ$.`,
        ],
        tip: 'Lembre que $10\\%$ de um gráfico de pizza mede $36^\\circ$ e $25\\%$ mede $90^\\circ$: isso ajuda a conferir sua conta de cabeça.',
        verify: () =>
          Number.isInteger((pct * 360) / 100) &&
          distinctValues([ans, d1, d2, d3]),
      };
    },
  },
  {
    id: 'est-grafico-linhas-variacao',
    moduleId: 'estatistica',
    topicSlug: 'graficos-e-tabelas',
    topicTitle: 'Análise de gráficos e tabelas',
    difficulty: 'dificil',
    generate: (rng) => {
      const pairs = [
        { vi: 80, pct: 25 },
        { vi: 100, pct: 35 },
        { vi: 120, pct: 25 },
        { vi: 150, pct: 20 },
        { vi: 160, pct: 25 },
        { vi: 200, pct: 15 },
        { vi: 250, pct: 20 },
      ];
      const chosen = rng.pick(pairs);
      const vi = chosen.vi;
      const pct = chosen.pct;
      const vf = vi + (vi * pct) / 100;
      const diff = vf - vi;

      const v1 = vi - 20;
      const v2 = vi - 10;
      const v4 = vf + 10;

      const themes = [
        { title: 'Inscritos no curso preparatório', yLabel: 'Inscritos' },
        { title: 'Empréstimos mensais na biblioteca', yLabel: 'Livros' },
        { title: 'Vendas mensais de ingressos', yLabel: 'Ingressos' },
      ];
      const theme = rng.pick(themes);

      const ans = pct;
      const d1 = diff;
      const d2 = roundTo((diff / vf) * 100, 1);
      const d3 = roundTo(((vf - v1) / v1) * 100, 1);

      return {
        signature: `est-linhas-${theme.title}-${vi}-${pct}`,
        statement: `O gráfico de linhas acompanha os registros de **${theme.title.toLowerCase()}** de Janeiro a Maio. Qual foi o **crescimento percentual** observado de Março para Abril?`,
        diagram: {
          kind: 'line-chart',
          title: theme.title,
          data: [
            { label: 'Jan', value: v1 },
            { label: 'Fev', value: v2 },
            { label: 'Mar', value: vi },
            { label: 'Abr', value: vf },
            { label: 'Mai', value: v4 },
          ],
          yLabel: theme.yLabel,
        },
        correctOption: `${formatNum(ans, 1)}%`,
        correctValue: ans,
        expectedValue: ans,
        distractors: [
          {
            text: `${formatNum(d1, 1)}%`,
            value: d1,
            whyWrong: `Você respondeu a diferença absoluta ($${vf} - ${vi} = ${diff}$) como se já fosse a porcentagem. É preciso dividir esse aumento pelo valor inicial de Março ($${vi}$).`,
          },
          {
            text: `${formatNum(d2, 1)}%`,
            value: d2,
            whyWrong: `Você dividiu o aumento ($${diff}$) pelo valor final de Abril ($${vf}$) em vez de dividir pelo valor inicial de Março ($${vi}$).`,
          },
          {
            text: `${formatNum(d3, 1)}%`,
            value: d3,
            whyWrong: `Você calculou a variação a partir de Janeiro ($${v1}$) em vez de usar Março ($${vi}$) como período inicial.`,
          },
        ],
        shortExplanation: `De Março ($${vi}$) para Abril ($${vf}$), houve aumento de $${diff}$. Dividindo pelo valor inicial: $\\frac{${diff}}{${vi}} \\cdot 100\\% = ${ans}\\%$.`,
        formula: {
          label: 'Variação percentual',
          latex: '\\Delta\\% = \\frac{V_f - V_i}{V_i} \\cdot 100\\%',
        },
        fullSteps: [
          `Leia no gráfico os valores dos meses pedidos: Março $= ${vi}$ e Abril $= ${vf}$.`,
          `Calcule o aumento absoluto: $V_f - V_i = ${vf} - ${vi} = ${diff}$.`,
          `Divida pelo valor inicial (Março): $\\frac{${diff}}{${vi}} \\cdot 100\\% = ${ans}\\%$.`,
        ],
        tip: 'Na variação percentual entre dois períodos, o denominador é sempre o ponto de PARTIDA (o período mais antigo citado).',
        verify: () => distinctValues([ans, d1, d2, d3]),
      };
    },
  },
  {
    id: 'est-media-simples',
    moduleId: 'estatistica',
    topicSlug: 'medidas-de-tendencia-central',
    topicTitle: 'Medidas de tendência central',
    difficulty: 'facil',
    generate: (rng) => {
      const n = 5;
      const targetMean = rng.pick([6, 6.5, 7, 7.5, 8] as const);
      const targetSum = roundTo(targetMean * n, 1);

      const offsetSets = [
        [-2, -1, -0.5, 1.5, 2],
        [-2.5, -1, 0.5, 1, 2],
        [-2, -1.5, 0.5, 1, 2],
        [-2, -0.5, -0.5, 1, 2],
        [-1.5, -1, -0.5, 1, 2],
        [-2, -1, 0.5, 0.5, 2],
      ];
      const offsets = rng.pick(offsetSets);
      const vals = rng.shuffle(offsets.map((o) => roundTo(targetMean + o, 1)));
      const ans = roundTo(mean(vals), 2);
      const med = median(vals);
      const d2 = roundTo(targetSum / (n - 1), 2);
      const d3 = roundTo(Math.max(...vals) - Math.min(...vals), 1);

      const labels = ['Av. 1', 'Av. 2', 'Av. 3', 'Av. 4', 'Av. 5'];

      return {
        signature: `est-media-simples-${vals.join('-')}`,
        statement: `As notas obtidas por um estudante em $5$ avaliações estão representadas no gráfico abaixo. Qual foi a **média aritmética simples** dessas notas?`,
        diagram: {
          kind: 'bar-chart',
          title: 'Notas nas 5 avaliações',
          data: labels.map((label, i) => ({
            label,
            value: vals[i],
          })),
          yLabel: 'Nota',
        },
        correctOption: formatNum(ans, 2),
        correctValue: ans,
        expectedValue: ans,
        distractors: [
          {
            text: formatNum(med, 2),
            value: med,
            whyWrong: `Você encontrou $${formatNum(med, 2)}$, que é a mediana (valor central após ordenar), e não a média aritmética.`,
          },
          {
            text: formatNum(d2, 2),
            value: d2,
            whyWrong: `Você somou corretamente ($${formatNum(targetSum, 1)}$), mas dividiu por $4$ em vez de dividir pelas $5$ avaliações.`,
          },
          {
            text: formatNum(d3, 2),
            value: d3,
            whyWrong: `Você calculou a diferença entre a maior e a menor nota (amplitude), em vez de somar todas e dividir por $5$.`,
          },
        ],
        shortExplanation: `Somando as $5$ notas ($${formatNum(targetSum, 1)}$) e dividindo por $5$, obtemos $\\bar{x} = \\frac{${formatNum(targetSum, 1)}}{5} = ${formatNum(ans, 2)}$.`,
        formula: {
          label: 'Média aritmética simples',
          latex: '\\bar{x} = \\frac{x_1 + x_2 + x_3 + x_4 + x_5}{5}',
        },
        fullSteps: [
          `Leia as $5$ notas no gráfico: ${vals.map((v) => formatNum(v, 1)).join(', ')}.`,
          `Some todas as notas: $${vals.map((v) => formatNum(v, 1)).join(' + ')} = ${formatNum(targetSum, 1)}$.`,
          `Divida pela quantidade de avaliações ($5$): $\\bar{x} = \\frac{${formatNum(targetSum, 1)}}{5} = ${formatNum(ans, 2)}$.`,
        ],
        tip: 'Na média simples, todos os valores têm a mesma importância: some tudo e divida pela quantidade total de itens.',
        verify: () =>
          vals.every((v) => v >= 2 && v <= 10) &&
          almostEqual(ans, targetMean, 1e-6) &&
          distinctValues([ans, med, d2, d3]),
      };
    },
  },
  {
    id: 'est-mediana-desordenada',
    moduleId: 'estatistica',
    topicSlug: 'medidas-de-tendencia-central',
    topicTitle: 'Medidas de tendência central',
    difficulty: 'medio',
    generate: (rng) => {
      const isEven = rng.pick([true, false] as const);
      const count = isEven ? 6 : 7;

      const evenOffsets = [
        [-6, -3, -1, 2, 3, 5],
        [-7, -4, -1, 2, 4, 6],
        [-6, -4, -2, 1, 5, 6],
        [-5, -3, -2, 0, 4, 6],
        [-6, -5, -1, 2, 3, 7],
      ];
      const oddOffsets = [
        [-6, -4, -1, 1, 2, 3, 5],
        [-7, -4, -2, -1, 3, 5, 6],
        [-6, -5, -2, 1, 2, 4, 6],
        [-8, -4, -2, 1, 3, 4, 6],
        [-7, -3, -2, -1, 2, 5, 6],
      ];

      const base = rng.int(15, 24);
      const chosen = (isEven ? rng.pick(evenOffsets) : rng.pick(oddOffsets)).map(
        (o) => base + o,
      );
      const sorted = [...chosen].sort((a, b) => a - b);

      let shuffled = rng.shuffle(chosen);
      for (let tries = 0; tries < 10; tries++) {
        const isSorted =
          shuffled.every((v, i) => v === sorted[i]) ||
          shuffled.every((v, i) => v === sorted[count - 1 - i]);
        const noSortMed = isEven
          ? (shuffled[count / 2 - 1] + shuffled[count / 2]) / 2
          : shuffled[Math.floor(count / 2)];
        if (!isSorted && !almostEqual(noSortMed, median(shuffled), 1e-6)) {
          break;
        }
        shuffled = rng.shuffle(chosen);
      }

      const ans = median(shuffled);
      const rawMean = roundTo(mean(shuffled), 2);
      const dNoSort = isEven
        ? (shuffled[count / 2 - 1] + shuffled[count / 2]) / 2
        : shuffled[Math.floor(count / 2)];
      const dOther = isEven ? sorted[count / 2 - 1] : sorted[Math.floor(count / 2) + 1];

      const isAlreadySorted =
        shuffled.every((v, i) => v === sorted[i]) ||
        shuffled.every((v, i) => v === sorted[count - 1 - i]);

      const labels = shuffled.map((_, i) => `Dia ${i + 1}`);

      return {
        signature: `est-mediana-${count}-${shuffled.join('-')}`,
        statement: `A tabela registra o tempo de estudo (em minutos além da aula) de um estudante em $${count}$ dias da semana. Qual é a **mediana** desse conjunto de valores?`,
        diagram: {
          kind: 'data-table',
          title: 'Tempo diário de estudo extra',
          headers: ['Dia', 'Tempo (min)'],
          rows: labels.map((d, i) => [d, String(shuffled[i])]),
        },
        correctOption: `${formatNum(ans, 1)} min`,
        correctValue: ans,
        expectedValue: ans,
        distractors: [
          {
            text: `${formatNum(dNoSort, 1)} min`,
            value: dNoSort,
            whyWrong: `Você pegou ${isEven ? 'a média dos dois valores centrais' : 'o valor central'} da tabela SEM colocar os dados em ordem crescente antes.`,
          },
          {
            text: `${formatNum(rawMean, 1)} min`,
            value: rawMean,
            whyWrong: `Você calculou a média aritmética ($${formatNum(rawMean, 1)}$) em vez da mediana (valor central do rol ordenado).`,
          },
          {
            text: `${formatNum(dOther, 1)} min`,
            value: dOther,
            whyWrong: isEven
              ? `Você escolheu apenas o menor dos dois termos centrais do rol ($${sorted[2]}$), esquecendo de fazer a média entre os dois valores do meio ($${sorted[2]}$ e $${sorted[3]}$).`
              : `Você escolheu uma posição deslocada do centro do rol ordenado (a posição central de $${count}$ termos é a ${Math.floor(count / 2) + 1}ª).`,
          },
        ],
        shortExplanation: `Ordenando os $${count}$ valores (${sorted.join(', ')}), a mediana é ${isEven ? `a média dos dois termos centrais: $\\frac{${sorted[2]} + ${sorted[3]}}{2} = ${formatNum(ans, 1)}$` : `o 4º termo central: $${formatNum(ans, 1)}$`}.`,
        formula: {
          label: isEven ? 'Mediana para quantidade par' : 'Mediana para quantidade ímpar',
          latex: isEven
            ? 'Md = \\frac{x_{n/2} + x_{n/2 + 1}}{2}'
            : 'Md = x_{(n+1)/2}',
        },
        fullSteps: [
          `Primeiro passo obrigatório: organize os $${count}$ números em ordem crescente (rol): ${sorted.join(', ')}.`,
          isEven
            ? `Como $n = ${count}$ é par, identificamos o 3º e o 4º valores do rol: $${sorted[2]}$ e $${sorted[3]}$.`
            : `Como $n = ${count}$ é ímpar, identificamos exatamente o termo central (4ª posição): $${sorted[3]}$.`,
          isEven
            ? `Calculamos a média dos dois centrais: $Md = \\frac{${sorted[2]} + ${sorted[3]}}{2} = ${formatNum(ans, 1)}$ min.`
            : `Portanto, a mediana é $Md = ${formatNum(ans, 1)}$ min.`,
        ],
        tip: 'Nunca calcule a mediana diretamente na tabela bagunçada: escreva sempre o rol em ordem crescente primeiro.',
        verify: () =>
          !isAlreadySorted &&
          new Set(shuffled).size === count &&
          Number.isInteger(rawMean) &&
          distinctValues([ans, dNoSort, rawMean, dOther]),
      };
    },
  },
  {
    id: 'est-moda-tabela-frequencia',
    moduleId: 'estatistica',
    topicSlug: 'medidas-de-tendencia-central',
    topicTitle: 'Medidas de tendência central',
    difficulty: 'medio',
    generate: (rng) => {
      const scenarios = [
        {
          title: 'Número de gols marcados por partida',
          colX: 'Gols na partida',
          colF: 'Quantidade de jogos',
          xs: [0, 1, 2, 3, 4],
          unit: ' gols',
        },
        {
          title: 'Idade dos participantes da oficina',
          colX: 'Idade (anos)',
          colF: 'Quantidade de alunos',
          xs: [14, 15, 16, 17, 18],
          unit: ' anos',
        },
        {
          title: 'Quantidade de livros lidos no semestre',
          colX: 'Livros lidos',
          colF: 'Quantidade de leitores',
          xs: [1, 2, 3, 4, 5],
          unit: ' livros',
        },
      ];
      const sc = rng.pick(scenarios);
      const modalIdx = rng.int(0, 4);
      const maxFreq = rng.int(10, 16);

      const freqs = sc.xs.map((_, idx) => {
        if (idx === modalIdx) return maxFreq;
        return rng.int(2, maxFreq - 2);
      });

      const modalVal = sc.xs[modalIdx];
      const totalFreq = freqs.reduce((a, b) => a + b, 0);
      const weightedSum = sc.xs.reduce((acc, x, i) => acc + x * freqs[i], 0);
      const wMean = roundTo(weightedSum / totalFreq, 2);
      const minFreq = Math.min(...freqs);
      const minIdx = freqs.indexOf(minFreq);
      const leastModalVal = sc.xs[minIdx];

      return {
        signature: `est-moda-${sc.colX}-${freqs.join('-')}`,
        statement: `A tabela de frequências resume uma pesquisa sobre **${sc.title.toLowerCase()}**. Qual é a **moda** dessa distribuição?`,
        diagram: {
          kind: 'data-table',
          title: sc.title,
          headers: [sc.colX, sc.colF],
          rows: sc.xs.map((x, i) => [String(x), String(freqs[i])]),
        },
        correctOption: `${modalVal}${sc.unit}`,
        correctValue: modalVal,
        expectedValue: modalVal,
        distractors: [
          {
            text: `${maxFreq}${sc.unit}`,
            value: maxFreq,
            whyWrong: `Você respondeu a maior frequência ($${maxFreq}$), e não o valor observado que mais se repetiu ($${modalVal}$). A moda pertence à primeira coluna.`,
          },
          {
            text: `${formatNum(wMean, 2)}${sc.unit}`,
            value: wMean,
            whyWrong: `Você calculou a média ponderada da tabela ($${formatNum(wMean, 2)}$), em vez de identificar a moda (valor mais frequente).`,
          },
          {
            text: `${leastModalVal}${sc.unit}`,
            value: leastModalVal,
            whyWrong: `Você olhou para a linha de menor frequência ($${minFreq}$), quando a moda é o valor com a MAIOR frequência ($${maxFreq}$).`,
          },
        ],
        shortExplanation: `A maior frequência da tabela é $${maxFreq}$, que ocorre no valor $${modalVal}$. Portanto, a moda é $${modalVal}${sc.unit}$.`,
        formula: {
          label: 'Definição de Moda',
          latex: 'Mo = \\text{valor } x_i \\text{ associado à maior frequência } f_i',
        },
        fullSteps: [
          `Procure na coluna "${sc.colF}" o maior número: é $${maxFreq}$.`,
          `Veja a qual valor da coluna "${sc.colX}" essa frequência máxima pertence: $${modalVal}$.`,
          `Logo, a moda é $Mo = ${modalVal}${sc.unit}$.`,
        ],
        tip: 'Em tabelas de frequência, encontre a maior frequência na 2ª coluna, mas responda com o valor correspondente da 1ª coluna!',
        verify: () =>
          freqs.filter((f) => f === maxFreq).length === 1 &&
          distinctValues([modalVal, maxFreq, wMean, leastModalVal]),
      };
    },
  },
  {
    id: 'est-media-ponderada',
    moduleId: 'estatistica',
    topicSlug: 'medidas-de-tendencia-central',
    topicTitle: 'Medidas de tendência central',
    difficulty: 'dificil',
    generate: (rng) => {
      const w1 = 2;
      const w2 = 3;
      const w3 = 5;
      const totalW = w1 + w2 + w3; // 10

      const n1 = rng.pick([5, 5.5, 6, 6.5] as const);
      const n2 = rng.pick([6, 6.5, 7, 7.5] as const);
      const targetMean = rng.pick([6.5, 7, 7.5] as const);

      const needed = roundTo((targetMean * totalW - n1 * w1 - n2 * w2) / w3, 1);

      // Distractor 1: ignored weights (treated as simple mean of 3 exams)
      const dSimple = roundTo(targetMean * 3 - n1 - n2, 1);
      // Distractor 2: weighted mean of first two exams only
      const dFirstTwo = roundTo((n1 * w1 + n2 * w2) / (w1 + w2), 1);
      // Distractor 3: forgot to multiply n1, n2 by w1, w2 when subtracting from targetMean * totalW
      const dNoMult = roundTo((targetMean * totalW - n1 - n2) / w3, 1);

      return {
        signature: `est-pond-meta-${n1}-${n2}-${targetMean}`,
        statement: `Para ser aprovado sem recuperação, um aluno precisa alcançar média ponderada igual a **$${formatNum(targetMean, 1)}$** nas $3$ avaliações da tabela. Ele já fez a Prova 1 e a Prova 2. Qual é a **nota mínima** que ele precisa tirar na Prova 3 (peso $${w3}$)?`,
        diagram: {
          kind: 'data-table',
          title: 'Boletim com pesos',
          headers: ['Avaliação', 'Nota', 'Peso'],
          rows: [
            ['Prova 1', formatNum(n1, 1), String(w1)],
            ['Prova 2', formatNum(n2, 1), String(w2)],
            ['Prova 3', '?', String(w3)],
          ],
        },
        correctOption: formatNum(needed, 1),
        correctValue: needed,
        expectedValue: needed,
        distractors: [
          {
            text: formatNum(dSimple, 1),
            value: dSimple,
            whyWrong: `Você calculou como se fosse média simples ($3 \\cdot ${formatNum(targetMean, 1)} - ${formatNum(n1, 1)} - ${formatNum(n2, 1)} = ${formatNum(dSimple, 1)}$), ignorando os pesos $${w1}, ${w2}$ e $${w3}$.`,
          },
          {
            text: formatNum(dFirstTwo, 1),
            value: dFirstTwo,
            whyWrong: `Você calculou a média ponderada apenas das duas primeiras provas ($${formatNum(dFirstTwo, 1)}$), em vez de descobrir a nota necessária na Prova 3.`,
          },
          {
            text: formatNum(dNoMult, 1),
            value: dNoMult,
            whyWrong: `Você multiplicou a meta por $${totalW}$, mas esqueceu de multiplicar as notas da Prova 1 e da Prova 2 pelos seus pesos ($${w1}$ e $${w2}$).`,
          },
        ],
        shortExplanation: `Com soma dos pesos $2+3+5=10$, precisamos de $10 \\cdot ${formatNum(targetMean, 1)} = ${formatNum(targetMean * totalW, 1)}$ pontos ponderados. Como já temos $${formatNum(n1 * w1 + n2 * w2, 1)}$, falta $5x = ${formatNum(targetMean * totalW - n1 * w1 - n2 * w2, 1)} \\Rightarrow x = ${formatNum(needed, 1)}$.`,
        formula: {
          label: 'Média aritmética ponderada',
          latex: `\\bar{x}_p = \\frac{${formatNum(n1, 1)} \\cdot ${w1} + ${formatNum(n2, 1)} \\cdot ${w2} + x \\cdot ${w3}}{${w1} + ${w2} + ${w3}} = ${formatNum(targetMean, 1)}`,
        },
        fullSteps: [
          `Calcule a soma dos pesos: $${w1} + ${w2} + ${w3} = ${totalW}$.`,
          `Para média $${formatNum(targetMean, 1)}$, o total ponderado precisa ser $${formatNum(targetMean, 1)} \\cdot ${totalW} = ${formatNum(targetMean * totalW, 1)}$.`,
          `As duas primeiras provas já somam $${formatNum(n1, 1)} \\cdot ${w1} + ${formatNum(n2, 1)} \\cdot ${w2} = ${formatNum(n1 * w1, 1)} + ${formatNum(n2 * w2, 1)} = ${formatNum(n1 * w1 + n2 * w2, 1)}$.`,
          `Logo, $${w3}x = ${formatNum(targetMean * totalW, 1)} - ${formatNum(n1 * w1 + n2 * w2, 1)} = ${formatNum(targetMean * totalW - n1 * w1 - n2 * w2, 1)}$, donde $x = ${formatNum(needed, 1)}$.`,
        ],
        tip: 'Na média ponderada com meta, multiplique a média desejada pela SOMA DOS PESOS para descobrir o total de pontos ponderados necessário.',
        verify: () =>
          needed >= 5 &&
          needed <= 10 &&
          distinctValues([needed, dSimple, dFirstTwo, dNoMult]),
      };
    },
  },
];
