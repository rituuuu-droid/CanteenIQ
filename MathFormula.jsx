import React, { useMemo } from 'react';
import katex from 'katex';

export default function MathFormula({ formula, display = false, className = '' }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(formula, {
        displayMode: display,
        throwOnError: false,
        output: 'html'
      });
    } catch (e) {
      console.warn('KaTeX rendering error for formula:', formula, e);
      return `<span class="font-mono text-emerald-400">${formula}</span>`;
    }
  }, [formula, display]);

  if (display) {
    return (
      <div 
        className={`my-3 overflow-x-auto py-2 text-center text-slate-100 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span 
      className={`inline-block mx-1 text-slate-100 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
