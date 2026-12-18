import assert from 'node:assert/strict';
import { tokenizeMath } from '../src/components/MathText';
import { ALL_TEMPLATES, TEMPLATES_BY_MODULE } from '../src/data/quiz';
import { getTopicBySlug, TOPICS } from '../src/data/theory';
import { MODULES, MODULES_MAP, TOTAL_TOPICS } from '../src/lib/modules-meta';
import {
  buildAndValidateQuestion,
  createRng,
  generateQuiz,
  validateQuestion,
} from '../src/lib/quiz-engine';
import type { ModuleId } from '../src/types/math';

function verifyQuizzes(): {
  quizzes: number;
  questions: number;
  uniqueSignatures: number;
  maxConsecutiveOverlap: number;
  templateRuns: number;
} {
  const numQuizzes = 50;
  let seenSignatures: string[] = [];
  let seenTemplateIds: string[] = [];
  const allSignatures = new Set<string>();
  let prevQuizSignatures = new Set<string>();
  let maxConsecutiveOverlap = 0;

  for (let i = 0; i < numQuizzes; i++) {
    const seed = 1000 + i * 7919;
    const quiz = generateQuiz(
      TEMPLATES_BY_MODULE,
      seenSignatures,
      seenTemplateIds,
      seed,
    );

    assert.equal(quiz.length, 10, `Quiz #${i + 1} deve ter 10 questões`);

    const moduleCounts: Record<ModuleId, number> = {
      trigonometria: 0,
      combinatoria: 0,
      probabilidade: 0,
      'geometria-espacial': 0,
      estatistica: 0,
    };

    const currentQuizSignatures = new Set<string>();
    let overlapCount = 0;

    for (const q of quiz) {
      moduleCounts[q.moduleId] += 1;

      const errors = validateQuestion(q);
      assert.equal(
        errors.length,
        0,
        `Questão inválida (${q.templateId}): ${errors.join('; ')}`,
      );

      const trimmedOpts = q.options.map((o) => o.trim());
      assert.equal(new Set(trimmedOpts).size, 4, `Opções duplicadas em ${q.id}`);
      for (const opt of trimmedOpts) {
        assert.ok(opt.length > 0, `Opção vazia em ${q.id}`);
        assert.ok(!opt.includes('NaN'), `Opção contém NaN em ${q.id}: ${opt}`);
        assert.ok(!opt.includes('Infinity'), `Opção contém Infinity em ${q.id}: ${opt}`);
        assert.ok(!opt.includes('undefined'), `Opção contém undefined em ${q.id}: ${opt}`);
      }

      if (q.optionValues) {
        for (const val of q.optionValues) {
          assert.ok(Number.isFinite(val), `optionValue inválido em ${q.id}`);
        }
      }
      if (q.expectedValue !== undefined) {
        assert.ok(
          Number.isFinite(q.expectedValue),
          `expectedValue inválido em ${q.id}`,
        );
      }

      assert.ok(
        !currentQuizSignatures.has(q.signature),
        `Assinatura repetida dentro do mesmo quiz #${i + 1}: ${q.signature}`,
      );
      currentQuizSignatures.add(q.signature);
      allSignatures.add(q.signature);

      if (prevQuizSignatures.has(q.signature)) {
        overlapCount += 1;
      }
    }

    for (const mod of MODULES) {
      assert.equal(
        moduleCounts[mod.id],
        2,
        `Quiz #${i + 1} deve ter 2 questões de ${mod.id}, obteve ${moduleCounts[mod.id]}`,
      );
    }

    if (i > 0) {
      maxConsecutiveOverlap = Math.max(maxConsecutiveOverlap, overlapCount);
      assert.ok(
        overlapCount <= 2,
        `Sobreposição alta entre quizzes consecutivos (#${i} e #${i + 1}): ${overlapCount}/10`,
      );
    }

    prevQuizSignatures = currentQuizSignatures;
    seenSignatures = [...seenSignatures, ...quiz.map((q) => q.signature)].slice(-300);
    seenTemplateIds = [...seenTemplateIds, ...quiz.map((q) => q.templateId)].slice(-30);
  }

  // Test every single template directly across multiple seeds (with up to 25 retries per draw, matching generateQuiz)
  const validDrawsPerTemplate = 10;
  let templateRuns = 0;
  for (const tpl of ALL_TEMPLATES) {
    const sigs = new Set<string>();
    const rng = createRng(50000 + templateRuns * 31);
    for (let draw = 0; draw < validDrawsPerTemplate; draw++) {
      let q = null;
      for (let retry = 0; retry < 25; retry++) {
        q = buildAndValidateQuestion(tpl, rng);
        if (q !== null) break;
      }
      assert.ok(q !== null, `Template ${tpl.id} falhou após 25 tentativas no sorteio ${draw}`);
      const errs = validateQuestion(q);
      assert.equal(errs.length, 0, `Template ${tpl.id} gerou erros: ${errs.join(', ')}`);
      sigs.add(q.signature);
      templateRuns += 1;
    }
    assert.ok(
      sigs.size >= 2,
      `Template ${tpl.id} gerou pouca variação (${sigs.size} assinaturas em ${validDrawsPerTemplate} sorteios)`,
    );
  }

  return {
    quizzes: numQuizzes,
    questions: numQuizzes * 10,
    uniqueSignatures: allSignatures.size,
    maxConsecutiveOverlap,
    templateRuns,
  };
}

