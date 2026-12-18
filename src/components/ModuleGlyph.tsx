import type { ModuleId } from '@/types/math';

interface ModuleGlyphProps {
  moduleId: ModuleId;
  className?: string;
}

export function ModuleGlyph({ moduleId, className = 'h-6 w-6' }: ModuleGlyphProps) {
  switch (moduleId) {
    case 'trigonometria':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M4 19L4 5L20 19Z" />
          <path d="M4 15H8V19" />
          <path d="M14.5 19A5.5 5.5 0 0 1 16 15.3" />
        </svg>
      );
    case 'combinatoria':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="5" cy="12" r="2.2" />
          <circle cx="19" cy="6" r="2.2" />
          <circle cx="19" cy="12" r="2.2" />
          <circle cx="19" cy="18" r="2.2" />
          <path d="M7.2 11.2L16.8 6.8" />
          <path d="M7.2 12H16.8" />
          <path d="M7.2 12.8L16.8 17.2" />
        </svg>
      );
    case 'probabilidade':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="4" y="4" width="16" height="16" rx="3.5" />
          <circle cx="8.5" cy="8.5" r="1" fill="currentColor" />
          <circle cx="12" cy="12" r="1" fill="currentColor" />
          <circle cx="15.5" cy="15.5" r="1" fill="currentColor" />
        </svg>
      );
    case 'geometria-espacial':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" />
          <path d="M12 12L20 7.5" />
          <path d="M12 12V21" />
          <path d="M12 12L4 7.5" />
        </svg>
      );
    case 'estatistica':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M4 20H20" />
          <rect x="6" y="13" width="3" height="7" rx="0.8" />
          <rect x="10.5" y="9" width="3" height="11" rx="0.8" />
          <rect x="15" y="5" width="3" height="15" rx="0.8" />
        </svg>
      );
  }
}
