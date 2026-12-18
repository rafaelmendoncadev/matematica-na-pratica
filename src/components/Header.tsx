'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '/', label: 'Página inicial' },
  { href: '/teoria', label: 'Material teórico' },
  { href: '/exemplos', label: 'Exemplos resolvidos' },
  { href: '/quiz', label: 'Fazer um quiz' },
  { href: '/desempenho', label: 'Meu desempenho' },
] as const;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const mobileOpen = openPathname === pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color] duration-200 ${
        scrolled || mobileOpen
          ? 'bg-white/90 backdrop-blur-md border-b border-[#D8E1EC]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="font-heading text-lg font-bold tracking-tight text-[#0F172A] whitespace-nowrap transition-[color,opacity] duration-150 hover:text-[#1D4ED8]"
        >
          Matemática na Prática
        </Link>

        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-[background-color,color] duration-150 ${
                  active
                    ? 'bg-[#EFF6FF] text-[#1D4ED8] font-semibold'
                    : 'text-[#475569] hover:bg-[#EDF2F7] hover:text-[#0F172A]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileOpen}
          onClick={() => setOpenPathname((prev) => (prev === pathname ? null : pathname))}
          className="inline-flex lg:hidden items-center justify-center rounded-lg border border-[#D8E1EC] bg-white p-2 text-[#0F172A] transition-[background-color,border-color] duration-150 hover:bg-[#EDF2F7]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#D8E1EC] bg-white px-4 py-3 sm:px-6">
          <nav aria-label="Navegação móvel" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenPathname(null)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-[background-color,color] duration-150 ${
                    active
                      ? 'bg-[#EFF6FF] text-[#1D4ED8] font-semibold'
                      : 'text-[#475569] hover:bg-[#EDF2F7] hover:text-[#0F172A]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
