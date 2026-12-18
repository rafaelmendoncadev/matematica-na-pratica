import type { TopicContent } from '@/types/math';

export const probabilidadeTopics: TopicContent[] = [
  {
    slug: 'espaco-amostral-e-eventos',
    moduleId: 'probabilidade',
    title: 'Espaço amostral e eventos',
    summary:
      'Entenda o que são experimentos aleatórios, aprenda a listar e contar elementos do espaço amostral e domine as operações entre eventos.',
    mainDiagram: {
      kind: 'probability-objects',
      mode: 'dice',
      items: [
        { label: '1', color: '#475569' },
        { label: '2', color: '#6D28D9', highlighted: true },
        { label: '3', color: '#475569' },
        { label: '4', color: '#6D28D9', highlighted: true },
        { label: '5', color: '#475569' },
        { label: '6', color: '#6D28D9', highlighted: true },
      ],
      caption:
        'No lançamento de um dado, Ω = {1, 2, 3, 4, 5, 6} possui 6 elementos e o evento "sair número par" destaca {2, 4, 6}.',
    },
    sections: [
      {
        heading: 'Experimento aleatório, espaço amostral e evento',
        paragraphs: [
          'Um experimento aleatório é qualquer situação em que não conseguimos prever com certeza qual resultado vai ocorrer antes de executá-lo, mesmo repetindo o processo nas mesmas condições (como lançar uma moeda, jogar um dado ou sortear uma carta).',
          'O conjunto de TODOS os resultados possíveis desse experimento chama-se Espaço Amostral, representado pela letra grega $\\Omega$ (ômega). Já qualquer subconjunto de $\\Omega$ que corresponda ao que estamos observando ou desejamos que aconteça é chamado de Evento, geralmente indicado por letras maiúsculas como $A$, $B$ ou $E$.',
        ],
        formulas: [
          {
            label: 'Relação fundamental entre evento e espaço amostral',
            latex: 'E \\subseteq \\Omega \\quad \\text{e} \\quad 0 \\le n(E) \\le n(\\Omega)',
            variables: [
              { symbol: '$\\Omega$', meaning: 'espaço amostral (conjunto de todos os resultados possíveis)' },
              { symbol: '$E$', meaning: 'evento analisado (subconjunto do espaço amostral)' },
              { symbol: '$n(\\Omega)$', meaning: 'quantidade total de elementos do espaço amostral' },
              { symbol: '$n(E)$', meaning: 'quantidade de resultados favoráveis ao evento $E$' },
            ],
          },
        ],
        bullets: [
          'Evento certo ($E = \\Omega$): acontece com certeza, pois contém todos os resultados possíveis (ex: sair número menor que $7$ ao jogar um dado comum).',
          'Evento impossível ($E = \\emptyset$): nunca acontece, pois $n(E) = 0$ (ex: sair soma $13$ ao lançar dois dados comuns).',
          'Evento complementar ($\\overline{E}$): é tudo que está em $\\Omega$ e NÃO está em $E$. Assim, $n(E) + n(\\overline{E}) = n(\\Omega)$.',
        ],
        tip: 'Quando o experimento envolve duas ações seguidas (como dois dados ou moeda e dado), use o Princípio Fundamental da Contagem ou uma árvore de possibilidades para achar n(Ω) sem esquecer nenhum par ordenado.',
      },
      {
        heading: 'União, interseção e diagrama de Venn',
        paragraphs: [
          'Muitas questões juntam dois eventos $A$ e $B$ dentro de um mesmo espaço amostral $\\Omega$. O evento $A \\cup B$ ("$A$ ou $B$") reúne os resultados que pertencem a pelo menos um dos dois eventos, enquanto $A \\cap B$ ("$A$ e $B$") contém apenas os resultados que pertencem aos dois ao mesmo tempo.',
          'Ao contar elementos de $A \\cup B$, cuidado para não somar a interseção duas vezes! O Diagrama de Venn visualiza exatamente quantos elementos ficam só em $A$, quantos estão nos dois ($A \\cap B$), quantos ficam só em $B$ e quantos ficam fora dos dois.',
        ],
        diagram: {
          kind: 'venn-diagram',
          labelA: 'Evento A',
          labelB: 'Evento B',
          onlyA: '12',
          both: '8',
          onlyB: '10',
          outside: '5',
          caption:
            'Exemplo de Diagrama de Venn em uma turma de 35 alunos: n(A) = 20, n(B) = 18, n(A ∩ B) = 8 e n(A ∪ B) = 12 + 8 + 10 = 30.',
        },
        formulas: [
          {
            label: 'Número de elementos da união de dois eventos',
            latex: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)',
            variables: [
              { symbol: '$n(A \\cup B)$', meaning: 'quantidade de elementos em $A$ ou em $B$' },
              { symbol: '$n(A)$', meaning: 'total de elementos no evento $A$' },
              { symbol: '$n(B)$', meaning: 'total de elementos no evento $B$' },
              { symbol: '$n(A \\cap B)$', meaning: 'elementos que pertencem a $A$ e $B$ simultaneamente' },
            ],
          },
        ],
        bullets: [
          'Eventos mutuamente exclusivos (disjuntos): são eventos que não podem ocorrer ao mesmo tempo, ou seja, $A \\cap B = \\emptyset$ e $n(A \\cap B) = 0$.',
          'Para preencher um Diagrama de Venn sem errar, comece sempre escrevendo o valor da interseção ($A \\cap B$) no centro e depois subtraia esse valor de $n(A)$ e de $n(B)$.',
        ],
      },
    ],
    examples: [
      {
        id: 'ea-ex-1',
        title: 'Eventos no lançamento de um dado comum',
        statement:
          'Um dado honesto de $6$ faces (numeradas de $1$ a $6$) é lançado uma vez. Determine o espaço amostral $\\Omega$, o evento $A$ ("sair número primo"), o evento $B$ ("sair número maior que $4$") e o evento $A \\cap B$.',
        givenData: [
          'Faces do dado: $1, 2, 3, 4, 5, 6$',
          'Números primos entre $1$ e $6$: $2, 3, 5$ (lembre que $1$ não é primo)',
          'Números maiores que $4$: $5, 6$',
        ],
        formula: {
          label: 'Interseção de eventos',
          latex: 'A \\cap B = \\{x \\in \\Omega \\mid x \\in A \\text{ e } x \\in B\\}',
        },
        steps: [
          'Escreva o espaço amostral completo: $\\Omega = \\{1, 2, 3, 4, 5, 6\\}$, logo $n(\\Omega) = 6$.',
          'Liste o evento $A$ (primos): $A = \\{2, 3, 5\\}$, então $n(A) = 3$.',
          'Liste o evento $B$ (maiores que $4$): $B = \\{5, 6\\}$, então $n(B) = 2$.',
          'Encontre os elementos comuns aos dois conjuntos: apenas o $5$ é primo e maior que $4$. Logo, $A \\cap B = \\{5\\}$.',
        ],
        finalResult: '$\\Omega = \\{1,2,3,4,5,6\\}$, $A = \\{2,3,5\\}$, $B = \\{5,6\\}$ e $A \\cap B = \\{5\\}$',
        reasoning:
          'Identificar exatamente quais elementos satisfazem cada condição evita confundir números ímpares com primos ou incluir o $4$ na condição "maior que $4$".',
      },
      {
        id: 'ea-ex-2',
        title: 'Espaço amostral de duas moedas e um dado',
        statement:
          'Em um jogo, lança-se primeiro uma moeda (Cara ou Coroa) e em seguida um dado comum de $6$ faces. Quantos elementos tem o espaço amostral $\\Omega$ e quantos resultados pertencem ao evento $E$ ("sair Cara e número par")?',
        givenData: [
          'Moeda: $2$ resultados possíveis ($\\text{C} = \\text{Cara}$, $\\text{K} = \\text{Coroa}$)',
          'Dado: $6$ resultados possíveis ($1, 2, 3, 4, 5, 6$)',
          'Condição do evento $E$: Cara na moeda E número par ($2, 4$ ou $6$) no dado',
        ],
        formula: {
          label: 'Contagem do espaço amostral',
          latex: 'n(\\Omega) = n_{\\text{moeda}} \\cdot n_{\\text{dado}}',
        },
        steps: [
          'Cada resultado é um par ordenado $(\\text{moeda}, \\text{dado})$.',
          'Pelo PFC, $n(\\Omega) = 2 \\cdot 6 = 12$ resultados possíveis.',
          'Listando o evento $E$: $E = \\{(\\text{C}, 2), (\\text{C}, 4), (\\text{C}, 6)\\}$.',
          'Portanto, $n(E) = 1 \\cdot 3 = 3$ elementos.',
        ],
        finalResult: '$n(\\Omega) = 12$ e $n(E) = 3$',
        reasoning:
          'A árvore de possibilidades mostra claramente que cada face da moeda se combina com todas as $6$ faces do dado.',
        diagram: {
          kind: 'tree-diagram',
          levels: [
            { label: 'Moeda (2)', branches: ['Cara (C)', 'Coroa (K)'] },
            { label: 'Dado (6)', branches: ['1', '2', '3', '4', '5', '6'] },
          ],
          caption: 'Diagrama de árvore gerando 2 × 6 = 12 resultados em Ω.',
        },
      },
      {
        id: 'ea-ex-3',
        title: 'Contagem com Diagrama de Venn e evento complementar',
        statement:
          'Em uma sala com $40$ estudantes, $24$ gostam de Matemática, $18$ gostam de Física e $10$ gostam das duas disciplinas. Quantos estudantes não gostam de nenhuma das duas?',
        givenData: [
          'Total do espaço amostral: $n(\\Omega) = 40$',
          '$n(M) = 24$, $n(F) = 18$ e $n(M \\cap F) = 10$',
        ],
        formula: {
          label: 'União e evento complementar',
          latex: 'n(\\overline{M \\cup F}) = n(\\Omega) - [n(M) + n(F) - n(M \\cap F)]',
        },
        steps: [
          'Calcule quem gosta apenas de Matemática: $24 - 10 = 14$.',
          'Calcule quem gosta apenas de Física: $18 - 10 = 8$.',
          'Some os três blocos da união: $n(M \\cup F) = 14 + 10 + 8 = 32$.',
          'Subtraia do total da sala: $40 - 32 = 8$ estudantes fora dos dois círculos.',
        ],
        finalResult: '$8$ estudantes não gostam de nenhuma das duas',
        reasoning:
          'Subtrair a interseção evita contar duas vezes os $10$ alunos que gostam das duas matérias. O restante até $40$ forma o complementar da união.',
        diagram: {
          kind: 'venn-diagram',
          labelA: 'Matemática',
          labelB: 'Física',
          onlyA: '14',
          both: '10',
          onlyB: '8',
          outside: '8',
        },
      },
    ],
    exercises: [
      {
        id: 'ea-q-1',
        statement:
          'Uma urna contém $10$ fichas numeradas de $1$ a $10$. Considere o evento $E$: "sortear um número múltiplo de $3$". Escreva o conjunto $E$, o conjunto complementar $\\overline{E}$ e informe $n(\\overline{E})$.',
        hint: 'Os múltiplos de $3$ até $10$ são $3, 6$ e $9$. O complementar reúne todos os outros números de $1$ a $10$.',
        answer: '$E = \\{3, 6, 9\\}$, $\\overline{E} = \\{1, 2, 4, 5, 7, 8, 10\\}$ e $n(\\overline{E}) = 7$',
        solutionSteps: [
          'O espaço amostral é $\\Omega = \\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$ com $10$ elementos.',
          'Os múltiplos de $3$ em $\\Omega$ são $E = \\{3, 6, 9\\}$ ($3$ elementos).',
          'Retirando $E$ de $\\Omega$, sobram $10 - 3 = 7$ elementos em $\\overline{E}$.',
        ],
      },
      {
        id: 'ea-q-2',
        statement:
          'Dois dados comuns de $6$ faces são lançados simultaneamente. Quantos elementos possui o espaço amostral $\\Omega$ e quantos resultados pertencem ao evento $S$: "a soma das duas faces é igual a $9$"?',
        hint: 'Liste os pares ordenados $(d_1, d_2)$ onde $d_1 + d_2 = 9$, lembrando que $(3,6)$ é diferente de $(6,3)$.',
        answer: '$n(\\Omega) = 36$ e $n(S) = 4$',
        solutionSteps: [
          'Cada dado tem $6$ faces, então $n(\\Omega) = 6 \\cdot 6 = 36$.',
          'Os pares com soma $9$ são $(3,6)$, $(4,5)$, $(5,4)$ e $(6,3)$.',
          'Logo, $n(S) = 4$.',
        ],
      },
      {
        id: 'ea-q-3',
        statement:
          'Em uma pesquisa com $50$ jovens, $30$ acompanham futebol, $22$ acompanham basquete e $8$ acompanham os dois esportes. Quantos jovens acompanham pelo menos um desses dois esportes?',
        hint: 'A expressão "pelo menos um" corresponde à união $F \\cup B$.',
        answer: '$44$ jovens',
        solutionSteps: [
          'Aplicamos $n(F \\cup B) = n(F) + n(B) - n(F \\cap B)$.',
          '$n(F \\cup B) = 30 + 22 - 8 = 44$ jovens.',
        ],
      },
    ],
  },
  {
    slug: 'probabilidades',
    moduleId: 'probabilidade',
    title: 'Probabilidades',
    summary:
      'Calcule probabilidades simples, do evento complementar, da união de eventos, de eventos independentes e probabilidade condicional com segurança.',
    mainDiagram: {
      kind: 'probability-objects',
      mode: 'urn',
      items: [
        { label: 'V', color: '#DC2626', highlighted: true },
        { label: 'V', color: '#DC2626', highlighted: true },
        { label: 'V', color: '#DC2626', highlighted: true },
        { label: 'A', color: '#1D4ED8' },
        { label: 'A', color: '#1D4ED8' },
        { label: 'A', color: '#1D4ED8' },
        { label: 'A', color: '#1D4ED8' },
        { label: 'G', color: '#047857' },
        { label: 'G', color: '#047857' },
        { label: 'G', color: '#047857' },
      ],
      caption:
        'Urna com 10 bolas (3 vermelhas, 4 azuis, 3 verdes): a probabilidade de sortear bola vermelha é 3/10 = 0,3 = 30%.',
    },
    sections: [
      {
        heading: 'Definição clássica e formas de representar a probabilidade',
        paragraphs: [
          'Quando todos os resultados do espaço amostral $\\Omega$ têm a mesma chance de acontecer (espaço equiprovável), a probabilidade de um evento $E$ ocorrer é a razão entre o número de casos favoráveis e o número total de casos possíveis.',
          'Toda probabilidade está sempre entre $0$ (evento impossível) e $1$ (evento certo). Podemos escrevê-la como fração irredutível (ex: $\\frac{3}{4}$), número decimal ($0,75$) ou porcentagem ($75\\%$).',
        ],
        formulas: [
          {
            label: 'Probabilidade clássica (Regra de Laplace)',
            latex: 'P(E) = \\frac{n(E)}{n(\\Omega)}, \\quad 0 \\le P(E) \\le 1',
            variables: [
              { symbol: '$P(E)$', meaning: 'probabilidade de ocorrência do evento $E$' },
              { symbol: '$n(E)$', meaning: 'número de resultados favoráveis ao evento $E$' },
              { symbol: '$n(\\Omega)$', meaning: 'número total de resultados possíveis no espaço amostral' },
            ],
          },
          {
            label: 'Probabilidade do evento complementar',
            latex: 'P(\\overline{E}) = 1 - P(E)',
            variables: [
              { symbol: '$P(\\overline{E})$', meaning: 'probabilidade de o evento $E$ NÃO ocorrer' },
              { symbol: '$P(E)$', meaning: 'probabilidade de o evento $E$ ocorrer' },
            ],
          },
        ],
        tip: 'Quando aparecer a expressão "pelo menos um" (por exemplo, "pelo menos uma cara em 4 lançamentos"), quase sempre é muito mais rápido calcular 1 menos a probabilidade de não sair nenhum!',
      },
      {
        heading: 'União, eventos independentes e probabilidade condicional',
        paragraphs: [
          'Para calcular a probabilidade de ocorrer $A$ OU $B$, somamos as probabilidades individuais e subtraímos a probabilidade da interseção (para não contar os casos comuns duas vezes). Se $A$ e $B$ forem mutuamente exclusivos, $P(A \\cap B) = 0$.',
          'Já quando precisamos da ocorrência simultânea de $A$ E $B$ em etapas sucessivas, multiplicamos as probabilidades. Se os eventos forem independentes (como sorteios com reposição ou lançamentos de moedas e dados diferentes), o primeiro resultado não altera a chance do segundo. Quando o primeiro resultado altera o segundo (como retiradas sem reposição ou perguntas com a palavra "sabendo que"), usamos a probabilidade condicional.',
        ],
        diagram: {
          kind: 'tree-diagram',
          levels: [
            { label: '1ª bola (10 total)', branches: ['Vermelha (3/10)', 'Azul (7/10)'] },
            { label: '2ª bola sem reposição (9 total)', branches: ['Vermelha (2/9)', 'Azul (7/9)'] },
          ],
          caption:
            'Retirada sem reposição: se a 1ª bola foi vermelha, restam apenas 2 vermelhas entre 9 bolas na 2ª retirada.',
        },
        formulas: [
          {
            label: 'Probabilidade da união ("A ou B")',
            latex: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)',
            variables: [
              { symbol: '$P(A \\cup B)$', meaning: 'probabilidade de ocorrer $A$, $B$ ou ambos' },
              { symbol: '$P(A \\cap B)$', meaning: 'probabilidade de ocorrerem $A$ e $B$ juntos' },
            ],
          },
          {
            label: 'Probabilidade condicional ("A dado B")',
            latex: 'P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{n(A \\cap B)}{n(B)}',
            variables: [
              { symbol: '$P(A \\mid B)$', meaning: 'probabilidade de $A$ ocorrer, sabendo que $B$ já ocorreu' },
              { symbol: '$n(B)$', meaning: 'novo espaço amostral reduzido à condição $B$ ($n(B) > 0$)' },
            ],
          },
        ],
        bullets: [
          'Eventos independentes: $P(A \\cap B) = P(A) \\cdot P(B)$.',
          'Regra do produto geral (sem reposição): $P(A \\cap B) = P(B) \\cdot P(A \\mid B)$.',
          'Na probabilidade condicional, o denominador deixa de ser o total geral $n(\\Omega)$ e passa a ser apenas a quantidade de casos que obedecem à informação dada ($n(B)$).',
        ],
      },
    ],
    examples: [
      {
        id: 'prob-ex-1',
        title: 'Sorteio simples em urna e conversão para porcentagem',
        statement:
          'Uma urna contém $5$ bolas vermelhas, $3$ bolas azuis e $4$ bolas verdes, todas idênticas ao tato. Sorteando-se $1$ bola ao acaso, qual a probabilidade de ela ser azul?',
        givenData: [
          'Bolas vermelhas: $5$; azuis: $3$; verdes: $4$',
          'Total de bolas na urna: $n(\\Omega) = 5 + 3 + 4 = 12$',
          'Casos favoráveis (bola azul): $n(E) = 3$',
        ],
        formula: {
          label: 'Regra de Laplace',
          latex: 'P(E) = \\frac{n(E)}{n(\\Omega)}',
        },
        steps: [
          'Calcule o total de elementos do espaço amostral: $5 + 3 + 4 = 12$.',
          'Monte a fração com os favoráveis no numerador: $P(\\text{azul}) = \\frac{3}{12}$.',
          'Simplifique dividindo numerador e denominador por $3$: $\\frac{1}{4}$.',
          'Se desejar em porcentagem: $\\frac{1}{4} = 0,25 = 25\\%$.',
        ],
        finalResult: '$\\frac{1}{4}$ (ou $25\\%$)',
        reasoning:
          'Como todas as bolas têm a mesma chance de serem retiradas, dividimos a quantidade de bolas azuis pelo total de bolas da urna.',
        diagram: {
          kind: 'probability-objects',
          mode: 'urn',
          items: [
            { label: 'A', color: '#1D4ED8', highlighted: true },
            { label: 'A', color: '#1D4ED8', highlighted: true },
            { label: 'A', color: '#1D4ED8', highlighted: true },
            { label: 'V', color: '#DC2626' },
            { label: 'V', color: '#DC2626' },
            { label: 'V', color: '#DC2626' },
            { label: 'V', color: '#DC2626' },
            { label: 'V', color: '#DC2626' },
            { label: 'G', color: '#047857' },
            { label: 'G', color: '#047857' },
            { label: 'G', color: '#047857' },
            { label: 'G', color: '#047857' },
          ],
        },
      },
      {
        id: 'prob-ex-2',
        title: 'Probabilidade da união usando Diagrama de Venn',
        statement:
          'Em uma escola com $100$ alunos do 3º ano, $55$ estudam inglês, $35$ estudam espanhol e $15$ estudam ambos os idiomas. Escolhendo um aluno ao acaso, qual é a probabilidade de ele estudar inglês ou espanhol?',
        givenData: [
          '$n(\\Omega) = 100$',
          '$P(I) = \\frac{55}{100}$, $P(E) = \\frac{35}{100}$ e $P(I \\cap E) = \\frac{15}{100}$',
        ],
        formula: {
          label: 'Probabilidade da união',
          latex: 'P(I \\cup E) = P(I) + P(E) - P(I \\cap E)',
        },
        steps: [
          'Aplique a fórmula da união: $P(I \\cup E) = \\frac{55}{100} + \\frac{35}{100} - \\frac{15}{100}$.',
          'Some e subtraia os numeradores: $55 + 35 - 15 = 75$.',
          'Logo, $P(I \\cup E) = \\frac{75}{100} = \\frac{3}{4} = 75\\%$.',
        ],
        finalResult: '$\\frac{3}{4}$ (ou $75\\%$)',
        reasoning:
          'Se somássemos $55 + 35 = 90$, os $15$ estudantes que fazem os dois idiomas seriam contados duas vezes; subtrair $15$ corrige a contagem.',
        diagram: {
          kind: 'venn-diagram',
          labelA: 'Inglês',
          labelB: 'Espanhol',
          onlyA: '40',
          both: '15',
          onlyB: '20',
          outside: '25',
        },
      },
      {
        id: 'prob-ex-3',
        title: 'Retirada sucessiva sem reposição',
        statement:
          'Em uma caixa há $6$ bombons de chocolate ao leite e $4$ bombons de chocolate amargo. Uma pessoa pega $2$ bombons seguidos, sem reposição. Qual a probabilidade de ambos serem ao leite?',
        givenData: [
          'Total inicial: $6 + 4 = 10$ bombons',
          '1ª retirada: $6$ ao leite em $10$',
          '2ª retirada (sem reposição): $5$ ao leite em $9$',
        ],
        formula: {
          label: 'Regra do produto (eventos dependentes)',
          latex: 'P(L_1 \\cap L_2) = P(L_1) \\cdot P(L_2 \\mid L_1)',
        },
        steps: [
          'Na 1ª retirada, a chance de pegar ao leite é $\\frac{6}{10} = \\frac{3}{5}$.',
          'Como o bombom não volta para a caixa, restam $9$ bombons, dos quais $5$ são ao leite.',
          'Logo, a chance na 2ª retirada, dado que a 1ª deu ao leite, é $\\frac{5}{9}$.',
          'Multiplique as probabilidades: $\\frac{3}{5} \\cdot \\frac{5}{9} = \\frac{15}{45} = \\frac{1}{3}$.',
        ],
        finalResult: '$\\frac{1}{3}$',
        reasoning:
          'Como não há reposição, tanto o número de casos favoráveis quanto o total da caixa diminuem em $1$ unidade na segunda retirada.',
      },
    ],
    exercises: [
      {
        id: 'prob-q-1',
        statement:
          'Lança-se uma moeda honesta $3$ vezes seguidas. Qual é a probabilidade de sair pelo menos uma Cara?',
        hint: 'Calcule primeiro a probabilidade do evento complementar: não sair nenhuma Cara (todas Coroas).',
        answer: '$\\frac{7}{8}$ (ou $87,5\\%$)',
        solutionSteps: [
          'O total de resultados possíveis ao lançar $3$ moedas é $2^3 = 8$.',
          'O único caso em que NÃO sai nenhuma Cara é $(\\text{Coroa}, \\text{Coroa}, \\text{Coroa})$, com probabilidade $\\frac{1}{8}$.',
          'Pelo complementar: $P(\\text{pelo menos 1 Cara}) = 1 - \\frac{1}{8} = \\frac{7}{8}$.',
        ],
      },
      {
        id: 'prob-q-2',
        statement:
          'Dois dados comuns de $6$ faces são lançados juntos. Qual é a probabilidade de a soma das faces voltadas para cima ser igual a $7$?',
        hint: 'Liste os pares $(d_1, d_2)$ com soma $7$ e divida pelo total de $36$ resultados.',
        answer: '$\\frac{1}{6}$',
        solutionSteps: [
          'Espaço amostral: $n(\\Omega) = 6 \\cdot 6 = 36$.',
          'Pares com soma $7$: $(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$, totalizando $6$ casos.',
          'Probabilidade: $P = \\frac{6}{36} = \\frac{1}{6}$.',
        ],
      },
      {
        id: 'prob-q-3',
        statement:
          'Em uma turma de $30$ alunos, $18$ são meninas (das quais $12$ usam óculos) e $12$ são meninos (dos quais $4$ usam óculos). Escolhendo-se ao acaso um estudante e sabendo que ele usa óculos, qual é a probabilidade de ser uma menina?',
        hint: 'Reduza o espaço amostral apenas para os alunos que usam óculos ($12 + 4$).',
        answer: '$\\frac{3}{4}$ (ou $75\\%$)',
        solutionSteps: [
          'Total de alunos que usam óculos (condição dada): $12 + 4 = 16$.',
          'Dentre os que usam óculos, $12$ são meninas.',
          'Probabilidade condicional: $P(\\text{menina} \\mid \\text{óculos}) = \\frac{12}{16} = \\frac{3}{4}$.',
        ],
      },
    ],
  },
];
