import type { TopicContent } from '@/types/math';

export const estatisticaTopics: TopicContent[] = [
  {
    slug: 'graficos-e-tabelas',
    moduleId: 'estatistica',
    title: 'Análise de gráficos e tabelas',
    summary:
      'Interprete tabelas de frequências, gráficos de barras, colunas, setores e linhas, calculando porcentagens, ângulos centrais e variações entre períodos.',
    mainDiagram: {
      kind: 'bar-chart',
      title: 'Meio de transporte usado pelos 100 alunos',
      data: [
        { label: 'Ônibus', value: 40, highlight: true },
        { label: 'A pé', value: 25 },
        { label: 'Carro', value: 20 },
        { label: 'Bicicleta', value: 15 },
      ],
      yLabel: 'Alunos',
      allowTogglePie: true,
      caption:
        'Alterne entre gráfico de colunas e gráfico de setores para visualizar tanto os valores absolutos quanto as proporções.',
    },
    sections: [
      {
        heading: 'Tabelas de frequência absoluta e relativa',
        paragraphs: [
          'Uma tabela organiza dados brutos em linhas e colunas para facilitar a leitura. Em Estatística, dois conceitos aparecem em quase toda questão: a frequência absoluta ($f_i$), que indica quantas vezes uma categoria se repetiu, e a frequência relativa ($f_r$), que mostra a participação percentual daquela categoria no total $N$.',
          'Para encontrar a porcentagem de uma categoria, basta dividir sua frequência absoluta pelo total geral $N$ e multiplicar por $100\\%$. A soma de todas as frequências absolutas deve ser igual a $N$, e a soma das frequências relativas deve fechar em $100\\%$.',
        ],
        diagram: {
          kind: 'data-table',
          title: 'Preferência de horário para estudo em uma turma',
          headers: ['Turno', 'Frequência absoluta', 'Frequência relativa'],
          rows: [
            ['Manhã', '18', '45%'],
            ['Tarde', '14', '35%'],
            ['Noite', '8', '20%'],
            ['Total', '40', '100%'],
          ],
          caption: 'Exemplo de tabela de distribuição de frequências para 40 estudantes.',
        },
        formulas: [
          {
            label: 'Frequência relativa percentual',
            latex: 'f_r(\\%) = \\frac{f_i}{N} \\cdot 100\\%',
            variables: [
              { symbol: '$f_r(\\%)$', meaning: 'frequência relativa expressa em porcentagem' },
              { symbol: '$f_i$', meaning: 'frequência absoluta da categoria analisada' },
              { symbol: '$N$', meaning: 'soma total de todas as observações' },
            ],
          },
        ],
        tip: 'Antes de responder qualquer pergunta sobre uma tabela ou gráfico, verifique o título, as unidades dos eixos (milhares, toneladas, porcentagem) e confira a soma total dos valores.',
      },
      {
        heading: 'Gráfico de setores (pizza) e ângulo central',
        paragraphs: [
          'O gráfico de setores representa cada categoria como uma fatia de um círculo completo de $360^\\circ$. Ele é ideal para comparar partes em relação a um todo ($100\\%$).',
          'Sempre que uma questão pedir o ângulo de um setor no gráfico de pizza, lembre-se da regra de três simples: $100\\%$ corresponde a $360^\\circ$, ou seja, cada $1\\%$ vale $3,6^\\circ$.',
        ],
        diagram: {
          kind: 'pie-chart',
          title: 'Distribuição do orçamento mensal da feira escolar',
          data: [
            { label: 'Materiais', value: 45 },
            { label: 'Divulgação', value: 25 },
            { label: 'Premiação', value: 20 },
            { label: 'Reserva', value: 10 },
          ],
          showPercent: true,
          caption: 'No gráfico de setores, cada fatia tem ângulo proporcional à sua porcentagem do total.',
        },
        formulas: [
          {
            label: 'Ângulo central do setor circular',
            latex: '\\theta = \\frac{f_i}{N} \\cdot 360^\\circ = f_r \\cdot 360^\\circ',
            variables: [
              { symbol: '$\\theta$', meaning: 'ângulo central da fatia em graus' },
              { symbol: '$f_i$', meaning: 'quantidade da categoria' },
              { symbol: '$N$', meaning: 'total geral da amostra' },
              { symbol: '$f_r$', meaning: 'frequência relativa em forma decimal (ex: $0,25$ para $25\\%$)' },
            ],
          },
        ],
      },
      {
        heading: 'Gráfico de linhas e variação percentual',
        paragraphs: [
          'O gráfico de linhas é o mais usado para acompanhar a evolução de uma grandeza ao longo do tempo (meses, anos, horas). Inclinações para cima indicam crescimento; inclinações para baixo indicam queda; trechos horizontais indicam estabilidade.',
          'Para calcular a variação percentual entre um valor inicial $V_i$ e um valor final $V_f$, dividimos a diferença ($V_f - V_i$) sempre pelo valor INICIAL $V_i$.',
        ],
        diagram: {
          kind: 'line-chart',
          title: 'Livros emprestados na biblioteca (1º semestre)',
          data: [
            { label: 'Jan', value: 80 },
            { label: 'Fev', value: 100 },
            { label: 'Mar', value: 140 },
            { label: 'Abr', value: 120 },
            { label: 'Mai', value: 150 },
          ],
          unit: ' livros',
          yLabel: 'Empréstimos',
          caption: 'Entre Jan (80) e Fev (100), houve aumento de 20 livros, equivalente a +25%.',
        },
        formulas: [
          {
            label: 'Variação percentual entre dois períodos',
            latex: '\\Delta\\% = \\frac{V_f - V_i}{V_i} \\cdot 100\\%',
            variables: [
              { symbol: '$\\Delta\\%$', meaning: 'variação percentual (positiva se cresceu, negativa se caiu)' },
              { symbol: '$V_i$', meaning: 'valor no período inicial de referência' },
              { symbol: '$V_f$', meaning: 'valor no período final analisado' },
            ],
          },
        ],
        bullets: [
          'Cuidado clássico de prova: na variação percentual de A para B, o denominador é sempre o valor de partida (A), nunca o valor de chegada (B).',
        ],
      },
    ],
    examples: [
      {
        id: 'est-gt-ex-1',
        title: 'Leitura de tabela e cálculo de frequência relativa',
        statement:
          'Uma pesquisa sobre o destino favorito para o passeio de formatura registrou os votos na tabela abaixo: Praia ($36$ votos), Parque aquático ($24$ votos), Sítio ecológico ($12$ votos) e Museu ($8$ votos). Qual porcentagem dos alunos escolheu Parque aquático?',
        givenData: [
          'Praia: $36$; Parque aquático: $24$; Sítio ecológico: $12$; Museu: $8$',
          'Categoria procurada: Parque aquático ($f_i = 24$)',
        ],
        formula: {
          label: 'Frequência relativa percentual',
          latex: 'f_r(\\%) = \\frac{f_i}{N} \\cdot 100\\%',
        },
        steps: [
          'Some todos os votos para descobrir o total $N$: $N = 36 + 24 + 12 + 8 = 80$ alunos.',
          'Divida os votos de Parque aquático pelo total: $\\frac{24}{80}$.',
          'Simplifique dividindo por $8$: $\\frac{3}{10} = 0,3$.',
          'Multiplique por $100\\%$: $0,3 \\cdot 100\\% = 30\\%$.',
        ],
        finalResult: '$30\\%$',
        reasoning:
          'A frequência relativa compara a quantidade de votos da categoria com a soma total de todos os participantes da pesquisa.',
        diagram: {
          kind: 'data-table',
          headers: ['Destino', 'Votos'],
          rows: [
            ['Praia', '36'],
            ['Parque aquático', '24'],
            ['Sítio ecológico', '12'],
            ['Museu', '8'],
          ],
        },
      },
      {
        id: 'est-gt-ex-2',
        title: 'Cálculo do ângulo central no gráfico de setores',
        statement:
          'No gráfico de setores que mostra os gastos de uma família, a categoria "Alimentação" representa $35\\%$ do orçamento mensal. Qual é a medida do ângulo central desse setor em graus?',
        givenData: [
          'Frequência relativa de Alimentação: $35\\% = 0,35$',
          'Ângulo total da circunferência: $360^\\circ$',
        ],
        formula: {
          label: 'Ângulo central do setor',
          latex: '\\theta = f_r \\cdot 360^\\circ',
        },
        steps: [
          'Converta $35\\%$ para fração ou decimal: $\\frac{35}{100} = 0,35$.',
          'Multiplique por $360^\\circ$: $\\theta = 0,35 \\cdot 360^\\circ$.',
          'Calculando: $0,35 \\cdot 360 = \\frac{35 \\cdot 36}{10} = \\frac{1260}{10} = 126^\\circ$.',
        ],
        finalResult: '$126^\\circ$',
        reasoning:
          'Como o círculo inteiro de $360^\\circ$ representa $100\\%$, uma fatia de $35\\%$ ocupa exatamente $35\\%$ de $360^\\circ$.',
      },
      {
        id: 'est-gt-ex-3',
        title: 'Variação percentual em gráfico de linhas',
        statement:
          'Em um gráfico de linhas que acompanha a venda de ingressos de um festival, foram vendidos $120$ ingressos em setembro e $168$ ingressos em outubro. Qual foi o crescimento percentual de setembro para outubro?',
        givenData: [
          'Valor inicial (setembro): $V_i = 120$',
          'Valor final (outubro): $V_f = 168$',
        ],
        formula: {
          label: 'Variação percentual',
          latex: '\\Delta\\% = \\frac{V_f - V_i}{V_i} \\cdot 100\\%',
        },
        steps: [
          'Calcule o aumento absoluto: $V_f - V_i = 168 - 120 = 48$ ingressos.',
          'Divida esse aumento pelo valor inicial (setembro): $\\frac{48}{120}$.',
          'Simplifique dividindo por $24$: $\\frac{2}{5} = 0,4$.',
          'Transforme em porcentagem: $0,4 \\cdot 100\\% = 40\\%$.',
        ],
        finalResult: '$40\\%$ de crescimento',
        reasoning:
          'O crescimento é sempre medido em relação ao ponto de partida (setembro = $120$), e não em relação ao valor final.',
        diagram: {
          kind: 'line-chart',
          title: 'Vendas de ingressos por mês',
          data: [
            { label: 'Jul', value: 90 },
            { label: 'Ago', value: 110 },
            { label: 'Set', value: 120 },
            { label: 'Out', value: 168 },
          ],
          yLabel: 'Ingressos',
        },
      },
    ],
    exercises: [
      {
        id: 'est-gt-q-1',
        statement:
          'Em uma escola, $200$ alunos responderam qual disciplina preferem: $50$ escolheram Matemática, $70$ escolheram Educação Física, $40$ escolheram Artes e $40$ escolheram História. Qual é a frequência relativa percentual de Educação Física?',
        hint: 'Divida os $70$ votos de Educação Física pelo total de $200$ alunos e multiplique por $100\\%$.',
        answer: '$35\\%$',
        solutionSteps: [
          'Total de alunos: $N = 50 + 70 + 40 + 40 = 200$.',
          'Frequência relativa: $\\frac{70}{200} = \\frac{35}{100} = 35\\%$.',
        ],
      },
      {
        id: 'est-gt-q-2',
        statement:
          'Em um gráfico de setores representando $60$ entrevistas, $15$ entrevistados responderam "Sim". Qual é o ângulo central do setor correspondente à resposta "Sim"?',
        hint: 'Calcule primeiro que fração $15$ representa de $60$, e multiplique essa fração por $360^\\circ$.',
        answer: '$90^\\circ$',
        solutionSteps: [
          'A fração correspondente é $\\frac{15}{60} = \\frac{1}{4}$ (ou $25\\%$).',
          'O ângulo central é $\\frac{1}{4} \\cdot 360^\\circ = 90^\\circ$.',
        ],
      },
      {
        id: 'est-gt-q-3',
        statement:
          'A conta de energia elétrica de uma casa passou de $250$ reais em março para $200$ reais em abril. Qual foi a redução percentual observada nesse período?',
        hint: 'Divida a diminuição de $50$ reais pelo valor inicial de março ($250$ reais).',
        answer: '$20\\%$ de redução',
        solutionSteps: [
          'Variação absoluta: $200 - 250 = -50$ reais (queda de $50$ reais).',
          'Variação percentual: $\\frac{-50}{250} \\cdot 100\\% = -0,2 \\cdot 100\\% = -20\\%$, ou seja, redução de $20\\%$.',
        ],
      },
    ],
  },
  {
    slug: 'medidas-de-tendencia-central',
    moduleId: 'estatistica',
    title: 'Medidas de tendência central',
    summary:
      'Aprenda a calcular e interpretar média aritmética simples, média ponderada, mediana (com quantidade par e ímpar) e moda.',
    mainDiagram: {
      kind: 'ordered-strip',
      values: [4, 6, 7, 8, 10],
      highlightIndices: [2],
      label: 'Rol ordenado (n = 5)',
      caption:
        'Com os valores em ordem crescente, a mediana ocupa a posição central: neste exemplo com 5 dados, Md = 7.',
    },
    sections: [
      {
        heading: 'Média aritmética simples e média ponderada',
        paragraphs: [
          'A média aritmética simples ($\\bar{x}$) é a medida mais conhecida: somamos todos os valores e dividimos pela quantidade total de elementos ($n$). Ela funciona como um ponto de equilíbrio dos dados.',
          'Quando os valores têm pesos diferentes ou aparecem repetidos em uma tabela de frequências, usamos a média aritmética ponderada ($\\bar{x}_p$). Nela, multiplicamos cada valor pelo seu respectivo peso (ou frequência) e dividimos pela soma dos pesos (NUNCA pela quantidade de linhas!).',
        ],
        formulas: [
          {
            label: 'Média aritmética simples',
            latex: '\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}',
            variables: [
              { symbol: '$\\bar{x}$', meaning: 'média aritmética simples do conjunto' },
              { symbol: '$x_1, \\dots, x_n$', meaning: 'valores individuais observados' },
              { symbol: '$n$', meaning: 'quantidade total de valores somados' },
            ],
          },
          {
            label: 'Média aritmética ponderada',
            latex: '\\bar{x}_p = \\frac{x_1 \\cdot p_1 + x_2 \\cdot p_2 + \\dots + x_k \\cdot p_k}{p_1 + p_2 + \\dots + p_k}',
            variables: [
              { symbol: '$\\bar{x}_p$', meaning: 'média aritmética ponderada' },
              { symbol: '$x_i$', meaning: 'valor da observação ou nota' },
              { symbol: '$p_i$', meaning: 'peso ou frequência absoluta associada ao valor $x_i$' },
            ],
          },
        ],
        tip: 'Na média ponderada, confira sempre o denominador: você deve dividir pela SOMA DOS PESOS (ou total de pessoas/objetos), e jamais pelo número de categorias.',
      },
      {
        heading: 'Mediana (Md): ordene sempre antes de olhar o meio!',
        paragraphs: [
          'A mediana ($Md$) é o valor que ocupa exatamente o centro de um conjunto de dados quando os números estão organizados em ordem crescente (ou decrescente). A lista ordenada recebe o nome de rol.',
          'Se a quantidade $n$ de dados for ÍMPAR, existe um único elemento exatamente no meio (posição $\\frac{n+1}{2}$). Se $n$ for PAR, existem dois elementos no centro, e a mediana é a média aritmética desses dois valores centrais.',
        ],
        diagram: {
          kind: 'ordered-strip',
          values: [12, 14, 15, 19, 21, 26],
          highlightIndices: [2, 3],
          label: 'Rol ordenado (n = 6, quantidade par)',
          caption: 'Como n = 6 é par, a mediana é a média dos dois termos centrais: (15 + 19) / 2 = 17.',
        },
        bullets: [
          'Erro mais comum em provas: pegar o número do meio sem colocar a lista em ordem crescente antes!',
          'Valores repetidos devem ser mantidos no rol tantas vezes quanto aparecerem no conjunto original.',
          'Ao contrário da média, a mediana não se distorce facilmente com valores extremos muito altos ou muito baixos.',
        ],
      },
      {
        heading: 'Moda (Mo): o valor campeão de frequência',
        paragraphs: [
          'A moda ($Mo$) é simplesmente o valor que aparece MAIS vezes no conjunto de dados, ou seja, o de maior frequência absoluta.',
          'Em tabelas de frequência, um cuidado essencial é não confundir a moda com a frequência máxima: se a nota $7,0$ apareceu $14$ vezes (maior frequência da tabela), a moda é $7,0$ (o dado observado), e não $14$!',
        ],
        diagram: {
          kind: 'data-table',
          title: 'Idade dos jogadores de um time sub-17',
          headers: ['Idade (anos)', 'Quantidade de atletas'],
          rows: [
            ['15', '4'],
            ['16', '11'],
            ['17', '5'],
          ],
          caption: 'A idade 16 aparece 11 vezes (maior frequência), logo a moda é Mo = 16 anos.',
        },
        bullets: [
          'Se nenhum valor se repete (todos têm frequência 1), o conjunto é amodal (não possui moda).',
          'Se dois valores empatam com a maior frequência, o conjunto é bimodal (possui duas modas).',
        ],
      },
    ],
    examples: [
      {
        id: 'est-mtc-ex-1',
        title: 'Média ponderada com pesos diferentes',
        statement:
          'Na disciplina de Matemática, as notas de Lucas foram $6,0$ na Prova 1 (peso $2$), $8,0$ na Prova 2 (peso $3$) e $9,0$ no Trabalho (peso $1$). Qual foi a média final ponderada de Lucas?',
        givenData: [
          'Prova 1: nota $6,0$, peso $2$',
          'Prova 2: nota $8,0$, peso $3$',
          'Trabalho: nota $9,0$, peso $1$',
        ],
        formula: {
          label: 'Média aritmética ponderada',
          latex: '\\bar{x}_p = \\frac{\\sum x_i \\cdot p_i}{\\sum p_i}',
        },
        steps: [
          'Multiplique cada nota pelo seu peso: $6,0 \\cdot 2 = 12$; $8,0 \\cdot 3 = 24$; $9,0 \\cdot 1 = 9$.',
          'Some os produtos ponderados: $12 + 24 + 9 = 45$.',
          'Some os pesos: $2 + 3 + 1 = 6$.',
          'Divida a soma ponderada pela soma dos pesos: $\\bar{x}_p = \\frac{45}{6} = 7,5$.',
        ],
        finalResult: '$7,5$',
        reasoning:
          'A Prova 2 tem peso $3$, puxando a média para cima em relação à média simples. Dividir por $6$ (soma dos pesos) garante o cálculo correto.',
        diagram: {
          kind: 'data-table',
          headers: ['Avaliação', 'Nota', 'Peso'],
          rows: [
            ['Prova 1', '6,0', '2'],
            ['Prova 2', '8,0', '3'],
            ['Trabalho', '9,0', '1'],
          ],
        },
      },
      {
        id: 'est-mtc-ex-2',
        title: 'Mediana com quantidade par de valores fora de ordem',
        statement:
          'Durante $6$ dias de uma semana, as temperaturas máximas registradas em uma cidade (em graus Celsius) foram: $28, 22, 31, 24, 25$ e $30$. Determine a mediana dessas temperaturas.',
        givenData: [
          'Dados brutos: $28, 22, 31, 24, 25, 30$',
          'Quantidade de observações: $n = 6$ (par)',
        ],
        formula: {
          label: 'Mediana para n par',
          latex: 'Md = \\frac{x_{n/2} + x_{n/2 + 1}}{2}',
        },
        steps: [
          'Ordene os $6$ valores em ordem crescente (rol): $22, 24, 25, 28, 30, 31$.',
          'Como $n = 6$ é par, localize o 3º e o 4º valores do rol: $25$ e $28$.',
          'Calcule a média aritmética entre os dois termos centrais: $Md = \\frac{25 + 28}{2} = \\frac{53}{2} = 26,5$.',
        ],
        finalResult: '$26,5^\\circ\\text{C}$',
        reasoning:
          'Ordenar os dados é obrigatório antes de identificar o centro. Se pegássemos $31$ e $24$ da lista bagunçada, o resultado seria errado.',
        diagram: {
          kind: 'ordered-strip',
          values: [22, 24, 25, 28, 30, 31],
          highlightIndices: [2, 3],
          label: 'Rol crescente das temperaturas',
        },
      },
      {
        id: 'est-mtc-ex-3',
        title: 'Média, mediana e moda em tabela de frequências',
        statement:
          'Uma pesquisa perguntou a $20$ famílias quantos animais de estimação possuem em casa, obtendo a tabela: $0$ animais ($4$ famílias), $1$ animal ($9$ famílias), $2$ animais ($5$ famílias) e $3$ animais ($2$ famílias). Calcule a moda, a mediana e a média dessa distribuição.',
        givenData: [
          'Valores ($x_i$) e frequências ($f_i$): $0 \\to 4$, $1 \\to 9$, $2 \\to 5$, $3 \\to 2$',
          'Total de famílias: $N = 4 + 9 + 5 + 2 = 20$',
        ],
        formula: {
          label: 'Média ponderada pelas frequências',
          latex: '\\bar{x} = \\frac{\\sum x_i \\cdot f_i}{N}',
        },
        steps: [
          'Moda: o maior número de famílias ($9$) corresponde a $1$ animal. Logo, $Mo = 1$.',
          'Mediana: para $N = 20$ (par), buscamos a 10ª e a 11ª posições no rol. As $4$ primeiras posições são $0$; da 5ª à 13ª posição ($4 + 9 = 13$) todas valem $1$. Logo, a 10ª e a 11ª valem $1$, e $Md = \\frac{1 + 1}{2} = 1$.',
          'Média: $\\bar{x} = \\frac{0 \\cdot 4 + 1 \\cdot 9 + 2 \\cdot 5 + 3 \\cdot 2}{20} = \\frac{0 + 9 + 10 + 6}{20} = \\frac{25}{20} = 1,25$.',
        ],
        finalResult: '$Mo = 1$, $Md = 1$ e $\\bar{x} = 1,25$ animais por família',
        reasoning:
          'Em tabelas de frequência, cada linha representa várias repetições daquele valor. A frequência acumulada localiza rapidamente as posições centrais da mediana sem precisar escrever todos os $20$ números.',
        diagram: {
          kind: 'data-table',
          headers: ['Animais', 'Famílias'],
          rows: [
            ['0', '4'],
            ['1', '9'],
            ['2', '5'],
            ['3', '2'],
          ],
        },
      },
    ],
    exercises: [
      {
        id: 'est-mtc-q-1',
        statement:
          'Um estudante obteve as notas $5,0$, $7,5$, $6,5$ e $9,0$ nos quatro bimestres. Qual foi a sua média aritmética simples anual?',
        hint: 'Some as $4$ notas e divida por $4$.',
        answer: '$7,0$',
        solutionSteps: [
          'Soma das notas: $5,0 + 7,5 + 6,5 + 9,0 = 28,0$.',
          'Dividindo por $4$: $\\bar{x} = \\frac{28,0}{4} = 7,0$.',
        ],
      },
      {
        id: 'est-mtc-q-2',
        statement:
          'As idades de $7$ integrantes de um clube de xadrez são: $17, 13, 15, 19, 14, 16$ e $15$. Determine a mediana e a moda dessas idades.',
        hint: 'Coloque primeiro as $7$ idades em ordem crescente para encontrar o 4º valor (mediana).',
        answer: 'Mediana $= 15$ anos e Moda $= 15$ anos',
        solutionSteps: [
          'Rol em ordem crescente: $13, 14, 15, 15, 16, 17, 19$.',
          'Como há $7$ valores (ímpar), o termo central é o 4º elemento: $Md = 15$.',
          'O único valor que aparece mais de uma vez ($2$ vezes) é $15$, logo $Mo = 15$.',
        ],
      },
      {
        id: 'est-mtc-q-3',
        statement:
          'Para ser aprovado sem exame final, um aluno precisa de média ponderada igual ou superior a $7,0$. Na 1ª avaliação (peso $2$) ele tirou $6,0$, e na 2ª avaliação (peso $3$) ele tirou $7,0$. Qual nota mínima ele precisa tirar na 3ª avaliação (peso $5$) para alcançar exatamente média $7,0$?',
        hint: 'Monte a equação $\\frac{6,0 \\cdot 2 + 7,0 \\cdot 3 + x \\cdot 5}{2 + 3 + 5} = 7,0$.',
        answer: '$7,4$',
        solutionSteps: [
          'Soma dos pesos: $2 + 3 + 5 = 10$.',
          'Para média $7,0$, a soma ponderada precisa ser $7,0 \\cdot 10 = 70$.',
          'As duas primeiras notas já somam $6,0 \\cdot 2 + 7,0 \\cdot 3 = 12 + 21 = 33$.',
          'Faltam $70 - 33 = 37$ pontos ponderados, logo $5x = 37 \\Rightarrow x = 7,4$.',
        ],
      },
    ],
  },
];
