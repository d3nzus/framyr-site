import type { ReactNode } from 'react'
import { escapeHtml, highlightFramyr } from '../lib/highlight'
import CopyButton from './CopyButton'

export type CodeCardLang = 'fmyr' | 'html'
export type CodeCardTone = 'dark' | 'paper'

interface CodeCardProps {
  code: string
  file: string
  lang?: CodeCardLang
  tone?: CodeCardTone
  footer?: ReactNode
}

function CodeCard({ code, file, lang = 'fmyr', tone = 'dark', footer }: CodeCardProps) {
  const lines = code.split('\n')
  return (
    <div className={`code-card code-card--${tone}`}>
      <div className="code-bar">
        <span className="code-dots" aria-hidden="true">
          <i /> <i /> <i />
        </span>
        <span className="code-file">{file}</span>
        <CopyButton text={code} />
      </div>
      <pre className="code-body" aria-label={`${file} source code`}>
        <code>
          {lines.map((line, index) => (
            <span className="code-line" key={`${file}-${index}`}>
              <span className="code-ln" aria-hidden="true">{index + 1}</span>
              <span
                className="code-text"
                dangerouslySetInnerHTML={{
                  __html: lang === 'fmyr' ? highlightFramyr(line) : escapeHtml(line),
                }}
              />
            </span>
          ))}
        </code>
      </pre>
      {footer && <div className="code-footer">{footer}</div>}
    </div>
  )
}

export default CodeCard
