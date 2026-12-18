import type { TopicContent } from '@/types/math';

export const geometriaTopics: TopicContent[] = [
  {
    slug: 'prisma-e-cilindro',
    moduleId: 'geometria-espacial',
    title: 'Prisma e cilindro',
    summary:
      'Aprenda a calcular áreas da base, áreas laterais, áreas totais e volumes de prismas (como paralelepípedos, cubos e prismas triangulares) e de cilindros circulares retos, além da conversão para litros.',
    mainDiagram: {
      kind: 'solid-3d',
      shape: 'cylinder',
      labels: {
        r: 'Raio (r)',
        h: 'Altura (h)',
      },
      interactiveParts: true,
      caption:
        'Cilindro circular reto: explore os elementos principais (base circular de raio r e altura h).',
    },
    sections: [
      {
        heading: 'Ideia geral: sólidos com duas bases paralelas e iguais',
        paragraphs: [
          'Tanto os prismas quanto os cilindros pertencem à mesma família geométrica: são sólidos limitados por duas bases paralelas e congruentes (de mesmo formato e tamanho). A diferença é que, no prisma, a base é um polígono (triângulo, quadrado, retângulo, hexágono), enquanto no cilindro a base é um círculo.',
          'Graças ao Princípio de Cavalieri, o volume de qualquer prisma ou cilindro segue exatamente a mesma lógica: basta calcular a área de uma base e multiplicar pela altura do sólido. Em problemas práticos de caixas d’água, piscinas e latas, também é essencial saber converter volume em capacidade (litros).',
        ],
        formulas: [
          {
            label: 'Volume geral (prismas e cilindros)',
            latex: 'V = A_b \\cdot h',
            variables: [
              { symbol: 'V', meaning: 'volume do sólido (em cm³, dm³ ou m³)' },
              { symbol: 'A_b', meaning: 'área de uma das bases (em cm², dm² ou m²)' },
              { symbol: 'h', meaning: 'altura do sólido (distância perpendicular entre as duas bases)' },
            ],
          },
          {
            label: 'Área total de sólidos com duas bases',
            latex: 'A_t = 2A_b + A_l',
            variables: [
              { symbol: 'A_t', meaning: 'área total da superfície externa' },
              { symbol: 'A_b', meaning: 'área de uma base' },
              { symbol: 'A_l', meaning: 'área lateral (soma das faces laterais ou da superfície curva)' },
            ],
          },
        ],
        bullets: [
          '1 m³ = 1 000 litros (pense em uma caixa cúbica de 1 m × 1 m × 1 m).',
          '1 dm³ = 1 litro (cubo de 10 cm × 10 cm × 10 cm = 1 000 cm³).',
          '1 cm³ = 1 mL (mililitro).',
        ],
      },
      {
        heading: 'Prismas: paralelepípedo, cubo e prisma triangular',
        paragraphs: [
          'Em um prisma reto, todas as faces laterais são retângulos perpendiculares às bases. Os dois casos mais cobrados em provas são o paralelepípedo retângulo (uma caixa comum com comprimento a, largura b e altura c) e o cubo (quando todas as arestas medem a).',
          'Quando o prisma tiver base triangular ou hexagonal regular, calculamos primeiro a área do polígono da base (por exemplo, para um triângulo equilátero de lado $l$, $A_b = \\frac{l^2\\sqrt{3}}{4}$) e depois multiplicamos pela altura $h$.',
        ],
        formulas: [
          {
            label: 'Paralelepípedo retângulo (dimensões a, b, c)',
            latex: 'V = a \\cdot b \\cdot c, \\quad A_t = 2(ab + ac + bc), \\quad D = \\sqrt{a^2 + b^2 + c^2}',
            variables: [
              { symbol: 'a, b, c', meaning: 'comprimento, largura e altura do paralelepípedo' },
              { symbol: 'V', meaning: 'volume do paralelepípedo' },
              { symbol: 'A_t', meaning: 'área total (soma das 6 faces retangulares)' },
              { symbol: 'D', meaning: 'diagonal interna do paralelepípedo' },
            ],
          },
          {
            label: 'Cubo (aresta a)',
            latex: 'V = a^3, \\quad A_t = 6a^2, \\quad D = a\\sqrt{3}',
            variables: [
              { symbol: 'a', meaning: 'medida da aresta do cubo' },
              { symbol: 'V', meaning: 'volume do cubo' },
              { symbol: 'A_t', meaning: 'área total (6 faces quadradas de área a²)' },
              { symbol: 'D', meaning: 'diagonal interna do cubo' },
            ],
          },
        ],
        diagram: {
          kind: 'solid-3d',
          shape: 'prism-rect',
          labels: {
            a: 'a',
            b: 'b',
            h: 'c (altura)',
          },
          interactiveParts: true,
          caption:
            'Paralelepípedo retângulo: cada par de faces opostas possui exatamente as mesmas dimensões.',
        },
      },
      {
        heading: 'Cilindro circular reto',
        paragraphs: [
          'Imagine recortar o rótulo de uma lata cilíndrica e esticá-lo sobre uma mesa: o rótulo forma um retângulo perfeito! A largura desse retângulo é o comprimento da circunferência da base ($2\\pi r$) e a altura é a própria altura do cilindro ($h$). Por isso, a área lateral vale $A_l = 2\\pi r h$.',
          'Somando a área lateral com as duas tampas circulares ($2\\pi r^2$), encontramos a área total do cilindro.',
        ],
        formulas: [
          {
            label: 'Áreas e volume do cilindro circular reto',
            latex:
              'A_b = \\pi r^2, \\quad A_l = 2\\pi r h, \\quad A_t = 2\\pi r(r + h), \\quad V = \\pi r^2 h',
            variables: [
              { symbol: 'r', meaning: 'raio da base circular (metade do diâmetro)' },
              { symbol: 'h', meaning: 'altura do cilindro' },
              { symbol: 'A_b', meaning: 'área de uma base circular' },
              { symbol: 'A_l', meaning: 'área lateral do cilindro' },
              { symbol: 'A_t', meaning: 'área total (duas bases mais área lateral)' },
              { symbol: 'V', meaning: 'volume do cilindro' },
            ],
          },
        ],
        diagram: {
          kind: 'solid-3d',
          shape: 'prism-tri',
          labels: {
            b: 'l',
            h: 'h',
          },
          interactiveParts: true,
          caption:
            'Prisma triangular reto: assim como no cilindro, basta encontrar a área de uma base e multiplicar pela altura h.',
        },
        tip: 'Atenção ao diâmetro! Se o enunciado informar que o diâmetro da lata é 10 cm, divida por 2 antes de aplicar as fórmulas: o raio é r = 5 cm.',
      },
    ],
    examples: [
      {
        id: 'ex-prisma-1',
        title: 'Capacidade de uma caixa d’água em litros',
        statement:
          'Um reservatório fechado em formato de paralelepípedo retângulo possui dimensões internas de $2\\text{ m}$ de comprimento, $1,5\\text{ m}$ de largura e $1,2\\text{ m}$ de altura. Qual é a sua capacidade em litros e qual é a sua área total interna?',
        givenData: [
          'Comprimento: $a = 2\\text{ m}$',
          'Largura: $b = 1,5\\text{ m}$',
          'Altura: $c = 1,2\\text{ m}$',
          'Conversão: $1\\text{ m}^3 = 1\\,000\\text{ litros}$',
        ],
        formula: {
          label: 'Volume e Área Total do Paralelepípedo',
          latex: 'V = a \\cdot b \\cdot c \\quad \\text{e} \\quad A_t = 2(ab + ac + bc)',
        },
        steps: [
          'Calculamos o volume em metros cúbicos: $V = 2 \\cdot 1,5 \\cdot 1,2 = 3 \\cdot 1,2 = 3,6\\text{ m}^3$.',
          'Convertemos para litros multiplicando por $1\\,000$: $3,6 \\cdot 1\\,000 = 3\\,600\\text{ litros}$.',
          'Para a área total, calculamos os produtos dois a dois: $ab = 2 \\cdot 1,5 = 3$, $ac = 2 \\cdot 1,2 = 2,4$ e $bc = 1,5 \\cdot 1,2 = 1,8$.',
          'Somamos e multiplicamos por 2: $A_t = 2(3 + 2,4 + 1,8) = 2 \\cdot 7,2 = 14,4\\text{ m}^2$.',
        ],
        finalResult: '$3\\,600\\text{ litros}$ e $A_t = 14,4\\text{ m}^2$',
        reasoning:
          'Primeiro multiplicamos as três dimensões em metros para obter $\\text{m}^3$ e depois convertemos para litros usando $1\\text{ m}^3 = 1\\,000\\text{ L}$.',
        diagram: {
          kind: 'solid-3d',
          shape: 'prism-rect',
          labels: { a: '2 m', b: '1,5 m', h: '1,2 m' },
        },
      },
      {
        id: 'ex-prisma-2',
        title: 'Área lateral, área total e volume de uma lata cilíndrica',
        statement:
          'Uma embalagem cilíndrica fechada tem raio da base $r = 4\\text{ cm}$ e altura $h = 10\\text{ cm}$. Calcule, em função de $\\pi$, sua área lateral, área total e volume.',
        givenData: [
          'Raio da base: $r = 4\\text{ cm}$',
          'Altura: $h = 10\\text{ cm}$',
        ],
        formula: {
          label: 'Fórmulas do Cilindro Reto',
          latex: 'A_l = 2\\pi r h, \\quad A_t = 2\\pi r(r + h), \\quad V = \\pi r^2 h',
        },
        steps: [
          'Área lateral: $A_l = 2\\pi \\cdot 4 \\cdot 10 = 80\\pi\\text{ cm}^2$.',
          'Área das duas bases: $2A_b = 2 \\cdot \\pi \\cdot 4^2 = 32\\pi\\text{ cm}^2$. Logo, $A_t = 80\\pi + 32\\pi = 112\\pi\\text{ cm}^2$.',
          'Volume: $V = \\pi \\cdot 4^2 \\cdot 10 = \\pi \\cdot 16 \\cdot 10 = 160\\pi\\text{ cm}^3$.',
        ],
        finalResult: '$A_l = 80\\pi\\text{ cm}^2$, $A_t = 112\\pi\\text{ cm}^2$ e $V = 160\\pi\\text{ cm}^3$',
        reasoning:
          'Mantivemos $\\pi$ na forma simbólica porque o enunciado pediu o resultado exato em função de $\\pi$.',
        diagram: {
          kind: 'solid-3d',
          shape: 'cylinder',
          labels: { r: '4 cm', h: '10 cm' },
        },
      },
      {
        id: 'ex-prisma-3',
        title: 'Volume de um prisma triangular regular',
        statement:
          'Um prisma triangular regular tem aresta da base medindo $6\\text{ cm}$ e altura $h = 10\\text{ cm}$. Calcule a área da base e o volume exato desse prisma.',
        givenData: [
          'Base: triângulo equilátero de lado $l = 6\\text{ cm}$',
          'Altura do prisma: $h = 10\\text{ cm}$',
        ],
        formula: {
          label: 'Área do triângulo equilátero e Volume',
          latex: 'A_b = \\frac{l^2\\sqrt{3}}{4} \\quad \\text{e} \\quad V = A_b \\cdot h',
        },
        steps: [
          'Como o prisma é triangular regular, sua base é um triângulo equilátero.',
          'Calculamos a área da base: $A_b = \\frac{6^2\\sqrt{3}}{4} = \\frac{36\\sqrt{3}}{4} = 9\\sqrt{3}\\text{ cm}^2$.',
          'Multiplicamos pela altura do prisma: $V = 9\\sqrt{3} \\cdot 10 = 90\\sqrt{3}\\text{ cm}^3$.',
        ],
        finalResult: '$A_b = 9\\sqrt{3}\\text{ cm}^2$ e $V = 90\\sqrt{3}\\text{ cm}^3$',
        reasoning:
          'A expressão "prisma triangular regular" garante que o prisma é reto e que a base é um polígono regular (triângulo equilátero).',
        diagram: {
          kind: 'solid-3d',
          shape: 'prism-tri',
          labels: { b: '6 cm', h: '10 cm' },
        },
      },
    ],
    exercises: [
      {
        id: 'exer-prisma-1',
        statement:
          'A área total da superfície de um cubo é $150\\text{ cm}^2$. Determine a medida da aresta e o volume desse cubo.',
        hint: 'Um cubo tem 6 faces quadradas iguais: divida $150$ por $6$ para achar a área de uma face.',
        answer: 'Aresta $a = 5\\text{ cm}$ e volume $V = 125\\text{ cm}^3$',
        solutionSteps: [
          'Usando $A_t = 6a^2$: $6a^2 = 150 \\Rightarrow a^2 = \\frac{150}{6} = 25 \\Rightarrow a = 5\\text{ cm}$.',
          'Calculando o volume: $V = a^3 = 5^3 = 125\\text{ cm}^3$.',
        ],
      },
      {
        id: 'exer-prisma-2',
        statement:
          'Um cilindro circular reto tem diâmetro da base igual a $12\\text{ cm}$ e altura igual a $5\\text{ cm}$. Considerando $\\pi = 3$, calcule o volume desse cilindro.',
        hint: 'O raio é metade do diâmetro ($r = 6\\text{ cm}$).',
        answer: '$540\\text{ cm}^3$',
        solutionSteps: [
          'Como o diâmetro é $12\\text{ cm}$, o raio vale $r = \\frac{12}{2} = 6\\text{ cm}$.',
          'Aplicamos $V = \\pi r^2 h$ com $\\pi = 3$: $V = 3 \\cdot 6^2 \\cdot 5 = 3 \\cdot 36 \\cdot 5 = 540\\text{ cm}^3$.',
        ],
      },
      {
        id: 'exer-prisma-3',
        statement:
          'Calcule a medida da diagonal interna de um paralelepípedo retângulo cujas dimensões são $3\\text{ cm}$, $4\\text{ cm}$ e $12\\text{ cm}$.',
        hint: 'Use a extensão espacial de Pitágoras: $D = \\sqrt{a^2 + b^2 + c^2}$.',
        answer: '$13\\text{ cm}$',
        solutionSteps: [
          'Substituímos as três dimensões em $D = \\sqrt{a^2 + b^2 + c^2}$:',
          '$D = \\sqrt{3^2 + 4^2 + 12^2} = \\sqrt{9 + 16 + 144} = \\sqrt{169} = 13\\text{ cm}$.',
        ],
      },
    ],
  },
  {
    slug: 'piramide-e-cone',
    moduleId: 'geometria-espacial',
    title: 'Pirâmide e cone',
    summary:
      'Entenda o fator 1/3 no volume de pirâmides e cones, domine o triângulo retângulo interno (altura, apótema e geratriz) e calcule áreas laterais e totais.',
    mainDiagram: {
      kind: 'solid-3d',
      shape: 'pyramid-square',
      labels: {
        l: 'Aresta (l)',
        h: 'Altura (h)',
        ap: 'Apótema (g)',
      },
      interactiveParts: true,
      caption:
        'Pirâmide quadrangular regular: observe a altura h no centro e o apótema g inclinado na face lateral.',
    },
    sections: [
      {
        heading: 'Por que o volume tem fator 1/3?',
        paragraphs: [
          'Diferentemente dos prismas e cilindros, que sobem com largura constante até a segunda base, as pirâmides e os cones convergem todas as suas retas para um único ponto chamado vértice. Por causa desse afunilamento, cabem exatamente 3 pirâmides (ou 3 cones) dentro de um prisma (ou cilindro) de mesma base e mesma altura.',
          'Assim, a regra geral do volume para qualquer pirâmide ou cone é simples: calcule o volume como se fosse reto e divida por 3.',
        ],
        formulas: [
          {
            label: 'Volume geral (pirâmides e cones)',
            latex: 'V = \\frac{1}{3} A_b \\cdot h',
            variables: [
              { symbol: 'V', meaning: 'volume da pirâmide ou do cone' },
              { symbol: 'A_b', meaning: 'área da base (polígono na pirâmide, círculo no cone)' },
              { symbol: 'h', meaning: 'altura perpendicular do vértice até o plano da base' },
            ],
          },
        ],
      },
      {
        heading: 'Pirâmide quadrangular regular: o triângulo retângulo interno',
        paragraphs: [
          'Na pirâmide quadrangular regular, a base é um quadrado de lado l e as quatro faces laterais são triângulos isósceles idênticos. Dentro da pirâmide existe um triângulo retângulo fundamental que liga três medidas: a altura h, o apótema da base m (que vai do centro do quadrado até a metade do lado, valendo m = l/2) e o apótema da pirâmide g (que é a altura da face lateral triangular).',
          'Muitas questões dão a aresta da base l e o apótema g, obrigando você a usar o Teorema de Pitágoras para descobrir a altura h antes de calcular o volume.',
        ],
        formulas: [
          {
            label: 'Relação pitagórica na pirâmide quadrangular regular',
            latex: 'g^2 = h^2 + \\left(\\frac{l}{2}\\right)^2',
            variables: [
              { symbol: 'g', meaning: 'apótema da pirâmide (altura de cada face lateral)' },
              { symbol: 'h', meaning: 'altura da pirâmide' },
              { symbol: 'l', meaning: 'aresta da base quadrada (l/2 é o apótema da base)' },
            ],
          },
          {
            label: 'Áreas e volume da pirâmide quadrangular regular',
            latex: 'A_l = 4 \\cdot \\frac{l \\cdot g}{2} = 2lg, \\quad A_t = l^2 + 2lg, \\quad V = \\frac{1}{3} l^2 h',
            variables: [
              { symbol: 'A_l', meaning: 'área lateral (soma das 4 faces triangulares)' },
              { symbol: 'A_t', meaning: 'área total (base quadrada mais área lateral)' },
              { symbol: 'V', meaning: 'volume da pirâmide' },
            ],
          },
        ],
      },
      {
        heading: 'Cone circular reto e geratriz',
        paragraphs: [
          'No cone circular reto, a base é um círculo de raio r e a distância inclinada do vértice até qualquer ponto da borda da base chama-se geratriz (g). O raio r, a altura h e a geratriz g também formam um triângulo retângulo perfeito: g² = h² + r².',
          'Um caso especial famoso é o cone equilátero, cuja seção meridiana (o corte passando pelo eixo central) é um triângulo equilátero. Nesse caso especial, o diâmetro 2r é igual à geratriz: g = 2r.',
        ],
        formulas: [
          {
            label: 'Fórmulas do cone circular reto',
            latex:
              'g^2 = h^2 + r^2, \\quad A_l = \\pi r g, \\quad A_t = \\pi r(r + g), \\quad V = \\frac{1}{3}\\pi r^2 h',
            variables: [
              { symbol: 'r', meaning: 'raio da base circular' },
              { symbol: 'h', meaning: 'altura perpendicular do cone' },
              { symbol: 'g', meaning: 'geratriz do cone (segmento inclinado na lateral)' },
              { symbol: 'A_l', meaning: 'área lateral do cone' },
              { symbol: 'A_t', meaning: 'área total (base circular mais área lateral)' },
              { symbol: 'V', meaning: 'volume do cone' },
            ],
          },
        ],
        diagram: {
          kind: 'solid-3d',
          shape: 'cone',
          labels: {
            r: 'r',
            h: 'h',
            g: 'g (geratriz)',
          },
          interactiveParts: true,
          caption:
            'Cone circular reto: raio r, altura h e geratriz g formam um triângulo retângulo com hipotenusa g.',
        },
        tip: 'Nunca troque a altura $h$ pela geratriz $g$! Para calcular área lateral você usa $g$ ($A_l = \\pi r g$); para calcular o volume você sempre precisa de $h$ ($V = \\frac{1}{3}\\pi r^2 h$).',
      },
    ],
    examples: [
      {
        id: 'ex-pir-1',
        title: 'Volume e área total de uma pirâmide quadrangular regular',
        statement:
          'Uma pirâmide quadrangular regular tem aresta da base $l = 12\\text{ cm}$ e altura $h = 8\\text{ cm}$. Calcule o apótema da pirâmide, a área total e o volume.',
        givenData: [
          'Aresta da base quadrada: $l = 12\\text{ cm}$ (logo, apótema da base $m = \\frac{12}{2} = 6\\text{ cm}$)',
          'Altura da pirâmide: $h = 8\\text{ cm}$',
        ],
        formula: {
          label: 'Pitágoras interno, Área Total e Volume',
          latex: 'g^2 = h^2 + \\left(\\frac{l}{2}\\right)^2, \\quad A_t = l^2 + 2lg, \\quad V = \\frac{1}{3}l^2 h',
        },
        steps: [
          'Calculamos o apótema da pirâmide $g$: $g^2 = 8^2 + 6^2 = 64 + 36 = 100 \\Rightarrow g = 10\\text{ cm}$.',
          'Calculamos a área da base: $A_b = 12^2 = 144\\text{ cm}^2$.',
          'Calculamos a área lateral (4 triângulos de base $12$ e altura $10$): $A_l = 4 \\cdot \\frac{12 \\cdot 10}{2} = 240\\text{ cm}^2$.',
          'Área total: $A_t = 144 + 240 = 384\\text{ cm}^2$.',
          'Volume: $V = \\frac{1}{3} \\cdot 144 \\cdot 8 = 48 \\cdot 8 = 384\\text{ cm}^3$.',
        ],
        finalResult: '$g = 10\\text{ cm}$, $A_t = 384\\text{ cm}^2$ e $V = 384\\text{ cm}^3$',
        reasoning:
          'O triângulo retângulo de catetos $h = 8$ e $l/2 = 6$ fornece a altura da face lateral ($g = 10$), necessária para achar a área das faces.',
        diagram: {
          kind: 'solid-3d',
          shape: 'pyramid-square',
          labels: { l: '12 cm', h: '8 cm', ap: 'g = 10 cm' },
        },
      },
      {
        id: 'ex-pir-2',
        title: 'Encontrando a altura de um cone a partir da geratriz',
        statement:
          'Um cone circular reto tem raio da base $r = 5\\text{ cm}$ e geratriz $g = 13\\text{ cm}$. Calcule sua altura, seu volume e sua área total em termos de $\\pi$.',
        givenData: [
          'Raio da base: $r = 5\\text{ cm}$',
          'Geratriz: $g = 13\\text{ cm}$',
        ],
        formula: {
          label: 'Relações métricas e volume do cone',
          latex: 'g^2 = h^2 + r^2 \\quad \\text{e} \\quad V = \\frac{1}{3}\\pi r^2 h',
        },
        steps: [
          'Aplicamos Pitágoras no triângulo retângulo do cone: $13^2 = h^2 + 5^2 \\Rightarrow 169 = h^2 + 25 \\Rightarrow h^2 = 144 \\Rightarrow h = 12\\text{ cm}$.',
          'Calculamos o volume: $V = \\frac{1}{3} \\cdot \\pi \\cdot 5^2 \\cdot 12 = \\pi \\cdot 25 \\cdot 4 = 100\\pi\\text{ cm}^3$.',
          'Calculamos a área total: $A_t = \\pi r(r + g) = \\pi \\cdot 5 \\cdot (5 + 13) = 5\\pi \\cdot 18 = 90\\pi\\text{ cm}^2$.',
        ],
        finalResult: '$h = 12\\text{ cm}$, $V = 100\\pi\\text{ cm}^3$ e $A_t = 90\\pi\\text{ cm}^2$',
        reasoning:
          'Como a geratriz não entra na fórmula do volume, precisamos primeiro extrair a altura $h$ pelo Teorema de Pitágoras.',
        diagram: {
          kind: 'solid-3d',
          shape: 'cone',
          labels: { r: '5 cm', h: '12 cm', g: '13 cm' },
        },
      },
      {
        id: 'ex-pir-3',
        title: 'Volume de um cone equilátero',
        statement:
          'Um cone equilátero possui raio da base $r = 3\\text{ cm}$. Determine a geratriz, a altura e o volume exato desse cone em termos de $\\pi$.',
        givenData: [
          'Cone equilátero ($g = 2r$)',
          'Raio da base: $r = 3\\text{ cm}$',
        ],
        formula: {
          label: 'Cone equilátero e Volume',
          latex: 'g = 2r, \\quad h = \\sqrt{g^2 - r^2}, \\quad V = \\frac{1}{3}\\pi r^2 h',
        },
        steps: [
          'Em todo cone equilátero, a geratriz é igual ao diâmetro: $g = 2 \\cdot 3 = 6\\text{ cm}$.',
          'Calculamos a altura: $h^2 = 6^2 - 3^2 = 36 - 9 = 27 \\Rightarrow h = \\sqrt{27} = 3\\sqrt{3}\\text{ cm}$.',
          'Calculamos o volume: $V = \\frac{1}{3}\\pi \\cdot 3^2 \\cdot 3\\sqrt{3} = \\frac{1}{3}\\pi \\cdot 9 \\cdot 3\\sqrt{3} = 9\\sqrt{3}\\pi\\text{ cm}^3$.',
        ],
        finalResult: '$g = 6\\text{ cm}$, $h = 3\\sqrt{3}\\text{ cm}$ e $V = 9\\sqrt{3}\\pi\\text{ cm}^3$',
        reasoning:
          'Saber que $g = 2r$ no cone equilátero permite transformar o corte do cone em um triângulo equilátero de lado $2r$.',
      },
    ],
    exercises: [
      {
        id: 'exer-pir-1',
        statement:
          'Uma pirâmide quadrangular regular possui aresta da base medindo $6\\text{ m}$ e apótema da pirâmide igual a $5\\text{ m}$. Calcule a altura e o volume dessa pirâmide.',
        hint: 'O apótema da base vale metade da aresta ($3\\text{ m}$); encontre $h$ com $5^2 = h^2 + 3^2$.',
        answer: '$h = 4\\text{ m}$ e $V = 48\\text{ m}^3$',
        solutionSteps: [
          'Apótema da base: $m = \\frac{6}{2} = 3\\text{ m}$.',
          'Pitágoras: $5^2 = h^2 + 3^2 \\Rightarrow h^2 = 25 - 9 = 16 \\Rightarrow h = 4\\text{ m}$.',
          'Volume: $V = \\frac{1}{3} \\cdot 6^2 \\cdot 4 = \\frac{1}{3} \\cdot 36 \\cdot 4 = 12 \\cdot 4 = 48\\text{ m}^3$.',
        ],
      },
      {
        id: 'exer-pir-2',
        statement:
          'Um funil cônico reto tem raio da base $r = 6\\text{ cm}$ e altura $h = 8\\text{ cm}$. Calcule a geratriz e a área lateral desse cone em função de $\\pi$.',
        hint: 'Calcule primeiro $g = \\sqrt{r^2 + h^2}$ e depois aplique $A_l = \\pi r g$.',
        answer: '$g = 10\\text{ cm}$ e $A_l = 60\\pi\\text{ cm}^2$',
        solutionSteps: [
          'Geratriz: $g = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ cm}$.',
          'Área lateral: $A_l = \\pi \\cdot 6 \\cdot 10 = 60\\pi\\text{ cm}^2$.',
        ],
      },
      {
        id: 'exer-pir-3',
        statement:
          'Um copo descartável tem formato de cone com raio da boca igual a $3\\text{ cm}$ e altura de $10\\text{ cm}$. Usando $\\pi = 3$, qual é a capacidade desse copo em mililitros ($\text{mL}$)?',
        hint: 'Lembre que $1\\text{ cm}^3 = 1\\text{ mL}$.',
        answer: '$90\\text{ mL}$',
        solutionSteps: [
          'Calculamos o volume: $V = \\frac{1}{3} \\cdot \\pi \\cdot r^2 \\cdot h = \\frac{1}{3} \\cdot 3 \\cdot 3^2 \\cdot 10$.',
          'Simplificando $\\frac{1}{3} \\cdot 3 = 1$: $V = 9 \\cdot 10 = 90\\text{ cm}^3$.',
          'Como $1\\text{ cm}^3 = 1\\text{ mL}$, a capacidade é $90\\text{ mL}$.',
        ],
      },
    ],
  },
  {
    slug: 'troncos',
    moduleId: 'geometria-espacial',
    title: 'Tronco de pirâmide e tronco de cone',
    summary:
      'Calcule volumes e áreas de troncos de pirâmide e de cone tanto pela fórmula direta quanto pela subtração de sólidos usando razão de semelhança.',
    mainDiagram: {
      kind: 'solid-3d',
      shape: 'frustum-cone',
      labels: {
        R: 'Raio maior (R)',
        r: 'Raio menor (r)',
        h: 'Altura (h)',
        g: 'Geratriz (g)',
      },
      interactiveParts: true,
      caption:
        'Tronco de cone reto: obtido ao cortar um cone por um plano paralelo à sua base.',
    },
    sections: [
      {
        heading: 'Como nasce um tronco e quais são suas medidas',
        paragraphs: [
          'Imagine pegar uma pirâmide ou um cone e fazer um corte horizontal paralelo à base. A parte de cima, menor, continua sendo uma pirâmide (ou um cone) semelhante à original. A parte de baixo, que fica entre as duas superfícies paralelas, é chamada de tronco.',
          'Todo tronco possui duas bases paralelas e semelhantes (uma base maior de área $A_B$ e uma base menor de área $A_b$) separadas pela altura do tronco $h$. No tronco de pirâmide regular, as faces laterais são trapézios isósceles congruentes; no tronco de cone, os raios das bases são $R$ (maior) e $r$ (menor).',
        ],
        diagram: {
          kind: 'solid-3d',
          shape: 'frustum-pyramid',
          labels: {
            L: 'L (base maior)',
            l: 'l (base menor)',
            h: 'h',
          },
          interactiveParts: true,
          caption:
            'Tronco de pirâmide quadrangular regular: possui base maior de lado L, base menor de lado l e faces laterais trapezoidais.',
        },
      },
      {
        heading: 'Fórmulas diretas de volume e área lateral',
        paragraphs: [
          'Quando o problema fornece diretamente as medidas das duas bases e a altura h do tronco, o caminho mais rápido é usar a fórmula direta do volume do tronco. Repare que ela combina a área da base maior, a área da base menor e a média geométrica entre elas.',
          'Para calcular a geratriz g do tronco de cone reto, projete a borda da base menor perpendicularmente sobre a base maior: forma-se um triângulo retângulo de catetos h e (R - r) e hipotenusa g.',
        ],
        formulas: [
          {
            label: 'Volume geral do tronco de pirâmide (ou qualquer tronco)',
            latex: 'V = \\frac{h}{3}\\left(A_B + \\sqrt{A_B \\cdot A_b} + A_b\\right)',
            variables: [
              { symbol: 'V', meaning: 'volume do tronco' },
              { symbol: 'h', meaning: 'altura do tronco (distância entre as duas bases)' },
              { symbol: 'A_B', meaning: 'área da base maior' },
              { symbol: 'A_b', meaning: 'área da base menor' },
            ],
          },
          {
            label: 'Volume, geratriz e área lateral do tronco de cone reto',
            latex:
              'V = \\frac{\\pi h}{3}\\left(R^2 + Rr + r^2\\right), \\quad g^2 = h^2 + (R - r)^2, \\quad A_l = \\pi(R + r)g',
            variables: [
              { symbol: 'R', meaning: 'raio da base maior do tronco de cone' },
              { symbol: 'r', meaning: 'raio da base menor do tronco de cone' },
              { symbol: 'h', meaning: 'altura do tronco de cone' },
              { symbol: 'g', meaning: 'geratriz do tronco de cone' },
              { symbol: 'A_l', meaning: 'área da superfície lateral do tronco de cone' },
            ],
          },
        ],
        tip: 'Para lembrar do volume do tronco de cone, pense na fórmula do cone completo (πh/3 · R²) e troque R² pelo trinômio simétrico R² + Rr + r².',
      },
      {
        heading: 'Método da razão de semelhança entre sólidos',
        paragraphs: [
          'Muitas questões de recuperação e vestibulares não dão os raios nem as arestas: elas informam apenas o volume total da pirâmide (ou cone) e dizem que ela foi cortada a uma fração da altura a partir do vértice (por exemplo, na metade ou a um terço da altura).',
          'Nesses casos, lembre das potências das razões de semelhança: se a razão entre as alturas (ou lados) for $k = \\frac{h_{\\text{menor}}}{H_{\\text{total}}}$, então a razão entre as áreas é $k^2$ e a razão entre os volumes é $k^3$. Depois de achar o volume da ponta menor, basta subtrair do volume total!',
        ],
        formulas: [
          {
            label: 'Razão entre volumes de sólidos semelhantes',
            latex:
              '\\frac{V_{\\text{menor}}}{V_{\\text{total}}} = \\left(\\frac{h_{\\text{menor}}}{H_{\\text{total}}}\\right)^3 = k^3 \\quad \\text{e} \\quad V_{\\text{tronco}} = V_{\\text{total}} - V_{\\text{menor}}',
            variables: [
              { symbol: 'k', meaning: 'razão de semelhança linear (entre alturas, raios ou arestas)' },
              { symbol: 'V_{\\text{menor}}', meaning: 'volume da pirâmide ou cone retirado no topo' },
              { symbol: 'V_{\\text{total}}', meaning: 'volume do sólido inteiro antes do corte' },
              { symbol: 'V_{\\text{tronco}}', meaning: 'volume restante do tronco' },
            ],
          },
        ],
        bullets: [
          'Razão linear (comprimentos, alturas, raios): k.',
          'Razão superficial (áreas das bases): k².',
          'Razão espacial (volumes): k³.',
          'Se um cone é cortado na metade da altura (k = 1/2), o cone do topo tem (1/2)³ = 1/8 do volume total, e o tronco fica com 7/8 do volume total!',
        ],
      },
    ],
    examples: [
      {
        id: 'ex-tronco-1',
        title: 'Volume de um balde em tronco de cone',
        statement:
          'Um balde tem formato de tronco de cone reto com raio da boca $R = 6\\text{ cm}$, raio do fundo $r = 3\\text{ cm}$ e altura $h = 10\\text{ cm}$. Usando $\\pi = 3$, calcule a capacidade do balde em $\\text{cm}^3$.',
        givenData: [
          'Raio maior: $R = 6\\text{ cm}$',
          'Raio menor: $r = 3\\text{ cm}$',
          'Altura: $h = 10\\text{ cm}$',
          'Constante informada: $\\pi = 3$',
        ],
        formula: {
          label: 'Volume do tronco de cone',
          latex: 'V = \\frac{\\pi h}{3}\\left(R^2 + Rr + r^2\\right)',
        },
        steps: [
          'Substituímos os dados na fórmula: $V = \\frac{3 \\cdot 10}{3}\\left(6^2 + 6 \\cdot 3 + 3^2\\right)$.',
          'Simplificamos a fração inicial: $\\frac{3 \\cdot 10}{3} = 10$.',
          'Calculamos os termos entre parênteses: $36 + 18 + 9 = 63$.',
          'Multiplicamos: $V = 10 \\cdot 63 = 630\\text{ cm}^3$.',
        ],
        finalResult: '$630\\text{ cm}^3$',
        reasoning:
          'Como o problema forneceu diretamente os dois raios e a altura, a fórmula direta do tronco de cone resolve sem precisar reconstruir o cone original.',
        diagram: {
          kind: 'solid-3d',
          shape: 'frustum-cone',
          labels: { R: '6 cm', r: '3 cm', h: '10 cm' },
        },
      },
      {
        id: 'ex-tronco-2',
        title: 'Volume de um tronco de pirâmide quadrangular regular',
        statement:
          'Um tronco de pirâmide quadrangular regular tem bases quadradas de lados $L = 8\\text{ cm}$ e $l = 4\\text{ cm}$, e altura $h = 6\\text{ cm}$. Determine o volume desse tronco.',
        givenData: [
          'Lado da base maior: $L = 8\\text{ cm} \\Rightarrow A_B = 8^2 = 64\\text{ cm}^2$',
          'Lado da base menor: $l = 4\\text{ cm} \\Rightarrow A_b = 4^2 = 16\\text{ cm}^2$',
          'Altura do tronco: $h = 6\\text{ cm}$',
        ],
        formula: {
          label: 'Volume do tronco de pirâmide',
          latex: 'V = \\frac{h}{3}\\left(A_B + \\sqrt{A_B \\cdot A_b} + A_b\\right)',
        },
        steps: [
          'Calculamos a média geométrica das áreas: $\\sqrt{A_B \\cdot A_b} = \\sqrt{64 \\cdot 16} = 8 \\cdot 4 = 32\\text{ cm}^2$.',
          'Substituímos na fórmula: $V = \\frac{6}{3}(64 + 32 + 16)$.',
          'Resolvemos: $V = 2 \\cdot 112 = 224\\text{ cm}^3$.',
        ],
        finalResult: '$224\\text{ cm}^3$',
        reasoning:
          'Em vez de multiplicar $64 \\cdot 16$ para depois tirar a raiz, é mais rápido extrair a raiz de cada fator separadamente ($\\sqrt{64} \\cdot \\sqrt{16} = 8 \\cdot 4$).',
        diagram: {
          kind: 'solid-3d',
          shape: 'frustum-pyramid',
          labels: { L: '8 cm', l: '4 cm', h: '6 cm' },
        },
      },
      {
        id: 'ex-tronco-3',
        title: 'Geratriz e área lateral de um tronco de cone',
        statement:
          'Um abajur em forma de tronco de cone reto tem raios das bases $R = 10\\text{ cm}$ e $r = 4\\text{ cm}$, e altura $h = 8\\text{ cm}$. Calcule a geratriz e a área lateral desse abajur em termos de $\\pi$.',
        givenData: [
          'Raio maior: $R = 10\\text{ cm}$',
          'Raio menor: $r = 4\\text{ cm}$',
          'Altura: $h = 8\\text{ cm}$',
        ],
        formula: {
          label: 'Geratriz e Área Lateral do Tronco de Cone',
          latex: 'g^2 = h^2 + (R - r)^2 \\quad \\text{e} \\quad A_l = \\pi(R + r)g',
        },
        steps: [
          'Calculamos a diferença dos raios: $R - r = 10 - 4 = 6\\text{ cm}$.',
          'Encontramos a geratriz por Pitágoras: $g^2 = 8^2 + 6^2 = 64 + 36 = 100 \\Rightarrow g = 10\\text{ cm}$.',
          'Aplicamos a área lateral: $A_l = \\pi(10 + 4) \\cdot 10 = 14 \\cdot 10\\pi = 140\\pi\\text{ cm}^2$.',
        ],
        finalResult: '$g = 10\\text{ cm}$ e $A_l = 140\\pi\\text{ cm}^2$',
        reasoning:
          'A geratriz depende da diferença $(R - r)$, que forma o cateto horizontal do triângulo retângulo na lateral do tronco.',
      },
    ],
    exercises: [
      {
        id: 'exer-tronco-1',
        statement:
          'Calcule o volume exato, em termos de $\\pi$, de um tronco de cone reto com raios $R = 5\\text{ cm}$, $r = 2\\text{ cm}$ e altura $h = 6\\text{ cm}$.',
        hint: 'Aplique $V = \\frac{\\pi h}{3}(R^2 + Rr + r^2)$ substituindo $R$, $r$ e $h$.',
        answer: '$78\\pi\\text{ cm}^3$',
        solutionSteps: [
          '$V = \\frac{\\pi \\cdot 6}{3}(5^2 + 5 \\cdot 2 + 2^2) = 2\\pi(25 + 10 + 4)$.',
          '$V = 2\\pi \\cdot 39 = 78\\pi\\text{ cm}^3$.',
        ],
      },
      {
        id: 'exer-tronco-2',
        statement:
          'As bases de um tronco de pirâmide têm áreas $A_B = 81\\text{ cm}^2$ e $A_b = 9\\text{ cm}^2$. Se a altura desse tronco é $h = 9\\text{ cm}$, qual é o seu volume?',
        hint: 'Calcule primeiro $\\sqrt{81 \\cdot 9} = 9 \\cdot 3$.',
        answer: '$351\\text{ cm}^3$',
        solutionSteps: [
          '$\\sqrt{A_B \\cdot A_b} = \\sqrt{81 \\cdot 9} = 9 \\cdot 3 = 27\\text{ cm}^2$.',
          '$V = \\frac{9}{3}(81 + 27 + 9) = 3 \\cdot 117 = 351\\text{ cm}^3$.',
        ],
      },
      {
        id: 'exer-tronco-3',
        statement:
          'Uma pirâmide de volume $64\\text{ cm}^3$ é cortada exatamente na metade de sua altura por um plano paralelo à base. Qual é o volume do tronco obtido na parte inferior?',
        hint: 'A razão entre as alturas é $k = \\frac{1}{2}$, portanto a razão entre os volumes é $k^3 = \\left(\\frac{1}{2}\\right)^3$.',
        answer: '$56\\text{ cm}^3$',
        solutionSteps: [
          'A razão linear entre a pirâmide menor do topo e a pirâmide total é $k = \\frac{1}{2}$.',
          'A razão entre os volumes é $k^3 = \\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}$.',
          'Logo, o volume da pirâmide menor vale $V_{\\text{menor}} = \\frac{1}{8} \\cdot 64 = 8\\text{ cm}^3$.',
          'Subtraindo do total: $V_{\\text{tronco}} = 64 - 8 = 56\\text{ cm}^3$.',
        ],
      },
    ],
  },
];
