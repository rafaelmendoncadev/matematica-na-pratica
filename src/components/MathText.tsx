import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

interface MathBlockProps {
  latex: string;
  className?: string;
}

type Segment =
  | { type: 'text'; content: string }
  | { type: 'inline-math'; content: string }
  | { type: 'block-math'; content: string };

function findClosingDelimiter(
  input: string,
  startIndex: number,
  delimiter: '$' | '$$',
): number {
  let i = startIndex;
  while (i < input.length) {
    if (input[i] === '\\' && i + 1 < input.length) {
      i += 2;
      continue;
    }
    if (delimiter === '$$') {
      if (input.startsWith('$$', i)) {
        return i;
      }
      i += 1;
    } else {
      if (input[i] === '$') {
        return i;
      }
      i += 1;
    }
  }
  return -1;
}

function isCurrencyDollar(input: string, index: number): boolean {
  if (index <= 0) return false;
  if (input[index - 1] !== 'R') return false;
  return index === 1 || !/[A-Za-zÀ-ÿ0-9$]/.test(input[index - 2]);
}

export function tokenizeMath(input: string): Segment[] {
  const segments: Segment[] = [];
  let buffer = '';
  let i = 0;

  const flushText = () => {
    if (buffer.length > 0) {
      segments.push({ type: 'text', content: buffer });
      buffer = '';
    }
  };

  while (i < input.length) {
    if (input[i] === '\\' && input[i + 1] === '$') {
      buffer += '$';
      i += 2;
      continue;
    }

    if (input.startsWith('$$', i)) {
      const closeIdx = findClosingDelimiter(input, i + 2, '$$');
      if (closeIdx !== -1) {
        flushText();
        segments.push({
          type: 'block-math',
          content: input.slice(i + 2, closeIdx).trim(),
        });
        i = closeIdx + 2;
        continue;
      }
      buffer += '$$';
      i += 2;
      continue;
    }

    if (input[i] === '$') {
      if (isCurrencyDollar(input, i)) {
        buffer += '$';
        i += 1;
        continue;
      }

      const closeIdx = findClosingDelimiter(input, i + 1, '$');
      if (closeIdx !== -1) {
        const candidate = input.slice(i + 1, closeIdx);
        // Guard against stray single '$' before currency/spaces with no math intent
        const looksLikeStrayCurrency =
          candidate.trim().length === 0 ||
          (/^\s*\d/.test(candidate) && /\bR\s*$/.test(candidate));
        if (!looksLikeStrayCurrency) {
          flushText();
          segments.push({
            type: 'inline-math',
            content: candidate.trim(),
          });
          i = closeIdx + 1;
          continue;
        }
      }

      buffer += '$';
      i += 1;
      continue;
    }

    buffer += input[i];
    i += 1;
  }

  flushText();
  return segments;
}

function renderKatex(latex: string, displayMode: boolean): string {
  return katex.renderToString(latex, {
    displayMode,
    throwOnError: false,
    strict: false,
  });
}

export function MathText({ text, className }: MathTextProps) {
  const segments = tokenizeMath(text);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'text') {
          return <span key={idx}>{seg.content}</span>;
        }
        if (seg.type === 'block-math') {
          return (
            <span
              key={idx}
              className="block my-2 overflow-x-auto"
              dangerouslySetInnerHTML={{
                __html: renderKatex(seg.content, true),
              }}
            />
          );
        }
        return (
          <span
            key={idx}
            dangerouslySetInnerHTML={{
              __html: renderKatex(seg.content, false),
            }}
          />
        );
      })}
    </span>
  );
}

export function MathBlock({ latex, className }: MathBlockProps) {
  const html = renderKatex(latex, true);

  return (
    <div
      className={
        className ? `overflow-x-auto py-1 ${className}` : 'overflow-x-auto py-1'
      }
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
