import type { ReactNode } from 'react'
import { highlightFramyrLines } from '../lib/highlight'
import CopyButton from './CopyButton'

interface CodeCardProps {
  code: string
  file: string
  footer?: ReactNode
}

function CodeCard({ code, file, footer }: CodeCardProps) {
  const lines = code.split('\n')
  const highlighted = highlightFramyrLines(lines)
  return (
    <div className="code-card">
      <div className="code-bar">
        <span className="code-dots" aria-hidden="true">
          <i /> <i /> <i />
        </span>
        <span className="code-file">{file}</span>
        <CopyButton text={code} />
      </div>
      <pre className="code-body" aria-label={`${file} source code`}>
        <code>
          {lines.map((_, index) => (
            <span className="code-line" key={`${file}-${index}`}>
              <span className="code-ln" aria-hidden="true">{index + 1}</span>
              <span
                className="code-text"
                dangerouslySetInnerHTML={{
                  __html: highlighted[index],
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
