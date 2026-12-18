'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search, X } from 'lucide-react';
import type { ModuleId } from '@/types/math';
import { MODULES, MODULES_MAP } from '@/lib/modules-meta';
import { getAllTopics, getTopicsByModule } from '@/data/theory';
import { WorkedExampleCard } from '@/components/WorkedExampleCard';

interface FlattenedExample {
  moduleId: ModuleId;
  moduleTitle: string;
  topicSlug: string;
  topicTitle: string;
  example: ReturnType<typeof getAllTopics>[number]['examples'][number];
}

export default function ExemplosPage() {
  const [selectedModule, setSelectedModule] = useState<'all' | ModuleId>('all');
  const [selectedTopicSlug, setSelectedTopicSlug] = useState<string>('all');
  const [query, setQuery] = useState('');

  const allTopics = getAllTopics();

  const availableTopics = useMemo(() => {
    if (selectedModule === 'all') {
      return allTopics;
    }
    return getTopicsByModule(selectedModule);
  }, [allTopics, selectedModule]);

  const allExamples = useMemo<FlattenedExample[]>(() => {
    const items: FlattenedExample[] = [];
    for (const mod of MODULES) {
      const modTopics = getTopicsByModule(mod.id);
      for (const topic of modTopics) {
        for (const example of topic.examples) {
          items.push({
            moduleId: mod.id,
            moduleTitle: mod.shortTitle,
            topicSlug: topic.slug,
            topicTitle: topic.title,
            example,
          });
        }
      }
    }
    return items;
  }, []);

  const filteredExamples = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return allExamples.filter((item) => {
      if (selectedModule !== 'all' && item.moduleId !== selectedModule) {
        return false;
      }
      if (
        selectedTopicSlug !== 'all' &&
        item.topicSlug !== selectedTopicSlug
      ) {
        return false;
      }
      if (!normalizedQuery) return true;

      const searchable = [
        item.example.title,
        item.example.statement,
        item.example.reasoning,
        item.topicTitle,
        item.moduleTitle,
        MODULES_MAP[item.moduleId].title,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(normalizedQuery);
    });
  }, [allExamples, query, selectedModule, selectedTopicSlug]);

  const handleModuleChange = (modId: 'all' | ModuleId) => {
    setSelectedModule(modId);
    if (modId !== 'all') {
      const modTopics = getTopicsByModule(modId);
      const stillValid = modTopics.some((t) => t.slug === selectedTopicSlug);
      if (!stillValid) {
        setSelectedTopicSlug('all');
      }
    }
  };

  const hasActiveFilters =
    selectedModule !== 'all' ||
    selectedTopicSlug !== 'all' ||
    query.trim().length > 0;

  const resetFilters = () => {
    setSelectedModule('all');
    setSelectedTopicSlug('all');
    setQuery('');
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
      <header className="border-b border-[#D8E1EC] pb-8">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
          Exemplos resolvidos
        </h1>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#475569]">
          Consulte problemas comentados passo a passo de todos os módulos, com dados identificados, fórmula, resolução e raciocínio.
        </p>

        <div className="mt-6 space-y-4">
          <div className="overflow-x-auto pb-1">
            <div
              role="tablist"
              aria-label="Filtrar por módulo"
              className="inline-flex min-w-max rounded-lg bg-[#EDF2F7] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedModule === 'all'}
                onClick={() => handleModuleChange('all')}
                className={`rounded-md px-3.5 py-2 text-base font-medium whitespace-nowrap transition-[background-color,color] duration-150 ${
                  selectedModule === 'all'
                    ? 'bg-white text-[#0F172A]'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                Todos
              </button>
              {MODULES.map((mod) => (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedModule === mod.id}
                  onClick={() => handleModuleChange(mod.id)}
                  className={`rounded-md px-3.5 py-2 text-base font-medium whitespace-nowrap transition-[background-color,color] duration-150 ${
                    selectedModule === mod.id
                      ? 'bg-white text-[#0F172A]'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {mod.shortTitle}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="filtro-assunto"
                className="mb-1.5 block text-sm font-medium text-[#475569]"
              >
                Filtrar por assunto
              </label>
              <select
                id="filtro-assunto"
                value={selectedTopicSlug}
                onChange={(e) => setSelectedTopicSlug(e.target.value)}
                className="w-full rounded-lg border border-[#D8E1EC] bg-white px-3.5 py-2.5 text-base text-[#0F172A] transition-[border-color] duration-150 focus:border-[#1D4ED8] focus:outline-none"
              >
                <option value="all">Todos os assuntos</option>
                {availableTopics.map((topic) => (
                  <option key={topic.slug} value={topic.slug}>
                    {topic.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="busca-exemplos"
                className="mb-1.5 block text-sm font-medium text-[#475569]"
              >
                Buscar por palavra-chave
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#475569]"
                  aria-hidden="true"
                />
                <input
                  id="busca-exemplos"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ex.: cilindro, mediana, seno, senha..."
                  className="w-full rounded-lg border border-[#D8E1EC] bg-white py-2.5 pr-10 pl-10 text-base text-[#0F172A] placeholder:text-[#94A3B8] transition-[border-color] duration-150 focus:border-[#1D4ED8] focus:outline-none"
                />
                {query.length > 0 && (
                  <button
                    type="button"
                    aria-label="Limpar busca"
                    onClick={() => setQuery('')}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-[#475569] transition-[color] duration-150 hover:text-[#0F172A]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-sm text-[#475569] tabular-nums">
              {filteredExamples.length}{' '}
              {filteredExamples.length === 1
                ? 'exemplo encontrado'
                : 'exemplos encontrados'}
              {allExamples.length > 0 &&
              filteredExamples.length !== allExamples.length
                ? ` de ${allExamples.length}`
                : ''}
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-sm font-medium text-[#1D4ED8] transition-[color,opacity] duration-150 hover:underline"
              >
                Limpar filtros
              </button>
            )}
          </div>
        </div>
      </header>

      {filteredExamples.length === 0 ? (
        <div className="mt-10 rounded-xl border border-[#D8E1EC] bg-white p-8 text-center">
          <h2 className="font-heading text-2xl font-bold text-[#0F172A]">
            {allExamples.length === 0
              ? 'Exemplos em preparação'
              : 'Nenhum exemplo corresponde aos filtros'}
          </h2>
          <p className="mt-2 text-base text-[#475569]">
            {allExamples.length === 0
              ? 'Os exemplos detalhados serão exibidos aqui assim que o conteúdo teórico for carregado.'
              : 'Tente alterar o módulo, selecionar outro assunto ou limpar a busca.'}
          </p>
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-base font-semibold text-white transition-[background-color] duration-150 hover:bg-[#1E40AF]"
            >
              Limpar filtros
            </button>
          ) : (
            <Link
              href="/teoria"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-base font-semibold text-white transition-[background-color] duration-150 hover:bg-[#1E40AF]"
            >
              <span>Ir para o material teórico</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {filteredExamples.map((item, idx) => (
            <WorkedExampleCard
              key={`${item.topicSlug}-${item.example.id}`}
              example={item.example}
              index={idx}
              contextLabel={`${item.moduleTitle} · ${item.topicTitle}`}
              topicHref={`/teoria/${item.moduleId}/${item.topicSlug}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
