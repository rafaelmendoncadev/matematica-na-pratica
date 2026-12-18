import { almostEqual, roundTo, simplifyFraction } from '@/lib/quiz-engine';
import type { QuestionTemplate } from '@/types/math';

function formatFrac(num: number, den: number): string {
  const [n, d] = simplifyFraction(num, den);
  if (d === 1) return `$${n}$`;
  if (n < 0) return `$-\\frac{${Math.abs(n)}}{${d}}$`;
  return `$\\frac{${n}}{${d}}$`;
}

export const trigonometriaTemplates: QuestionTemplate[] = [
  // 1. Razões trigonométricas - Fácil (seno em rampa / escada / cabo)
  {
    id: 'trig-razoes-rampa-seno',
    moduleId: 'trigonometria',
    topicSlug: 'razoes-trigonometricas',
    topicTitle: 'Razões trigonométricas',
    difficulty: 'facil',
    generate(rng) {
      const k = rng.int(4, 16);
      const H = 2 * k;
      const angle = rng.pick([30, 60] as const);
      const context = rng.pick([
        {
          nome: 'rampa de acessibilidade',
          item: 'da rampa',
          pergunta: 'o desnível vertical (altura) vencido por essa rampa',
          sideVert: 'h = ?',
          sideBase: 'Piso',
        },
        {
          nome: 'escada apoiada em uma parede',
          item: 'da escada',
          pergunta: 'a altura do ponto em que a escada toca a parede',
          sideVert: 'h = ?',
          sideBase: 'Chão',
        },
        {
          nome: 'cabo de aço esticado até o topo de um poste',
          item: 'do cabo esticado',
          pergunta: 'a altura do poste',
          sideVert: 'h = ?',
          sideBase: 'Solo',
        },
      ]);

      if (angle === 30) {
        const correctVal = k;
        const d1Val = k * Math.sqrt(3);
        const d2Val = k * Math.sqrt(2);
        const d3Val = 4 * k;

        return {
          signature: `rampa-30-${H}-${context.nome}`,
          statement: `Um(a) ${context.nome} tem comprimento de $${H}\\text{ m}$ e forma um ângulo de $30^\\circ$ com o solo horizontal. Qual é ${context.pergunta}?`,
          diagram: {
            kind: 'right-triangle',
            a: context.sideVert,
            b: context.sideBase,
            c: `${H} m`,
            angleLabel: '30°',
            anglePos: 'bottom-left',
            highlight: ['opposite', 'hypotenuse'],
          },
          correctOption: `$${k}\\text{ m}$`,
          correctValue: correctVal,
          expectedValue: correctVal,
          distractors: [
            {
              text: `$${k}\\sqrt{3}\\text{ m}$`,
              value: d1Val,
              whyWrong:
                'Você multiplicou a hipotenusa por $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$, encontrando a projeção horizontal (cateto adjacente) em vez da altura (cateto oposto).',
            },
            {
              text: `$${k}\\sqrt{2}\\text{ m}$`,
              value: d2Val,
              whyWrong:
                'Você usou $\\frac{\\sqrt{2}}{2}$, que corresponde ao seno de $45^\\circ$, e não ao de $30^\\circ$ ($\\sin 30^\\circ = \\frac{1}{2}$).',
            },
            {
              text: `$${4 * k}\\text{ m}$`,
              value: d3Val,
              whyWrong:
                'Você dividiu $${H}$ por $\\frac{1}{2}$ em vez de multiplicar, obtendo uma altura maior que a própria hipotenusa, o que é impossível em um triângulo retângulo.',
            },
          ],
          shortExplanation: `Como a altura está oposta ao ângulo de $30^\\circ$ e conhecemos a hipotenusa ($${H}\\text{ m}$), aplicamos $\\sin 30^\\circ = \\frac{h}{${H}} \\Rightarrow \\frac{1}{2} = \\frac{h}{${H}} \\Rightarrow h = ${k}\\text{ m}$.`,
          formula: {
            label: 'Seno do ângulo agudo',
            latex: '\\sin\\theta = \\frac{\\text{Cateto Oposto}}{\\text{Hipotenusa}}',
          },
          fullSteps: [
            `Identifique os lados em relação a $30^\\circ$: o comprimento dado ($${H}\\text{ m}$) é a hipotenusa ($H$) e a altura procurada ($h$) é o cateto oposto ($CO$).`,
            `Monte a razão seno: $\\sin 30^\\circ = \\frac{h}{${H}}$.`,
            `Substitua $\\sin 30^\\circ = \\frac{1}{2}$: $\\frac{1}{2} = \\frac{h}{${H}}$.`,
            `Multiplique: $h = \\frac{${H}}{2} = ${k}\\text{ m}$.`,
          ],
          tip: 'Quando conhecer o lado inclinado (hipotenusa) e quiser a altura vertical oposta ao ângulo, use o seno.',
          verify: () =>
            almostEqual(correctVal, H * Math.sin((30 * Math.PI) / 180)) &&
            new Set([correctVal, d1Val, d2Val, d3Val].map((v) => roundTo(v, 4))).size === 4,
        };
      }

      const correctVal = k * Math.sqrt(3);
      const d1Val = k;
      const d2Val = k * Math.sqrt(2);
      const d3Val = 2 * k;

      return {
        signature: `rampa-60-${H}-${context.nome}`,
        statement: `Um(a) ${context.nome} tem comprimento de $${H}\\text{ m}$ e forma um ângulo de $60^\\circ$ com o solo horizontal. Qual é ${context.pergunta} (valor exato)?`,
        diagram: {
          kind: 'right-triangle',
          a: context.sideVert,
          b: context.sideBase,
          c: `${H} m`,
          angleLabel: '60°',
          anglePos: 'bottom-left',
          highlight: ['opposite', 'hypotenuse'],
        },
        correctOption: `$${k}\\sqrt{3}\\text{ m}$`,
        correctValue: correctVal,
        expectedValue: correctVal,
        distractors: [
          {
            text: `$${k}\\text{ m}$`,
            value: d1Val,
            whyWrong:
              'Você usou $\\cos 60^\\circ = \\frac{1}{2}$ em vez de $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$, calculando a distância horizontal em vez da altura.',
          },
          {
            text: `$${k}\\sqrt{2}\\text{ m}$`,
            value: d2Val,
            whyWrong:
              'Você confundiu o valor de $\\sin 60^\\circ$ com $\\sin 45^\\circ = \\frac{\\sqrt{2}}{2}$.',
          },
          {
            text: `$${2 * k}\\text{ m}$`,
            value: d3Val,
            whyWrong:
              'Esse é o comprimento da própria hipotenusa; a altura (cateto oposto) precisa ser multiplicada por $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$.',
          },
        ],
        shortExplanation: `Aplicando o seno no triângulo retângulo: $\\sin 60^\\circ = \\frac{h}{${H}} \\Rightarrow \\frac{\\sqrt{3}}{2} = \\frac{h}{${H}} \\Rightarrow h = ${k}\\sqrt{3}\\text{ m}$.`,
        formula: {
          label: 'Seno do ângulo agudo',
          latex: '\\sin\\theta = \\frac{\\text{Cateto Oposto}}{\\text{Hipotenusa}}',
        },
        fullSteps: [
          `Identifique $H = ${H}\\text{ m}$ e o cateto oposto $CO = h$ em relação ao ângulo de $60^\\circ$.`,
          `Escreva $\\sin 60^\\circ = \\frac{h}{${H}}$.`,
          `Substitua $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$: $h = ${H} \\cdot \\frac{\\sqrt{3}}{2} = ${k}\\sqrt{3}\\text{ m}$.`,
        ],
        tip: 'Lembre-se da tabela dos notáveis: $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$ e $\\cos 60^\\circ = \\frac{1}{2}$.',
        verify: () =>
          almostEqual(correctVal, H * Math.sin((60 * Math.PI) / 180)) &&
          new Set([correctVal, d1Val, d2Val, d3Val].map((v) => roundTo(v, 4))).size === 4,
      };
    },
  },

  // 2. Razões trigonométricas - Fácil (tangente em altura/sombra)
  {
    id: 'trig-razoes-sombra-tangente',
    moduleId: 'trigonometria',
    topicSlug: 'razoes-trigonometricas',
    topicTitle: 'Razões trigonométricas',
    difficulty: 'facil',
    generate(rng) {
      const m = rng.int(3, 12);
      const angle = rng.pick([30, 60] as const);
      const target = rng.pick(['torre de transmissão', 'árvore', 'antena de rádio', 'edifício']);

      if (angle === 60) {
        const dist = 3 * m;
        const correctVal = dist * Math.sqrt(3);
        const d1Val = m * Math.sqrt(3);
        const d2Val = dist / 2;
        const d3Val = 2 * dist;

        return {
          signature: `tangente-60-${dist}-${target}`,
          statement: `Um observador está a $${dist}\\text{ m}$ da base de uma ${target} em terreno plano e enxerga o ponto mais alto sob um ângulo de elevação de $60^\\circ$. Desprezando a altura do observador, qual é a altura exata da ${target}?`,
          diagram: {
            kind: 'right-triangle',
            a: 'h = ?',
            b: `${dist} m`,
            c: 'Visada',
            angleLabel: '60°',
            anglePos: 'bottom-left',
            highlight: ['opposite', 'adjacent'],
          },
          correctOption: `$${dist}\\sqrt{3}\\text{ m}$`,
          correctValue: correctVal,
          expectedValue: correctVal,
          distractors: [
            {
              text: `$${m}\\sqrt{3}\\text{ m}$`,
              value: d1Val,
              whyWrong:
                'Você usou $\\tan 30^\\circ = \\frac{\\sqrt{3}}{3}$ no lugar de $\\tan 60^\\circ = \\sqrt{3}$, dividindo por $3$ indevidamente.',
            },
            {
              text: `$${roundTo(d2Val, 1).toString().replace('.', ',')}\\text{ m}$`,
              value: d2Val,
              whyWrong:
                'Você multiplicou por $\\cos 60^\\circ = \\frac{1}{2}$, mas o problema envolve os dois catetos (oposto e adjacente), e não a hipotenusa.',
            },
            {
              text: `$${2 * dist}\\text{ m}$`,
              value: d3Val,
              whyWrong:
                'Você dividiu a distância no chão por $\\cos 60^\\circ = \\frac{1}{2}$, encontrando a distância inclinada (hipotenusa) em vez da altura.',
            },
          ],
          shortExplanation: `Relacionando cateto oposto ($h$) e cateto adjacente ($${dist}\\text{ m}$): $\\tan 60^\\circ = \\frac{h}{${dist}} \\Rightarrow \\sqrt{3} = \\frac{h}{${dist}} \\Rightarrow h = ${dist}\\sqrt{3}\\text{ m}$.`,
          formula: {
            label: 'Tangente do ângulo de elevação',
            latex: '\\tan\\theta = \\frac{\\text{Cateto Oposto}}{\\text{Cateto Adjacente}}',
          },
          fullSteps: [
            `A altura $h$ é o cateto oposto a $60^\\circ$ e a distância horizontal ($${dist}\\text{ m}$) é o cateto adjacente.`,
            `Usamos a tangente: $\\tan 60^\\circ = \\frac{h}{${dist}}$.`,
            `Como $\\tan 60^\\circ = \\sqrt{3}$, temos $h = ${dist}\\sqrt{3}\\text{ m}$.`,
          ],
          tip: 'Quando o problema envolve distância horizontal no chão e altura vertical, a razão é quase sempre a tangente.',
          verify: () =>
            almostEqual(correctVal, dist * Math.tan((60 * Math.PI) / 180)) &&
            new Set([correctVal, d1Val, d2Val, d3Val].map((v) => roundTo(v, 4))).size === 4,
        };
      }

      const dist = 3 * m;
      const correctVal = m * Math.sqrt(3);
      const d1Val = dist * Math.sqrt(3);
      const d2Val = dist / 2;
      const d3Val = 2 * dist;

      return {
        signature: `tangente-30-${dist}-${target}`,
        statement: `De um ponto no chão situado a $${dist}\\text{ m}$ da base de uma ${target}, vê-se o seu topo sob ângulo de $30^\\circ$. Desprezando a altura do observador, qual é a altura exata da ${target}?`,
        diagram: {
          kind: 'right-triangle',
          a: 'h = ?',
          b: `${dist} m`,
          c: 'Visada',
          angleLabel: '30°',
          anglePos: 'bottom-left',
          highlight: ['opposite', 'adjacent'],
        },
        correctOption: `$${m}\\sqrt{3}\\text{ m}$`,
        correctValue: correctVal,
        expectedValue: correctVal,
        distractors: [
          {
            text: `$${dist}\\sqrt{3}\\text{ m}$`,
            value: d1Val,
            whyWrong:
              'Você trocou $\\tan 30^\\circ = \\frac{\\sqrt{3}}{3}$ por $\\tan 60^\\circ = \\sqrt{3}$, esquecendo de dividir por $3$.',
          },
          {
            text: `$${roundTo(d2Val, 1).toString().replace('.', ',')}\\text{ m}$`,
            value: d2Val,
            whyWrong:
              'Você aplicou $\\sin 30^\\circ = \\frac{1}{2}$ usando a distância no solo como se fosse a hipotenusa.',
          },
          {
            text: `$${2 * dist}\\text{ m}$`,
            value: d3Val,
            whyWrong:
              'Você dividiu $${dist}$ por $\\sin 30^\\circ = \\frac{1}{2}$, o que não corresponde a nenhuma razão válida para a altura.',
          },
        ],
        shortExplanation: `Pela tangente: $\\tan 30^\\circ = \\frac{h}{${dist}} \\Rightarrow \\frac{\\sqrt{3}}{3} = \\frac{h}{${dist}} \\Rightarrow h = \\frac{${dist}\\sqrt{3}}{3} = ${m}\\sqrt{3}\\text{ m}$.`,
        formula: {
          label: 'Tangente do ângulo de elevação',
          latex: '\\tan\\theta = \\frac{CO}{CA}',
        },
        fullSteps: [
          `Identificamos $CO = h$ e $CA = ${dist}\\text{ m}$ para o ângulo de $30^\\circ$.`,
          `Montamos $\\tan 30^\\circ = \\frac{h}{${dist}}$.`,
          `Substituindo $\\tan 30^\\circ = \\frac{\\sqrt{3}}{3}$: $h = ${dist} \\cdot \\frac{\\sqrt{3}}{3} = ${m}\\sqrt{3}\\text{ m}$.`,
        ],
        tip: 'Lembre-se de que $\\tan 30^\\circ = \\frac{\\sqrt{3}}{3}$ é menor que $1$, então a altura deve ser menor que a distância horizontal.',
        verify: () =>
          almostEqual(correctVal, dist * Math.tan((30 * Math.PI) / 180)) &&
          new Set([correctVal, d1Val, d2Val, d3Val].map((v) => roundTo(v, 4))).size === 4,
      };
    },
  },

  // 3. Razões trigonométricas - Médio (Pitágoras + fração irredutível)
  {
    id: 'trig-razoes-pitagoras-triangulo',
    moduleId: 'trigonometria',
    topicSlug: 'razoes-trigonometricas',
    topicTitle: 'Razões trigonométricas',
    difficulty: 'medio',
    generate(rng) {
      const triples = [
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
        [7, 24, 25],
      ] as const;
      const [baseA, baseB, baseC] = rng.pick(triples);
      const scale = rng.int(1, 3);
      const swapLegs = rng.pick([false, true]);
      const co = (swapLegs ? baseB : baseA) * scale;
      const ca = (swapLegs ? baseA : baseB) * scale;
      const hyp = baseC * scale;

      const ask = rng.pick(['cos', 'tan'] as const);
      const correctNum = ask === 'cos' ? ca : co;
      const correctDen = ask === 'cos' ? hyp : ca;
      const correctVal = correctNum / correctDen;

      const d1Num = ask === 'cos' ? co : ca;
      const d1Den = ask === 'cos' ? hyp : co;
      const d1Val = d1Num / d1Den;

      const d2Num = ask === 'cos' ? co : co;
      const d2Den = ask === 'cos' ? ca : hyp;
      const d2Val = d2Num / d2Den;

      const d3Num = ask === 'cos' ? hyp : hyp;
      const d3Den = ask === 'cos' ? ca : ca;
      const d3Val = d3Num / d3Den;

      const askLabel = ask === 'cos' ? '\\cos\\theta' : '\\tan\\theta';
      const givenDesc =
        ask === 'cos'
          ? `o cateto oposto a $\\theta$ mede $${co}\\text{ cm}$ e a hipotenusa mede $${hyp}\\text{ cm}$`
          : `o cateto adjacente a $\\theta$ mede $${ca}\\text{ cm}$ e a hipotenusa mede $${hyp}\\text{ cm}$`;

      return {
        signature: `pitagoras-${co}-${ca}-${hyp}-${ask}`,
        statement: `Em um triângulo retângulo, sabe-se que ${givenDesc}. Qual é o valor de $${askLabel}$ na forma de fração irredutível?`,
        diagram: {
          kind: 'right-triangle',
          a: ask === 'cos' ? `${co} cm` : 'CO = ?',
          b: ask === 'cos' ? 'CA = ?' : `${ca} cm`,
          c: `${hyp} cm`,
          angleLabel: 'θ',
          anglePos: 'bottom-left',
          highlight: ask === 'cos' ? ['adjacent', 'hypotenuse'] : ['opposite', 'adjacent'],
        },
        correctOption: formatFrac(correctNum, correctDen),
        correctValue: correctVal,
        expectedValue: correctVal,
        distractors: [
          {
            text: formatFrac(d1Num, d1Den),
            value: d1Val,
            whyWrong:
              ask === 'cos'
                ? 'Você calculou $\\sin\\theta = \\frac{CO}{H}$ em vez de $\\cos\\theta = \\frac{CA}{H}$.'
                : 'Você inverteu a fração da tangente, calculando $\\frac{CA}{CO}$ em vez de $\\frac{CO}{CA}$.',
          },
          {
            text: formatFrac(d2Num, d2Den),
            value: d2Val,
            whyWrong:
              ask === 'cos'
                ? 'Você calculou $\\tan\\theta = \\frac{CO}{CA}$ em vez de dividir o cateto adjacente pela hipotenusa.'
                : 'Você calculou $\\sin\\theta = \\frac{CO}{H}$ em vez de $\\tan\\theta = \\frac{CO}{CA}$.',
          },
          {
            text: formatFrac(d3Num, d3Den),
            value: d3Val,
            whyWrong:
              'Você inverteu cateto e hipotenusa colocando a hipotenusa no numerador; no cosseno, a hipotenusa fica sempre no denominador.',
          },
        ],
        shortExplanation:
          ask === 'cos'
            ? `Pelo Teorema de Pitágoras, $CA = \\sqrt{${hyp}^2 - ${co}^2} = ${ca}\\text{ cm}$. Logo, $\\cos\\theta = \\frac{${ca}}{${hyp}} = ${formatFrac(correctNum, correctDen).replace(/\$/g, '')}$.`
            : `Pelo Teorema de Pitágoras, $CO = \\sqrt{${hyp}^2 - ${ca}^2} = ${co}\\text{ cm}$. Logo, $\\tan\\theta = \\frac{${co}}{${ca}} = ${formatFrac(correctNum, correctDen).replace(/\$/g, '')}$.`,
        formula: {
          label: 'Teorema de Pitágoras e Razão Trigonométrica',
          latex:
            ask === 'cos'
              ? 'H^2 = CO^2 + CA^2 \\quad \\text{e} \\quad \\cos\\theta = \\frac{CA}{H}'
              : 'H^2 = CO^2 + CA^2 \\quad \\text{e} \\quad \\tan\\theta = \\frac{CO}{CA}',
        },
        fullSteps: [
          `Aplique o Teorema de Pitágoras: $${hyp}^2 = CO^2 + CA^2$.`,
          ask === 'cos'
            ? `Calculando o cateto adjacente: $CA^2 = ${hyp * hyp} - ${co * co} = ${ca * ca} \\Rightarrow CA = ${ca}\\text{ cm}$.`
            : `Calculando o cateto oposto: $CO^2 = ${hyp * hyp} - ${ca * ca} = ${co * co} \\Rightarrow CO = ${co}\\text{ cm}$.`,
          ask === 'cos'
            ? `Calcule $\\cos\\theta = \\frac{CA}{H} = \\frac{${ca}}{${hyp}}$ e simplifique para ${formatFrac(correctNum, correctDen)}.`
            : `Calcule $\\tan\\theta = \\frac{CO}{CA} = \\frac{${co}}{${ca}}$ e simplifique para ${formatFrac(correctNum, correctDen)}.`,
        ],
        tip: 'Quando faltar um lado do triângulo retângulo, encontre-o primeiro com Pitágoras e só depois monte a fração simplificada.',
        verify: () =>
          co * co + ca * ca === hyp * hyp &&
          new Set([correctVal, d1Val, d2Val, d3Val].map((v) => roundTo(v, 6))).size === 4,
      };
    },
  },

  // 4. Lei dos senos - Médio
  {
    id: 'trig-lei-senos',
    moduleId: 'trigonometria',
    topicSlug: 'lei-dos-senos-e-cossenos',
    topicTitle: 'Lei dos senos e lei dos cossenos',
    difficulty: 'medio',
    generate(rng) {
      const k = rng.int(3, 12);
      const variant = rng.pick(['45-30', '60-30', '60-45'] as const);

      if (variant === '45-30') {
        const b = 2 * k;
        const correctVal = 2 * k * Math.sqrt(2);
        const d1Val = k * Math.sqrt(2);
        const d2Val = 2 * k * Math.sqrt(3);
        const d3Val = 4 * k;

        return {
          signature: `lei-senos-45-30-${b}`,
          statement: `Em um triângulo $ABC$, o ângulo $\\hat{A} = 45^\\circ$, o ângulo $\\hat{B} = 30^\\circ$ e o lado $b$ (oposto a $\\hat{B}$) mede $${b}\\text{ cm}$. Qual é a medida exata do lado $a$ (oposto a $\\hat{A}$)?`,
          diagram: {
            kind: 'oblique-triangle',
            sides: ['a = ?', `${b} cm`, 'c'],
            angles: ['45°', '30°', '105°'],
          },
          correctOption: `$${2 * k}\\sqrt{2}\\text{ cm}$`,
          correctValue: correctVal,
          expectedValue: correctVal,
          distractors: [
            {
              text: `$${k}\\sqrt{2}\\text{ cm}$`,
              value: d1Val,
              whyWrong:
                'Você multiplicou $${b}$ por $\\sin 45^\\circ = \\frac{\\sqrt{2}}{2}$, mas esqueceu de dividir por $\\sin 30^\\circ = \\frac{1}{2}$.',
            },
            {
              text: `$${2 * k}\\sqrt{3}\\text{ cm}$`,
              value: d2Val,
              whyWrong:
                'Você usou $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$ no lugar de $\\sin 45^\\circ = \\frac{\\sqrt{2}}{2}$.',
            },
            {
              text: `$${4 * k}\\text{ cm}$`,
              value: d3Val,
              whyWrong:
                'Você dividiu $${b}$ por $\\sin 30^\\circ = \\frac{1}{2}$, mas esqueceu de multiplicar por $\\sin 45^\\circ = \\frac{\\sqrt{2}}{2}$.',
            },
          ],
          shortExplanation: `Pela Lei dos Senos: $\\frac{a}{\\sin 45^\\circ} = \\frac{${b}}{\\sin 30^\\circ} \\Rightarrow \\frac{a}{\\sqrt{2}/2} = \\frac{${b}}{1/2} = ${2 * b} \\Rightarrow a = ${2 * k}\\sqrt{2}\\text{ cm}$.`,
          formula: {
            label: 'Lei dos Senos',
            latex: '\\frac{a}{\\sin\\hat{A}} = \\frac{b}{\\sin\\hat{B}}',
          },
          fullSteps: [
            `Monte a proporção da Lei dos Senos: $\\frac{a}{\\sin 45^\\circ} = \\frac{${b}}{\\sin 30^\\circ}$.`,
            `Substitua os valores notáveis: $\\frac{a}{\\sqrt{2}/2} = \\frac{${b}}{1/2}$.`,
            `Resolva o lado direito: $\\frac{${b}}{1/2} = ${2 * b}$.`,
            `Isole $a$: $a = ${2 * b} \\cdot \\frac{\\sqrt{2}}{2} = ${2 * k}\\sqrt{2}\\text{ cm}$.`,
          ],
          tip: 'Na Lei dos Senos, cada lado fica sobre o seno do ângulo que está do lado oposto a ele.',
          verify: () =>
            almostEqual(
              correctVal / Math.sin((45 * Math.PI) / 180),
              b / Math.sin((30 * Math.PI) / 180),
            ) && new Set([correctVal, d1Val, d2Val, d3Val].map((v) => roundTo(v, 4))).size === 4,
        };
      }

      if (variant === '60-30') {
        const b = k;
        const correctVal = k * Math.sqrt(3);
        const d1Val = (k * Math.sqrt(3)) / 2;
        const d2Val = k * Math.sqrt(2);
        const d3Val = 2 * k;

        return {
          signature: `lei-senos-60-30-${b}`,
          statement: `No triângulo $ABC$, temos $\\hat{A} = 60^\\circ$, $\\hat{B} = 30^\\circ$ e lado $b = ${b}\\text{ m}$ (oposto a $\\hat{B}$). Qual é a medida exata do lado $a$ (oposto a $\\hat{A}$)?`,
          diagram: {
            kind: 'oblique-triangle',
            sides: ['a = ?', `${b} m`, 'c'],
            angles: ['60°', '30°', '90°'],
          },
          correctOption: `$${k}\\sqrt{3}\\text{ m}$`,
          correctValue: correctVal,
          expectedValue: correctVal,
          distractors: [
            {
              text: formatFrac(k, 2).replace(/\$/g, '') === '1' ? '$\\frac{\\sqrt{3}}{2}\\text{ m}$' : `$\\frac{${k}\\sqrt{3}}{2}\\text{ m}$`,
              value: d1Val,
              whyWrong:
                'Você multiplicou por $\\sin 60^\\circ$, mas esqueceu de dividir pelo $\\sin 30^\\circ = \\frac{1}{2}$ do outro lado da proporção.',
            },
            {
              text: `$${k}\\sqrt{2}\\text{ m}$`,
              value: d2Val,
              whyWrong:
                'Você confundiu $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$ com $\\sin 45^\\circ = \\frac{\\sqrt{2}}{2}$.',
            },
            {
              text: `$${2 * k}\\text{ m}$`,
              value: d3Val,
              whyWrong:
                'Esse valor corresponde a $\\frac{${b}}{\\sin 30^\\circ}$ (que é a hipotenusa $c$), faltando multiplicar por $\\sin 60^\\circ$.',
            },
          ],
          shortExplanation: `Pela Lei dos Senos: $\\frac{a}{\\sqrt{3}/2} = \\frac{${b}}{1/2} = ${2 * b} \\Rightarrow a = ${k}\\sqrt{3}\\text{ m}$.`,
          formula: {
            label: 'Lei dos Senos',
            latex: '\\frac{a}{\\sin\\hat{A}} = \\frac{b}{\\sin\\hat{B}}',
          },
          fullSteps: [
            `Monte $\\frac{a}{\\sin 60^\\circ} = \\frac{${b}}{\\sin 30^\\circ}$.`,
            `Substitua $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$ e $\\sin 30^\\circ = \\frac{1}{2}$.`,
            `Simplifique: $a = \\frac{${b} \\cdot \\sqrt{3}/2}{1/2} = ${k}\\sqrt{3}\\text{ m}$.`,
          ],
          tip: 'Quando os dois denominadores têm $/2$, você pode cancelar o $2$ dos dois lados antes de multiplicar cruzado.',
          verify: () =>
            almostEqual(
              correctVal / Math.sin((60 * Math.PI) / 180),
              b / Math.sin((30 * Math.PI) / 180),
            ) && new Set([correctVal, d1Val, d2Val, d3Val].map((v) => roundTo(v, 4))).size === 4,
        };
      }

      // variant '60-45': b = 2k => a = k * sqrt(6)
      const b = 2 * k;
      const correctVal = k * Math.sqrt(6);
      const d1Val = 2 * k * Math.sqrt(3);
      const d2Val = k * Math.sqrt(2);
      const d3Val = 2 * k * Math.sqrt(6);

      return {
        signature: `lei-senos-60-45-${b}`,
        statement: `Em um triângulo $ABC$, sabe-se que $\\hat{A} = 60^\\circ$, $\\hat{B} = 45^\\circ$ e $b = ${b}\\text{ cm}$. Qual é a medida exata do lado $a$?`,
        diagram: {
          kind: 'oblique-triangle',
          sides: ['a = ?', `${b} cm`, 'c'],
          angles: ['60°', '45°', '75°'],
        },
        correctOption: `$${k}\\sqrt{6}\\text{ cm}$`,
        correctValue: correctVal,
        expectedValue: correctVal,
        distractors: [
          {
            text: `$${2 * k}\\sqrt{3}\\text{ cm}$`,
            value: d1Val,
            whyWrong:
              'Você substituiu $\\sin 45^\\circ$ por $\\frac{1}{2}$ (valor de $\\sin 30^\\circ$) em vez de $\\frac{\\sqrt{2}}{2}$.',
          },
          {
            text: `$${k}\\sqrt{2}\\text{ cm}$`,
            value: d2Val,
            whyWrong:
              'Você multiplicou por $\\sin 45^\\circ$ em vez de dividir por $\\sin 45^\\circ$ e multiplicar por $\\sin 60^\\circ$.',
          },
          {
            text: `$${2 * k}\\sqrt{6}\\text{ cm}$`,
            value: d3Val,
            whyWrong:
              'Ao racionalizar $\\frac{${b}\\sqrt{3}}{\\sqrt{2}}$, você esqueceu de dividir pelo $2$ que surge de $\\sqrt{2} \\cdot \\sqrt{2} = 2$.',
          },
        ],
        shortExplanation: `Pela Lei dos Senos: $\\frac{a}{\\sqrt{3}/2} = \\frac{${b}}{\\sqrt{2}/2} \\Rightarrow a = \\frac{${b}\\sqrt{3}}{\\sqrt{2}} = ${k}\\sqrt{6}\\text{ cm}$.`,
        formula: {
          label: 'Lei dos Senos',
          latex: '\\frac{a}{\\sin\\hat{A}} = \\frac{b}{\\sin\\hat{B}}',
        },
        fullSteps: [
          `Escreva $\\frac{a}{\\sin 60^\\circ} = \\frac{${b}}{\\sin 45^\\circ}$.`,
          `Substitua: $\\frac{a}{\\sqrt{3}/2} = \\frac{${b}}{\\sqrt{2}/2}$, cancelando o $/2$ dos denominadores.`,
          `Isole $a = \\frac{${b}\\sqrt{3}}{\\sqrt{2}}$ e racionalize multiplicando por $\\frac{\\sqrt{2}}{\\sqrt{2}}$.`,
          `Obtemos $a = \\frac{${b}\\sqrt{6}}{2} = ${k}\\sqrt{6}\\text{ cm}$.`,
        ],
        tip: 'Sempre racionalize denominadores com raiz quadrada: $\\frac{\\sqrt{3}}{\\sqrt{2}} = \\frac{\\sqrt{6}}{2}$.',
        verify: () =>
          almostEqual(
            correctVal / Math.sin((60 * Math.PI) / 180),
            b / Math.sin((45 * Math.PI) / 180),
          ) && new Set([correctVal, d1Val, d2Val, d3Val].map((v) => roundTo(v, 4))).size === 4,
      };
    },
  },

  // 5. Lei dos cossenos (descobrir lado) - Médio
  {
    id: 'trig-lei-cossenos-lado',
    moduleId: 'trigonometria',
    topicSlug: 'lei-dos-senos-e-cossenos',
    topicTitle: 'Lei dos senos e lei dos cossenos',
    difficulty: 'medio',
    generate(rng) {
      const cases = [
        { b: 3, c: 8, angle: 60, a: 7 },
        { b: 5, c: 8, angle: 60, a: 7 },
        { b: 7, c: 15, angle: 60, a: 13 },
        { b: 8, c: 15, angle: 60, a: 13 },
        { b: 3, c: 5, angle: 120, a: 7 },
        { b: 7, c: 8, angle: 120, a: 13 },
        { b: 5, c: 16, angle: 120, a: 19 },
      ] as const;

      const base = rng.pick(cases);
      const scale = rng.int(1, 3);
      const b = base.b * scale;
      const c = base.c * scale;
      const a = base.a * scale;
      const angle = base.angle;

      const cosVal = angle === 60 ? 0.5 : -0.5;
      const aSq = a * a;
      const wrongSignSq = b * b + c * c + 2 * b * c * cosVal; // sinal trocado!
      const wrongNoRoot = aSq;
      const wrongPythagoras = b * b + c * c;
      const wrongSum = b + c;

      // Garante inteiros ou raízes limpas para os distratores sem duplicar
      const d1Val = Math.sqrt(wrongSignSq);
      const d1Text = Number.isInteger(d1Val) ? `$${d1Val}\\text{ m}$` : `$\\sqrt{${wrongSignSq}}\\text{ m}$`;
      const d2Val = wrongNoRoot;
      const d3Val = wrongSum;

      const contexto = rng.pick([
        'lote triangular',
        'trecho de voo de um drone',
        'estrutura metálica triangular',
      ]);

      return {
        signature: `lei-cossenos-lado-${b}-${c}-${angle}-${contexto}`,
        statement: `Em um ${contexto}, dois lados medem $${b}\\text{ m}$ e $${c}\\text{ m}$, formando entre si um ângulo de $${angle}^\\circ$. Qual é o comprimento do terceiro lado?`,
        diagram: {
          kind: 'oblique-triangle',
          sides: ['a = ?', `${b} m`, `${c} m`],
          angles: [`${angle}°`, 'B', 'C'],
        },
        correctOption: `$${a}\\text{ m}$`,
        correctValue: a,
        expectedValue: a,
        distractors: [
          {
            text: d1Text,
            value: d1Val,
            whyWrong:
              angle === 120
                ? 'Você esqueceu que $\\cos 120^\\circ = -\\frac{1}{2}$ é negativo e acabou subtraindo em vez de somar o termo $2bc\\cos 120^\\circ$.'
                : 'Você somou o termo $2bc\\cos 60^\\circ$ em vez de subtrair na Lei dos Cossenos.',
          },
          {
            text: `$${d2Val}\\text{ m}$`,
            value: d2Val,
            whyWrong:
              'Você encontrou corretamente $a^2 = ' + aSq + '$, mas esqueceu de extrair a raiz quadrada ao final.',
          },
          {
            text: `$${d3Val}\\text{ m}$`,
            value: d3Val,
            whyWrong:
              'Você apenas somou os dois lados ($' + b + ' + ' + c + '$); pela desigualdade triangular, o terceiro lado deve ser estritamente menor que a soma dos outros dois.',
          },
        ],
        shortExplanation: `Pela Lei dos Cossenos, $a^2 = ${b}^2 + ${c}^2 - 2\\cdot${b}\\cdot${c}\\cdot\\cos ${angle}^\\circ = ${aSq}$, logo $a = ${a}\\text{ m}$.`,
        formula: {
          label: 'Lei dos Cossenos',
          latex: 'a^2 = b^2 + c^2 - 2bc\\cos\\hat{A}',
        },
        fullSteps: [
          `Aplique a Lei dos Cossenos: $a^2 = ${b}^2 + ${c}^2 - 2 \\cdot ${b} \\cdot ${c} \\cdot \\cos ${angle}^\\circ$.`,
          `Substitua $\\cos ${angle}^\\circ = ${angle === 60 ? '\\frac{1}{2}' : '-\\frac{1}{2}'}$: $a^2 = ${b * b} + ${c * c} ${angle === 60 ? '-' : '+'} ${b * c}$.`,
          `Some os termos: $a^2 = ${aSq}$.`,
          `Extraia a raiz quadrada: $a = \\sqrt{${aSq}} = ${a}\\text{ m}$.`,
        ],
        tip:
          angle === 120
            ? 'Para ângulos obtusos como $120^\\circ$, o cosseno é negativo, então o sinal $-2bc\\cos 120^\\circ$ vira positivo!'
            : 'Não se esqueça da última etapa: a fórmula dá $a^2$, então sempre extraia a raiz quadrada no fim.',
        verify: () =>
          almostEqual(a * a, b * b + c * c - 2 * b * c * cosVal) &&
          wrongPythagoras !== aSq &&
          new Set([a, d1Val, d2Val, d3Val].map((v) => roundTo(v, 4))).size === 4,
      };
    },
  },

  // 6. Lei dos cossenos (descobrir ângulo a partir dos 3 lados) - Difícil
  {
    id: 'trig-lei-cossenos-angulo',
    moduleId: 'trigonometria',
    topicSlug: 'lei-dos-senos-e-cossenos',
    topicTitle: 'Lei dos senos e lei dos cossenos',
    difficulty: 'dificil',
    generate(rng) {
      const cases = [
        { b: 3, c: 8, a: 7, angle: 60 },
        { b: 5, c: 8, a: 7, angle: 60 },
        { b: 7, c: 15, a: 13, angle: 60 },
        { b: 3, c: 5, a: 7, angle: 120 },
        { b: 7, c: 8, a: 13, angle: 120 },
        { b: 5, c: 16, a: 19, angle: 120 },
      ] as const;

      const base = rng.pick(cases);
      const scale = rng.int(1, 3);
      const a = base.a * scale;
      const b = base.b * scale;
      const c = base.c * scale;
      const correctAngle = base.angle;
      const suppAngle = correctAngle === 60 ? 120 : 60;

      return {
        signature: `lei-cossenos-angulo-${a}-${b}-${c}`,
        statement: `Um triângulo possui lados medindo $${a}\\text{ cm}$, $${b}\\text{ cm}$ e $${c}\\text{ cm}$. Qual é a medida do ângulo interno oposto ao lado de $${a}\\text{ cm}$?`,
        diagram: {
          kind: 'oblique-triangle',
          sides: [`${a} cm`, `${b} cm`, `${c} cm`],
          angles: ['θ = ?', 'B', 'C'],
        },
        correctOption: `$${correctAngle}^\\circ$`,
        correctValue: correctAngle,
        expectedValue: correctAngle,
        distractors: [
          {
            text: `$${suppAngle}^\\circ$`,
            value: suppAngle,
            whyWrong: `Você errou o sinal de $\\cos\\theta$ ao isolar na equação: ${correctAngle === 120 ? 'como $\\cos\\theta = -\\frac{1}{2}$ é negativo, o ângulo é obtuso ($120^\\circ$), não agudo.' : 'como $\\cos\\theta = +\\frac{1}{2}$ é positivo, o ângulo é agudo ($60^\\circ$), não obtuso.'}`,
          },
          {
            text: '$45^\\circ$',
            value: 45,
            whyWrong:
              'Para $\\theta = 45^\\circ$, seria necessário $\\cos\\theta = \\frac{\\sqrt{2}}{2}$, e aqui encontramos um cosseno racional ($\\pm\\frac{1}{2}$).',
          },
          {
            text: '$30^\\circ$',
            value: 30,
            whyWrong:
              'Você confundiu $\\cos\\theta = \\pm\\frac{1}{2}$ (que corresponde a $60^\\circ$ ou $120^\\circ$) com $\\sin 30^\\circ = \\frac{1}{2}$.',
          },
        ],
        shortExplanation: `Isolando $\\cos\\theta$ em $${a}^2 = ${b}^2 + ${c}^2 - 2\\cdot${b}\\cdot${c}\\cos\\theta$, obtemos $\\cos\\theta = ${correctAngle === 60 ? '\\frac{1}{2}' : '-\\frac{1}{2}'}$, logo $\\theta = ${correctAngle}^\\circ$.`,
        formula: {
          label: 'Lei dos Cossenos isolando o ângulo',
          latex: '\\cos\\theta = \\frac{b^2 + c^2 - a^2}{2bc}',
        },
        fullSteps: [
          `Escreva a Lei dos Cossenos colocando o lado oposto ($${a}$) à esquerda: $${a}^2 = ${b}^2 + ${c}^2 - 2\\cdot${b}\\cdot${c}\\cdot\\cos\\theta$.`,
          `Calcule os quadrados: $${a * a} = ${b * b} + ${c * c} - ${2 * b * c}\\cos\\theta$.`,
          `Isole o termo com $\\cos\\theta$: $${2 * b * c}\\cos\\theta = ${b * b + c * c} - ${a * a} = ${b * b + c * c - a * a}$.`,
          `Divida: $\\cos\\theta = \\frac{${b * b + c * c - a * a}}{${2 * b * c}} = ${correctAngle === 60 ? '\\frac{1}{2}' : '-\\frac{1}{2}'}$, portanto $\\theta = ${correctAngle}^\\circ$.`,
        ],
        tip: 'Se $b^2 + c^2 - a^2$ resultar negativo, o cosseno é negativo e o ângulo oposto a $a$ é obtuso (maior que $90^\\circ$).',
        verify: () => {
          const cos = (b * b + c * c - a * a) / (2 * b * c);
          return almostEqual(cos, correctAngle === 60 ? 0.5 : -0.5);
        },
      };
    },
  },

  // 7. Relações trigonométricas - Médio (Relação Fundamental + quadrante)
  {
    id: 'trig-relacao-fundamental',
    moduleId: 'trigonometria',
    topicSlug: 'relacoes-trigonometricas',
    topicTitle: 'Relações trigonométricas',
    difficulty: 'medio',
    generate(rng) {
      const triples = [
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
        [7, 24, 25],
      ] as const;
      const [p, q, r] = rng.pick(triples);
      const quadrant = rng.pick([2, 3, 4] as const);

      // Dado sin x = ± p/r, determinar tan x
      const sinSign = quadrant === 2 ? 1 : -1;
      const cosSign = quadrant === 4 ? 1 : -1;
      const tanSign = sinSign * cosSign;

      const sinNum = sinSign * p;
      const tanNum = tanSign * p;
      const tanDen = q;

      const correctVal = tanNum / tanDen;
      const d1Val = -correctVal; // esqueceu sinal do quadrante
      const d2Val = (tanSign * q) / p; // inverteu cos/sen
      const d3Val = (sinSign * p) / (cosSign * (r - p)); // fez 1 - |sin x| sem raiz

      const quadDesc =
        quadrant === 2
          ? '$2^\\circ$ quadrante ($90^\\circ < x < 180^\\circ$)'
          : quadrant === 3
            ? '$3^\\circ$ quadrante ($180^\\circ < x < 270^\\circ$)'
            : '$4^\\circ$ quadrante ($270^\\circ < x < 360^\\circ$)';

      return {
        signature: `rel-fund-${p}-${q}-${r}-Q${quadrant}`,
        statement: `Sabendo que $\\sin x = ${formatFrac(sinNum, r).replace(/\$/g, '')}$ e que $x$ pertence ao ${quadDesc}, qual é o valor de $\\tan x$?`,
        diagram: {
          kind: 'trig-relations',
          angleLabel: 'x',
          sinLabel: `${sinNum}/${r}`,
          cosLabel: 'cos x',
        },
        correctOption: formatFrac(tanNum, tanDen),
        correctValue: correctVal,
        expectedValue: correctVal,
        distractors: [
          {
            text: formatFrac(-tanNum, tanDen),
            value: d1Val,
            whyWrong: `Você calculou o valor numérico corretamente, mas errou o sinal: no ${quadrant}º quadrante, $\\tan x$ é ${tanSign > 0 ? 'positiva' : 'negativa'}.`,
          },
          {
            text: formatFrac(tanSign * q, p),
            value: d2Val,
            whyWrong:
              'Você dividiu $\\cos x$ por $\\sin x$ (calculando a cotangente) em vez de $\\tan x = \\frac{\\sin x}{\\cos x}$.',
          },
          {
            text: formatFrac(sinSign * p, cosSign * (r - p)),
            value: d3Val,
            whyWrong:
              'Você usou $\\cos x = 1 - |\\sin x|$ em vez da Relação Fundamental $\\sin^2 x + \\cos^2 x = 1$.',
          },
        ],
        shortExplanation: `Pela Relação Fundamental, $\\cos^2 x = 1 - \\frac{${p * p}}{${r * r}} = \\frac{${q * q}}{${r * r}}$. No ${quadrant}º quadrante, $\\cos x = ${formatFrac(cosSign * q, r).replace(/\$/g, '')}$, logo $\\tan x = \\frac{\\sin x}{\\cos x} = ${formatFrac(tanNum, tanDen).replace(/\$/g, '')}$.`,
        formula: {
          label: 'Relação Fundamental e Tangente',
          latex: '\\sin^2 x + \\cos^2 x = 1 \\quad \\text{e} \\quad \\tan x = \\frac{\\sin x}{\\cos x}',
        },
        fullSteps: [
          `Substitua $\\sin x$ na Relação Fundamental: $\\left(${formatFrac(sinNum, r).replace(/\$/g, '')}\\right)^2 + \\cos^2 x = 1$.`,
          `Obtenha $\\cos^2 x = 1 - \\frac{${p * p}}{${r * r}} = \\frac{${q * q}}{${r * r}}$, logo $|\\cos x| = \\frac{${q}}{${r}}$.`,
          `Como $x$ está no ${quadrant}º quadrante, o cosseno é ${cosSign > 0 ? 'positivo' : 'negativo'}: $\\cos x = ${formatFrac(cosSign * q, r).replace(/\$/g, '')}$.`,
          `Divida seno por cosseno: $\\tan x = \\frac{${formatFrac(sinNum, r).replace(/\$/g, '')}}{${formatFrac(cosSign * q, r).replace(/\$/g, '')}} = ${formatFrac(tanNum, tanDen).replace(/\$/g, '')}$.`,
        ],
        tip: 'Sempre confira os sinais do quadrante antes de escolher a raiz de $\\cos^2 x$: no $1^\\circ$ e $4^\\circ$ quadrantes o cosseno é positivo; no $2^\\circ$ e $3^\\circ$, negativo.',
        verify: () =>
          p * p + q * q === r * r &&
          new Set([correctVal, d1Val, d2Val, d3Val].map((v) => roundTo(v, 6))).size === 4,
      };
    },
  },

  // 8. Relações trigonométricas - Difícil (expressão algébrica usando tan x = sen x / cos x)
  {
    id: 'trig-identidade-simplificacao',
    moduleId: 'trigonometria',
    topicSlug: 'relacoes-trigonometricas',
    topicTitle: 'Relações trigonométricas',
    difficulty: 'dificil',
    generate(rng) {
      let m = 2;
      let a = 3;
      let b = 1;
      let c = 2;
      let d = 1;

      for (let attempt = 0; attempt < 30; attempt++) {
        const cm = rng.int(2, 4);
        const ca = rng.int(2, 6);
        const cb = rng.int(1, 5);
        const cc = rng.int(2, 5);
        const cd = rng.int(1, 3);

        if (ca * cd === cb * cc) continue;
        const cVal = (ca * cm + cb) / (cc * cm + cd);
        const v1 = (ca + cb * cm) / (cc + cd * cm);
        const v2 = (ca + cb) / (cc + cd);
        const v3 = (ca * cm + cb) / (cc * cm - cd);
        const vals = [cVal, v1, v2, v3];
        if (new Set(vals.map((v) => roundTo(v, 6))).size === 4) {
          m = cm;
          a = ca;
          b = cb;
          c = cc;
          d = cd;
          break;
        }
      }

      // E = (a sen x + b cos x) / (c sen x + d cos x) = (a*m + b) / (c*m + d)
      const num = a * m + b;
      const den = c * m + d;
      const correctVal = num / den;

      const d1Num = a + b * m;
      const d1Den = c + d * m; // inverteu tan x para cos/sen
      const d1Val = d1Num / d1Den;

      const d2Num = a + b;
      const d2Den = c + d; // ignorou tan x
      const d2Val = d2Num / d2Den;

      const d3Num = a * m + b;
      const d3Den = c * m - d; // trocou o sinal no denominador
      const d3Val = d3Num / d3Den;

      return {
        signature: `expr-tan-${m}-${a}-${b}-${c}-${d}`,
        statement: `Sabendo que $\\tan x = ${m}$ com $0^\\circ < x < 90^\\circ$, qual é o valor numérico da expressão $E = \\frac{${a}\\sin x + ${b === 1 ? '' : b}\\cos x}{${c}\\sin x + ${d === 1 ? '' : d}\\cos x}$?`,
        diagram: {
          kind: 'trig-relations',
          angleLabel: 'x',
          sinLabel: 'sen x',
          cosLabel: 'cos x',
        },
        correctOption: formatFrac(num, den),
        correctValue: correctVal,
        expectedValue: correctVal,
        distractors: [
          {
            text: formatFrac(d1Num, d1Den),
            value: d1Val,
            whyWrong:
              'Você inverteu a relação da tangente usando $\\frac{\\cos x}{\\sin x} = ' + m + '$ em vez de $\\frac{\\sin x}{\\cos x} = ' + m + '$.',
          },
          {
            text: formatFrac(d2Num, d2Den),
            value: d2Val,
            whyWrong:
              'Você cancelou $\\sin x$ e $\\cos x$ como se fossem iguais, ignorando que $\\tan x = ' + m + '$.',
          },
          {
            text: formatFrac(d3Num, d3Den),
            value: d3Val,
            whyWrong:
              'Você trocou o sinal positivo no denominador por uma subtração ao simplificar os termos.',
          },
        ],
        shortExplanation: `Dividindo numerador e denominador por $\\cos x$, temos $E = \\frac{${a}\\tan x + ${b}}{${c}\\tan x + ${d}} = \\frac{${a}\\cdot${m} + ${b}}{${c}\\cdot${m} + ${d}} = ${formatFrac(num, den).replace(/\$/g, '')}$.`,
        formula: {
          label: 'Substituição pela tangente',
          latex: '\\tan x = \\frac{\\sin x}{\\cos x} \\Rightarrow \\sin x = (\\tan x)\\cos x',
        },
        fullSteps: [
          `Como $0^\\circ < x < 90^\\circ$, sabemos que $\\cos x \\neq 0$ e $\\sin x = ${m}\\cos x$.`,
          `Substitua $\\sin x = ${m}\\cos x$ na expressão: $E = \\frac{${a}(${m}\\cos x) + ${b}\\cos x}{${c}(${m}\\cos x) + ${d}\\cos x}$.`,
          `Coloque $\\cos x$ em evidência e simplifique: $E = \\frac{${a * m} + ${b}}{${c * m} + ${d}} = \\frac{${num}}{${den}}$.`,
          `Simplifique a fração final para ${formatFrac(num, den)}.`,
        ],
        tip: 'Quando uma fração tiver apenas $\\sin x$ e $\\cos x$ combinados em cima e embaixo e você souber $\\tan x$, divida tudo por $\\cos x$ (ou troque $\\sin x$ por $\\tan x \\cdot \\cos x$).',
        verify: () =>
          den > 0 &&
          d1Den > 0 &&
          d2Den > 0 &&
          d3Den > 0 &&
          new Set([correctVal, d1Val, d2Val, d3Val].map((v) => roundTo(v, 6))).size === 4,
      };
    },
  },
];
