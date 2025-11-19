import { useEffect, useRef } from 'react';

interface CodeBlockProps {
  code: string;
  language: 'html' | 'css';
  filename: string;
  onCopy: () => void;
  onDownload: () => void;
}

export function CodeBlock({ code, language, filename, onCopy, onDownload }: CodeBlockProps) {
  const codeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (codeRef.current) {
      // Simple syntax highlighting using regex
      const highlighted = highlightCode(code, language);
      codeRef.current.innerHTML = highlighted;
    }
  }, [code, language]);

  return (
    <div className="code-container">
      <div className="code-header">
        <span>{filename}</span>
        <div>
          <button className="btn-icon" onClick={onCopy} title="Copy">
            📋 Copy
          </button>
          <button className="btn-icon" onClick={onDownload} title="Download">
            💾 Download
          </button>
        </div>
      </div>
      <pre className="code-block">
        <code ref={codeRef} className={`language-${language}`}>
          {code}
        </code>
      </pre>
    </div>
  );
}

function highlightCode(code: string, language: 'html' | 'css'): string {
  if (language === 'html') {
    return code
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/&lt;(!DOCTYPE[^&]*?)&gt;/g, '<span class="token doctype">&lt;$1&gt;</span>')
      .replace(/&lt;(\/?[\w-]+)/g, '<span class="token tag">&lt;$1</span>')
      .replace(/&gt;/g, '<span class="token tag">&gt;</span>')
      .replace(/([\w-]+)=/g, '<span class="token attr-name">$1</span>=')
      .replace(/="([^"]*)"/g, '=<span class="token attr-value">"$1"</span>')
      .replace(/&lt;!--(.*?)--&gt;/g, '<span class="token comment">&lt;!--$1--&gt;</span>');
  } else if (language === 'css') {
    return code
      .replace(/([.#]?[\w-]+)\s*\{/g, '<span class="token selector">$1</span> {')
      .replace(/([\w-]+):/g, '<span class="token property">$1</span>:')
      .replace(/:\s*([^;}\n]+)/g, ': <span class="token value">$1</span>')
      .replace(/\/\*.*?\*\//g, '<span class="token comment">$&</span>')
      .replace(/@([\w-]+)/g, '<span class="token at-rule">@$1</span>');
  }
  return code;
}