function verifyTheory(): {
  topics: number;
  examples: number;
  exercises: number;
} {
  assert.equal(
    TOPICS.length,
    TOTAL_TOPICS,
    `Esperado ${TOTAL_TOPICS} tópicos, encontrados ${TOPICS.length}`,
  );

  let totalExamples = 0;
  let totalExercises = 0;

  for (const mod of MODULES) {
    const meta = MODULES_MAP[mod.id];
    for (const slug of meta.topicSlugs) {
      const topic = getTopicBySlug(slug);
      assert.ok(topic, `Tópico ausente para slug "${slug}" no módulo ${mod.id}`);
      assert.equal(topic.moduleId, mod.id, `moduleId divergente em ${slug}`);
      assert.ok(topic.title.trim().length > 0, `Título vazio em ${slug}`);
      assert.ok(topic.summary.trim().length > 0, `Resumo vazio em ${slug}`);

      const sectionsWithFormulas = topic.sections.filter(
        (sec) =>
          Array.isArray(sec.formulas) &&
          sec.formulas.length > 0 &&
          sec.formulas.every(
            (f) =>
              f.label.trim().length > 0 &&
              f.latex.trim().length > 0 &&
              Array.isArray(f.variables) &&
              f.variables.length > 0 &&
              f.variables.every((v) => v.symbol.trim().length > 0 && v.meaning.trim().length > 0),
          ),
      );
      assert.ok(
        sectionsWithFormulas.length >= 1,
        `Tópico ${slug} precisa de ao menos 1 seção com fórmulas e variáveis explicadas`,
      );

      assert.ok(
        topic.examples.length >= 3,
        `Tópico ${slug} precisa de >= 3 exemplos resolvidos (tem ${topic.examples.length})`,
      );
      for (const ex of topic.examples) {
        assert.ok(ex.title.trim().length > 0, `Exemplo sem título em ${slug}`);
        assert.ok(ex.statement.trim().length > 0, `Exemplo sem enunciado em ${slug}`);
        assert.ok(ex.givenData.length > 0, `Exemplo sem dados em ${slug}`);
        assert.ok(ex.formula.label.trim().length > 0 && ex.formula.latex.trim().length > 0, `Exemplo sem fórmula em ${slug}`);
        assert.ok(ex.steps.length > 0, `Exemplo sem passos em ${slug}`);
        assert.ok(ex.finalResult.trim().length > 0, `Exemplo sem resultado final em ${slug}`);
        assert.ok(ex.reasoning.trim().length > 0, `Exemplo sem raciocínio em ${slug}`);
        totalExamples += 1;
      }

      assert.ok(
        topic.exercises.length >= 2,
        `Tópico ${slug} precisa de >= 2 exercícios (tem ${topic.exercises.length})`,
      );
      for (const pr of topic.exercises) {
        assert.ok(pr.statement.trim().length > 0, `Exercício sem enunciado em ${slug}`);
        assert.ok(pr.answer.trim().length > 0, `Exercício sem resposta em ${slug}`);
        assert.ok(pr.solutionSteps.length > 0, `Exercício sem resolução em ${slug}`);
        totalExercises += 1;
      }
    }
  }

  return {
    topics: TOPICS.length,
    examples: totalExamples,
    exercises: totalExercises,
  };
}

function verifyCurrencyMathDelimiter(): void {
  const sample1 = 'De R$ 50,00 para R$ 80,00, calcule $\\frac{80}{50}$';
  const segs1 = tokenizeMath(sample1);
  const mathSegs1 = segs1.filter((s) => s.type !== 'text');
  assert.equal(mathSegs1.length, 1, 'Deveria reconhecer exatamente 1 expressão matemática em sample1');
  assert.equal(mathSegs1[0].content, '\\frac{80}{50}');
  const reconstructedText1 = segs1
    .filter((s) => s.type === 'text')
    .map((s) => s.content)
    .join('');
  assert.ok(
    reconstructedText1.includes('R$ 50,00 para R$ 80,00'),
    `Texto monetário corrompido: ${reconstructedText1}`,
  );

  const sample2 = 'Um ingresso custa R$ 40,00 na meia e R$ 80,00 na inteira.';
  const segs2 = tokenizeMath(sample2);
  assert.equal(
    segs2.filter((s) => s.type !== 'text').length,
    0,
    'Dois valores em R$ não devem abrir modo matemático',
  );

  const sample3 = 'De R\\$ 30,00 para R\\$ 45,00, calcule $45 - 30 = 15$.';
  const segs3 = tokenizeMath(sample3);
  const mathSegs3 = segs3.filter((s) => s.type !== 'text');
  assert.equal(mathSegs3.length, 1);
  assert.equal(mathSegs3[0].content, '45 - 30 = 15');
}

function main(): void {
  const quizStats = verifyQuizzes();
  const theoryStats = verifyTheory();
  verifyCurrencyMathDelimiter();

  console.log(
    [
      'VERIFICAÇÃO CONCLUÍDA COM SUCESSO:',
      `- Quizzes gerados: ${quizStats.quizzes} (${quizStats.questions} questões válidas, 2 por módulo)`,
      `- Templates testados: ${ALL_TEMPLATES.length} (${quizStats.templateRuns} execuções paramétricas)`,
      `- Assinaturas únicas nos 50 quizzes: ${quizStats.uniqueSignatures} (máx. sobreposição consecutiva: ${quizStats.maxConsecutiveOverlap}/10)`,
      `- Tópicos de teoria: ${theoryStats.topics}/${TOTAL_TOPICS} (${theoryStats.examples} exemplos resolvidos, ${theoryStats.exercises} exercícios)`,
      '- Proteção de R$ em MathText: OK (3 cenários validados)',
    ].join('\n'),
  );
}

main();
