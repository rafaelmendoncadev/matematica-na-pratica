import { formatNum } from '@/lib/format';
import { arranjo, combinacao, factorial } from '@/lib/quiz-engine';
import type { QuestionTemplate } from '@/types/math';

export const combinatoriaTemplates: QuestionTemplate[] = [
  {
    id: 'comb-pfc-combinacoes-diarias',
    moduleId: 'combinatoria',
    topicSlug: 'principio-fundamental-da-contagem',
    topicTitle: 'Princípio fundamental da contagem',
    difficulty: 'facil',
    generate: (rng) => {
      const contexts = [
        {
          intro: (a: number, b: number, c: number) =>
            `Em uma lanchonete, um estudante pode montar seu combo escolhendo $1$ dentre $${a}$ tipos de sanduíche, $1$ dentre $${b}$ sabores de suco e $1$ dentre $${c}$ opções de sobremesa.`,
          question: 'De quantas maneiras diferentes esse combo completo pode ser montado?',
          labels: ['Sanduíche', 'Suco', 'Sobremesa'] as const,
          unit: 'combos',
        },
        {
          intro: (a: number, b: number, c: number) =>
            `Para viajar no feriado, Júlia levou $${a}$ camisetas, $${b}$ calças e $${c}$ pares de tênis, todos distintos entre si.`,
          question: 'Quantos visuais completos diferentes (1 camiseta, 1 calça e 1 par de tênis) ela consegue formar?',
          labels: ['Camiseta', 'Calça', 'Tênis'] as const,
          unit: 'visuais',
        },
        {
          intro: (a: number, b: number, c: number) =>
            `Uma gráfica oferece um kit escolar personalizado composto por $1$ caderno (entre $${a}$ capas), $1$ estojo (entre $${b}$ modelos) e $1$ mochila (entre $${c}$ cores).`,
          question: 'Quantos kits diferentes um aluno pode encomendar?',
          labels: ['Caderno', 'Estojo', 'Mochila'] as const,
          unit: 'kits',
        },
      ];

      const ctxIdx = rng.int(0, contexts.length - 1);
      const ctx = contexts[ctxIdx];
      const a = rng.int(3, 5);
      const b = rng.int(4, 6);
      const c = rng.int(2, 4);

      const ans = a * b * c;
      const d1 = a + b + c;
      const d2 = a * b;
      const d3 = (a + b) * c === d2 ? a * c + b : (a + b) * c;
      const d3FormulaText =
        (a + b) * c === d2 ? `$${a} \\cdot ${c} + ${b} = ${d3}$` : `$(${a} + ${b}) \\cdot ${c} = ${d3}$`;

      return {
        signature: `pfc-combo-${ctxIdx}-${a}-${b}-${c}`,
        statement: `${ctx.intro(a, b, c)} ${ctx.question}`,
        diagram: {
          kind: 'slots-diagram',
          slots: [
            { label: ctx.labels[0], count: String(a) },
            { label: ctx.labels[1], count: String(b) },
            { label: ctx.labels[2], count: String(c) },
          ],
          operator: '×',
          result: '?',
        },
        correctOption: `${formatNum(ans)} ${ctx.unit}`,
        correctValue: ans,
        expectedValue: ans,
        distractors: [
          {
            text: `${formatNum(d1)} ${ctx.unit}`,
            value: d1,
            whyWrong: `Você somou as opções ($${a} + ${b} + ${c} = ${d1}$). Como as três escolhas são feitas juntas ("E"), devemos multiplicar pelo Princípio Fundamental da Contagem.`,
          },
          {
            text: `${formatNum(d2)} ${ctx.unit}`,
            value: d2,
            whyWrong: `Você multiplicou apenas as duas primeiras etapas ($${a} \\cdot ${b} = ${d2}$) e esqueceu de multiplicar pelas $${c}$ opções da terceira etapa.`,
          },
          {
            text: `${formatNum(d3)} ${ctx.unit}`,
            value: d3,
            whyWrong: `Você misturou soma e multiplicação (${d3FormulaText}). Quando todas as decisões são sucessivas e obrigatórias, multiplicamos todas as quantidades.`,
          },
        ],
        shortExplanation: `Pelo Princípio Fundamental da Contagem, multiplicamos as possibilidades de cada etapa: $${a} \\cdot ${b} \\cdot ${c} = ${ans}$.`,
        formula: {
          label: 'Princípio Fundamental da Contagem',
          latex: 'T = n_1 \\cdot n_2 \\cdot n_3',
        },
        fullSteps: [
          `Identifique as $3$ escolhas independentes: $${a}$ opções na 1ª etapa, $${b}$ na 2ª e $${c}$ na 3ª.`,
          `Como o objetivo envolve escolher uma opção de cada etapa ao mesmo tempo, aplicamos o princípio multiplicativo.`,
          `Calculamos: $${a} \\cdot ${b} \\cdot ${c} = ${ans}$ ${ctx.unit}.`,
        ],
        tip: 'Se você precisa escolher A, E B, E C ao mesmo tempo, multiplique sempre as quantidades disponíveis.',
        verify: () =>
          ans === a * b * c &&
          new Set([ans, d1, d2, d3]).size === 4 &&
          d1 > 0 &&
          d2 > 0 &&
          d3 > 0,
      };
    },
  },
  {
    id: 'comb-pfc-numeros-restricao',
    moduleId: 'combinatoria',
    topicSlug: 'principio-fundamental-da-contagem',
    topicTitle: 'Princípio fundamental da contagem',
    difficulty: 'medio',
    generate: (rng) => {
      const digitSets = [
        { digits: [1, 2, 3, 4, 5], evens: 2, odds: 3 },
        { digits: [1, 2, 3, 4, 5, 6], evens: 3, odds: 3 },
        { digits: [2, 3, 4, 5, 7, 8], evens: 3, odds: 3 },
        { digits: [1, 2, 4, 6, 7], evens: 3, odds: 2 },
        { digits: [1, 3, 4, 5, 7, 8, 9], evens: 2, odds: 5 },
      ];
      const setIdx = rng.int(0, digitSets.length - 1);
      const chosen = digitSets[setIdx];
      const parity = rng.pick(['par', 'ímpar'] as const);
      const lastCount = parity === 'par' ? chosen.evens : chosen.odds;
      const n = chosen.digits.length;

      const ans = (n - 1) * (n - 2) * lastCount;
      const d1 = n * n * lastCount;
      const d2 = n * (n - 1) * (n - 2);
      const d3 = n * (n - 1) * lastCount;

      const parityLabel = parity === 'par' ? 'pares' : 'ímpares';
      const digitsText = chosen.digits.join(', ');

      return {
        signature: `pfc-digits-${setIdx}-${parity}`,
        statement: `Utilizando apenas os algarismos $\\{${digitsText}\\}$, quantos números ${parityLabel} de $3$ algarismos distintos podemos formar?`,
        diagram: {
          kind: 'slots-diagram',
          slots: [
            { label: 'Centena', count: '?' },
            { label: 'Dezena', count: '?' },
            { label: `Unidade (${parity})`, count: String(lastCount) },
          ],
          operator: '×',
          result: '?',
        },
        correctOption: `${formatNum(ans)} números`,
        correctValue: ans,
        expectedValue: ans,
        distractors: [
          {
            text: `${formatNum(d1)} números`,
            value: d1,
            whyWrong: `Você calculou $${n} \\cdot ${n} \\cdot ${lastCount} = ${d1}$, permitindo que os algarismos se repetissem. O enunciado exige algarismos distintos.`,
          },
          {
            text: `${formatNum(d2)} números`,
            value: d2,
            whyWrong: `Você calculou $${n} \\cdot ${n - 1} \\cdot ${n - 2} = ${d2}$, que é o total de números de $3$ algarismos distintos sem exigir que o número seja ${parity}.`,
          },
          {
            text: `${formatNum(d3)} números`,
            value: d3,
            whyWrong: `Você fez $${n} \\cdot ${n - 1} \\cdot ${lastCount} = ${d3}$, esquecendo de descontar o algarismo que já foi utilizado na casa das unidades.`,
          },
        ],
        shortExplanation: `Começando pela restrição na unidade ($${lastCount}$ opções), restam $${n - 1}$ opções para a centena e $${n - 2}$ para a dezena: $${n - 1} \\cdot ${n - 2} \\cdot ${lastCount} = ${ans}$.`,
        formula: {
          label: 'Contagem pela restrição',
          latex: 'T = (n - 1) \\cdot (n - 2) \\cdot n_{\\text{unidade}}',
        },
        fullSteps: [
          `Comece pela casa mais restrita: para ser ${parity}, a unidade tem exatamente $${lastCount}$ opções dentro de $\\{${digitsText}\\}$.`,
          `Como os algarismos devem ser distintos, após fixar a unidade restam $${n} - 1 = ${n - 1}$ algarismos para a centena.`,
          `Depois de preencher unidade e centena, restam $${n} - 2 = ${n - 2}$ opções para a dezena.`,
          `Multiplique as etapas: $${n - 1} \\cdot ${n - 2} \\cdot ${lastCount} = ${ans}$ números.`,
        ],
        tip: 'Em problemas de formação de números com restrição, preencha sempre primeiro a posição que tem a regra (par, ímpar ou diferente de zero).',
        verify: () => new Set([ans, d1, d2, d3]).size === 4 && ans > 0,
      };
    },
  },
  {
    id: 'comb-perm-simples',
    moduleId: 'combinatoria',
    topicSlug: 'permutacao',
    topicTitle: 'Permutação',
    difficulty: 'facil',
    generate: (rng) => {
      const n = rng.int(4, 6);
      const scenarios = [
        `De quantas maneiras diferentes $${n}$ livros de matérias distintas podem ser organizados lado a lado em uma estante?`,
        `Uma fila no caixa da cantina é formada por $${n}$ amigos. De quantos modos distintos eles podem ficar posicionados nessa fila?`,
        `Em uma bateria de natação com $${n}$ raias ocupadas por $${n}$ nadadores diferentes, de quantas maneiras os nadadores podem ser distribuídos nas raias?`,
      ];
      const scIdx = rng.int(0, scenarios.length - 1);

      const ans = factorial(n);
      const d1 = factorial(n - 1);
      const d2 = n * n;
      const d3 = n * (n - 1);

      const slots = Array.from({ length: n }, (_, i) => ({
        label: `${i + 1}ª pos.`,
        count: String(n - i),
      }));

      return {
        signature: `perm-simples-${scIdx}-${n}`,
        statement: scenarios[scIdx],
        diagram: {
          kind: 'slots-diagram',
          slots,
          operator: '×',
          result: '?',
        },
        correctOption: `${formatNum(ans)} maneiras`,
        correctValue: ans,
        expectedValue: ans,
        distractors: [
          {
            text: `${formatNum(d1)} maneiras`,
            value: d1,
            whyWrong: `Você calculou $(${n} - 1)! = ${n - 1}! = ${d1}$, deixando um elemento de fora ou fixando uma posição sem motivo.`,
          },
          {
            text: `${formatNum(d2)} maneiras`,
            value: d2,
            whyWrong: `Você calculou $${n}^2 = ${d2}$, em vez de multiplicar todos os fatores decrescentes até $1$.`,
          },
          {
            text: `${formatNum(d3)} maneiras`,
            value: d3,
            whyWrong: `Você multiplicou apenas os dois primeiros termos ($${n} \\cdot ${n - 1} = ${d3}$), esquecendo as posições restantes.`,
          },
        ],
        shortExplanation: `Como todos os $${n}$ elementos distintos serão ordenados, calculamos $P_{${n}} = ${n}! = ${ans}$.`,
        formula: {
          label: 'Permutação simples',
          latex: 'P_n = n!',
        },
        fullSteps: [
          `Identifique que todos os $${n}$ elementos distintos participam da ordenação.`,
          `Na 1ª posição há $${n}$ opções, na 2ª há $${n - 1}$, e assim por diante até $1$.`,
          `Logo, $P_{${n}} = ${n}! = ${Array.from({ length: n }, (_, i) => n - i).join(' \\cdot ')} = ${ans}$.`,
        ],
        tip: 'Sempre que todos os elementos disponíveis forem usados apenas trocando de posição, aplique $P_n = n!$.',
        verify: () => new Set([ans, d1, d2, d3]).size === 4 && ans === factorial(n),
      };
    },
  },
  {
    id: 'comb-perm-repeticao-anagrama',
    moduleId: 'combinatoria',
    topicSlug: 'permutacao',
    topicTitle: 'Permutação',
    difficulty: 'medio',
    generate: (rng) => {
      const words = [
        { word: 'ARARA', n: 5, repeats: [3, 2], detail: '$3$ letras A e $2$ letras R', mode: 'mixed' as const },
        { word: 'BANANA', n: 6, repeats: [3, 2], detail: '$3$ letras A e $2$ letras N', mode: 'mixed' as const },
        { word: 'BATATA', n: 6, repeats: [3, 2], detail: '$3$ letras A e $2$ letras T', mode: 'mixed' as const },
        { word: 'PARANA', n: 6, repeats: [3], detail: '$3$ letras A', mode: 'single3' as const },
        { word: 'CAMARA', n: 6, repeats: [3], detail: '$3$ letras A', mode: 'single3' as const },
        { word: 'GARRAFA', n: 7, repeats: [3, 2], detail: '$3$ letras A e $2$ letras R', mode: 'mixed' as const },
        { word: 'MACACO', n: 6, repeats: [2, 2], detail: '$2$ letras A e $2$ letras C', mode: 'twos' as const },
        { word: 'SORRISO', n: 7, repeats: [2, 2, 2], detail: '$2$ letras S, $2$ letras O e $2$ letras R', mode: 'twos' as const },
      ];
      const w = rng.pick(words);
      const totalFact = factorial(w.n);
      const denom = w.repeats.reduce((acc, r) => acc * factorial(r), 1);
      const ans = totalFact / denom;

      const d1 = totalFact;
      let d2: number;
      let d2Reason: string;
      let d3: number;
      let d3Reason: string;

      if (w.mode === 'mixed') {
        const prodRaw = w.repeats.reduce((acc, r) => acc * r, 1);
        d2 = totalFact / prodRaw;
        d2Reason = `Você dividiu $${w.n}!$ por $${w.repeats.join(' \\cdot ')} = ${prodRaw}$ sem aplicar o fatorial nas repetições. O correto é dividir por $${w.repeats.map((r) => `${r}!`).join(' \\cdot ')} = ${denom}$.`;
        d3 = factorial(w.n - 2);
        d3Reason = `Você subtraiu diretamente as repetições antes do fatorial, calculando $(${w.n} - 2)! = ${d3}$ em vez de dividir os fatoriais.`;
      } else if (w.mode === 'single3') {
        d2 = totalFact / 3;
        d2Reason = `Você dividiu $${w.n}!$ por $3$ em vez de $3! = 6$. Cada letra repetida entra no denominador com fatorial.`;
        d3 = factorial(w.n - 2);
        d3Reason = `Você reduziu o total de letras para $${w.n - 2}! = ${d3}$ em vez de usar $\\frac{${w.n}!}{3!}$.`;
      } else {
        d2 = totalFact / 2;
        d2Reason = `Você dividiu por apenas uma letra repetida ($2! = 2$), esquecendo as demais letras que também se repetem (${w.detail}).`;
        d3 = factorial(w.n - 1);
        d3Reason = `Você calculou $(${w.n} - 1)! = ${d3}$, em vez de aplicar a fórmula de permutação com repetição $\\frac{${w.n}!}{${w.repeats.map((r) => `${r}!`).join(' \\cdot ')}}$.`;
      }

      const denomLatex = w.repeats.map((r) => `${r}!`).join(' \\cdot ');

      return {
        signature: `perm-rep-${w.word}`,
        statement: `Quantos anagramas distintos podem ser formados com todas as letras da palavra **${w.word}**?`,
        diagram: {
          kind: 'slots-diagram',
          slots: [
            { label: `Total de letras (${w.n}!)`, count: formatNum(totalFact) },
            { label: `Repetições (${w.repeats.map((r) => `${r}!`).join('·')})`, count: `÷ ${denom}` },
          ],
          result: '?',
        },
        correctOption: `${formatNum(ans)} anagramas`,
        correctValue: ans,
        expectedValue: ans,
        distractors: [
          {
            text: `${formatNum(d1)} anagramas`,
            value: d1,
            whyWrong: `Você calculou apenas $${w.n}! = ${formatNum(d1)}$, esquecendo de dividir pelas letras repetidas (${w.detail}).`,
          },
          {
            text: `${formatNum(d2)} anagramas`,
            value: d2,
            whyWrong: d2Reason,
          },
          {
            text: `${formatNum(d3)} anagramas`,
            value: d3,
            whyWrong: d3Reason,
          },
        ],
        shortExplanation: `A palavra ${w.word} tem $${w.n}$ letras, com ${w.detail}. Logo, $\\frac{${w.n}!}{${denomLatex}} = \\frac{${formatNum(totalFact)}}{${denom}} = ${formatNum(ans)}$.`,
        formula: {
          label: 'Permutação com repetição',
          latex: `P_${w.n}^{${w.repeats.join(',')}} = \\frac{${w.n}!}{${denomLatex}}`,
        },
        fullSteps: [
          `Conte o total de letras de ${w.word}: $n = ${w.n}$.`,
          `Identifique as letras repetidas: ${w.detail}.`,
          `Aplique a fórmula: $\\frac{${w.n}!}{${denomLatex}} = \\frac{${formatNum(totalFact)}}{${denom}} = ${formatNum(ans)}$ anagramas.`,
        ],
        tip: 'Em anagramas com letras repetidas, nunca esqueça de colocar o sinal de fatorial (!) em cada repetição do denominador.',
        verify: () =>
          Number.isInteger(ans) &&
          new Set([ans, d1, d2, d3]).size === 4 &&
          ans > 0,
      };
    },
  },
  {
    id: 'comb-perm-bloco-vogais',
    moduleId: 'combinatoria',
    topicSlug: 'permutacao',
    topicTitle: 'Permutação',
    difficulty: 'dificil',
    generate: (rng) => {
      const words = [
        { word: 'PROVA', vowels: 2, consonants: 3, vList: 'O, A' },
        { word: 'BRASIL', vowels: 2, consonants: 4, vList: 'A, I' },
        { word: 'ESCOLA', vowels: 3, consonants: 3, vList: 'E, O, A' },
        { word: 'CADERNO', vowels: 3, consonants: 4, vList: 'A, E, O' },
        { word: 'PRISMA', vowels: 2, consonants: 4, vList: 'I, A' },
        { word: 'VETOR', vowels: 2, consonants: 3, vList: 'E, O' },
      ];
      const item = rng.pick(words);
      const total = item.vowels + item.consonants;
      const blocks = item.consonants + 1;

      const ans = factorial(blocks) * factorial(item.vowels);
      const d1 = factorial(blocks);
      const d2 = factorial(total);
      const d3 = factorial(item.consonants) * factorial(item.vowels);

      return {
        signature: `perm-bloco-${item.word}`,
        statement: `Quantos anagramas da palavra **${item.word}** possuem todas as vogais (${item.vList}) sempre juntas, em qualquer ordem entre si?`,
        diagram: {
          kind: 'slots-diagram',
          slots: [
            { label: `${blocks} peças (${item.consonants} cons. + bloco)`, count: `${blocks}!` },
            { label: `Ordem interna (${item.vowels} vogais)`, count: `${item.vowels}!` },
          ],
          operator: '×',
          result: '?',
        },
        correctOption: `${formatNum(ans)} anagramas`,
        correctValue: ans,
        expectedValue: ans,
        distractors: [
          {
            text: `${formatNum(d1)} anagramas`,
            value: d1,
            whyWrong: `Você permutou os $${blocks}$ blocos (${blocks}! = ${formatNum(d1)}), mas esqueceu de multiplicar pelas $${item.vowels}! = ${factorial(item.vowels)}$ trocas internas das vogais dentro do bloco.`,
          },
          {
            text: `${formatNum(d2)} anagramas`,
            value: d2,
            whyWrong: `Você calculou $${total}! = ${formatNum(d2)}$, que corresponde a todos os anagramas da palavra sem a exigência de manter as vogais juntas.`,
          },
          {
            text: `${formatNum(d3)} anagramas`,
            value: d3,
            whyWrong: `Você calculou $${item.consonants}! \\cdot ${item.vowels}! = ${formatNum(d3)}$, esquecendo que o próprio bloco das vogais também muda de posição junto com as consoantes (são $${blocks}$ peças ao todo).`,
          },
        ],
        shortExplanation: `Agrupando as $${item.vowels}$ vogais em $1$ bloco, permutamos $${blocks}$ peças ($${blocks}!$) e multiplicamos pela ordem interna das vogais ($${item.vowels}!$): $${factorial(blocks)} \\cdot ${factorial(item.vowels)} = ${formatNum(ans)}$.`,
        formula: {
          label: 'Método do bloco',
          latex: `T = (${item.consonants} + 1)! \\cdot ${item.vowels}!`,
        },
        fullSteps: [
          `A palavra ${item.word} tem $${total}$ letras distintas: $${item.vowels}$ vogais e $${item.consonants}$ consoantes.`,
          `Amarre as $${item.vowels}$ vogais em um único bloco. Somando com as $${item.consonants}$ consoantes, temos $${blocks}$ peças para ordenar ($${blocks}! = ${factorial(blocks)}$ formas).`,
          `Dentro do bloco, as $${item.vowels}$ vogais também trocam de posição entre si de $${item.vowels}! = ${factorial(item.vowels)}$ formas.`,
          `Multiplicando: $${factorial(blocks)} \\cdot ${factorial(item.vowels)} = ${formatNum(ans)}$ anagramas.`,
        ],
        tip: 'No truque do bloco: primeiro conte quantos elementos soltos + blocos existem para ordenar tudo, depois multiplique pelo fatorial de dentro do bloco.',
        verify: () => new Set([ans, d1, d2, d3]).size === 4 && ans > 0,
      };
    },
  },
  {
    id: 'comb-arranjo-cargos-podio',
    moduleId: 'combinatoria',
    topicSlug: 'arranjo',
    topicTitle: 'Arranjo',
    difficulty: 'facil',
    generate: (rng) => {
      const n = rng.int(6, 10);
      const p = rng.pick([2, 3] as const);

      const context =
        p === 2
          ? rng.pick([
              `Em uma turma com $${n}$ candidatos, serão escolhidos $1$ representante e $1$ vice-representante, sem acúmulo de cargos. De quantos modos diferentes essa dupla pode ser formada?`,
              `Num campeonato de xadrez com $${n}$ finalistas, quantas são as possibilidades para definir o 1º e o 2º colocados (campeão e vice-campeão)?`,
            ])
          : rng.pick([
              `Em uma corrida escolar com $${n}$ atletas, de quantas maneiras distintas pode ser formado o pódio com 1º, 2º e 3º lugares?`,
              `Uma empresa vai escolher entre $${n}$ funcionários quem ocupará os cargos de diretor, gerente e coordenador (ninguém acumula cargos). Quantas composições diferentes são possíveis?`,
            ]);

      const ans = arranjo(n, p);
      const d1 = combinacao(n, p);
      const d2 = n ** p;
      const d3 = n * p;

      const slotLabels =
        p === 2 ? ['1ª vaga', '2ª vaga'] : ['1ª vaga', '2ª vaga', '3ª vaga'];

      return {
        signature: `arranjo-${n}-${p}`,
        statement: context,
        diagram: {
          kind: 'slots-diagram',
          slots: slotLabels.map((label, idx) => ({
            label,
            count: String(n - idx),
          })),
          operator: '×',
          result: '?',
        },
        correctOption: `${formatNum(ans)} maneiras`,
        correctValue: ans,
        expectedValue: ans,
        distractors: [
          {
            text: `${formatNum(d1)} maneiras`,
            value: d1,
            whyWrong: `Você calculou a Combinação $C_{${n},${p}} = ${formatNum(d1)}$. Como as posições são diferentes, a ordem importa e NÃO devemos dividir por $${p}!$.`,
          },
          {
            text: `${formatNum(d2)} maneiras`,
            value: d2,
            whyWrong: `Você calculou $${n}^{${p}} = ${formatNum(d2)}$, permitindo que a mesma pessoa ocupasse mais de um cargo ao mesmo tempo.`,
          },
          {
            text: `${formatNum(d3)} maneiras`,
            value: d3,
            whyWrong: `Você apenas multiplicou $${n} \\cdot ${p} = ${d3}$, em vez de multiplicar as opções decrescentes de cada vaga ($A_{${n},${p}}$).`,
          },
        ],
        shortExplanation: `Como os cargos/posições são distintos, a ordem importa (Arranjo): $A_{${n},${p}} = ${Array.from({ length: p }, (_, i) => n - i).join(' \\cdot ')} = ${formatNum(ans)}$.`,
        formula: {
          label: 'Arranjo simples',
          latex: `A_{${n},${p}} = \\frac{${n}!}{(${n} - ${p})!}`,
        },
        fullSteps: [
          `Verifique se a ordem importa: inverter duas pessoas de posição muda o resultado? Sim, pois os cargos/lugares são diferentes.`,
          `Portanto, usamos Arranjo simples com $n = ${n}$ e $p = ${p}$.`,
          `Pelo método das casinhas: $A_{${n},${p}} = ${Array.from({ length: p }, (_, i) => n - i).join(' \\cdot ')} = ${formatNum(ans)}$.`,
        ],
        tip: 'Se os lugares escolhidos têm nomes ou hierarquia (1º/2º, presidente/vice), a ordem importa e o problema é de Arranjo.',
        verify: () => new Set([ans, d1, d2, d3]).size === 4 && ans === arranjo(n, p),
      };
    },
  },
  {
    id: 'comb-combinacao-comissao',
    moduleId: 'combinatoria',
    topicSlug: 'combinacao',
    topicTitle: 'Combinação',
    difficulty: 'medio',
    generate: (rng) => {
      const n = rng.int(7, 11);
      const p = rng.pick([3, 4] as const);

      const scenarios = [
        `Uma escola precisa formar uma comissão de $${p}$ alunos dentre $${n}$ voluntários para organizar a gincana, sem distinção de cargos. Quantas comissões diferentes podem ser formadas?`,
        `Em uma sorveteria há $${n}$ sabores disponíveis. De quantas maneiras um cliente pode montar um pote escolhendo $${p}$ sabores diferentes?`,
        `Um treinador precisa escalar um grupo de $${p}$ reservas entre $${n}$ jogadores disponíveis para participar de um exercício coletivo. Quantos grupos distintos ele pode escolher?`,
      ];
      const scIdx = rng.int(0, scenarios.length - 1);

      const ans = combinacao(n, p);
      const d1 = arranjo(n, p);
      const d2 = Math.round(arranjo(n, p) / p);
      const d3 = n * p;

      return {
        signature: `comb-simples-${scIdx}-${n}-${p}`,
        statement: scenarios[scIdx],
        diagram: {
          kind: 'slots-diagram',
          slots: [
            { label: `Arranjo A(${n},${p})`, count: formatNum(d1) },
            { label: `Ordens repetidas (${p}!)`, count: `÷ ${factorial(p)}` },
          ],
          result: '?',
        },
        correctOption: `${formatNum(ans)} opções`,
        correctValue: ans,
        expectedValue: ans,
        distractors: [
          {
            text: `${formatNum(d1)} opções`,
            value: d1,
            whyWrong: `Você calculou o Arranjo $A_{${n},${p}} = ${formatNum(d1)}$. Como não há cargos distintos, a ordem não importa e é preciso dividir por $${p}! = ${factorial(p)}$.`,
          },
          {
            text: `${formatNum(d2)} opções`,
            value: d2,
            whyWrong: `Você dividiu o arranjo apenas por $${p}$ em vez de dividir por $${p}! = ${factorial(p)}$.`,
          },
          {
            text: `${formatNum(d3)} opções`,
            value: d3,
            whyWrong: `Você multiplicou $${n} \\cdot ${p} = ${d3}$, em vez de calcular o número de subconjuntos $C_{${n},${p}}$.`,
          },
        ],
        shortExplanation: `Como a ordem da escolha não importa, usamos Combinação simples: $C_{${n},${p}} = \\frac{${formatNum(d1)}}{${factorial(p)}} = ${formatNum(ans)}$.`,
        formula: {
          label: 'Combinação simples',
          latex: `C_{${n},${p}} = \\frac{${n}!}{${p}! \\cdot (${n} - ${p})!}`,
        },
        fullSteps: [
          `Verifique que trocar a ordem dos $${p}$ escolhidos gera exatamente o mesmo grupo: a ordem NÃO importa.`,
          `Monte a combinação: $C_{${n},${p}} = \\frac{${Array.from({ length: p }, (_, i) => n - i).join(' \\cdot ')}}{${Array.from({ length: p }, (_, i) => p - i).join(' \\cdot ')}}$.`,
          `Calculando: $\\frac{${formatNum(d1)}}{${factorial(p)}} = ${formatNum(ans)}$ opções.`,
        ],
        tip: 'Se os escolhidos vão compor um grupo sem hierarquia (comissão, equipe, sabores juntos), divida por $p!$ usando Combinação.',
        verify: () => new Set([ans, d1, d2, d3]).size === 4 && ans === combinacao(n, p),
      };
    },
  },
  {
    id: 'comb-combinacao-mista',
    moduleId: 'combinatoria',
    topicSlug: 'combinacao',
    topicTitle: 'Combinação',
    difficulty: 'dificil',
    generate: (rng) => {
      const n1 = rng.int(4, 6);
      const k1 = 2;
      const n2 = rng.int(5, 7);
      const k2 = rng.pick([2, 3] as const);

      const groupConfigs = [
        { g1: 'professores', g2: 'alunos', item: 'comissão' },
        { g1: 'engenheiros', g2: 'técnicos', item: 'equipe' },
        { g1: 'médicos', g2: 'enfermeiros', item: 'junta' },
      ];
      const cfg = rng.pick(groupConfigs);

      const c1 = combinacao(n1, k1);
      const c2 = combinacao(n2, k2);
      const ans = c1 * c2;
      const d1 = c1 + c2;
      const d2 = arranjo(n1, k1) * arranjo(n2, k2);
      const d3 = combinacao(n1 + n2, k1 + k2);

      return {
        signature: `comb-mista-${cfg.g1}-${n1}-${k1}-${n2}-${k2}`,
        statement: `Para coordenar um projeto, será formada uma ${cfg.item} com exatamente $${k1}$ ${cfg.g1} e $${k2}$ ${cfg.g2}, escolhidos dentre $${n1}$ ${cfg.g1} e $${n2}$ ${cfg.g2} disponíveis. Quantas ${cfg.item}s diferentes podem ser formadas?`,
        diagram: {
          kind: 'slots-diagram',
          slots: [
            { label: `${cfg.g1} C(${n1},${k1})`, count: String(c1) },
            { label: `${cfg.g2} C(${n2},${k2})`, count: String(c2) },
          ],
          operator: '×',
          result: '?',
        },
        correctOption: `${formatNum(ans)} possibilidades`,
        correctValue: ans,
        expectedValue: ans,
        distractors: [
          {
            text: `${formatNum(d1)} possibilidades`,
            value: d1,
            whyWrong: `Você calculou corretamente $C_{${n1},${k1}} = ${c1}$ e $C_{${n2},${k2}} = ${c2}$, mas somou ($${c1} + ${c2} = ${d1}$) em vez de multiplicar pelo PFC.`,
          },
          {
            text: `${formatNum(d2)} possibilidades`,
            value: d2,
            whyWrong: `Você usou Arranjo ($A_{${n1},${k1}} \\cdot A_{${n2},${k2}} = ${formatNum(d2)}$) em vez de Combinação. Como não há cargos distintos, a ordem não importa.`,
          },
          {
            text: `${formatNum(d3)} possibilidades`,
            value: d3,
            whyWrong: `Você juntou todo mundo e calculou $C_{${n1 + n2},${k1 + k2}} = ${formatNum(d3)}$, ignorando que a quantidade de cada categoria é fixa ($${k1}$ e $${k2}$).`,
          },
        ],
        shortExplanation: `Calculamos cada grupo por combinação e multiplicamos pelo PFC: $C_{${n1},${k1}} \\cdot C_{${n2},${k2}} = ${c1} \\cdot ${c2} = ${formatNum(ans)}$.`,
        formula: {
          label: 'Combinações + Princípio Multiplicativo',
          latex: `T = C_{${n1},${k1}} \\cdot C_{${n2},${k2}}`,
        },
        fullSteps: [
          `Para escolher $${k1}$ ${cfg.g1} dentre $${n1}$ (ordem não importa): $C_{${n1},${k1}} = ${c1}$.`,
          `Para escolher $${k2}$ ${cfg.g2} dentre $${n2}$ (ordem não importa): $C_{${n2},${k2}} = ${c2}$.`,
          `Como a ${cfg.item} precisa de ambos os grupos ("E"), multiplicamos: $${c1} \\cdot ${c2} = ${formatNum(ans)}$.`,
        ],
        tip: 'Em comissões mistas ("tanto de A E tanto de B"), resolva uma Combinação para cada grupo e multiplique os resultados.',
        verify: () => new Set([ans, d1, d2, d3]).size === 4 && ans === c1 * c2,
      };
    },
  },
];
