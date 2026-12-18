import { formatNum } from '@/lib/format';
import { almostEqual, simplifyFraction } from '@/lib/quiz-engine';
import type { QuestionTemplate } from '@/types/math';

function fracLatex(num: number, den: number): string {
  const [n, d] = simplifyFraction(num, den);
  if (d === 1) return `$${n}$`;
  return `$\\frac{${n}}{${d}}$`;
}

function fracValue(num: number, den: number): number {
  return num / den;
}

function distinctValues(vals: number[]): boolean {
  for (let i = 0; i < vals.length; i++) {
    if (!Number.isFinite(vals[i])) return false;
    for (let j = i + 1; j < vals.length; j++) {
      if (almostEqual(vals[i], vals[j], 1e-6)) return false;
    }
  }
  return true;
}

export const probabilidadeTemplates: QuestionTemplate[] = [
  {
    id: 'prob-espaco-amostral-dado-moeda',
    moduleId: 'probabilidade',
    topicSlug: 'espaco-amostral-e-eventos',
    topicTitle: 'Espaço amostral e eventos',
    difficulty: 'facil',
    generate: (rng) => {
      const kCoins = rng.pick([1, 2] as const);
      const dieFaces = rng.pick([6, 8] as const);
      const threshold =
        dieFaces === 6 ? rng.pick([2, 4] as const) : rng.pick([3, 5] as const);

      const coinOutcomes = 2 ** kCoins;
      const totalOmega = coinOutcomes * dieFaces;
      const favDie = dieFaces - threshold;
      const ans = favDie;

      const askOmega = rng.pick([true, false] as const);

      if (askOmega) {
        const d1 = coinOutcomes + dieFaces;
        const d2 = kCoins === 1 ? 4 * dieFaces : kCoins * dieFaces;
        const d3 = dieFaces;

        const coinDesc =
          kCoins === 1 ? 'uma moeda comum ($2$ faces)' : '$2$ moedas comuns ($4$ combinações)';

        return {
          signature: `ea-omega-${kCoins}-${dieFaces}`,
          statement: `Um experimento aleatório consiste em lançar ${coinDesc} e, em seguida, um dado de $${dieFaces}$ faces numeradas de $1$ a $${dieFaces}$. Quantos elementos possui o espaço amostral $\\Omega$ desse experimento?`,
          diagram: {
            kind: 'tree-diagram',
            levels: [
              {
                label: kCoins === 1 ? 'Moeda (2)' : '2 Moedas (4)',
                branches: kCoins === 1 ? ['Cara', 'Coroa'] : ['CC', 'CK', 'KC', 'KK'],
              },
              {
                label: `Dado (${dieFaces})`,
                branches: Array.from({ length: dieFaces }, (_, i) => String(i + 1)),
              },
            ],
          },
          correctOption: `${formatNum(totalOmega)} elementos`,
          correctValue: totalOmega,
          expectedValue: totalOmega,
          distractors: [
            {
              text: `${formatNum(d1)} elementos`,
              value: d1,
              whyWrong: `Você somou $${coinOutcomes} + ${dieFaces} = ${d1}$ em vez de multiplicar. Como cada resultado das moedas se combina com todas as faces do dado, devemos multiplicar.`,
            },
            {
              text: `${formatNum(d2)} elementos`,
              value: d2,
              whyWrong:
                kCoins === 1
                  ? `Você multiplicou por $4$ (como se fossem $2$ moedas), mas o experimento usa apenas $1$ moeda ($2$ faces).`
                  : `Você multiplicou $2 \\cdot ${dieFaces} = ${d2}$, tratando $2$ moedas como apenas $2$ resultados, quando $2$ moedas geram $2^2 = 4$ combinações.`,
            },
            {
              text: `${formatNum(d3)} elementos`,
              value: d3,
              whyWrong: `Você considerou apenas as $${dieFaces}$ faces do dado, ignorando que cada uma pode ocorrer com diferentes resultados da(s) moeda(s).`,
            },
          ],
          shortExplanation: `Pelo princípio multiplicativo, $n(\\Omega) = ${coinOutcomes} \\cdot ${dieFaces} = ${totalOmega}$ resultados possíveis.`,
          formula: {
            label: 'Tamanho do espaço amostral',
            latex: 'n(\\Omega) = n_{\\text{moedas}} \\cdot n_{\\text{dado}}',
          },
          fullSteps: [
            `O lançamento de ${kCoins === 1 ? '1 moeda' : '2 moedas'} gera $${coinOutcomes}$ possibilidades.`,
            `O lançamento do dado de $${dieFaces}$ faces gera $${dieFaces}$ possibilidades.`,
            `Multiplicando as etapas: $n(\\Omega) = ${coinOutcomes} \\cdot ${dieFaces} = ${totalOmega}$ elementos.`,
          ],
          tip: 'Para encontrar $n(\\Omega)$ em lançamentos sucessivos ou simultâneos, multiplique a quantidade de resultados de cada objeto.',
          verify: () => distinctValues([totalOmega, d1, d2, d3]),
        };
      }

      const d1 = favDie + 1;
      const d2 = dieFaces;
      const d3 = coinOutcomes * favDie;

      const coinText =
        kCoins === 1 ? 'Cara na moeda' : 'duas Caras nas $2$ moedas';

      return {
        signature: `ea-evento-${kCoins}-${dieFaces}-${threshold}`,
        statement: `Ao lançar ${kCoins === 1 ? 'uma moeda' : '$2$ moedas'} e um dado de $${dieFaces}$ faces ($1$ a $${dieFaces}$), considere o evento $E$: "sair ${coinText} e um número maior que $${threshold}$ no dado". Quantos elementos pertencem ao evento $E$?`,
        diagram: {
          kind: 'probability-objects',
          mode: 'dice',
          items: Array.from({ length: dieFaces }, (_, i) => ({
            label: String(i + 1),
            color: i + 1 > threshold ? '#6D28D9' : '#475569',
            highlighted: i + 1 > threshold,
          })),
        },
        correctOption: `${formatNum(ans)} elementos`,
        correctValue: ans,
        expectedValue: ans,
        distractors: [
          {
            text: `${formatNum(d1)} elementos`,
            value: d1,
            whyWrong: `Você incluiu o número $${threshold}$ na contagem ("maior ou igual a $${threshold}$"). A condição "maior que $${threshold}$" aceita apenas números de $${threshold + 1}$ até $${dieFaces}$.`,
          },
          {
            text: `${formatNum(d2)} elementos`,
            value: d2,
            whyWrong: `Você contou todas as $${dieFaces}$ faces do dado, sem filtrar apenas os números maiores que $${threshold}$.`,
          },
          {
            text: `${formatNum(d3)} elementos`,
            value: d3,
            whyWrong: `Você multiplicou por todas as $${coinOutcomes}$ combinações possíveis das moedas, mas o evento exige especificamente ${coinText} ($1$ opção).`,
          },
        ],
        shortExplanation: `Há $1$ forma de obter ${coinText} e $${favDie}$ números maiores que $${threshold}$ ($${threshold + 1}$ a $${dieFaces}$), logo $n(E) = 1 \\cdot ${favDie} = ${ans}$.`,
        formula: {
          label: 'Contagem dos casos favoráveis',
          latex: 'n(E) = n_{\\text{condição moeda}} \\cdot n_{\\text{condição dado}}',
        },
        fullSteps: [
          `A condição "${coinText}" admite apenas $1$ resultado possível nas moedas.`,
          `No dado de $${dieFaces}$ faces, os números estritamente maiores que $${threshold}$ são $${Array.from({ length: favDie }, (_, i) => threshold + 1 + i).join(', ')}$, totalizando $${favDie}$ números.`,
          `Logo, $n(E) = 1 \\cdot ${favDie} = ${ans}$ elementos.`,
        ],
        tip: 'Atenção à palavra "maior que": o número citado como limite não entra na contagem (diferente de "maior ou igual a").',
        verify: () => distinctValues([ans, d1, d2, d3]) && ans > 0,
      };
    },
  },
  {
    id: 'prob-dois-dados-soma',
    moduleId: 'probabilidade',
    topicSlug: 'espaco-amostral-e-eventos',
    topicTitle: 'Espaço amostral e eventos',
    difficulty: 'medio',
    generate: (rng) => {
      const targetSum = rng.pick([5, 6, 7, 8, 9, 10] as const);
      let fav = 0;
      let unorderedFav = 0;
      for (let d1 = 1; d1 <= 6; d1++) {
        for (let d2 = 1; d2 <= 6; d2++) {
          if (d1 + d2 === targetSum) {
            fav += 1;
            if (d1 <= d2) unorderedFav += 1;
          }
        }
      }

      const ansVal = fracValue(fav, 36);
      const d1Val = fracValue(fav, 12);
      const d2Val = fracValue(unorderedFav, 36);
      const wrongFav = fav > 2 ? fav - 1 : fav + 1;
      const d3Val = fracValue(wrongFav, 36);

      return {
        signature: `prob-dois-dados-soma-${targetSum}`,
        statement: `Dois dados comuns de $6$ faces são lançados simultaneamente. Qual é a probabilidade de a soma dos números obtidos nas duas faces ser igual a $${targetSum}$?`,
        diagram: {
          kind: 'probability-objects',
          mode: 'dice',
          items: [
            { label: '1', color: '#6D28D9', highlighted: true },
            { label: '2', color: '#6D28D9' },
            { label: '3', color: '#6D28D9' },
            { label: '4', color: '#6D28D9' },
            { label: '5', color: '#6D28D9' },
            { label: '6', color: '#6D28D9', highlighted: true },
          ],
          caption: 'Cada dado tem 6 faces, gerando 6 × 6 = 36 pares ordenados possíveis.',
        },
        correctOption: fracLatex(fav, 36),
        correctValue: ansVal,
        expectedValue: ansVal,
        distractors: [
          {
            text: fracLatex(fav, 12),
            value: d1Val,
            whyWrong: `Você dividiu por $12$ ($6 + 6$) em vez de $36$ ($6 \\cdot 6$). Dois dados juntos formam $36$ pares ordenados no espaço amostral.`,
          },
          {
            text: fracLatex(unorderedFav, 36),
            value: d2Val,
            whyWrong: `Você contou apenas os pares sem levar a ordem em consideração (por exemplo, tratando $(2, 4)$ e $(4, 2)$ como um só). No lançamento de dois dados, a ordem importa.`,
          },
          {
            text: fracLatex(wrongFav, 36),
            value: d3Val,
            whyWrong: `Você encontrou $${wrongFav}$ pares favoráveis em vez de $${fav}$ pares para a soma $${targetSum}$.`,
          },
        ],
        shortExplanation: `O espaço amostral tem $6 \\cdot 6 = 36$ pares, e existem $${fav}$ pares com soma $${targetSum}$, resultando em ${fracLatex(fav, 36)}.`,
        formula: {
          label: 'Probabilidade em dois dados',
          latex: 'P(E) = \\frac{n(E)}{36}',
        },
        fullSteps: [
          `Calcule o espaço amostral: $n(\\Omega) = 6 \\cdot 6 = 36$ pares ordenados.`,
          `Liste todos os pares $(d_1, d_2)$ com $d_1 + d_2 = ${targetSum}$: existem exatamente $${fav}$ pares.`,
          `Divida favoráveis pelo total e simplifique: $\\frac{${fav}}{36} = $ ${fracLatex(fav, 36)}.`,
        ],
        tip: 'Com dois dados, $n(\\Omega)$ é sempre $36$, e pares invertidos como $(2, 5)$ e $(5, 2)$ contam como dois resultados diferentes.',
        verify: () => distinctValues([ansVal, d1Val, d2Val, d3Val]) && fav > 0,
      };
    },
  },
  {
    id: 'prob-urna-simples',
    moduleId: 'probabilidade',
    topicSlug: 'probabilidades',
    topicTitle: 'Probabilidades',
    difficulty: 'facil',
    generate: (rng) => {
      const r = rng.int(2, 5);
      const b = rng.int(3, 6);
      const g = rng.int(2, 5);
      const total = r + b + g;

      const targets = [
        { name: 'vermelha', count: r, color: '#DC2626' },
        { name: 'azul', count: b, color: '#1D4ED8' },
        { name: 'verde', count: g, color: '#047857' },
      ];
      const chosen = rng.pick(targets);
      const fav = chosen.count;

      const ansVal = fracValue(fav, total);
      const d1Val = fracValue(total - fav, total);
      const d2Val = fracValue(fav, total - fav);
      const d3Val = fracValue(fav, total - 1);

      const urnItems = [
        ...Array.from({ length: r }, () => ({
          label: 'V',
          color: '#DC2626',
          highlighted: chosen.name === 'vermelha',
        })),
        ...Array.from({ length: b }, () => ({
          label: 'A',
          color: '#1D4ED8',
          highlighted: chosen.name === 'azul',
        })),
        ...Array.from({ length: g }, () => ({
          label: 'G',
          color: '#047857',
          highlighted: chosen.name === 'verde',
        })),
      ];

      return {
        signature: `prob-urna-${r}-${b}-${g}-${chosen.name}`,
        statement: `Uma urna contém $${r}$ bolas vermelhas, $${b}$ bolas azuis e $${g}$ bolas verdes, todas de mesmo tamanho e massa. Ao sortear $1$ bola ao acaso, qual é a probabilidade de ela ser **${chosen.name}**?`,
        diagram: {
          kind: 'probability-objects',
          mode: 'urn',
          items: urnItems,
        },
        correctOption: fracLatex(fav, total),
        correctValue: ansVal,
        expectedValue: ansVal,
        distractors: [
          {
            text: fracLatex(total - fav, total),
            value: d1Val,
            whyWrong: `Você calculou a probabilidade complementar (de a bola NÃO ser ${chosen.name}: $\\frac{${total - fav}}{${total}}$).`,
          },
          {
            text: fracLatex(fav, total - fav),
            value: d2Val,
            whyWrong: `Você dividiu os casos favoráveis ($${fav}$) apenas pelas bolas das outras cores ($${total - fav}$), em vez de dividir pelo total geral ($${total}$).`,
          },
          {
            text: fracLatex(fav, total - 1),
            value: d3Val,
            whyWrong: `Você usou $${total - 1}$ no denominador. Como apenas uma bola está sendo sorteada, o total da urna ainda é $${total}$.`,
          },
        ],
        shortExplanation: `Há $${fav}$ bolas ${chosen.name}s num total de $${total}$ bolas: $P = \\frac{${fav}}{${total}} = $ ${fracLatex(fav, total)}.`,
        formula: {
          label: 'Probabilidade clássica',
          latex: 'P(E) = \\frac{n(E)}{n(\\Omega)}',
        },
        fullSteps: [
          `Some todas as bolas da urna para achar $n(\\Omega)$: $${r} + ${b} + ${g} = ${total}$.`,
          `Conte as bolas favoráveis (cor ${chosen.name}): $n(E) = ${fav}$.`,
          `Calcule e simplifique: $P(E) = \\frac{${fav}}{${total}} = $ ${fracLatex(fav, total)}.`,
        ],
        tip: 'Na probabilidade simples, o denominador é sempre a soma de TODOS os objetos disponíveis antes do sorteio.',
        verify: () =>
          fav !== total - fav &&
          total - fav > 0 &&
          distinctValues([ansVal, d1Val, d2Val, d3Val]),
      };
    },
  },
  {
    id: 'prob-venn-uniao',
    moduleId: 'probabilidade',
    topicSlug: 'probabilidades',
    topicTitle: 'Probabilidades',
    difficulty: 'medio',
    generate: (rng) => {
      const onlyA = rng.int(10, 22);
      const both = rng.int(4, 10);
      const onlyB = rng.int(8, 20);
      const outside = rng.int(4, 14);
      const total = onlyA + both + onlyB + outside;
      const unionCount = onlyA + both + onlyB;

      const subjects = [
        { a: 'Futebol', b: 'Vôlei' },
        { a: 'Inglês', b: 'Espanhol' },
        { a: 'Música', b: 'Teatro' },
      ];
      const pair = rng.pick(subjects);

      const ansVal = fracValue(unionCount, total);
      const d1Val = fracValue(both, total);
      const d2Val = fracValue(outside, total);
      const d3Val = fracValue(onlyA + onlyB, total);

      return {
        signature: `prob-venn-${pair.a}-${onlyA}-${both}-${onlyB}-${outside}`,
        statement: `O diagrama de Venn abaixo representa uma pesquisa feita com $${total}$ estudantes de uma escola sobre preferência entre **${pair.a}** e **${pair.b}**. Escolhendo um estudante ao acaso, qual é a probabilidade de ele praticar **${pair.a} ou ${pair.b}**?`,
        diagram: {
          kind: 'venn-diagram',
          labelA: pair.a,
          labelB: pair.b,
          onlyA: String(onlyA),
          both: String(both),
          onlyB: String(onlyB),
          outside: String(outside),
        },
        correctOption: fracLatex(unionCount, total),
        correctValue: ansVal,
        expectedValue: ansVal,
        distractors: [
          {
            text: fracLatex(both, total),
            value: d1Val,
            whyWrong: `Você pegou apenas a interseção ($${both}$), que corresponde a quem pratica os DOIS ("${pair.a} E ${pair.b}"). O enunciado pede "${pair.a} OU ${pair.b}" (união).`,
          },
          {
            text: fracLatex(outside, total),
            value: d2Val,
            whyWrong: `Você usou os $${outside}$ estudantes que estão fora dos dois conjuntos (não praticam nenhum dos dois).`,
          },
          {
            text: fracLatex(onlyA + onlyB, total),
            value: d3Val,
            whyWrong: `Você somou apenas quem pratica somente ${pair.a} ($${onlyA}$) e somente ${pair.b} ($${onlyB}$), deixando de fora os $${both}$ que praticam ambos.`,
          },
        ],
        shortExplanation: `Na união $A \\cup B$, somamos todas as regiões dentro dos dois círculos ($${onlyA} + ${both} + ${onlyB} = ${unionCount}$) e dividimos por $${total}$: ${fracLatex(unionCount, total)}.`,
        formula: {
          label: 'Probabilidade da união',
          latex: 'P(A \\cup B) = \\frac{n(A \\cup B)}{n(\\Omega)}',
        },
        fullSteps: [
          `No diagrama, quem pratica ${pair.a} ou ${pair.b} está em qualquer parte dos dois círculos: $${onlyA} + ${both} + ${onlyB} = ${unionCount}$.`,
          `O total de estudantes entrevistados é $${total}$.`,
          `Logo, $P(A \\cup B) = \\frac{${unionCount}}{${total}} = $ ${fracLatex(unionCount, total)}.`,
        ],
        tip: 'No diagrama de Venn, o conectivo "OU" ($A \\cup B$) inclui as três fatias internas (só A + ambos + só B).',
        verify: () => distinctValues([ansVal, d1Val, d2Val, d3Val]),
      };
    },
  },
  {
    id: 'prob-complementar-moedas',
    moduleId: 'probabilidade',
    topicSlug: 'probabilidades',
    topicTitle: 'Probabilidades',
    difficulty: 'medio',
    generate: (rng) => {
      const n = rng.pick([3, 4] as const);
      const face = rng.pick(['Cara', 'Coroa'] as const);
      const otherFace = face === 'Cara' ? 'Coroa' : 'Cara';
      const total = 2 ** n;
      const fav = total - 1;

      const ansVal = fracValue(fav, total);
      const d1Val = fracValue(1, total);
      const d2Val = fracValue(n, total);
      const d3Val = fracValue(1, 2);

      return {
        signature: `prob-comp-moedas-${n}-${face}`,
        statement: `Uma moeda honesta é lançada $${n}$ vezes consecutivas. Qual é a probabilidade de obter **pelo menos uma ${face}** nos $${n}$ lançamentos?`,
        diagram: {
          kind: 'probability-objects',
          mode: 'coins',
          items: Array.from({ length: n }, (_, i) => ({
            label: `${i + 1}ª`,
            color: '#6D28D9',
            highlighted: true,
          })),
          caption: `${n} lançamentos sucessivos de moeda honesta (2 opções por lançamento).`,
        },
        correctOption: fracLatex(fav, total),
        correctValue: ansVal,
        expectedValue: ansVal,
        distractors: [
          {
            text: fracLatex(1, total),
            value: d1Val,
            whyWrong: `Você calculou $\\frac{1}{${total}}$, que é a probabilidade de NÃO sair nenhuma ${face} (ou de sair ${face} em todos os lançamentos). Faltou subtrair de $1$.`,
          },
          {
            text: fracLatex(n, total),
            value: d2Val,
            whyWrong: `Você calculou $\\frac{${n}}{${total}}$, que equivale a sair EXATAMENTE uma ${face}, e não "pelo menos uma".`,
          },
          {
            text: fracLatex(1, 2),
            value: d3Val,
            whyWrong: `$\\frac{1}{2}$ é a chance em apenas $1$ lançamento. Com $${n}$ tentativas, a chance de aparecer pelo menos uma ${face} fica bem maior.`,
          },
        ],
        shortExplanation: `Pelo evento complementar, $P(\\text{pelo menos 1 } ${face}) = 1 - P(\\text{todas } ${otherFace}\\text{s}) = 1 - \\frac{1}{${total}} = \\frac{${fav}}{${total}}$.`,
        formula: {
          label: 'Probabilidade do evento complementar',
          latex: 'P(\\overline{E}) = 1 - P(E)',
        },
        fullSteps: [
          `Total de resultados possíveis em $${n}$ lançamentos: $n(\\Omega) = 2^{${n}} = ${total}$.`,
          `O evento oposto a "pelo menos uma ${face}" é "nenhuma ${face}" (sair ${otherFace} em todas as $${n}$ vezes), que ocorre em apenas $1$ resultado.`,
          `Logo, $P = 1 - \\frac{1}{${total}} = \\frac{${fav}}{${total}}$.`,
        ],
        tip: 'Sempre que ler "pelo menos um", calcule $1$ menos a chance de dar tudo errado (zero sucessos).',
        verify: () => distinctValues([ansVal, d1Val, d2Val, d3Val]),
      };
    },
  },
  {
    id: 'prob-sem-reposicao-urna',
    moduleId: 'probabilidade',
    topicSlug: 'probabilidades',
    topicTitle: 'Probabilidades',
    difficulty: 'dificil',
    generate: (rng) => {
      const a = rng.int(4, 6);
      const b = rng.int(3, 6);
      const total = a + b;

      const pair = rng.pick([
        { item: 'bolas', c1: 'brancas', c2: 'pretas', c1Sing: 'branca' },
        { item: 'bombons', c1: 'ao leite', c2: 'meio amargos', c1Sing: 'ao leite' },
        { item: 'fichas', c1: 'azuis', c2: 'amarelas', c1Sing: 'azul' },
      ]);

      const num = a * (a - 1);
      const den = total * (total - 1);
      const ansVal = fracValue(num, den);
      const d1Val = fracValue(a * a, total * total);
      const d2Val = fracValue(num, total * total);
      const d3Val = fracValue(a - 1, total - 1);

      return {
        signature: `prob-sem-rep-${pair.item}-${a}-${b}`,
        statement: `Em uma caixa há $${a}$ ${pair.item} ${pair.c1} e $${b}$ ${pair.item} ${pair.c2}. Retirando-se $2$ ${pair.item} seguidos, ao acaso e **sem reposição**, qual é a probabilidade de ambos serem ${pair.c1}?`,
        diagram: {
          kind: 'tree-diagram',
          levels: [
            { label: `1ª retirada (${total} total)`, branches: [`${pair.c1} (${a}/${total})`, `${pair.c2} (${b}/${total})`] },
            { label: `2ª sem reposição (${total - 1} total)`, branches: [`${pair.c1} (${a - 1}/${total - 1})`, `${pair.c2} (${b}/${total - 1})`] },
          ],
        },
        correctOption: fracLatex(num, den),
        correctValue: ansVal,
        expectedValue: ansVal,
        distractors: [
          {
            text: fracLatex(a * a, total * total),
            value: d1Val,
            whyWrong: `Você calculou $\\left(\\frac{${a}}{${total}}\\right)^2$, tratando a retirada como COM reposição. Sem reposição, na 2ª etapa sobram $${a - 1}$ favoráveis em $${total - 1}$ totais.`,
          },
          {
            text: fracLatex(num, total * total),
            value: d2Val,
            whyWrong: `Você reduziu o numerador para $${a - 1}$, mas esqueceu de reduzir o denominador de $${total}$ para $${total - 1}$ na 2ª retirada.`,
          },
          {
            text: fracLatex(a - 1, total - 1),
            value: d3Val,
            whyWrong: `Você respondeu apenas a probabilidade da 2ª retirada ($\\frac{${a - 1}}{${total - 1}}$), esquecendo de multiplicar pela probabilidade da 1ª retirada ($\\frac{${a}}{${total}}$).`,
          },
        ],
        shortExplanation: `Multiplicamos as probabilidades de cada etapa reduzindo $1$ na 2ª retirada: $\\frac{${a}}{${total}} \\cdot \\frac{${a - 1}}{${total - 1}} = $ ${fracLatex(num, den)}.`,
        formula: {
          label: 'Produto sem reposição',
          latex: `P = \\frac{${a}}{${total}} \\cdot \\frac{${a - 1}}{${total - 1}}`,
        },
        fullSteps: [
          `Total inicial na caixa: $${a} + ${b} = ${total}$.`,
          `Na 1ª retirada, a chance de sair ${pair.c1Sing} é $\\frac{${a}}{${total}}$.`,
          `Sem reposição, restam $${a - 1}$ ${pair.item} ${pair.c1} em um total de $${total - 1}$. Logo, a chance na 2ª retirada é $\\frac{${a - 1}}{${total - 1}}$.`,
          `Multiplicando: $\\frac{${a}}{${total}} \\cdot \\frac{${a - 1}}{${total - 1}} = \\frac{${num}}{${den}} = $ ${fracLatex(num, den)}.`,
        ],
        tip: 'Sem reposição significa diminuir $1$ do total da caixa na 2ª retirada (e também $1$ do numerador quando repetimos o mesmo tipo).',
        verify: () => distinctValues([ansVal, d1Val, d2Val, d3Val]),
      };
    },
  },
  {
    id: 'prob-condicional-tabela',
    moduleId: 'probabilidade',
    topicSlug: 'probabilidades',
    topicTitle: 'Probabilidades',
    difficulty: 'dificil',
    generate: (rng) => {
      const mApr = rng.int(10, 18);
      const mRec = rng.int(4, 10);
      const tApr = rng.int(8, 16);
      const tRec = rng.int(5, 11);

      const totalM = mApr + mRec;
      const totalT = tApr + tRec;
      const totalApr = mApr + tApr;
      const totalAll = totalM + totalT;

      const askShift = rng.pick(['Manhã', 'Tarde'] as const);
      const condTotal = askShift === 'Manhã' ? totalM : totalT;
      const fav = askShift === 'Manhã' ? mApr : tApr;

      const ansVal = fracValue(fav, condTotal);
      const d1Val = fracValue(fav, totalAll);
      const d2Val = fracValue(fav, totalApr);
      const otherRec = askShift === 'Manhã' ? mRec : tRec;
      const d3Val = fracValue(otherRec, condTotal);

      return {
        signature: `prob-cond-${askShift}-${mApr}-${mRec}-${tApr}-${tRec}`,
        statement: `A tabela mostra o resultado semestral de $${totalAll}$ estudantes de um curso, divididos por turno. Sorteando-se um estudante ao acaso e **sabendo que ele estuda no turno da ${askShift}**, qual é a probabilidade de ele estar **Aprovado**?`,
        diagram: {
          kind: 'data-table',
          title: 'Situação dos estudantes por turno',
          headers: ['Turno', 'Aprovado', 'Em recuperação'],
          rows: [
            ['Manhã', String(mApr), String(mRec)],
            ['Tarde', String(tApr), String(tRec)],
          ],
        },
        correctOption: fracLatex(fav, condTotal),
        correctValue: ansVal,
        expectedValue: ansVal,
        distractors: [
          {
            text: fracLatex(fav, totalAll),
            value: d1Val,
            whyWrong: `Você dividiu pelo total geral da escola ($${totalAll}$). A informação "sabendo que estuda na ${askShift}" restringe o denominador apenas aos $${condTotal}$ alunos desse turno.`,
          },
          {
            text: fracLatex(fav, totalApr),
            value: d2Val,
            whyWrong: `Você inverteu a condição e dividiu pelo total de aprovados ($${totalApr}$), calculando a chance de ser da ${askShift} sabendo que foi aprovado.`,
          },
          {
            text: fracLatex(otherRec, condTotal),
            value: d3Val,
            whyWrong: `Você usou os estudantes em recuperação do turno da ${askShift} ($${otherRec}$) em vez dos aprovados ($${fav}$).`,
          },
        ],
        shortExplanation: `Na probabilidade condicional, olhamos apenas para a linha da ${askShift} ($${condTotal}$ alunos): $P(\\text{Aprovado} \\mid \\text{${askShift}}) = \\frac{${fav}}{${condTotal}} = $ ${fracLatex(fav, condTotal)}.`,
        formula: {
          label: 'Probabilidade condicional',
          latex: `P(\\text{Aprovado} \\mid \\text{${askShift}}) = \\frac{n(\\text{Aprovado} \\cap \\text{${askShift}})}{n(\\text{${askShift}})}`,
        },
        fullSteps: [
          `A condição dada restringe o universo apenas ao turno da ${askShift}, que possui $${fav} + ${otherRec} = ${condTotal}$ estudantes.`,
          `Dentro desse grupo da ${askShift}, os aprovados são $${fav}$.`,
          `Portanto, $P = \\frac{${fav}}{${condTotal}} = $ ${fracLatex(fav, condTotal)}.`,
        ],
        tip: 'Quando aparecer "sabendo que" ou "dado que", risque mentalmente o resto da tabela e use como denominador somente o total da condição dada.',
        verify: () => distinctValues([ansVal, d1Val, d2Val, d3Val]),
      };
    },
  },
];
