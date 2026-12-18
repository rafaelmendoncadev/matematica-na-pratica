import { almostEqual, roundTo } from '@/lib/quiz-engine';
import type { QuestionTemplate } from '@/types/math';

function formatPtInt(n: number): string {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
}

function formatPtDec(n: number): string {
  return n.toString().replace('.', ',');
}

export const geometriaTemplates: QuestionTemplate[] = [
  // 1. Prisma e cilindro - Fácil (Paralelepípedo em litros)
  {
    id: 'geo-prisma-paralelepipedo-litros',
    moduleId: 'geometria-espacial',
    topicSlug: 'prisma-e-cilindro',
    topicTitle: 'Prisma e cilindro',
    difficulty: 'facil',
    generate(rng) {
      const aOptions = [2, 2.5, 3, 3.5, 4] as const;
      const bOptions = [1.2, 1.5, 1.8, 2] as const;
      const hOptions = [1.2, 1.4, 1.6, 2.2, 2.5] as const;

      let a = 2.5;
      let b = 1.5;
      let h = 1.2;

      for (let attempt = 0; attempt < 30; attempt++) {
        const ca = rng.pick(aOptions);
        const cb = rng.pick(bOptions);
        const ch = rng.pick(hOptions);
        if (cb === ca || ch === cb || ch === ca) continue;
        const cVol = Math.round(roundTo(ca * cb * ch, 4) * 1000);
        const v1 = Math.round(roundTo(ca * cb * ch, 4) * 100);
        const v2 = Math.round(ca * cb * 1000);
        const v3 = Math.round(2 * (ca * cb + ca * ch + cb * ch) * 1000);
        if (new Set([cVol, v1, v2, v3]).size === 4) {
          a = ca;
          b = cb;
          h = ch;
          break;
        }
      }

      const volM3 = roundTo(a * b * h, 4);
      const correctLiters = Math.round(volM3 * 1000);
      const d1Liters = Math.round(volM3 * 100); // erro de conversão: multiplicou por 100
      const d2Liters = Math.round(a * b * 1000); // esqueceu a altura h
      const d3Liters = Math.round(2 * (a * b + a * h + b * h) * 1000); // calculou área total * 1000

      const objeto = rng.pick([
        'reservatório de água',
        'tanque retangular',
        'aquário gigante',
        'compartimento de carga',
      ]);

      return {
        signature: `paralelepipedo-litros-${a}-${b}-${h}-${objeto}`,
        statement: `Um ${objeto} em formato de paralelepípedo retângulo tem dimensões internas de $${formatPtDec(a)}\\text{ m}$ de comprimento, $${formatPtDec(b)}\\text{ m}$ de largura e $${formatPtDec(h)}\\text{ m}$ de altura. Sabendo que $1\\text{ m}^3 = 1\\,000\\text{ litros}$, qual é a capacidade total desse ${objeto}, em litros?`,
        diagram: {
          kind: 'solid-3d',
          shape: 'prism-rect',
          labels: {
            a: `${formatPtDec(a)} m`,
            b: `${formatPtDec(b)} m`,
            h: `${formatPtDec(h)} m`,
          },
        },
        correctOption: `$${formatPtInt(correctLiters)}\\text{ litros}$`,
        correctValue: correctLiters,
        expectedValue: correctLiters,
        distractors: [
          {
            text: `$${formatPtInt(d1Liters)}\\text{ litros}$`,
            value: d1Liters,
            whyWrong:
              'Você errou a conversão de unidades: multiplicou o volume em $\\text{m}^3$ por $100$ em vez de multiplicar por $1\\,000$.',
          },
          {
            text: `$${formatPtInt(d2Liters)}\\text{ litros}$`,
            value: d2Liters,
            whyWrong:
              'Você calculou apenas a área da base ($a \\cdot b$) e esqueceu de multiplicar pela altura $h$ antes de converter para litros.',
          },
          {
            text: `$${formatPtInt(d3Liters)}\\text{ litros}$`,
            value: d3Liters,
            whyWrong:
              'Você calculou a área total da superfície do paralelepípedo em vez do volume.',
          },
        ],
        shortExplanation: `Calculamos $V = ${formatPtDec(a)} \\cdot ${formatPtDec(b)} \\cdot ${formatPtDec(h)} = ${formatPtDec(volM3)}\\text{ m}^3$. Multiplicando por $1\\,000$, obtemos $${formatPtInt(correctLiters)}\\text{ litros}$.`,
        formula: {
          label: 'Volume do paralelepípedo e conversão',
          latex: 'V = a \\cdot b \\cdot c \\quad \\text{e} \\quad 1\\text{ m}^3 = 1\\,000\\text{ L}',
        },
        fullSteps: [
          `Multiplique as três dimensões em metros: $V = ${formatPtDec(a)} \\cdot ${formatPtDec(b)} \\cdot ${formatPtDec(h)} = ${formatPtDec(volM3)}\\text{ m}^3$.`,
          `Converta metros cúbicos para litros multiplicando por $1\\,000$: $${formatPtDec(volM3)} \\cdot 1\\,000 = ${formatPtInt(correctLiters)}\\text{ litros}$.`,
        ],
        tip: 'Lembre-se sempre da relação $1\\text{ m}^3 = 1\\,000\\text{ litros}$ (para ir de $\\text{m}^3$ para litros, ande $3$ casas decimais para a direita).',
        verify: () =>
          almostEqual(correctLiters, a * b * h * 1000) &&
          new Set([correctLiters, d1Liters, d2Liters, d3Liters]).size === 4,
      };
    },
  },

  // 2. Prisma e cilindro - Médio (Cilindro com diâmetro dado, em termos de pi)
  {
    id: 'geo-cilindro-volume-diametro',
    moduleId: 'geometria-espacial',
    topicSlug: 'prisma-e-cilindro',
    topicTitle: 'Prisma e cilindro',
    difficulty: 'medio',
    generate(rng) {
      const r = rng.pick([3, 4, 5, 7, 8, 9] as const);
      const h = rng.pick([6, 9, 12, 15] as const);
      const diameter = 2 * r;

      const correctCoef = r * r * h; // V = pi * r^2 * h
      const d1Coef = diameter * diameter * h; // usou diâmetro no lugar do raio
      const d2Coef = 2 * r * h; // calculou área lateral 2*pi*r*h
      const d3Coef = (r * r * h) / 3; // dividiu por 3 (cone)

      const recip = rng.pick(['lata cilíndrica', 'tambor cilíndrico', 'embalagem cilíndrica']);

      return {
        signature: `cilindro-diam-${diameter}-h-${h}-${recip}`,
        statement: `Uma ${recip} fechada possui diâmetro da base igual a $${diameter}\\text{ cm}$ e altura igual a $${h}\\text{ cm}$. Qual é o volume exato dessa embalagem, em termos de $\\pi$?`,
        diagram: {
          kind: 'solid-3d',
          shape: 'cylinder',
          labels: {
            r: `r = ${r} cm (D = ${diameter} cm)`,
            h: `${h} cm`,
          },
        },
        correctOption: `$${correctCoef}\\pi\\text{ cm}^3$`,
        correctValue: correctCoef,
        expectedValue: correctCoef,
        distractors: [
          {
            text: `$${d1Coef}\\pi\\text{ cm}^3$`,
            value: d1Coef,
            whyWrong:
              'Você substituiu o diâmetro ($' + diameter + '\\text{ cm}$) diretamente no lugar do raio $r$. Lembre-se de que $r = \\frac{D}{2} = ' + r + '\\text{ cm}$.',
          },
          {
            text: `$${d2Coef}\\pi\\text{ cm}^3$`,
            value: d2Coef,
            whyWrong:
              'Você calculou $2\\pi r h$, que é a fórmula da área lateral do cilindro, e não o volume ($\\pi r^2 h$).',
          },
          {
            text: `$${d3Coef}\\pi\\text{ cm}^3$`,
            value: d3Coef,
            whyWrong:
              'Você dividiu o volume por $3$ usando a fórmula do cone ($\\frac{1}{3}\\pi r^2 h$), mas um cilindro tem duas bases paralelas iguais.',
          },
        ],
        shortExplanation: `Como o diâmetro é $${diameter}\\text{ cm}$, o raio vale $r = ${r}\\text{ cm}$. Assim, $V = \\pi \\cdot ${r}^2 \\cdot ${h} = ${correctCoef}\\pi\\text{ cm}^3$.`,
        formula: {
          label: 'Volume do cilindro circular reto',
          latex: 'V = \\pi r^2 h',
        },
        fullSteps: [
          `Encontre o raio dividindo o diâmetro por $2$: $r = \\frac{${diameter}}{2} = ${r}\\text{ cm}$.`,
          `Aplique a fórmula do volume: $V = \\pi \\cdot r^2 \\cdot h = \\pi \\cdot ${r}^2 \\cdot ${h}$.`,
          `Calcule: $V = \\pi \\cdot ${r * r} \\cdot ${h} = ${correctCoef}\\pi\\text{ cm}^3$.`,
        ],
        tip: 'Sempre confira se o enunciado informou o raio ou o diâmetro da base antes de elevar ao quadrado!',
        verify: () =>
          Number.isInteger(d3Coef) &&
          new Set([correctCoef, d1Coef, d2Coef, d3Coef]).size === 4,
      };
    },
  },

  // 3. Prisma e cilindro - Difícil (Prisma triangular regular)
  {
    id: 'geo-prisma-triangular-regular',
    moduleId: 'geometria-espacial',
    topicSlug: 'prisma-e-cilindro',
    topicTitle: 'Prisma e cilindro',
    difficulty: 'dificil',
    generate(rng) {
      const l = rng.pick([4, 6, 8, 10] as const);
      const h = rng.pick([6, 9, 12, 15] as const);

      const baseCoef = (l * l) / 4; // Ab = baseCoef * sqrt(3)
      const correctCoef = baseCoef * h; // V = correctCoef * sqrt(3)
      const d1Coef = (l * l * h) / 2; // dividiu por 2 em vez de 4
      const d2Coef = correctCoef / 3; // dividiu por 3 confundindo com pirâmide
      const d3Coef = baseCoef; // esqueceu de multiplicar pela altura h

      return {
        signature: `prisma-tri-${l}-${h}`,
        statement: `Um prisma triangular regular possui aresta da base medindo $${l}\\text{ cm}$ e altura igual a $${h}\\text{ cm}$. Qual é o volume exato desse prisma?`,
        diagram: {
          kind: 'solid-3d',
          shape: 'prism-tri',
          labels: {
            b: `${l} cm`,
            h: `${h} cm`,
          },
        },
        correctOption: `$${correctCoef}\\sqrt{3}\\text{ cm}^3$`,
        correctValue: correctCoef * Math.sqrt(3),
        expectedValue: correctCoef * Math.sqrt(3),
        distractors: [
          {
            text: `$${d1Coef}\\sqrt{3}\\text{ cm}^3$`,
            value: d1Coef * Math.sqrt(3),
            whyWrong:
              'Você calculou a área do triângulo equilátero da base como $\\frac{l^2\\sqrt{3}}{2}$ em vez de $\\frac{l^2\\sqrt{3}}{4}$, dobrando o resultado.',
          },
          {
            text: `$${d2Coef}\\sqrt{3}\\text{ cm}^3$`,
            value: d2Coef * Math.sqrt(3),
            whyWrong:
              'Você dividiu o resultado por $3$, aplicando a fórmula da pirâmide em vez da fórmula do prisma ($V = A_b \\cdot h$).',
          },
          {
            text: `$${d3Coef}\\sqrt{3}\\text{ cm}^3$`,
            value: d3Coef * Math.sqrt(3),
            whyWrong:
              'Você calculou apenas a área da base triangular ($A_b$) e esqueceu de multiplicar pela altura $h = ' + h + '\\text{ cm}$ do prisma.',
          },
        ],
        shortExplanation: `A base é um triângulo equilátero de área $A_b = \\frac{${l}^2\\sqrt{3}}{4} = ${baseCoef}\\sqrt{3}\\text{ cm}^2$. Multiplicando pela altura, $V = ${baseCoef}\\sqrt{3} \\cdot ${h} = ${correctCoef}\\sqrt{3}\\text{ cm}^3$.`,
        formula: {
          label: 'Volume do prisma triangular regular',
          latex: 'A_b = \\frac{l^2\\sqrt{3}}{4} \\quad \\text{e} \\quad V = A_b \\cdot h',
        },
        fullSteps: [
          `Como o prisma é triangular regular, a base é um triângulo equilátero de lado $l = ${l}\\text{ cm}$.`,
          `Calcule a área da base: $A_b = \\frac{${l}^2\\sqrt{3}}{4} = \\frac{${l * l}\\sqrt{3}}{4} = ${baseCoef}\\sqrt{3}\\text{ cm}^2$.`,
          `Multiplique pela altura $h = ${h}\\text{ cm}$: $V = ${baseCoef}\\sqrt{3} \\cdot ${h} = ${correctCoef}\\sqrt{3}\\text{ cm}^3$.`,
        ],
        tip: 'Em prismas regulares, "regular" significa que o prisma é reto e que a base tem todos os lados e ângulos iguais.',
        verify: () =>
          Number.isInteger(baseCoef) &&
          Number.isInteger(d2Coef) &&
          new Set([correctCoef, d1Coef, d2Coef, d3Coef]).size === 4,
      };
    },
  },

  // 4. Pirâmide e cone - Médio (Pirâmide quadrangular regular com Pitágoras interno)
  {
    id: 'geo-piramide-quadrangular',
    moduleId: 'geometria-espacial',
    topicSlug: 'piramide-e-cone',
    topicTitle: 'Pirâmide e cone',
    difficulty: 'medio',
    generate(rng) {
      const triples = [
        [3, 4, 5],
        [4, 3, 5],
        [5, 12, 13],
        [6, 8, 10],
        [8, 6, 10],
        [8, 15, 17],
        [9, 12, 15],
        [12, 5, 13],
      ] as const;

      const [m, h, g] = rng.pick(triples);
      const l = 2 * m;

      const correctVol = (l * l * h) / 3;
      const d1Vol = l * l * h; // esqueceu 1/3
      const d2Lateral = 2 * l * g; // calculou área lateral em vez de volume
      const d3HalfSide = (m * m * h) / 3; // usou l/2 no lugar de l na área da base

      return {
        signature: `piramide-quad-${l}-${g}-${h}`,
        statement: `Uma pirâmide quadrangular regular tem aresta da base medindo $${l}\\text{ cm}$ e apótema da pirâmide (altura da face lateral) igual a $${g}\\text{ cm}$. Qual é o volume dessa pirâmide?`,
        diagram: {
          kind: 'solid-3d',
          shape: 'pyramid-square',
          labels: {
            l: `${l} cm`,
            h: 'h = ?',
            ap: `g = ${g} cm`,
          },
        },
        correctOption: `$${correctVol}\\text{ cm}^3$`,
        correctValue: correctVol,
        expectedValue: correctVol,
        distractors: [
          {
            text: `$${d1Vol}\\text{ cm}^3$`,
            value: d1Vol,
            whyWrong:
              'Você calculou $A_b \\cdot h$, esquecendo o fator $\\frac{1}{3}$ presente no volume de toda pirâmide.',
          },
          {
            text: `$${d2Lateral}\\text{ cm}^3$`,
            value: d2Lateral,
            whyWrong:
              'Você calculou a área lateral ($2 \\cdot l \\cdot g$) em vez de encontrar a altura $h$ por Pitágoras e calcular o volume.',
          },
          {
            text: `$${d3HalfSide}\\text{ cm}^3$`,
            value: d3HalfSide,
            whyWrong:
              'Você usou o apótema da base ($m = ' + m + '\\text{ cm}$) no lugar da aresta inteira ($l = ' + l + '\\text{ cm}$) ao calcular a área da base quadrada.',
          },
        ],
        shortExplanation: `O apótema da base vale $m = \\frac{${l}}{2} = ${m}\\text{ cm}$. Por Pitágoras, $h = \\sqrt{${g}^2 - ${m}^2} = ${h}\\text{ cm}$. Logo, $V = \\frac{1}{3} \\cdot ${l}^2 \\cdot ${h} = ${correctVol}\\text{ cm}^3$.`,
        formula: {
          label: 'Pitágoras interno e Volume da pirâmide',
          latex: 'g^2 = h^2 + \\left(\\frac{l}{2}\\right)^2 \\quad \\text{e} \\quad V = \\frac{1}{3}l^2 h',
        },
        fullSteps: [
          `Calcule o apótema da base (metade do lado do quadrado): $m = \\frac{${l}}{2} = ${m}\\text{ cm}$.`,
          `Use Pitágoras para achar a altura $h$: $${g}^2 = h^2 + ${m}^2 \\Rightarrow h^2 = ${g * g} - ${m * m} = ${h * h} \\Rightarrow h = ${h}\\text{ cm}$.`,
          `Calcule a área da base: $A_b = ${l}^2 = ${l * l}\\text{ cm}^2$.`,
          `Calcule o volume: $V = \\frac{1}{3} \\cdot ${l * l} \\cdot ${h} = ${correctVol}\\text{ cm}^3$.`,
        ],
        tip: 'Na pirâmide quadrangular regular, o triângulo retângulo interno usa $l/2$ (e não $l$ inteiro!) como cateto da base.',
        verify: () =>
          m * m + h * h === g * g &&
          Number.isInteger(correctVol) &&
          Number.isInteger(d3HalfSide) &&
          new Set([correctVol, d1Vol, d2Lateral, d3HalfSide]).size === 4,
      };
    },
  },

  // 5. Pirâmide e cone - Fácil (Cone: área lateral em termos de pi)
  {
    id: 'geo-cone-area-lateral',
    moduleId: 'geometria-espacial',
    topicSlug: 'piramide-e-cone',
    topicTitle: 'Pirâmide e cone',
    difficulty: 'facil',
    generate(rng) {
      const triples = [
        [3, 4, 5],
        [6, 8, 10],
        [5, 12, 13],
        [8, 15, 17],
        [9, 12, 15],
      ] as const;
      const [r, h, g] = rng.pick(triples);

      const correctCoef = r * g; // A_l = pi * r * g
      const d1Coef = r * h; // usou h em vez de g
      const d2Coef = r * (r + g); // calculou área total em vez de área lateral
      const d3Coef = 2 * r * g; // multiplicou por 2 (fórmula do cilindro)

      const objeto = rng.pick(['chapéu de festa cônico', 'funil cônico', 'casquinha cônica']);

      return {
        signature: `cone-area-lat-${r}-${h}-${g}-${objeto}`,
        statement: `Um ${objeto} reto tem raio da base $r = ${r}\\text{ cm}$ e altura $h = ${h}\\text{ cm}$. Qual é a área lateral exata desse cone, em termos de $\\pi$?`,
        diagram: {
          kind: 'solid-3d',
          shape: 'cone',
          labels: {
            r: `${r} cm`,
            h: `${h} cm`,
            g: 'g = ?',
          },
        },
        correctOption: `$${correctCoef}\\pi\\text{ cm}^2$`,
        correctValue: correctCoef,
        expectedValue: correctCoef,
        distractors: [
          {
            text: `$${d1Coef}\\pi\\text{ cm}^2$`,
            value: d1Coef,
            whyWrong:
              'Você substituiu a altura $h = ' + h + '\\text{ cm}$ diretamente no lugar da geratriz $g$ em $A_l = \\pi r g$.',
          },
          {
            text: `$${d2Coef}\\pi\\text{ cm}^2$`,
            value: d2Coef,
            whyWrong:
              'Você somou a área da base ($\\pi r^2$), calculando a área total $\\pi r(r + g)$ em vez de apenas a área lateral.',
          },
          {
            text: `$${d3Coef}\\pi\\text{ cm}^2$`,
            value: d3Coef,
            whyWrong:
              'Você usou $2\\pi r g$ (confundindo com o fator $2\\pi r h$ da área lateral do cilindro); no cone a área lateral é $\\pi r g$.',
          },
        ],
        shortExplanation: `Primeiro encontramos a geratriz por Pitágoras: $g = \\sqrt{${r}^2 + ${h}^2} = ${g}\\text{ cm}$. Depois aplicamos $A_l = \\pi \\cdot ${r} \\cdot ${g} = ${correctCoef}\\pi\\text{ cm}^2$.`,
        formula: {
          label: 'Geratriz e Área Lateral do Cone',
          latex: 'g = \\sqrt{r^2 + h^2} \\quad \\text{e} \\quad A_l = \\pi r g',
        },
        fullSteps: [
          `Encontre a geratriz $g$: $g = \\sqrt{${r}^2 + ${h}^2} = \\sqrt{${r * r} + ${h * h}} = \\sqrt{${g * g}} = ${g}\\text{ cm}$.`,
          `Aplique a fórmula da área lateral do cone: $A_l = \\pi r g = \\pi \\cdot ${r} \\cdot ${g} = ${correctCoef}\\pi\\text{ cm}^2$.`,
        ],
        tip: 'A área lateral do cone depende da geratriz $g$ (borda inclinada), nunca da altura $h$.',
        verify: () =>
          r * r + h * h === g * g &&
          new Set([correctCoef, d1Coef, d2Coef, d3Coef]).size === 4,
      };
    },
  },

  // 6. Pirâmide e cone - Médio (Volume do cone com geratriz dada e pi = 3)
  {
    id: 'geo-cone-volume-geratriz',
    moduleId: 'geometria-espacial',
    topicSlug: 'piramide-e-cone',
    topicTitle: 'Pirâmide e cone',
    difficulty: 'medio',
    generate(rng) {
      const triples = [
        [3, 4, 5],
        [6, 8, 10],
        [5, 12, 13],
        [8, 15, 17],
        [9, 12, 15],
        [12, 16, 20],
        [10, 24, 26],
      ] as const;
      const [r, h, g] = rng.pick(triples);

      // Com pi = 3: V = (1/3) * 3 * r^2 * h = r^2 * h
      const correctVol = r * r * h;
      const d1Vol = r * r * g; // usou g no lugar de h
      const d2Vol = 3 * r * r * h; // esqueceu o 1/3
      const d3NoPi = (r * r * h) / 3; // esqueceu de multiplicar por pi = 3

      return {
        signature: `cone-vol-g-${r}-${h}-${g}`,
        statement: `Um recipiente cônico reto tem raio da base $r = ${r}\\text{ cm}$ e geratriz $g = ${g}\\text{ cm}$. Considerando $\\pi = 3$, qual é o volume desse cone, em $\\text{cm}^3$?`,
        diagram: {
          kind: 'solid-3d',
          shape: 'cone',
          labels: {
            r: `${r} cm`,
            h: 'h = ?',
            g: `${g} cm`,
          },
        },
        correctOption: `$${formatPtInt(correctVol)}\\text{ cm}^3$`,
        correctValue: correctVol,
        expectedValue: correctVol,
        distractors: [
          {
            text: `$${formatPtInt(d1Vol)}\\text{ cm}^3$`,
            value: d1Vol,
            whyWrong:
              'Você usou a geratriz $g = ' + g + '\\text{ cm}$ diretamente no lugar da altura $h$ na fórmula do volume.',
          },
          {
            text: `$${formatPtInt(d2Vol)}\\text{ cm}^3$`,
            value: d2Vol,
            whyWrong:
              'Você calculou $\\pi r^2 h$ (volume do cilindro) e esqueceu de dividir por $3$ para o cone.',
          },
          {
            text: `$${formatPtInt(d3NoPi)}\\text{ cm}^3$`,
            value: d3NoPi,
            whyWrong:
              'Você calculou $\\frac{1}{3} r^2 h$ e esqueceu de multiplicar pelo valor informado $\\pi = 3$.',
          },
        ],
        shortExplanation: `Por Pitágoras, $h = \\sqrt{${g}^2 - ${r}^2} = ${h}\\text{ cm}$. Usando $\\pi = 3$, $V = \\frac{1}{3} \\cdot 3 \\cdot ${r}^2 \\cdot ${h} = ${formatPtInt(correctVol)}\\text{ cm}^3$.`,
        formula: {
          label: 'Altura por Pitágoras e Volume do Cone',
          latex: 'h = \\sqrt{g^2 - r^2} \\quad \\text{e} \\quad V = \\frac{1}{3}\\pi r^2 h',
        },
        fullSteps: [
          `Encontre a altura $h$: $h = \\sqrt{${g}^2 - ${r}^2} = \\sqrt{${g * g} - ${r * r}} = \\sqrt{${h * h}} = ${h}\\text{ cm}$.`,
          `Substitua na fórmula do volume com $\\pi = 3$: $V = \\frac{1}{3} \\cdot 3 \\cdot ${r}^2 \\cdot ${h}$.`,
          `Como $\\frac{1}{3} \\cdot 3 = 1$, obtemos $V = ${r * r} \\cdot ${h} = ${formatPtInt(correctVol)}\\text{ cm}^3$.`,
        ],
        tip: 'Quando o enunciado adotar $\\pi = 3$, o fator $\\frac{1}{3}$ do cone cancela com o $\\pi = 3$, simplificando bastante as contas!',
        verify: () =>
          r * r + h * h === g * g &&
          Number.isInteger(d3NoPi) &&
          new Set([correctVol, d1Vol, d2Vol, d3NoPi]).size === 4,
      };
    },
  },

  // 7. Troncos - Médio (Volume do tronco de cone com pi = 3)
  {
    id: 'geo-tronco-cone-volume',
    moduleId: 'geometria-espacial',
    topicSlug: 'troncos',
    topicTitle: 'Tronco de pirâmide e tronco de cone',
    difficulty: 'medio',
    generate(rng) {
      const r = rng.int(2, 5);
      const R = r + rng.int(2, 5);
      const h = rng.pick([6, 9, 12, 15] as const);

      // Com pi = 3: V = (3 * h / 3) * (R^2 + R*r + r^2) = h * (R^2 + R*r + r^2)
      const correctVol = h * (R * R + R * r + r * r);
      const d1Vol = h * (R * R + r * r); // esqueceu termo misto R*r
      const d2Vol = h * ((R - r) * (R - r)); // usou (R - r)^2
      const d3Vol = 3 * R * R * h; // volume do cilindro de raio R

      const objeto = rng.pick(['balde plástico', 'vaso decorativo', 'copo medidor']);

      return {
        signature: `tronco-cone-${R}-${r}-${h}-${objeto}`,
        statement: `Um ${objeto} possui formato de tronco de cone reto com raio da base maior $R = ${R}\\text{ cm}$, raio da base menor $r = ${r}\\text{ cm}$ e altura $h = ${h}\\text{ cm}$. Usando $\\pi = 3$, qual é o volume desse ${objeto}, em $\\text{cm}^3$?`,
        diagram: {
          kind: 'solid-3d',
          shape: 'frustum-cone',
          labels: {
            R: `${R} cm`,
            r: `${r} cm`,
            h: `${h} cm`,
          },
        },
        correctOption: `$${formatPtInt(correctVol)}\\text{ cm}^3$`,
        correctValue: correctVol,
        expectedValue: correctVol,
        distractors: [
          {
            text: `$${formatPtInt(d1Vol)}\\text{ cm}^3$`,
            value: d1Vol,
            whyWrong:
              'Você esqueceu o termo intermediário $R \\cdot r$ dentro dos parênteses da fórmula do tronco ($R^2 + Rr + r^2$).',
          },
          {
            text: `$${formatPtInt(d2Vol)}\\text{ cm}^3$`,
            value: d2Vol,
            whyWrong:
              'Você usou $(R - r)^2$ em vez de $R^2 + Rr + r^2$, subtraindo os raios em vez de somar os três termos.',
          },
          {
            text: `$${formatPtInt(d3Vol)}\\text{ cm}^3$`,
            value: d3Vol,
            whyWrong:
              'Você calculou $\\pi R^2 h$, tratando o sólido como um cilindro de raio $R$ em toda a altura.',
          },
        ],
        shortExplanation: `Com $\\pi = 3$, $V = \\frac{3 \\cdot ${h}}{3}(${R}^2 + ${R}\\cdot${r} + ${r}^2) = ${h}(${R * R} + ${R * r} + ${r * r}) = ${formatPtInt(correctVol)}\\text{ cm}^3$.`,
        formula: {
          label: 'Volume do tronco de cone reto',
          latex: 'V = \\frac{\\pi h}{3}\\left(R^2 + Rr + r^2\\right)',
        },
        fullSteps: [
          `Substitua os valores na fórmula: $V = \\frac{3 \\cdot ${h}}{3}(${R}^2 + ${R} \\cdot ${r} + ${r}^2)$.`,
          `Simplifique $\\frac{3 \\cdot ${h}}{3} = ${h}$.`,
          `Calcule os termos internos: $${R * R} + ${R * r} + ${r * r} = ${R * R + R * r + r * r}$.`,
          `Multiplique: $V = ${h} \\cdot ${R * R + R * r + r * r} = ${formatPtInt(correctVol)}\\text{ cm}^3$.`,
        ],
        tip: 'Na fórmula do tronco de cone, sempre confira se você somou os três termos: $R^2$, $R \\cdot r$ e $r^2$.',
        verify: () =>
          R > r &&
          new Set([correctVol, d1Vol, d2Vol, d3Vol]).size === 4,
      };
    },
  },

  // 8. Troncos - Difícil (Razão de semelhança / k^3 para volume do tronco)
  {
    id: 'geo-tronco-semelhanca',
    moduleId: 'geometria-espacial',
    topicSlug: 'troncos',
    topicTitle: 'Tronco de pirâmide e tronco de cone',
    difficulty: 'dificil',
    generate(rng) {
      const ratios = [
        { p: 1, q: 2, desc: 'na metade da sua altura' },
        { p: 1, q: 3, desc: 'a um terço da sua altura a partir do vértice' },
        { p: 2, q: 3, desc: 'a dois terços da sua altura a partir do vértice' },
      ] as const;

      const { p, q, desc } = rng.pick(ratios);
      const mult = rng.int(2, 8);
      const totalVol = mult * q * q * q;
      const smallVol = mult * p * p * p;

      const correctTronco = totalVol - smallVol;
      const d1Small = smallVol; // volume da ponta menor em vez do tronco
      const d2Linear = totalVol - (totalVol * p) / q; // usou k em vez de k^3
      const d3Quad = totalVol - (totalVol * p * p) / (q * q); // usou k^2 em vez de k^3

      const solidName = rng.pick(['pirâmide', 'estrutura piramidal']);

      return {
        signature: `tronco-sem-${p}-${q}-${totalVol}`,
        statement: `Uma ${solidName} de volume total igual a $${formatPtInt(totalVol)}\\text{ cm}^3$ é cortada por um plano paralelo à sua base exatamente ${desc}. Qual é o volume do tronco obtido na parte inferior?`,
        diagram: {
          kind: 'solid-3d',
          shape: 'frustum-pyramid',
          labels: {
            L: 'Base maior',
            l: `Corte (k = ${p}/${q})`,
            h: 'Tronco',
          },
        },
        correctOption: `$${formatPtInt(correctTronco)}\\text{ cm}^3$`,
        correctValue: correctTronco,
        expectedValue: correctTronco,
        distractors: [
          {
            text: `$${formatPtInt(d1Small)}\\text{ cm}^3$`,
            value: d1Small,
            whyWrong:
              'Você encontrou o volume da pirâmide menor retirada do topo ($V_{\\text{menor}}$), e não o volume do tronco inferior ($V_{\\text{total}} - V_{\\text{menor}}$).',
          },
          {
            text: `$${formatPtInt(d2Linear)}\\text{ cm}^3$`,
            value: d2Linear,
            whyWrong:
              'Você aplicou a razão linear $k = \\frac{' + p + '}{' + q + '}$ diretamente aos volumes; para volumes de sólidos semelhantes, é obrigatório elevar ao cubo ($k^3$).',
          },
          {
            text: `$${formatPtInt(d3Quad)}\\text{ cm}^3$`,
            value: d3Quad,
            whyWrong:
              'Você elevou a razão de semelhança ao quadrado ($k^2$, que vale para áreas), em vez de elevar ao cubo ($k^3$, que vale para volumes).',
          },
        ],
        shortExplanation: `Com razão de altura $k = \\frac{${p}}{${q}}$, a ponta menor tem volume $k^3 \\cdot ${totalVol} = \\frac{${p * p * p}}{${q * q * q}} \\cdot ${totalVol} = ${smallVol}\\text{ cm}^3$. Logo, $V_{\\text{tronco}} = ${totalVol} - ${smallVol} = ${correctTronco}\\text{ cm}^3$.`,
        formula: {
          label: 'Razão entre volumes de sólidos semelhantes',
          latex: '\\frac{V_{\\text{menor}}}{V_{\\text{total}}} = k^3 \\quad \\text{e} \\quad V_{\\text{tronco}} = V_{\\text{total}} - V_{\\text{menor}}',
        },
        fullSteps: [
          `Identifique a razão linear entre a altura da pirâmide menor (no topo) e a altura total: $k = \\frac{${p}}{${q}}$.`,
          `Calcule a razão entre os volumes elevando ao cubo: $k^3 = \\left(\\frac{${p}}{${q}}\\right)^3 = \\frac{${p * p * p}}{${q * q * q}}$.`,
          `Encontre o volume da pirâmide menor: $V_{\\text{menor}} = \\frac{${p * p * p}}{${q * q * q}} \\cdot ${totalVol} = ${smallVol}\\text{ cm}^3$.`,
          `Subtraia do volume total para obter o tronco: $V_{\\text{tronco}} = ${totalVol} - ${smallVol} = ${correctTronco}\\text{ cm}^3$.`,
        ],
        tip: 'Comprimentos variam com $k$, áreas com $k^2$ e volumes com $k^3$. Depois de achar o topo menor, nunca esqueça de subtrair do total!',
        verify: () =>
          Number.isInteger(d2Linear) &&
          Number.isInteger(d3Quad) &&
          new Set([correctTronco, d1Small, d2Linear, d3Quad]).size === 4,
      };
    },
  },
];
