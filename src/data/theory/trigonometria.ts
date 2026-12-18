import type { TopicContent } from '@/types/math';

export const trigonometriaTopics: TopicContent[] = [
  {
    slug: 'razoes-trigonometricas',
    moduleId: 'trigonometria',
    title: 'Razões trigonométricas',
    summary:
      'Entenda seno, cosseno e tangente no triângulo retângulo, domine a tabela dos ângulos notáveis (30°, 45° e 60°) e resolva problemas reais de alturas, rampas e distâncias.',
    mainDiagram: {
      kind: 'right-triangle',
      a: 'Cateto oposto (a)',
      b: 'Cateto adjacente (b)',
      c: 'Hipotenusa (c)',
      angleLabel: 'θ',
      anglePos: 'bottom-left',
      highlight: ['opposite', 'adjacent', 'hypotenuse'],
      interactiveNotable: true,
      caption:
        'Triângulo retângulo com os três lados identificados em relação ao ângulo θ e seletor interativo dos ângulos notáveis.',
    },
    sections: [
      {
        heading: 'Identificando os lados do triângulo retângulo',
        paragraphs: [
          'As razões trigonométricas básicas só se aplicam diretamente a triângulos retângulos, isto é, triângulos que possuem um ângulo interno reto (90°). Antes de montar qualquer equação, você precisa nomear corretamente os três lados em relação ao ângulo agudo θ escolhido.',
          'A hipotenusa é sempre o maior lado e fica de frente para o ângulo de 90°. Já os outros dois lados são os catetos: o cateto oposto fica do lado contrário ao ângulo θ (sem tocar nele), enquanto o cateto adjacente está encostado no ângulo θ, ajudando a formá-lo.',
        ],
        bullets: [
          'Hipotenusa (H): lado oposto ao ângulo de 90°; nunca muda de papel.',
          'Cateto Oposto (CO): lado que está de frente para o ângulo agudo θ em análise.',
          'Cateto Adjacente (CA): cateto que forma o ângulo θ junto com a hipotenusa.',
          'Se você trocar o ângulo de referência para o outro ângulo agudo (90° - θ), o cateto oposto e o cateto adjacente trocam de lugar entre si.',
        ],
        diagram: {
          kind: 'right-triangle',
          a: 'CO',
          b: 'CA',
          c: 'H',
          angleLabel: '30°',
          anglePos: 'bottom-left',
          highlight: ['opposite', 'hypotenuse'],
          interactiveNotable: true,
          caption:
            'Use os botões 30°, 45° e 60° para observar como as proporções entre catetos e hipotenusa mudam com o ângulo.',
        },
        tip: 'Antes de aplicar qualquer fórmula, circule o ângulo agudo dado no desenho e escreva CO, CA e H nos três lados. Esse passo simples evita trocar seno por cosseno na hora da prova.',
      },
      {
        heading: 'Definições de seno, cosseno e tangente',
        paragraphs: [
          'Em qualquer triângulo retângulo que tenha um ângulo agudo θ, a razão (divisão) entre dois lados depende apenas da abertura de θ, e não do tamanho do triângulo. Por isso, essas razões são constantes úteis para descobrir medidas inacessíveis, como a altura de um prédio ou o comprimento de uma rampa.',
          'Uma forma prática de lembrar das três definições é a sigla SOH-CAH-TOA: Seno = Oposto sobre Hipotenusa, Cosseno = Adjacente sobre Hipotenusa, Tangente = Oposto sobre Adjacente.',
        ],
        formulas: [
          {
            label: 'Seno do ângulo agudo θ',
            latex:
              '\\sin\\theta = \\frac{\\text{Cateto Oposto}}{\\text{Hipotenusa}} = \\frac{CO}{H}',
            variables: [
              { symbol: '\\sin\\theta', meaning: 'seno do ângulo θ (adimensional, entre 0 e 1 para ângulo agudo)' },
              { symbol: 'CO', meaning: 'medida do cateto oposto ao ângulo θ' },
              { symbol: 'H', meaning: 'medida da hipotenusa do triângulo retângulo' },
            ],
          },
          {
            label: 'Cosseno do ângulo agudo θ',
            latex:
              '\\cos\\theta = \\frac{\\text{Cateto Adjacente}}{\\text{Hipotenusa}} = \\frac{CA}{H}',
            variables: [
              { symbol: '\\cos\\theta', meaning: 'cosseno do ângulo θ (adimensional, entre 0 e 1 para ângulo agudo)' },
              { symbol: 'CA', meaning: 'medida do cateto adjacente ao ângulo θ' },
              { symbol: 'H', meaning: 'medida da hipotenusa do triângulo retângulo' },
            ],
          },
          {
            label: 'Tangente do ângulo agudo θ',
            latex:
              '\\tan\\theta = \\frac{\\text{Cateto Oposto}}{\\text{Cateto Adjacente}} = \\frac{CO}{CA}',
            variables: [
              { symbol: '\\tan\\theta', meaning: 'tangente do ângulo θ (razão entre os dois catetos)' },
              { symbol: 'CO', meaning: 'medida do cateto oposto ao ângulo θ' },
              { symbol: 'CA', meaning: 'medida do cateto adjacente ao ângulo θ' },
            ],
          },
        ],
        bullets: [
          'Para ângulos agudos (0° < θ < 90°), seno e cosseno são sempre menores que 1, pois cada cateto é menor que a hipotenusa.',
          'Se o problema der dois ângulos complementares (que somam 90°), vale que sin(α) = cos(90° - α). Por exemplo, sin 30° = cos 60° = 1/2.',
          'Sempre que precisar encontrar o terceiro lado sem usar ângulos, aplique o Teorema de Pitágoras: H² = CO² + CA².',
        ],
      },
      {
        heading: 'Tabela dos ângulos notáveis (30°, 45° e 60°)',
        paragraphs: [
          'Os ângulos de 30°, 45° e 60° aparecem com muita frequência em provas escolares, pois seus valores exatos vêm de dois triângulos clássicos: metade de um triângulo equilátero (30° e 60°) e metade de um quadrado (45°).',
          'Para montar a tabela rapidamente na prova: na linha do seno escreva 1, 2, 3; na do cosseno escreva 3, 2, 1; coloque raiz quadrada em cima de todos e divida tudo por 2. A tangente é obtida dividindo o seno pelo cosseno da mesma coluna.',
        ],
        diagram: {
          kind: 'data-table',
          title: 'Razões trigonométricas dos ângulos notáveis',
          headers: ['Razão', '30°', '45°', '60°'],
          rows: [
            ['Seno (sen)', '1/2', '√2 / 2', '√3 / 2'],
            ['Cosseno (cos)', '√3 / 2', '√2 / 2', '1/2'],
            ['Tangente (tan)', '√3 / 3', '1', '√3'],
          ],
          caption:
            'Memorize esta tabela: ela é a base para quase todos os exercícios de trigonometria sem calculadora.',
        },
        tip: 'Em um triângulo retângulo com ângulo de 45°, os dois catetos têm exatamente o mesmo comprimento (pois tan 45° = 1), e a hipotenusa vale cateto · √2.',
      },
    ],
    examples: [
      {
        id: 'ex-razoes-1',
        title: 'Calculando a altura de um prédio com a tangente',
        statement:
          'Um estudante está a $20\\text{ m}$ da base de um prédio em terreno plano e observa o topo sob um ângulo de elevação de $60^\\circ$ em relação ao solo. Desprezando a altura do observador, qual é a altura exata do prédio?',
        givenData: [
          'Ângulo de elevação: $\\theta = 60^\\circ$',
          'Distância até a base (cateto adjacente): $CA = 20\\text{ m}$',
          'Altura do prédio (cateto oposto): $CO = h$',
        ],
        formula: {
          label: 'Tangente do ângulo de elevação',
          latex: '\\tan\\theta = \\frac{CO}{CA}',
        },
        steps: [
          'Como conhecemos o cateto adjacente ($20\\text{ m}$) e queremos o cateto oposto ($h$), a razão adequada é a tangente.',
          'Substituímos os dados na fórmula: $\\tan 60^\\circ = \\frac{h}{20}$.',
          'Pela tabela dos ângulos notáveis, $\\tan 60^\\circ = \\sqrt{3}$.',
          'Logo, $\\sqrt{3} = \\frac{h}{20} \\Rightarrow h = 20\\sqrt{3}\\text{ m}$.',
        ],
        finalResult: '$20\\sqrt{3}\\text{ m}$',
        reasoning:
          'A hipotenusa não foi fornecida nem solicitada; como o problema relaciona os dois catetos em relação ao ângulo de $60^\\circ$, escolhemos a tangente.',
        diagram: {
          kind: 'right-triangle',
          a: 'h = ?',
          b: '20 m',
          c: 'Hipotenusa',
          angleLabel: '60°',
          anglePos: 'bottom-left',
          highlight: ['opposite', 'adjacent'],
        },
      },
      {
        id: 'ex-razoes-2',
        title: 'Altura vencida por uma rampa de acessibilidade',
        statement:
          'Uma rampa de acesso tem $12\\text{ m}$ de comprimento e forma um ângulo de $30^\\circ$ com o piso horizontal. Qual é o desnível vertical (altura) que essa rampa vence?',
        givenData: [
          'Comprimento da rampa (hipotenusa): $H = 12\\text{ m}$',
          'Ângulo com a horizontal: $\\theta = 30^\\circ$',
          'Desnível vertical (cateto oposto): $CO = h$',
        ],
        formula: {
          label: 'Seno do ângulo de inclinação',
          latex: '\\sin\\theta = \\frac{CO}{H}',
        },
        steps: [
          'A rampa inclinada é a hipotenusa ($H = 12\\text{ m}$) e a altura vertical está oposta ao ângulo de $30^\\circ$.',
          'Aplicamos a definição do seno: $\\sin 30^\\circ = \\frac{h}{12}$.',
          'Substituímos $\\sin 30^\\circ = \\frac{1}{2}$: $\\frac{1}{2} = \\frac{h}{12}$.',
          'Multiplicando cruzado: $2h = 12 \\Rightarrow h = 6\\text{ m}$.',
        ],
        finalResult: '$6\\text{ m}$',
        reasoning:
          'Sempre que o problema ligar o lado inclinado (hipotenusa) à altura vertical oposta ao ângulo dado, usamos o seno.',
        diagram: {
          kind: 'right-triangle',
          a: 'h = ?',
          b: 'Solo',
          c: '12 m',
          angleLabel: '30°',
          anglePos: 'bottom-left',
          highlight: ['opposite', 'hypotenuse'],
        },
      },
      {
        id: 'ex-razoes-3',
        title: 'Distância da base de uma escada até a parede',
        statement:
          'Uma escada de $8\\text{ m}$ está apoiada em uma parede vertical, formando um ângulo de $45^\\circ$ com o chão horizontal. A que distância da parede está apoiado o pé da escada?',
        givenData: [
          'Comprimento da escada (hipotenusa): $H = 8\\text{ m}$',
          'Ângulo com o chão: $\\theta = 45^\\circ$',
          'Distância no chão (cateto adjacente): $CA = d$',
        ],
        formula: {
          label: 'Cosseno do ângulo com o chão',
          latex: '\\cos\\theta = \\frac{CA}{H}',
        },
        steps: [
          'O trecho horizontal no chão encosta no ângulo de $45^\\circ$, portanto é o cateto adjacente ($d$).',
          'Escrevemos a relação do cosseno: $\\cos 45^\\circ = \\frac{d}{8}$.',
          'Como $\\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$, temos $\\frac{\\sqrt{2}}{2} = \\frac{d}{8}$.',
          'Simplificando: $d = \\frac{8\\sqrt{2}}{2} = 4\\sqrt{2}\\text{ m}$.',
        ],
        finalResult: '$4\\sqrt{2}\\text{ m}$',
        reasoning:
          'Como queremos o lado colado ao ângulo de $45^\\circ$ e conhecemos a hipotenusa, a razão exata é o cosseno.',
        diagram: {
          kind: 'right-triangle',
          a: 'Parede',
          b: 'd = ?',
          c: '8 m',
          angleLabel: '45°',
          anglePos: 'bottom-left',
          highlight: ['adjacent', 'hypotenuse'],
        },
      },
    ],
    exercises: [
      {
        id: 'exer-razoes-1',
        statement:
          'Uma pipa está presa por uma linha totalmente esticada de $60\\text{ m}$, formando um ângulo de $30^\\circ$ com o solo plano. Qual é a altura da pipa em relação ao chão?',
        hint: 'A linha esticada funciona como a hipotenusa e a altura está oposta ao ângulo de $30^\\circ$.',
        answer: '$30\\text{ m}$',
        solutionSteps: [
          'Identificamos $H = 60\\text{ m}$ e o cateto oposto $CO = h$ em relação ao ângulo de $30^\\circ$.',
          'Aplicamos $\\sin 30^\\circ = \\frac{h}{60}$.',
          'Como $\\sin 30^\\circ = \\frac{1}{2}$, obtemos $\\frac{1}{2} = \\frac{h}{60} \\Rightarrow h = 30\\text{ m}$.',
        ],
      },
      {
        id: 'exer-razoes-2',
        statement:
          'Em certo horário, um poste vertical de $6\\text{ m}$ projeta uma sombra no chão plano quando os raios solares formam $60^\\circ$ com o solo. Qual é o comprimento exato dessa sombra?',
        hint: 'O poste é o cateto oposto a $60^\\circ$ e a sombra é o cateto adjacente; lembre-se de racionalizar o denominador.',
        answer: '$2\\sqrt{3}\\text{ m}$',
        solutionSteps: [
          'Temos $CO = 6\\text{ m}$ e queremos a sombra $CA = s$, logo usamos $\\tan 60^\\circ = \\frac{6}{s}$.',
          'Substituindo $\\tan 60^\\circ = \\sqrt{3}$: $\\sqrt{3} = \\frac{6}{s} \\Rightarrow s = \\frac{6}{\\sqrt{3}}$.',
          'Racionalizando: $s = \\frac{6\\sqrt{3}}{\\sqrt{3}\\cdot\\sqrt{3}} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}\\text{ m}$.',
        ],
      },
      {
        id: 'exer-razoes-3',
        statement:
          'Em um triângulo retângulo, o cateto oposto a um ângulo agudo $\\alpha$ mede $9\\text{ cm}$ e a hipotenusa mede $15\\text{ cm}$. Calcule $\\sin\\alpha$, $\\cos\\alpha$ e $\\tan\\alpha$ na forma de fração irredutível.',
        hint: 'Encontre primeiro o cateto adjacente pelo Teorema de Pitágoras: $15^2 = 9^2 + CA^2$.',
        answer: '$\\sin\\alpha = \\frac{3}{5}$, $\\cos\\alpha = \\frac{4}{5}$ e $\\tan\\alpha = \\frac{3}{4}$',
        solutionSteps: [
          'Pelo Teorema de Pitágoras: $15^2 = 9^2 + CA^2 \\Rightarrow 225 = 81 + CA^2 \\Rightarrow CA^2 = 144 \\Rightarrow CA = 12\\text{ cm}$.',
          'Calculamos $\\sin\\alpha = \\frac{9}{15} = \\frac{3}{5}$.',
          'Calculamos $\\cos\\alpha = \\frac{12}{15} = \\frac{4}{5}$.',
          'Calculamos $\\tan\\alpha = \\frac{9}{12} = \\frac{3}{4}$.',
        ],
      },
    ],
  },
  {
    slug: 'lei-dos-senos-e-cossenos',
    moduleId: 'trigonometria',
    title: 'Lei dos senos e lei dos cossenos',
    summary:
      'Aprenda a resolver triângulos quaisquer (acutângulos ou obtusângulos) usando a Lei dos Senos e a Lei dos Cossenos, incluindo ângulos obtusos como 120°, 135° e 150°.',
    mainDiagram: {
      kind: 'oblique-triangle',
      sides: ['a', 'b', 'c'],
      angles: ['A', 'B', 'C'],
      caption:
        'Em todo triângulo ABC, o lado a fica oposto ao ângulo A, o lado b oposto a B e o lado c oposto a C.',
    },
    sections: [
      {
        heading: 'Além do triângulo retângulo',
        paragraphs: [
          'Quando um triângulo não possui ângulo de 90°, não existe hipotenusa nem cateto, portanto as definições diretas de SOH-CAH-TOA não podem ser aplicadas diretamente ao triângulo inteiro. Para esses casos, usamos duas leis válidas para qualquer triângulo: a Lei dos Senos e a Lei dos Cossenos.',
          'Em triângulos obtusângulos, frequentemente aparecem ângulos entre 90° e 180°, como 120°, 135° e 150°. Como eles são suplementares de 60°, 45° e 30°, suas razões seguem uma regra simples: o seno continua positivo e o cosseno fica negativo.',
        ],
        bullets: [
          'A soma dos três ângulos internos de qualquer triângulo é sempre A + B + C = 180°.',
          'Ângulos suplementares têm o mesmo seno: sin(180° - θ) = sin θ (por exemplo, sin 120° = sin 60° = √3/2 e sin 150° = sin 30° = 1/2).',
          'Ângulos obtusos têm cosseno negativo: cos(180° - θ) = -cos θ (por exemplo, cos 120° = -1/2, cos 135° = -√2/2 e cos 150° = -√3/2).',
        ],
      },
      {
        heading: 'Lei dos senos',
        paragraphs: [
          'A Lei dos Senos afirma que, em qualquer triângulo, a razão entre a medida de cada lado e o seno do ângulo oposto a ele é constante (e igual ao diâmetro 2R da circunferência circunscrita ao triângulo).',
          'Na prática, você monta uma igualdade (regra de três) usando apenas duas dessas três frações, escolhendo o par que já tem lado e ângulo conhecidos e o par que contém a incógnita.',
        ],
        formulas: [
          {
            label: 'Lei dos Senos',
            latex:
              '\\frac{a}{\\sin\\hat{A}} = \\frac{b}{\\sin\\hat{B}} = \\frac{c}{\\sin\\hat{C}} = 2R',
            variables: [
              { symbol: 'a, b, c', meaning: 'comprimentos dos lados do triângulo' },
              { symbol: '\\hat{A}, \\hat{B}, \\hat{C}', meaning: 'ângulos internos opostos aos lados a, b e c, respectivamente' },
              { symbol: 'R', meaning: 'raio da circunferência circunscrita ao triângulo' },
            ],
          },
        ],
        diagram: {
          kind: 'oblique-triangle',
          sides: ['a = ?', 'b = 8', 'c'],
          angles: ['45°', '30°', '105°'],
          caption:
            'Quando conhecemos dois ângulos e um lado, a Lei dos Senos relaciona diretamente cada lado ao seno do ângulo oposto.',
        },
        tip: 'Use a Lei dos Senos quando o enunciado informar dois ângulos e um lado, ou dois lados e o ângulo oposto a um deles.',
      },
      {
        heading: 'Lei dos cossenos',
        paragraphs: [
          'A Lei dos Cossenos funciona como uma extensão do Teorema de Pitágoras para triângulos quaisquer. Ela relaciona os três lados do triângulo com o cosseno de um dos ângulos internos.',
          'Observe que, se o ângulo escolhido for 90°, temos cos 90° = 0, o termo final desaparece e sobra exatamente a² = b² + c².',
        ],
        formulas: [
          {
            label: 'Lei dos Cossenos (em relação ao ângulo A)',
            latex: 'a^2 = b^2 + c^2 - 2bc\\cos\\hat{A}',
            variables: [
              { symbol: 'a', meaning: 'lado oposto ao ângulo A' },
              { symbol: 'b, c', meaning: 'os dois lados que formam o ângulo A' },
              { symbol: '\\hat{A}', meaning: 'ângulo interno formado entre os lados b e c' },
            ],
          },
        ],
        bullets: [
          'Da mesma forma, valem b² = a² + c² - 2ac · cos(B) e c² = a² + b² - 2ab · cos(C).',
          'Use a Lei dos Cossenos quando conhecer dois lados e o ângulo ENTRE eles, ou quando conhecer os três lados e precisar descobrir um ângulo.',
        ],
        tip: 'Cuidado redobrado quando o ângulo for obtuso (como 120°): como cos 120° = -1/2, o sinal de menos da fórmula com o sinal de menos do cosseno vira soma (+).',
      },
    ],
    examples: [
      {
        id: 'ex-leis-1',
        title: 'Encontrando um lado pela Lei dos Senos',
        statement:
          'Em um triângulo $ABC$, o ângulo $\\hat{A} = 45^\\circ$, o ângulo $\\hat{B} = 30^\\circ$ e o lado $b$ (oposto a $\\hat{B}$) mede $8\\text{ cm}$. Calcule a medida exata do lado $a$.',
        givenData: [
          'Ângulo $\\hat{A} = 45^\\circ$ e lado oposto $a = ?$',
          'Ângulo $\\hat{B} = 30^\\circ$ e lado oposto $b = 8\\text{ cm}$',
        ],
        formula: {
          label: 'Proporção da Lei dos Senos',
          latex: '\\frac{a}{\\sin\\hat{A}} = \\frac{b}{\\sin\\hat{B}}',
        },
        steps: [
          'Substituímos os ângulos e o lado conhecido: $\\frac{a}{\\sin 45^\\circ} = \\frac{8}{\\sin 30^\\circ}$.',
          'Inserimos os valores notáveis: $\\frac{a}{\\sqrt{2}/2} = \\frac{8}{1/2}$.',
          'No lado direito, $8 \\div \\frac{1}{2} = 16$. Logo, $\\frac{a}{\\sqrt{2}/2} = 16$.',
          'Multiplicando ambos os lados por $\\frac{\\sqrt{2}}{2}$: $a = 16 \\cdot \\frac{\\sqrt{2}}{2} = 8\\sqrt{2}\\text{ cm}$.',
        ],
        finalResult: '$8\\sqrt{2}\\text{ cm}$',
        reasoning:
          'Conhecíamos dois ângulos e um lado oposto a um deles, cenário clássico em que a Lei dos Senos resolve em poucas linhas.',
        diagram: {
          kind: 'oblique-triangle',
          sides: ['a = ?', '8 cm', 'c'],
          angles: ['45°', '30°', '105°'],
        },
      },
      {
        id: 'ex-leis-2',
        title: 'Lei dos Cossenos com ângulo agudo de 60°',
        statement:
          'Dois lados de um triângulo medem $5\\text{ cm}$ e $8\\text{ cm}$ e formam entre si um ângulo de $60^\\circ$. Determine a medida do terceiro lado.',
        givenData: [
          'Lado $b = 5\\text{ cm}$',
          'Lado $c = 8\\text{ cm}$',
          'Ângulo entre eles: $\\hat{A} = 60^\\circ$',
        ],
        formula: {
          label: 'Lei dos Cossenos',
          latex: 'a^2 = b^2 + c^2 - 2bc\\cos\\hat{A}',
        },
        steps: [
          'Substituímos os valores na fórmula: $a^2 = 5^2 + 8^2 - 2 \\cdot 5 \\cdot 8 \\cdot \\cos 60^\\circ$.',
          'Calculamos os quadrados e o produto: $a^2 = 25 + 64 - 80 \\cdot \\frac{1}{2}$.',
          'Simplificamos: $a^2 = 89 - 40 = 49$.',
          'Extraindo a raiz quadrada positiva: $a = \\sqrt{49} = 7\\text{ cm}$.',
        ],
        finalResult: '$7\\text{ cm}$',
        reasoning:
          'Temos dois lados e o ângulo exatamente entre eles (LAL), por isso a Lei dos Cossenos encontra o lado oposto diretamente.',
        diagram: {
          kind: 'oblique-triangle',
          sides: ['a = ?', '5 cm', '8 cm'],
          angles: ['60°', 'B', 'C'],
        },
      },
      {
        id: 'ex-leis-3',
        title: 'Lei dos Cossenos com ângulo obtuso de 120°',
        statement:
          'Um terreno triangular tem duas frentes de $3\\text{ m}$ e $5\\text{ m}$ que se encontram sob um ângulo interno de $120^\\circ$. Qual é o comprimento do terceiro lado desse terreno?',
        givenData: [
          'Lado $b = 3\\text{ m}$',
          'Lado $c = 5\\text{ m}$',
          'Ângulo obtuso entre eles: $\\hat{A} = 120^\\circ$ (com $\\cos 120^\\circ = -\\frac{1}{2}$)',
        ],
        formula: {
          label: 'Lei dos Cossenos',
          latex: 'a^2 = b^2 + c^2 - 2bc\\cos\\hat{A}',
        },
        steps: [
          'Aplicamos a Lei dos Cossenos: $a^2 = 3^2 + 5^2 - 2 \\cdot 3 \\cdot 5 \\cdot \\cos 120^\\circ$.',
          'Substituímos $\\cos 120^\\circ = -\\frac{1}{2}$: $a^2 = 9 + 25 - 30 \\cdot \\left(-\\frac{1}{2}\\right)$.',
          'Atenção ao jogo de sinais: $-30 \\cdot \\left(-\\frac{1}{2}\\right) = +15$.',
          'Somando tudo: $a^2 = 34 + 15 = 49 \\Rightarrow a = \\sqrt{49} = 7\\text{ m}$.',
        ],
        finalResult: '$7\\text{ m}$',
        reasoning:
          'Como o ângulo de $120^\\circ$ é maior que $90^\\circ$, seu cosseno é negativo, fazendo o lado oposto ficar maior do que seria em um triângulo retângulo.',
      },
    ],
    exercises: [
      {
        id: 'exer-leis-1',
        statement:
          'Em um triângulo, dois lados medem $6\\text{ cm}$ e $10\\text{ cm}$ e o ângulo entre eles mede $60^\\circ$. Calcule a medida exata do terceiro lado.',
        hint: 'Use a Lei dos Cossenos com $\\cos 60^\\circ = \\frac{1}{2}$ e fatore o número dentro da raiz.',
        answer: '$2\\sqrt{19}\\text{ cm}$',
        solutionSteps: [
          '$a^2 = 6^2 + 10^2 - 2 \\cdot 6 \\cdot 10 \\cdot \\cos 60^\\circ = 36 + 100 - 120 \\cdot \\frac{1}{2}$.',
          '$a^2 = 136 - 60 = 76$.',
          '$a = \\sqrt{76} = \\sqrt{4 \\cdot 19} = 2\\sqrt{19}\\text{ cm}$.',
        ],
      },
      {
        id: 'exer-leis-2',
        statement:
          'No triângulo $ABC$, sabe-se que $\\hat{A} = 60^\\circ$, $\\hat{B} = 45^\\circ$ e $b = 6\\text{ m}$. Calcule a medida exata do lado $a$.',
        hint: 'Monte $\\frac{a}{\\sin 60^\\circ} = \\frac{6}{\\sin 45^\\circ}$ e racionalize o denominador ao final.',
        answer: '$3\\sqrt{6}\\text{ m}$',
        solutionSteps: [
          'Pela Lei dos Senos: $\\frac{a}{\\sqrt{3}/2} = \\frac{6}{\\sqrt{2}/2}$.',
          'Cancelando o fator $\\frac{1}{2}$ nos dois denominadores: $\\frac{a}{\\sqrt{3}} = \\frac{6}{\\sqrt{2}}$.',
          'Isolando $a$: $a = \\frac{6\\sqrt{3}}{\\sqrt{2}} = \\frac{6\\sqrt{6}}{2} = 3\\sqrt{6}\\text{ m}$.',
        ],
      },
      {
        id: 'exer-leis-3',
        statement:
          'Um triângulo tem lados medindo $5\\text{ cm}$, $7\\text{ cm}$ e $8\\text{ cm}$. Determine a medida do ângulo oposto ao lado de $7\\text{ cm}$.',
        hint: 'Escreva a Lei dos Cossenos isolando $7^2$ à esquerda da igualdade para encontrar $\\cos\\theta$.',
        answer: '$60^\\circ$',
        solutionSteps: [
          'Aplicamos a Lei dos Cossenos para o lado $7$: $7^2 = 5^2 + 8^2 - 2 \\cdot 5 \\cdot 8 \\cdot \\cos\\theta$.',
          '$49 = 25 + 64 - 80\\cos\\theta \\Rightarrow 49 = 89 - 80\\cos\\theta$.',
          '$80\\cos\\theta = 89 - 49 = 40 \\Rightarrow \\cos\\theta = \\frac{40}{80} = \\frac{1}{2}$.',
          'Como o ângulo pertence a um triângulo ($0^\\circ < \\theta < 180^\\circ$) e $\\cos\\theta = \\frac{1}{2}$, concluímos que $\\theta = 60^\\circ$.',
        ],
      },
    ],
  },
  {
    slug: 'relacoes-trigonometricas',
    moduleId: 'trigonometria',
    title: 'Relações trigonométricas',
    summary:
      'Conecte seno, cosseno e tangente pela Relação Fundamental, determine os sinais corretos em cada quadrante do ciclo trigonométrico e simplifique expressões algébricas.',
    mainDiagram: {
      kind: 'trig-relations',
      angleLabel: 'θ',
      sinLabel: 'sen θ',
      cosLabel: 'cos θ',
      caption:
        'No ciclo trigonométrico de raio 1, o raio forma a hipotenusa e as coordenadas do ponto são (cos θ, sen θ).',
    },
    sections: [
      {
        heading: 'A Relação Fundamental da Trigonometria',
        paragraphs: [
          'Imagine uma circunferência de raio igual a 1 centrada na origem do plano cartesiano, chamada de ciclo trigonométrico. Para qualquer ângulo θ, a projeção horizontal do ponto na circunferência representa o cosseno (cos θ) e a projeção vertical representa o seno (sin θ).',
          'Aplicando o Teorema de Pitágoras ao triângulo retângulo formado dentro desse ciclo (com hipotenusa igual a 1), nasce a identidade mais importante de toda a trigonometria: sin² x + cos² x = 1.',
        ],
        formulas: [
          {
            label: 'Relação Fundamental da Trigonometria',
            latex: '\\sin^2 x + \\cos^2 x = 1',
            variables: [
              { symbol: '\\sin x', meaning: 'seno do ângulo ou arco x' },
              { symbol: '\\cos x', meaning: 'cosseno do ângulo ou arco x' },
            ],
          },
          {
            label: 'Relação entre tangente, seno e cosseno',
            latex: '\\tan x = \\frac{\\sin x}{\\cos x} \\quad (\\cos x \\neq 0)',
            variables: [
              { symbol: '\\tan x', meaning: 'tangente do ângulo x' },
              { symbol: '\\sin x', meaning: 'seno do ângulo x' },
              { symbol: '\\cos x', meaning: 'cosseno do ângulo x (não pode ser zero)' },
            ],
          },
        ],
        diagram: {
          kind: 'trig-relations',
          angleLabel: 'x',
          sinLabel: 'sen x',
          cosLabel: 'cos x',
          caption:
            'Pelo Teorema de Pitágoras no triângulo destacado, cos² x + sen² x = 1 para todo número real x.',
        },
        tip: 'Lembre-se de que sin² x significa (sin x)² e não sin(x²). Na hora de calcular, primeiro eleve a fração ao quadrado e só depois some ou subtraia de 1.',
      },
      {
        heading: 'Sinais nos quadrantes do ciclo trigonométrico',
        paragraphs: [
          'Quando você conhece o valor de sin x e usa a Relação Fundamental para descobrir cos x, acaba chegando a uma equação do tipo cos² x = número. Ao extrair a raiz quadrada, existem dois resultados possíveis: um positivo e um negativo.',
          'Quem decide o sinal correto é o quadrante em que o ângulo x está localizado. Como o seno fica no eixo vertical (eixo y) e o cosseno fica no eixo horizontal (eixo x), basta observar em qual parte do plano cartesiano o arco se encontra.',
        ],
        diagram: {
          kind: 'data-table',
          title: 'Sinais de seno, cosseno e tangente por quadrante',
          headers: [
            'Razão',
            '1º Q (0° a 90°)',
            '2º Q (90° a 180°)',
            '3º Q (180° a 270°)',
            '4º Q (270° a 360°)',
          ],
          rows: [
            ['Seno (eixo y)', '+', '+', '-', '-'],
            ['Cosseno (eixo x)', '+', '-', '-', '+'],
            ['Tangente (sen / cos)', '+', '-', '+', '-'],
          ],
          caption:
            'O sinal da tangente segue a regra de sinais da divisão entre seno e cosseno.',
        },
        bullets: [
          'No 1º quadrante todas as razões são positivas.',
          'No 2º quadrante apenas o seno é positivo (cosseno e tangente são negativos).',
          'No 3º quadrante seno e cosseno são negativos, logo a tangente (negativo dividido por negativo) é positiva.',
          'No 4º quadrante apenas o cosseno é positivo.',
        ],
      },
      {
        heading: 'Razões recíprocas e identidades derivadas',
        paragraphs: [
          'Além de seno, cosseno e tangente, existem três razões inversas multiplicativas (recíprocas) que costumam aparecer em expressões algébricas: secante, cossecante e cotangente. Tome cuidado para não confundir o nome com o inverso: secante é o inverso do cosseno, e cossecante é o inverso do seno.',
          'Dividindo a Relação Fundamental por cos² x ou por sin² x, obtemos ainda duas identidades derivadas muito úteis para simplificações rápidas.',
        ],
        formulas: [
          {
            label: 'Razões trigonométricas recíprocas',
            latex:
              '\\sec x = \\frac{1}{\\cos x}, \\quad \\csc x = \\frac{1}{\\sin x}, \\quad \\cot x = \\frac{\\cos x}{\\sin x} = \\frac{1}{\\tan x}',
            variables: [
              { symbol: '\\sec x', meaning: 'secante de x (definida quando cos x ≠ 0)' },
              { symbol: '\\csc x', meaning: 'cossecante de x (definida quando sin x ≠ 0)' },
              { symbol: '\\cot x', meaning: 'cotangente de x (definida quando sin x ≠ 0)' },
            ],
          },
          {
            label: 'Relações derivadas da fundamental',
            latex: '\\sec^2 x = 1 + \\tan^2 x \\quad \\text{e} \\quad \\csc^2 x = 1 + \\cot^2 x',
            variables: [
              { symbol: '\\sec^2 x', meaning: 'quadrado da secante de x' },
              { symbol: '\\tan^2 x', meaning: 'quadrado da tangente de x' },
              { symbol: '\\csc^2 x', meaning: 'quadrado da cossecante de x' },
              { symbol: '\\cot^2 x', meaning: 'quadrado da cotangente de x' },
            ],
          },
        ],
        tip: 'Quando precisar simplificar uma expressão trigonométrica grande, a estratégia mais segura é converter tudo para sin x e cos x e aplicar sin² x + cos² x = 1.',
      },
    ],
    examples: [
      {
        id: 'ex-rel-1',
        title: 'Calculando cosseno e tangente no 2º quadrante',
        statement:
          'Sabendo que $\\sin x = \\frac{3}{5}$ e que $x$ pertence ao $2^\\circ$ quadrante ($90^\\circ < x < 180^\\circ$), determine os valores de $\\cos x$ e $\\tan x$.',
        givenData: [
          '$\\sin x = \\frac{3}{5}$',
          '$x$ está no $2^\\circ$ quadrante (logo $\\cos x < 0$ e $\\tan x < 0$)',
        ],
        formula: {
          label: 'Relação Fundamental e Tangente',
          latex: '\\sin^2 x + \\cos^2 x = 1 \\quad \\text{e} \\quad \\tan x = \\frac{\\sin x}{\\cos x}',
        },
        steps: [
          'Substituímos $\\sin x = \\frac{3}{5}$ na Relação Fundamental: $\\left(\\frac{3}{5}\\right)^2 + \\cos^2 x = 1$.',
          'Calculamos o quadrado: $\\frac{9}{25} + \\cos^2 x = 1 \\Rightarrow \\cos^2 x = 1 - \\frac{9}{25} = \\frac{16}{25}$.',
          'Extraindo a raiz: $\\cos x = \\pm \\frac{4}{5}$. Como $x$ está no $2^\\circ$ quadrante, o cosseno é negativo: $\\cos x = -\\frac{4}{5}$.',
          'Calculamos a tangente: $\\tan x = \\frac{3/5}{-4/5} = -\\frac{3}{4}$.',
        ],
        finalResult: '$\\cos x = -\\frac{4}{5}$ e $\\tan x = -\\frac{3}{4}$',
        reasoning:
          'Usamos a Relação Fundamental para encontrar o módulo do cosseno e a localização no $2^\\circ$ quadrante para garantir o sinal negativo.',
      },
      {
        id: 'ex-rel-2',
        title: 'Calculando seno e tangente no 4º quadrante',
        statement:
          'Dado $\\cos x = \\frac{5}{13}$ com $270^\\circ < x < 360^\\circ$ ($4^\\circ$ quadrante), calcule $\\sin x$ e $\\tan x$.',
        givenData: [
          '$\\cos x = \\frac{5}{13}$',
          '$x$ pertence ao $4^\\circ$ quadrante (logo $\\sin x < 0$)',
        ],
        formula: {
          label: 'Relação Fundamental',
          latex: '\\sin^2 x + \\cos^2 x = 1',
        },
        steps: [
          'Substituímos o cosseno: $\\sin^2 x + \\left(\\frac{5}{13}\\right)^2 = 1 \\Rightarrow \\sin^2 x + \\frac{25}{169} = 1$.',
          'Subtraímos: $\\sin^2 x = \\frac{169 - 25}{169} = \\frac{144}{169}$.',
          'Como o seno é negativo no $4^\\circ$ quadrante, escolhemos a raiz negativa: $\\sin x = -\\frac{12}{13}$.',
          'Para a tangente: $\\tan x = \\frac{-12/13}{5/13} = -\\frac{12}{5}$.',
        ],
        finalResult: '$\\sin x = -\\frac{12}{13}$ e $\\tan x = -\\frac{12}{5}$',
        reasoning:
          'No $4^\\circ$ quadrante, a coordenada vertical (seno) fica abaixo do eixo horizontal, portanto é negativa.',
      },
      {
        id: 'ex-rel-3',
        title: 'Simplificando uma expressão trigonométrica',
        statement:
          'Para valores de $x$ em que $\\sin x \\neq 0$ e $\\cos x \\neq 0$, simplifique ao máximo a expressão $E = \\frac{1 - \\cos^2 x}{\\sin x \\cdot \\cos x}$.',
        givenData: [
          'Expressão: $E = \\frac{1 - \\cos^2 x}{\\sin x \\cdot \\cos x}$',
          'Identidade: $1 - \\cos^2 x = \\sin^2 x$',
        ],
        formula: {
          label: 'Forma isolada da Relação Fundamental',
          latex: '\\sin^2 x = 1 - \\cos^2 x',
        },
        steps: [
          'Substituímos o numerador $1 - \\cos^2 x$ por $\\sin^2 x$: $E = \\frac{\\sin^2 x}{\\sin x \\cdot \\cos x}$.',
          'Simplificamos um fator $\\sin x$ do numerador com o $\\sin x$ do denominador: $E = \\frac{\\sin x}{\\cos x}$.',
          'Reconhecemos a definição de tangente: $\\frac{\\sin x}{\\cos x} = \\tan x$.',
        ],
        finalResult: '$\\tan x$',
        reasoning:
          'Sempre que aparecer $1 - \\cos^2 x$ ou $1 - \\sin^2 x$, podemos trocar diretamente por $\\sin^2 x$ ou $\\cos^2 x$ para cancelar fatores comuns.',
      },
    ],
    exercises: [
      {
        id: 'exer-rel-1',
        statement:
          'Sabendo que $\\cos x = -\\frac{8}{17}$ e que $x$ pertence ao $3^\\circ$ quadrante ($180^\\circ < x < 270^\\circ$), calcule $\\sin x$ e $\\tan x$.',
        hint: 'No $3^\\circ$ quadrante, o seno é negativo e a tangente é positiva.',
        answer: '$\\sin x = -\\frac{15}{17}$ e $\\tan x = \\frac{15}{8}$',
        solutionSteps: [
          '$\\sin^2 x + \\left(-\\frac{8}{17}\\right)^2 = 1 \\Rightarrow \\sin^2 x = 1 - \\frac{64}{289} = \\frac{225}{289}$.',
          'Como $x$ está no $3^\\circ$ quadrante, $\\sin x = -\\frac{15}{17}$.',
          '$\\tan x = \\frac{-15/17}{-8/17} = \\frac{15}{8}$.',
        ],
      },
      {
        id: 'exer-rel-2',
        statement:
          'Dado $\\sin x = \\frac{1}{3}$ com $x$ no $1^\\circ$ quadrante, calcule os valores exatos de $\\cos x$ e $\\tan x$.',
        hint: 'Fatore $\\sqrt{8} = 2\\sqrt{2}$ e racionalize o denominador ao calcular a tangente.',
        answer: '$\\cos x = \\frac{2\\sqrt{2}}{3}$ e $\\tan x = \\frac{\\sqrt{2}}{4}$',
        solutionSteps: [
          '$\\left(\\frac{1}{3}\\right)^2 + \\cos^2 x = 1 \\Rightarrow \\cos^2 x = \\frac{8}{9}$.',
          'No $1^\\circ$ quadrante o cosseno é positivo: $\\cos x = \\frac{\\sqrt{8}}{3} = \\frac{2\\sqrt{2}}{3}$.',
          '$\\tan x = \\frac{1/3}{2\\sqrt{2}/3} = \\frac{1}{2\\sqrt{2}} = \\frac{\\sqrt{2}}{4}$.',
        ],
      },
      {
        id: 'exer-rel-3',
        statement:
          'Se $\\tan x = 2$ e $x$ pertence ao $1^\\circ$ quadrante, determine os valores exatos de $\\sin x$ e $\\cos x$.',
        hint: 'Escreva $\\sin x = 2\\cos x$ a partir da definição de tangente e substitua na Relação Fundamental.',
        answer: '$\\cos x = \\frac{\\sqrt{5}}{5}$ e $\\sin x = \\frac{2\\sqrt{5}}{5}$',
        solutionSteps: [
          'Como $\\frac{\\sin x}{\\cos x} = 2$, temos $\\sin x = 2\\cos x$.',
          'Substituindo em $\\sin^2 x + \\cos^2 x = 1$: $(2\\cos x)^2 + \\cos^2 x = 1 \\Rightarrow 5\\cos^2 x = 1 \\Rightarrow \\cos^2 x = \\frac{1}{5}$.',
          'No $1^\\circ$ quadrante, $\\cos x = \\frac{1}{\\sqrt{5}} = \\frac{\\sqrt{5}}{5}$ e $\\sin x = 2 \\cdot \\frac{\\sqrt{5}}{5} = \\frac{2\\sqrt{5}}{5}$.',
        ],
      },
    ],
  },
];
