import { Suspense } from 'react';
import type { Metadata } from 'next';
import { QuizRunner } from '@/components/quiz/QuizRunner';

export const metadata: Metadata = {
  title: 'Fazer um quiz · Matemática na Prática',
  description:
    'Simulado dinâmico com 10 questões de Matemática do Ensino Médio, correção imediata e explicação passo a passo.',
};

function QuizLoadingFallback() {
  return (
    <div className="rounded-xl border border-[#D8E1EC] bg-white p-6 sm:p-8">
      <p className="text-base text-[#475569]">Carregando simulado...</p>
    </div>
  );
}

export default function QuizPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <Suspense fallback={<QuizLoadingFallback />}>
        <QuizRunner />
      </Suspense>
    </div>
  );
}
