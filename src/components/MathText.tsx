import React, {useMemo} from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
  displayBlock?: boolean;
}

interface Token {
  type: 'text' | 'inline-math' | 'block-math';
  value: string;
}

function tokenizeMath(input: string): Token[] {
  const tokens: Token[] = [];
  const regex = /(\$\$[\s\S]+?\$\$|\$(?!\s)([^$\n]+?)(?<!\s)\$)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({type: 'text', value: input.slice(lastIndex, match.index)});
    }
    const raw = match[0];
    if (raw.startsWith('$$') && raw.endsWith('$$')) {
      tokens.push({type: 'block-math', value: raw.slice(2, -2).trim()});
    } else {
      tokens.push({type: 'inline-math', value: raw.slice(1, -1).trim()});
    }
    lastIndex = match.index + raw.length;
  }

  if (lastIndex < input.length) {
    tokens.push({type: 'text', value: input.slice(lastIndex)});
  }
  return tokens;
}

export const MathText: React.FC<MathTextProps> = ({text, className = '', displayBlock = false}) => {
  const rendered = useMemo(() => {
    if (!text) return [];
    if (displayBlock && !text.includes('$')) {
      return [{type: 'block-math' as const, value: text}];
    }
    return tokenizeMath(text);
  }, [text, displayBlock]);

  return (
    <span className={className}>
      {rendered.map((token, idx) => {
        if (token.type === 'text') {
          return <React.Fragment key={idx}>{token.value}</React.Fragment>;
        }
        const html = katex.renderToString(token.value, {
          displayMode: token.type === 'block-math',
          throwOnError: false,
          strict: false,
          trust: false,
        });
        return token.type === 'block-math' ? (
          <span
            key={idx}
            className="block my-2 overflow-x-auto"
            dangerouslySetInnerHTML={{__html: html}}
          />
        ) : (
          <span
            key={idx}
            className="inline-block align-baseline mx-0.5"
            dangerouslySetInnerHTML={{__html: html}}
          />
        );
      })}
    </span>
  );
};
