import type { TopicContent } from '@/types/math';

export const combinatoriaTopics: TopicContent[] = [
  {
    slug: 'principio-fundamental-da-contagem',
    moduleId: 'combinatoria',
    title: 'Princípio fundamental da contagem',
    summary:
      'Aprenda a contar possibilidades em decisões sucessivas usando o princípio multiplicativo, o método das casinhas e o diagrama de árvore.',
    mainDiagram: {
      kind: 'tree-diagram',
      levels: [
        { label: 'Camisa (2)', branches: ['Branca', 'Azul'] },
        { label: 'Calça (3)', branches: ['Jeans', 'Preta', 'Bege'] },
      ],
      caption:
        'Para cada camisa escolhida, há 3 opções de calça, gerando 2 × 3 = 6 combinações possíveis.',
    },
    sections: [
      {
        heading: 'A ideia central: multiplicar escolhas em etapas',
        paragraphs: [
          'O Princípio Fundamental da Contagem (PFC), também chamado de princípio multiplicativo, é a base de toda a Análise Combinatória. Ele permite descobrir quantas maneiras diferentes existem para realizar um processo composto por duas ou mais decisões sucessivas e independentes.',
          'Imagine que você vai montar um lanche escolhendo 1 tipo de pão entre 3 disponíveis e 1 recheio entre 4 disponíveis. Para o primeiro pão, existem 4 recheios possíveis; para o segundo pão, mais 4; para o terceiro pão, mais 4. No total, são 3 × 4 = 12 lanches diferentes.',
        ],
        bullets: [
          'Se uma tarefa ocorre em $k$ etapas sucessivas, e cada etapa possui $n_1, n_2, \\dots, n_k$ possibilidades, o total de maneiras é o produto $n_1 \\cdot n_2 \\cdots n_k$.',
          'Use a palavra-chave "E" como guia: quando você precisa escolher a etapa 1 E a etapa 2, você multiplica as possibilidades.',
          'Quando você escolhe apenas uma opção OU outra (situações que se excluem), você soma as possibilidades (princípio aditivo).',
        ],
        formulas: [
          {
            label: 'Princípio Fundamental da Contagem (PFC)',
            latex: 'T = n_1 \\cdot n_2 \\cdot n_3 \\cdots n_k',
            variables: [
              { symbol: '$T$', meaning: 'total de possibilidades distintas do processo completo' },
              { symbol: '$n_1$', meaning: 'quantidade de escolhas possíveis na 1ª etapa' },
              { symbol: '$n_2$', meaning: 'quantidade de escolhas possíveis na 2ª etapa' },
              { symbol: '$n_k$', meaning: 'quantidade de escolhas possíveis na $k$-ésima etapa' },
            ],
          },
        ],
        tip: 'Na dúvida entre somar e multiplicar, teste com a frase em voz alta: se você precisa cumprir uma etapa E a outra ao mesmo tempo, multiplique; se basta escolher uma OU outra, some.',
      },
      {
        heading: 'O método das casinhas e como lidar com restrições',
        paragraphs: [
          'Em provas de recuperação, quase todos os problemas de contagem ficam mais fáceis quando desenhamos um traço (uma "casinha") para cada decisão que precisa ser tomada e escrevemos dentro de cada casinha quantas opções existem para aquela posição.',
          'Sempre que houver alguma restrição (como "não pode começar com zero", "o número deve ser par" ou "algarismos distintos"), comece preenchendo a casinha mais restrita. Assim você evita perder o controle das opções disponíveis para as demais posições.',
        ],
        diagram: {
          kind: 'slots-diagram',
          slots: [
            { label: 'Centena (≠ 0)', count: '4' },
            { label: 'Dezena', count: '4' },
            { label: 'Unidade (par)', count: '3' },
          ],
          operator: '×',
          result: '48',
          caption:
            'Exemplo de contagem com restrições: começamos pela unidade (par), depois centena (sem o zero) e por último a dezena.',
        },
        bullets: [
          'Algarismos distintos: cada dígito usado em uma casa não pode ser repetido nas casas seguintes, diminuindo a contagem em 1 a cada passo.',
          'Sem a palavra "distintos": os algarismos podem se repetir livremente, mantendo a mesma quantidade de opções (salvo restrições específicas como não começar por zero).',
          'Números pares ou ímpares: a restrição está sempre no último algarismo (casa das unidades).',
        ],
      },
    ],
    examples: [
      {
        id: 'pfc-ex-1',
        title: 'Montagem de senha numérica com restrição',
        statement:
          'Um cofre usa uma senha de 3 algarismos distintos escolhidos entre os dígitos $1, 2, 3, 4, 5$ e $6$. Quantas senhas diferentes podem ser formadas?',
        givenData: [
          'Conjunto disponível: $\\{1, 2, 3, 4, 5, 6\\}$ ($6$ dígitos)',
          'Quantidade de posições na senha: $3$',
          'Condição: algarismos distintos (sem repetição)',
        ],
        formula: {
          label: 'Princípio Multiplicativo',
          latex: 'T = n_1 \\cdot n_2 \\cdot n_3',
        },
        steps: [
          'Desenhe $3$ casinhas representando os $3$ dígitos da senha.',
          'Para a 1ª posição, qualquer um dos $6$ dígitos pode ser escolhido.',
          'Como os dígitos devem ser distintos, restam $5$ opções para a 2ª posição.',
          'Para a 3ª posição, já usamos $2$ dígitos, então restam $4$ opções.',
          'Multiplique as possibilidades: $6 \\cdot 5 \\cdot 4 = 120$.',
        ],
        finalResult: '$120$ senhas diferentes',
        reasoning:
          'Como a escolha da senha exige definir o 1º dígito E o 2º dígito E o 3º dígito, multiplicamos as quantidades disponíveis em cada etapa, reduzindo em $1$ a cada posição pela proibição de repetição.',
        diagram: {
          kind: 'slots-diagram',
          slots: [
            { label: '1º dígito', count: '6' },
            { label: '2º dígito', count: '5' },
            { label: '3º dígito', count: '4' },
          ],
          operator: '×',
          result: '120',
        },
      },
      {
        id: 'pfc-ex-2',
        title: 'Números pares de 3 algarismos distintos',
        statement:
          'Com os algarismos $1, 2, 3, 4, 5$, quantos números pares de 3 algarismos distintos podemos formar?',
        givenData: [
          'Algarismos disponíveis: $\\{1, 2, 3, 4, 5\\}$ ($5$ dígitos no total)',
          'Algarismos pares disponíveis: $2$ e $4$ ($2$ opções)',
          'Condição: número par e algarismos distintos',
        ],
        formula: {
          label: 'Contagem pela restrição',
          latex: 'T = n_{\\text{centena}} \\cdot n_{\\text{dezena}} \\cdot n_{\\text{unidade}}',
        },
        steps: [
          'Comece pela casa mais restrita: a unidade deve ser par, portanto temos $2$ opções ($2$ ou $4$).',
          'Depois de fixar $1$ algarismo na unidade, sobram $5 - 1 = 4$ algarismos para a centena.',
          'Já usados $2$ algarismos (unidade e centena), sobram $5 - 2 = 3$ opções para a dezena.',
          'Multiplique os valores: $4 \\cdot 3 \\cdot 2 = 24$.',
        ],
        finalResult: '$24$ números pares',
        reasoning:
          'Se começássemos pela centena sem olhar a unidade, não saberíamos quantos dígitos pares ainda restam para o final. Começar pela restrição garante uma contagem exata.',
        diagram: {
          kind: 'slots-diagram',
          slots: [
            { label: 'Centena', count: '4' },
            { label: 'Dezena', count: '3' },
            { label: 'Unidade (par)', count: '2' },
          ],
          operator: '×',
          result: '24',
        },
      },
      {
        id: 'pfc-ex-3',
        title: 'Trajeto de ida e volta entre cidades',
        statement:
          'Para ir da cidade A até a cidade B existem $4$ rodovias, e de B até C existem $3$ rodovias. De quantos modos uma pessoa pode fazer o trajeto de ida e volta (A até C passando por B, e depois retornando de C até A passando por B) sem repetir nenhuma rodovia na volta?',
        givenData: [
          'Ida A para B: $4$ opções; B para C: $3$ opções',
          'Volta C para B: $3 - 1 = 2$ opções (sem repetir a usada na ida)',
          'Volta B para A: $4 - 1 = 3$ opções (sem repetir a usada na ida)',
        ],
        formula: {
          label: 'PFC em 4 etapas',
          latex: 'T = n_{AB} \\cdot n_{BC} \\cdot n_{CB} \\cdot n_{BA}',
        },
        steps: [
          'Na ida, escolhemos $1$ entre $4$ estradas de A até B e $1$ entre $3$ estradas de B até C.',
          'Na volta de C até B, não podemos repetir a estrada usada de B até C, restando $2$ opções.',
          'Na volta de B até A, não podemos repetir a estrada usada de A até B, restando $3$ opções.',
          'Multiplicando todas as etapas: $4 \\cdot 3 \\cdot 2 \\cdot 3 = 72$.',
        ],
        finalResult: '$72$ trajetos possíveis',
        reasoning:
          'Cada trecho do percurso completo é uma decisão sucessiva. A proibição de repetir estradas reduz em $1$ as opções da volta em relação à ida.',
      },
    ],
    exercises: [
      {
        id: 'pfc-q-1',
        statement:
          'Uma pizzaria oferece $4$ tipos de massa, $6$ sabores de cobertura e $3$ tipos de borda. Quantas pizzas diferentes (com 1 massa, 1 cobertura e 1 borda) podem ser montadas?',
        hint: 'Multiplique as opções de massa, cobertura e borda usando o PFC.',
        answer: '$72$ pizzas diferentes',
        solutionSteps: [
          'Temos $3$ escolhas independentes: massa ($4$), cobertura ($6$) e borda ($3$).',
          'Pelo PFC, multiplicamos: $4 \\cdot 6 \\cdot 3 = 72$.',
        ],
      },
      {
        id: 'pfc-q-2',
        statement:
          'Quantos números ímpares de $3$ algarismos distintos podemos formar usando os dígitos $1, 2, 3, 4, 5, 6, 7$?',
        hint: 'Comece pela casa das unidades escolhendo entre os algarismos ímpares ($1, 3, 5, 7$).',
        answer: '$120$ números ímpares',
        solutionSteps: [
          'Os dígitos ímpares disponíveis são $1, 3, 5$ e $7$ ($4$ opções para a unidade).',
          'Usado $1$ dígito na unidade, restam $7 - 1 = 6$ opções para a centena.',
          'Restam $7 - 2 = 5$ opções para a dezena.',
          'Total: $6 \\cdot 5 \\cdot 4 = 120$.',
        ],
      },
      {
        id: 'pfc-q-3',
        statement:
          'Uma placa de identificação possui $2$ letras distintas (dentre $5$ letras selecionadas) seguidas de $2$ algarismos (que podem se repetir, escolhidos de $0$ a $9$). Quantas placas diferentes existem?',
        hint: 'Nas letras não há repetição ($5$ e $4$), mas nos algarismos pode repetir ($10$ e $10$).',
        answer: '$2.000$ placas diferentes',
        solutionSteps: [
          'Para as $2$ letras distintas: $5$ opções na 1ª e $4$ opções na 2ª.',
          'Para os $2$ algarismos com repetição permitida (de $0$ a $9$ são $10$ dígitos): $10$ opções no 1º e $10$ opções no 2º.',
          'Multiplicando tudo: $5 \\cdot 4 \\cdot 10 \\cdot 10 = 2.000$.',
        ],
      },
    ],
  },
  {
    slug: 'permutacao',
    moduleId: 'combinatoria',
    title: 'Permutação',
    summary:
      'Entenda como contar todas as ordenações possíveis de um conjunto completo de elementos, com ou sem repetições, e como resolver anagramas.',
    mainDiagram: {
      kind: 'slots-diagram',
      slots: [
        { label: '1º lugar', count: '4' },
        { label: '2º lugar', count: '3' },
        { label: '3º lugar', count: '2' },
        { label: '4º lugar', count: '1' },
      ],
      operator: '×',
      result: '24',
      caption: 'Permutação simples de 4 elementos distintos: P₄ = 4! = 4 × 3 × 2 × 1 = 24.',
    },
    sections: [
      {
        heading: 'Permutação simples: trocando todos os elementos de lugar',
        paragraphs: [
          'Permutar significa trocar de posição. Na permutação simples, usamos TODOS os $n$ elementos distintos disponíveis e nos perguntamos de quantas maneiras diferentes podemos colocá-los em fila ou em ordem.',
          'Pelo Princípio Fundamental da Contagem, para o primeiro lugar existem $n$ opções; para o segundo, $n - 1$; e assim por diante até restar $1$ opção para o último lugar. Esse produto decrescente até $1$ recebe o nome de fatorial de $n$ (indicado por $n!$).',
        ],
        formulas: [
          {
            label: 'Permutação simples',
            latex: 'P_n = n! = n \\cdot (n - 1) \\cdot (n - 2) \\cdots 2 \\cdot 1',
            variables: [
              { symbol: '$P_n$', meaning: 'número total de ordenações de $n$ elementos distintos' },
              { symbol: '$n$', meaning: 'quantidade total de elementos disponíveis (todos serão usados)' },
              { symbol: '$n!$', meaning: 'fatorial de $n$ (por definição, $0! = 1$ e $1! = 1$)' },
            ],
          },
        ],
        bullets: [
          'Valores úteis para memorizar para a prova: $3! = 6$, $4! = 24$, $5! = 120$, $6! = 720$.',
          'Sempre que o problema usar todos os elementos disponíveis apenas mudando a ordem (filas, estantes, anagramas de palavras sem letras repetidas), temos uma permutação simples.',
        ],
      },
      {
        heading: 'Permutação com elementos repetidos (anagramas)',
        paragraphs: [
          'Um anagrama é qualquer rearranjo das letras de uma palavra, formando ou não uma palavra real. Se todas as letras forem diferentes, como em PROVA ($5$ letras distintas), o total de anagramas é $5! = 120$.',
          'Porém, se houver letras repetidas, como em BANANA ($3$ letras A e $2$ letras N), trocar dois "A" de lugar não cria um anagrama novo. Por isso, dividimos o fatorial do total de letras pelo fatorial da quantidade de cada elemento repetido.',
        ],
        formulas: [
          {
            label: 'Permutação com repetição',
            latex: 'P_n^{\\alpha, \\beta, \\dots} = \\frac{n!}{\\alpha! \\cdot \\beta! \\cdots}',
            variables: [
              { symbol: '$n$', meaning: 'quantidade total de elementos (letras)' },
              { symbol: '$\\alpha, \\beta$', meaning: 'quantidades de vezes que cada elemento repetido aparece' },
            ],
          },
        ],
        diagram: {
          kind: 'slots-diagram',
          slots: [
            { label: 'Total (6!)', count: '720' },
            { label: 'Repetições (3! · 2!)', count: '÷ 12' },
          ],
          result: '60',
          caption: 'Anagramas da palavra BANANA: 6 letras ao todo, com 3 A e 2 N repetidos.',
        },
        tip: 'Nunca esqueça o fatorial no denominador! Em BANANA, dividimos por 3! · 2! = 6 · 2 = 12, e não por 3 · 2 = 6.',
      },
      {
        heading: 'Truque do bloco para elementos que devem ficar juntos',
        paragraphs: [
          'Quando o enunciado pede que certos elementos fiquem sempre juntos (por exemplo, "as vogais juntas" ou "dois amigos lado a lado na fila"), amarramos esse grupo em um único bloco.',
          'Primeiro calculamos a permutação dos blocos e elementos soltos entre si; depois, multiplicamos pelas permutações internas dos elementos que estão dentro do bloco.',
        ],
      },
    ],
    examples: [
      {
        id: 'perm-ex-1',
        title: 'Organização de livros em uma prateleira',
        statement:
          'De quantas maneiras diferentes $5$ livros distintos (Matemática, Física, Química, História e Biologia) podem ser enfileirados em uma prateleira?',
        givenData: [
          'Total de livros distintos: $n = 5$',
          'Todos os $5$ livros serão colocados na prateleira',
        ],
        formula: {
          label: 'Permutação simples',
          latex: 'P_n = n!',
        },
        steps: [
          'Identifique que todos os $5$ elementos distintos serão usados e apenas a ordem muda.',
          'Aplique $P_5 = 5!$.',
          'Calcule o produto: $5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120$.',
        ],
        finalResult: '$120$ maneiras diferentes',
        reasoning:
          'Para a 1ª posição há $5$ livros possíveis, depois $4$, $3$, $2$ e $1$, caracterizando uma permutação simples.',
      },
      {
        id: 'perm-ex-2',
        title: 'Anagramas da palavra GARRAFA',
        statement: 'Quantos anagramas distintos podem ser formados com todas as letras da palavra GARRAFA?',
        givenData: [
          'Total de letras da palavra GARRAFA: $n = 7$',
          'Letra A aparece $3$ vezes ($\\alpha = 3$)',
          'Letra R aparece $2$ vezes ($\\beta = 2$)',
          'Letras G e F aparecem $1$ vez cada',
        ],
        formula: {
          label: 'Permutação com repetição',
          latex: 'P_7^{3,2} = \\frac{7!}{3! \\cdot 2!}',
        },
        steps: [
          'Conte todas as letras: G, A, R, R, A, F, A somam $7$ letras.',
          'Liste as repetições: $3$ letras A e $2$ letras R.',
          'Substitua na fórmula: $\\frac{7!}{3! \\cdot 2!}$.',
          'Expanda o $7!$ até $3!$: $\\frac{7 \\cdot 6 \\cdot 5 \\cdot 4 \\cdot 3!}{3! \\cdot 2} = \\frac{7 \\cdot 6 \\cdot 5 \\cdot 4}{2} = 7 \\cdot 6 \\cdot 5 \\cdot 2 = 420$.',
        ],
        finalResult: '$420$ anagramas',
        reasoning:
          'Simplificar o maior fatorial do denominador com o numerador evita contas gigantes e reduz a chance de erro na prova.',
      },
      {
        id: 'perm-ex-3',
        title: 'Anagramas com vogais sempre juntas',
        statement:
          'Quantos anagramas da palavra BRASIL possuem todas as vogais sempre juntas (em qualquer ordem entre elas)?',
        givenData: [
          'Palavra BRASIL: $6$ letras distintas (B, R, A, S, I, L)',
          'Vogais: A e I ($2$ letras, formando $1$ bloco)',
          'Consoantes: B, R, S, L ($4$ letras soltas)',
        ],
        formula: {
          label: 'Permutação do bloco e permutação interna',
          latex: 'T = (4 + 1)! \\cdot 2!',
        },
        steps: [
          'Junte as vogais (A, I) em um único bloco: [AI].',
          'Agora temos $5$ peças para ordenar: B, R, S, L e o bloco [AI].',
          'As $5$ peças permutam de $5! = 120$ maneiras.',
          'Dentro do bloco, as $2$ vogais podem trocar de lugar entre si (AI ou IA) de $2! = 2$ maneiras.',
          'Multiplique: $120 \\cdot 2 = 240$.',
        ],
        finalResult: '$240$ anagramas',
        reasoning:
          'Tratar o grupo unido como um bloco garante que as vogais nunca se separem, e multiplicar por $2!$ considera todas as ordens internas desse bloco.',
        diagram: {
          kind: 'slots-diagram',
          slots: [
            { label: '5 peças (4 cons. + bloco)', count: '5!' },
            { label: 'Ordem interna (A, I)', count: '2!' },
          ],
          operator: '×',
          result: '240',
        },
      },
    ],
    exercises: [
      {
        id: 'perm-q-1',
        statement: 'Quantos anagramas possui a palavra CADERNO?',
        hint: 'Verifique primeiro se existe alguma letra repetida na palavra CADERNO.',
        answer: '$5.040$ anagramas',
        solutionSteps: [
          'A palavra CADERNO tem $7$ letras todas distintas (C, A, D, E, R, N, O).',
          'Logo, é uma permutação simples: $P_7 = 7! = 7 \\cdot 6 \\cdot 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 5.040$.',
        ],
      },
      {
        id: 'perm-q-2',
        statement: 'Quantos anagramas podemos formar com a palavra ARARA?',
        hint: 'Conte o total de letras ($5$) e divida pelos fatoriais das letras repetidas (A e R).',
        answer: '$10$ anagramas',
        solutionSteps: [
          'A palavra ARARA tem $5$ letras, sendo $3$ letras A e $2$ letras R.',
          'Calculamos $P_5^{3,2} = \\frac{5!}{3! \\cdot 2!} = \\frac{5 \\cdot 4 \\cdot 3!}{3! \\cdot 2} = \\frac{20}{2} = 10$.',
        ],
      },
      {
        id: 'perm-q-3',
        statement:
          'Quatro amigos (Ana, Bruno, Carla e Diego) vão tirar uma foto lado a lado. De quantas maneiras eles podem se posicionar se Ana e Bruno fizerem questão de ficar sempre juntos?',
        hint: 'Forme um bloco [Ana, Bruno] e some com os outros $2$ amigos, lembrando de permutar o bloco por dentro.',
        answer: '$12$ maneiras',
        solutionSteps: [
          'Com [Ana, Bruno] juntos como $1$ bloco, mais Carla e Diego, temos $3$ elementos para ordenar.',
          'Esses $3$ elementos permutam de $3! = 6$ formas.',
          'Dentro do bloco, Ana e Bruno podem trocar de lado de $2! = 2$ formas.',
          'Total: $6 \\cdot 2 = 12$ maneiras.',
        ],
      },
    ],
  },
  {
    slug: 'arranjo',
    moduleId: 'combinatoria',
    title: 'Arranjo',
    summary:
      'Saiba identificar quando a ordem da escolha altera o resultado e calcule agrupamentos ordenados com segurança.',
    mainDiagram: {
      kind: 'slots-diagram',
      slots: [
        { label: '1º lugar (Ouro)', count: '8' },
        { label: '2º lugar (Prata)', count: '7' },
        { label: '3º lugar (Bronze)', count: '6' },
      ],
      operator: '×',
      result: '336',
      caption: 'Arranjo de 8 atletas tomados 3 a 3 para um pódio: A₈,₃ = 8 × 7 × 6 = 336.',
    },
    sections: [
      {
        heading: 'Quando usar Arranjo simples?',
        paragraphs: [
          'No Arranjo simples, temos $n$ elementos distintos e queremos escolher apenas $p$ deles ($p < n$) para formar um agrupamento onde a ORDEM faz diferença.',
          'Pense em um pódio com 1º, 2º e 3º lugares, ou na eleição de uma chapa com Presidente e Vice-presidente. Escolher "Ana como presidente e Bruno como vice" é completamente diferente de escolher "Bruno como presidente e Ana como vice". Se trocar a ordem muda o resultado, é Arranjo!',
        ],
        formulas: [
          {
            label: 'Arranjo simples',
            latex: 'A_{n,p} = \\frac{n!}{(n - p)!}',
            variables: [
              { symbol: '$A_{n,p}$', meaning: 'quantidade de arranjos simples de $n$ elementos tomados $p$ a $p$' },
              { symbol: '$n$', meaning: 'total de elementos distintos disponíveis para escolha' },
              { symbol: '$p$', meaning: 'quantidade de posições ou vagas que serão preenchidas ($p \\le n$)' },
            ],
          },
        ],
        bullets: [
          'Na prática, a fórmula $A_{n,p}$ equivale a desenhar $p$ casinhas e multiplicar a partir de $n$, diminuindo $1$ em cada passo.',
          'Quando $p = n$, o arranjo vira uma permutação simples: $A_{n,n} = \\frac{n!}{0!} = n!$.',
        ],
        tip: 'Teste sempre a "troca de nomes": pegue uma resposta possível e inverta a ordem dos escolhidos. Se a situação mudou (mudou o cargo, a senha ou o vencedor), então a ordem importa e você usa Arranjo.',
      },
      {
        heading: 'Fórmula vs. método das casinhas',
        paragraphs: [
          'Você pode resolver todo arranjo simples sem precisar decorar a fórmula fatorial, usando apenas $p$ casinhas. Por exemplo, para $A_{10,3}$, abrimos $3$ casinhas: $10 \\cdot 9 \\cdot 8 = 720$.',
          'Saber a fórmula $\\frac{n!}{(n-p)!}$ continua importante porque questões teóricas ou de múltipla escolha às vezes deixam a resposta indicada em forma de fatoriais.',
        ],
        diagram: {
          kind: 'slots-diagram',
          slots: [
            { label: 'Presidente', count: '10' },
            { label: 'Vice', count: '9' },
            { label: 'Tesoureiro', count: '8' },
          ],
          operator: '×',
          result: '720',
          caption: 'A₁₀,₃ resolvido pelo método das 3 casinhas: 10 × 9 × 8 = 720.',
        },
      },
    ],
    examples: [
      {
        id: 'arr-ex-1',
        title: 'Pódio de corrida escolar',
        statement:
          'Em uma corrida dos jogos escolares participam $8$ atletas. De quantas maneiras diferentes pode ser formado o pódio com 1º, 2º e 3º lugares?',
        givenData: [
          'Total de atletas: $n = 8$',
          'Vagas no pódio (cargos distintos): $p = 3$',
          'A ordem importa (1º, 2º e 3º são colocações diferentes)',
        ],
        formula: {
          label: 'Arranjo simples',
          latex: 'A_{8,3} = \\frac{8!}{(8 - 3)!}',
        },
        steps: [
          'Verifique que a ordem importa: chegar em 1º é diferente de chegar em 2º.',
          'Monte $A_{8,3} = \\frac{8!}{5!}$.',
          'Simplifique: $\\frac{8 \\cdot 7 \\cdot 6 \\cdot 5!}{5!} = 8 \\cdot 7 \\cdot 6$.',
          'Calcule o produto: $8 \\cdot 7 = 56$ e $56 \\cdot 6 = 336$.',
        ],
        finalResult: '$336$ pódios distintos',
        reasoning:
          'Como as $3$ posições do pódio têm funções hierárquicas distintas (ouro, prata e bronze), escolhemos $3$ dentre $8$ atletas levando a ordem em conta.',
      },
      {
        id: 'arr-ex-2',
        title: 'Diretoria do grêmio estudantil',
        statement:
          'Uma turma tem $12$ candidatos para compor a diretoria do grêmio, que possui os cargos de presidente e secretário. De quantos modos diferentes essa diretoria pode ser preenchida, sabendo que ninguém acumula cargos?',
        givenData: [
          'Candidatos disponíveis: $n = 12$',
          'Cargos distintos: $p = 2$ (presidente e secretário)',
        ],
        formula: {
          label: 'Arranjo simples',
          latex: 'A_{12,2} = \\frac{12!}{(12 - 2)!}',
        },
        steps: [
          'Como os cargos são diferentes (presidente $\\neq$ secretário), a ordem importa.',
          'Aplicando a fórmula: $A_{12,2} = \\frac{12!}{10!} = 12 \\cdot 11$.',
          'Multiplique: $12 \\cdot 11 = 132$.',
        ],
        finalResult: '$132$ diretorias possíveis',
        reasoning:
          'Há $12$ opções para presidente e, em seguida, $11$ opções para secretário, resultando exatamente em $A_{12,2}$.',
        diagram: {
          kind: 'slots-diagram',
          slots: [
            { label: 'Presidente', count: '12' },
            { label: 'Secretário', count: '11' },
          ],
          operator: '×',
          result: '132',
        },
      },
      {
        id: 'arr-ex-3',
        title: 'Senhas alfabéticas sem repetição',
        statement:
          'Quantas palavras-código de $4$ letras distintas podem ser formadas utilizando apenas as $6$ primeiras letras do alfabeto (A, B, C, D, E, F)?',
        givenData: [
          'Conjunto de letras: $n = 6$',
          'Tamanho do código: $p = 4$ letras distintas',
        ],
        formula: {
          label: 'Arranjo simples',
          latex: 'A_{6,4} = \\frac{6!}{(6 - 4)!}',
        },
        steps: [
          'Em uma palavra-código, a sequência ABCD é diferente de DCBA, logo a ordem importa.',
          'Calcule $A_{6,4} = \\frac{6!}{2!} = 6 \\cdot 5 \\cdot 4 \\cdot 3$.',
          'Resolva o produto: $30 \\cdot 12 = 360$.',
        ],
        finalResult: '$360$ palavras-código',
        reasoning:
          'Estamos ordenando $4$ elementos escolhidos de um grupo de $6$ sem repetição, o que define um arranjo simples.',
      },
    ],
    exercises: [
      {
        id: 'arr-q-1',
        statement:
          'Em um torneio com $7$ equipes, quantas são as possibilidades para os dois primeiros lugares (campeã e vice-campeã)?',
        hint: 'Campeã e vice-campeã são posições diferentes: use $A_{7,2}$.',
        answer: '$42$ possibilidades',
        solutionSteps: [
          'A ordem importa porque ser campeã é diferente de ser vice.',
          'Calculamos $A_{7,2} = 7 \\cdot 6 = 42$.',
        ],
      },
      {
        id: 'arr-q-2',
        statement:
          'Quantos números de $3$ algarismos distintos podem ser formados usando os dígitos $1, 3, 5, 7$ e $9$?',
        hint: 'São $5$ dígitos disponíveis para $3$ posições onde a ordem altera o número.',
        answer: '$60$ números',
        solutionSteps: [
          'Temos $n = 5$ algarismos para preencher $p = 3$ posições distintas.',
          '$A_{5,3} = 5 \\cdot 4 \\cdot 3 = 60$.',
        ],
      },
      {
        id: 'arr-q-3',
        statement:
          'Uma empresa vai distribuir $3$ prêmios diferentes (um notebook, um tablet e um fone) entre $9$ funcionários sorteados, sem que a mesma pessoa ganhe mais de um prêmio. De quantas formas os prêmios podem ser distribuídos?',
        hint: 'Como os prêmios são diferentes, trocar duas pessoas de prêmio gera outra distribuição.',
        answer: '$504$ formas',
        solutionSteps: [
          'A ordem importa porque os $3$ prêmios são distintos.',
          '$A_{9,3} = 9 \\cdot 8 \\cdot 7 = 504$.',
        ],
      },
    ],
  },
  {
    slug: 'combinacao',
    moduleId: 'combinatoria',
    title: 'Combinação',
    summary:
      'Domine o cálculo de grupos, comissões e subconjuntos onde a ordem da escolha não importa, e diferencie definitivamente arranjo de combinação.',
    mainDiagram: {
      kind: 'data-table',
      title: 'Guia rápido: qual ferramenta usar?',
      headers: ['Pergunta-chave', 'Usa todos os elementos?', 'Ordem importa?', 'Ferramenta'],
      rows: [
        ['Organizar fila / anagrama', 'Sim ($p = n$)', 'Sim', 'Permutação ($P_n$)'],
        ['Pódio / cargos / senhas', 'Não ($p < n$)', 'Sim', 'Arranjo ($A_{n,p}$)'],
        ['Comissão / equipe / salada', 'Não ($p < n$)', 'Não', 'Combinação ($C_{n,p}$)'],
      ],
      caption: 'Resumo comparativo para não errar a escolha do método na prova.',
    },
    sections: [
      {
        heading: 'Quando a ordem NÃO importa: Combinação simples',
        paragraphs: [
          'Na Combinação simples, escolhemos $p$ elementos dentre $n$ disponíveis para formar um grupo, equipe ou subconjunto em que a ORDEM não altera nada.',
          'Por exemplo, se uma comissão de limpeza terá 2 alunos e escolhemos "Lucas e Maria", essa comissão é exatamente a mesma que "Maria e Lucas". Se trocarmos a ordem e o grupo continuar sendo o mesmo, temos uma Combinação!',
        ],
        formulas: [
          {
            label: 'Combinação simples',
            latex: 'C_{n,p} = \\binom{n}{p} = \\frac{n!}{p! \\cdot (n - p)!}',
            variables: [
              { symbol: '$C_{n,p}$', meaning: 'número de combinações simples de $n$ elementos tomados $p$ a $p$' },
              { symbol: '$n$', meaning: 'total de elementos distintos disponíveis' },
              { symbol: '$p$', meaning: 'tamanho do grupo escolhido ($0 \\le p \\le n$)' },
            ],
          },
        ],
        tip: 'Observe a ligação entre Arranjo e Combinação: $C_{n,p} = \\frac{A_{n,p}}{p!}$. Na combinação, dividimos por $p!$ justamente para eliminar as repetições de um mesmo grupo em ordens diferentes.',
      },
      {
        heading: 'Atalho prático e propriedades que economizam tempo',
        paragraphs: [
          'Para calcular $C_{n,p}$ rapidamente sem expandir fatoriais enormes, multiplique $p$ fatores decrescentes a partir de $n$ no numerador e divida por $p!$ no denominador. Por exemplo: $C_{8,3} = \\frac{8 \\cdot 7 \\cdot 6}{3 \\cdot 2 \\cdot 1} = 56$.',
          'Além disso, escolher $p$ pessoas para participar de um grupo equivale a escolher $n - p$ pessoas para ficar de fora. Logo, $C_{n,p} = C_{n, n-p}$. Isso ajuda muito quando $p$ é grande: calcular $C_{10,8}$ dá exatamente o mesmo resultado que $C_{10,2} = \\frac{10 \\cdot 9}{2} = 45$.',
        ],
        diagram: {
          kind: 'slots-diagram',
          slots: [
            { label: 'Arranjo (8×7×6)', count: '336' },
            { label: 'Ordens repetidas (3!)', count: '÷ 6' },
          ],
          result: '56',
          caption: 'C₈,₃ = A₈,₃ ÷ 3! = 336 ÷ 6 = 56 comissões diferentes.',
        },
        bullets: [
          '$C_{n,0} = 1$ e $C_{n,n} = 1$ (existe apenas 1 jeito de escolher ninguém ou escolher todos).',
          '$C_{n,1} = n$ (para escolher 1 elemento dentre $n$, há $n$ opções).',
          'Quando o problema pede comissões mistas (ex: 2 professores E 3 alunos), calculamos cada combinação separadamente e multiplicamos os resultados pelo PFC.',
        ],
      },
    ],
    examples: [
      {
        id: 'comb-ex-1',
        title: 'Escolha de comissão sem cargos definidos',
        statement:
          'De quantas maneiras diferentes um professor pode escolher uma comissão de $3$ alunos entre $8$ voluntários para organizar a feira de ciências?',
        givenData: [
          'Total de voluntários: $n = 8$',
          'Tamanho da comissão: $p = 3$ (todos têm a mesma função)',
        ],
        formula: {
          label: 'Combinação simples',
          latex: 'C_{8,3} = \\frac{8!}{3! \\cdot (8 - 3)!}',
        },
        steps: [
          'Teste a ordem: a comissão {Ana, Bia, Caio} é idêntica a {Caio, Ana, Bia}. Logo, é Combinação.',
          'Escreva $C_{8,3} = \\frac{8!}{3! \\cdot 5!} = \\frac{8 \\cdot 7 \\cdot 6}{3 \\cdot 2 \\cdot 1}$.',
          'Como $3 \\cdot 2 \\cdot 1 = 6$, cancelamos o $6$ do numerador com o denominador.',
          'Sobra apenas $8 \\cdot 7 = 56$.',
        ],
        finalResult: '$56$ comissões',
        reasoning:
          'Como não há hierarquia entre os $3$ membros da comissão, a ordem de escolha não cria grupos novos, exigindo divisão por $3!$.',
      },
      {
        id: 'comb-ex-2',
        title: 'Jogos em um campeonato de turno único',
        statement:
          'Um campeonato escolar conta com $10$ times, e todos devem jogar contra todos exatamente uma vez. Quantas partidas serão disputadas ao todo?',
        givenData: [
          'Total de times: $n = 10$',
          'Times necessários por partida: $p = 2$',
        ],
        formula: {
          label: 'Combinação de pares',
          latex: 'C_{10,2} = \\frac{10!}{2! \\cdot 8!}',
        },
        steps: [
          'O jogo "Time A contra Time B" é o mesmo jogo que "Time B contra Time A" (em turno único). Portanto, a ordem não importa.',
          'Calcule $C_{10,2} = \\frac{10 \\cdot 9}{2 \\cdot 1}$.',
          'Simplifique: $\\frac{90}{2} = 45$.',
        ],
        finalResult: '$45$ partidas',
        reasoning:
          'Cada partida corresponde a escolher um subconjunto de $2$ times dentre os $10$ participantes.',
      },
      {
        id: 'comb-ex-3',
        title: 'Equipe mista com multiplicação de combinações',
        statement:
          'Em uma empresa trabalham $5$ engenheiros e $6$ técnicos. Quantas equipes de $4$ pessoas podem ser formadas contendo exatamente $2$ engenheiros e $2$ técnicos?',
        givenData: [
          'Engenheiros: escolher $2$ dentre $5$ ($C_{5,2}$)',
          'Técnicos: escolher $2$ dentre $6$ ($C_{6,2}$)',
          'A equipe precisa dos dois grupos juntos (conectivo "E" = multiplicar)',
        ],
        formula: {
          label: 'Combinações + Princípio Multiplicativo',
          latex: 'T = C_{5,2} \\cdot C_{6,2}',
        },
        steps: [
          'Calcule o número de duplas de engenheiros: $C_{5,2} = \\frac{5 \\cdot 4}{2 \\cdot 1} = 10$.',
          'Calcule o número de duplas de técnicos: $C_{6,2} = \\frac{6 \\cdot 5}{2 \\cdot 1} = 15$.',
          'Como precisamos escolher os engenheiros E os técnicos, multiplique pelo PFC: $10 \\cdot 15 = 150$.',
        ],
        finalResult: '$150$ equipes diferentes',
        reasoning:
          'Dentro de cada categoria a ordem não importa (Combinação), e entre as duas escolhas usamos o Princípio Multiplicativo para combinar as duplas.',
        diagram: {
          kind: 'slots-diagram',
          slots: [
            { label: 'Engenheiros C(5,2)', count: '10' },
            { label: 'Técnicos C(6,2)', count: '15' },
          ],
          operator: '×',
          result: '150',
        },
      },
    ],
    exercises: [
      {
        id: 'comb-q-1',
        statement:
          'Uma pizzaria oferece $7$ sabores tradicionais. De quantas maneiras um cliente pode montar uma pizza meio a meio escolhendo $2$ sabores diferentes?',
        hint: 'Pizza de calabresa com muçarela é a mesma que muçarela com calabresa: a ordem não importa.',
        answer: '$21$ maneiras',
        solutionSteps: [
          'Como a ordem dos $2$ sabores não altera a pizza, usamos $C_{7,2}$.',
          '$C_{7,2} = \\frac{7 \\cdot 6}{2 \\cdot 1} = 21$.',
        ],
      },
      {
        id: 'comb-q-2',
        statement:
          'Sobre uma circunferência foram marcados $6$ pontos distintos. Quantos triângulos diferentes podem ser formados ligando $3$ desses pontos?',
        hint: 'Um triângulo é definido apenas pelos seus $3$ vértices, independentemente da ordem em que são ligados.',
        answer: '$20$ triângulos',
        solutionSteps: [
          'Três pontos em uma circunferência nunca são colineares, então qualquer trio forma um triângulo.',
          '$C_{6,3} = \\frac{6 \\cdot 5 \\cdot 4}{3 \\cdot 2 \\cdot 1} = 20$.',
        ],
      },
      {
        id: 'comb-q-3',
        statement:
          'Um grupo tem $4$ professores e $5$ estudantes. De quantas formas podemos montar uma comissão com $1$ professor e $2$ estudantes?',
        hint: 'Calcule $C_{4,1}$ e $C_{5,2}$ e depois multiplique.',
        answer: '$40$ formas',
        solutionSteps: [
          'Escolha de $1$ professor entre $4$: $C_{4,1} = 4$.',
          'Escolha de $2$ estudantes entre $5$: $C_{5,2} = \\frac{5 \\cdot 4}{2} = 10$.',
          'Total de comissões: $4 \\cdot 10 = 40$.',
        ],
      },
    ],
  },
];
