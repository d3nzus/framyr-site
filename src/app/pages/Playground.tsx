import { useEffect, useRef, useState } from 'react'
import { HERO_CODE } from '../../content/site'

type FramyrRuntime = typeof import('../../framyr-wasm/framyr.js')

let runtimePromise: Promise<FramyrRuntime> | null = null

function loadRuntime() {
  runtimePromise ??= (async () => {
    const [framyr, wasm] = await Promise.all([
      import('../../framyr-wasm/framyr.js'),
      import('../../framyr-wasm/framyr_bg.wasm?url'),
    ])
    await framyr.default({ module_or_path: wasm.default })
    return framyr
  })()
  return runtimePromise
}

interface RunState {
  html: string
  output: string
  error: string
}

const EMPTY_RUN: RunState = { html: '', output: '', error: '' }

function Playground() {
  const [source, setSource] = useState(HERO_CODE)
  const [run, setRun] = useState<RunState>(EMPTY_RUN)
  const [status, setStatus] = useState<'loading' | 'ready' | 'running'>('loading')
  const runRef = useRef(0)

  async function execute(code: string) {
    const runId = ++runRef.current
    setStatus('running')

    try {
      const framyr = await loadRuntime()
      const result = framyr.run(code)
      try {
        if (runId === runRef.current) {
          setRun({
            html: result.html ?? '',
            output: result.output,
            error: result.error ?? '',
          })
        }
      } finally {
        result.free()
      }
    } catch (error) {
      if (runId === runRef.current) {
        setRun({
          ...EMPTY_RUN,
          error: error instanceof Error ? error.message : String(error),
        })
      }
    } finally {
      if (runId === runRef.current) {
        setStatus('ready')
      }
    }
  }

  useEffect(() => {
    let cancelled = false

    loadRuntime()
      .then(() => {
        if (cancelled) return
        setStatus('ready')
        return execute(HERO_CODE)
      })
      .catch((error: unknown) => {
        if (cancelled) return
        setStatus('ready')
        setRun({
          ...EMPTY_RUN,
          error: error instanceof Error ? error.message : String(error),
        })
      })

    return () => {
      cancelled = true
    }
  }, [])

  const busy = status !== 'ready'

  return (
    <div className="page-playground">
      <section className="page-head shell">
        <h1>Try Framyr</h1>
        <p className="section-lead">
          This interpreter runs locally as WebAssembly.
        </p>
      </section>

      <section className="playground shell">
        <div className="playground-panel">
          <div className="playground-bar">
            <span>program.fmyr</span>
            <button
              className="playground-run"
              type="button"
              onClick={() => execute(source)}
              disabled={busy}
            >
              {status === 'running' ? 'Running…' : 'Run'}
            </button>
          </div>
          <textarea
            className="playground-editor"
            aria-label="Framyr source code"
            spellCheck={false}
            value={source}
            onChange={(event) => setSource(event.target.value)}
          />
          {run.output && <pre className="playground-output">{run.output}</pre>}
          {run.error && (
            <pre className="playground-output playground-output--error">{run.error}</pre>
          )}
        </div>

        <div className="playground-panel">
          <div className="playground-bar">
            <span>preview</span>
            <span className="playground-status">
              {status === 'loading' ? 'Loading interpreter…' : 'Generated page'}
            </span>
          </div>
          {run.html ? (
            <iframe
              className="playground-preview"
              title="Rendered Framyr page"
              sandbox="allow-scripts"
              srcDoc={run.html}
            />
          ) : (
            <div className="playground-empty">
              Run a program to render its page here.
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Playground
