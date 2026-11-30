export const REPO = 'https://github.com/Romyr05/cmsc124-Interpreter'
export const MARK = `${import.meta.env.BASE_URL}favicon.png`
export const YEAR = 2026

export interface NavLink {
  label: string
  href: string
}

export interface Feature {
  number: string
  title: string
  body: string
}

export interface PipelineStep {
  label: string
  note: string
}

export interface TourItem {
  id: string
  tab: string
  title: string
  body: string
  points: string[]
  code: string
  file: string
  result: string
}

export type Command = [cmd: string, description: string]

export interface Example {
  file: string
  title: string
  blurb: string
  code: string
}

export interface SiteLink {
  label: string
  href: string
}

export interface Creator {
  name: string
  href: string
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Overview', href: '#overview' },
  { label: 'Language', href: '#language' },
  { label: 'Examples', href: '#examples' },
  { label: 'Docs', href: '#docs' },
]

export const HERO_CODE = `let heading = "Hello, Framyr"

let hello = script() {
  "alert('Welcome!')"
}

render(div() {
  text() { heading }
  par() { "HTML, from components." }
  button(on_click = hello) { "Say hello" }
}, title = heading, lang = "en")`

export const DEMO_SOURCE = `let shade = "blue"
div(color = shade) {
  "Choose an action: "
  let shade = "red"
  button(color = shade) { "Submit" }
}
print(shade)`

export const OVERVIEW_SOURCE = `let accent = "coral"
let hello = script() { "alert('Hello!')" }

let hero = div(class = "hero") {
  text() { "A new way to " }
  text() { "frame your GUI" }
  par() { "Framyr is an imperative GUI language made in Rust." }

  div(class = "actions") {
    button(on_click = hello) { "Get started" }
    button(color = accent) { "Read the docs" }
  }
}

render(hero, title = "Framyr", lang = "en")`

export const OVERVIEW_OUTPUT = `<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Framyr</title>
  </head>
  <body>
    <div class="hero">
      <h1>A new way to </h1>
      <h1>frame your GUI</h1>
      <p>Framyr is an imperative GUI language made in Rust.</p>
      <div class="actions">
        <button onclick="alert('Hello!')">
          Get started
        </button>
        <button style="color:coral;">
          Read the docs
        </button>
      </div>
    </div>
  </body>
</html>`

export const FEATURES: Feature[] = [
  {
    number: '01',
    title: 'Imperative by design',
    body: 'Write statements in sequence, control execution, and build interfaces through expressions.',
  },
  {
    number: '02',
    title: 'Reusable components',
    body: 'Bind elements to variables and reuse component values throughout your programs.',
  },
  {
    number: '03',
    title: 'Familiar programming concepts',
    body: 'Mutable bindings, lexical scopes, conditionals, loops, and expressions.',
  },
  {
    number: '04',
    title: 'Self-contained output',
    body: 'Generate complete HTML documents with embedded CSS and JavaScript.',
  },
]

export const PIPELINE: PipelineStep[] = [
  { label: 'program.fmyr', note: 'source' },
  { label: 'Scanner', note: 'tokens' },
  { label: 'Parser', note: 'tree' },
  { label: 'Interpreter', note: 'values' },
  { label: 'page.html', note: 'output' },
]

export const TOUR: TourItem[] = [
  {
    id: 'bindings',
    tab: 'Bindings',
    title: 'Names, shadowing, and the nearest scope',
    body: 'The div header reads the global shade before its body runs. Inside, a new shade shadows it for the button. When the body ends, the global is untouched.',
    points: [
      'Element headers run in the enclosing scope.',
      'A let inside a body belongs to that body.',
      'Assignment finds an existing binding outward.',
    ],
    code: DEMO_SOURCE,
    file: 'scoped-button.fmyr',
    result: 'print(shade) → blue',
  },
  {
    id: 'control',
    tab: 'Control flow',
    title: 'Branch on values, build components conditionally',
    body: 'if and while use the language’s truthiness rule. Element literals are expressions, so a branch can assign one to a component binding.',
    points: [
      'Braces and parentheses are required.',
      'Each branch gets its own scope.',
      'else if chains, and else follows } on the same line.',
    ],
    code: `let score = 82
let label
if (score > 50) {
  label = text() { "Pass" }
} else {
  label = text() { "Fail" }
}
div() { label }`,
    file: 'control-flow.fmyr',
    result: 'div contains → <h1>Pass</h1>',
  },
  {
    id: 'components',
    tab: 'Components',
    title: 'Compose once, insert anywhere',
    body: 'Component values are snapshots of generated HTML. Binding a card evaluates its body immediately; using the name later inserts the stored fragment raw.',
    points: [
      'Bodies run once, when the binding is evaluated.',
      'Reuse inserts the same HTML, not a fresh render.',
      'Strings are escaped; component markup is inserted raw.',
    ],
    code: `let heading = text() { "Components as values" }

let card = div() {
  heading
  par() { "The card is bound once and passed to render." }
}

render(card, title = "Component values")`,
    file: 'components.fmyr',
    result: 'writes components.html',
  },
  {
    id: 'render',
    tab: 'Render & events',
    title: 'From a component to a finished document',
    body: 'render writes the page and stops interpretation. title and lang shape the document wrapper; on_click emits an inline JavaScript handler.',
    points: [
      'One render per file, top level only.',
      'Output path is the source name with .html.',
      'on_click accepts a string or script component.',
    ],
    code: `let heading = "Interactive Demo"

let hello = script() {
  "alert('Hello!')"
}

render(div() {
  text() { heading }
  button(on_click = hello) { "Say hello" }
}, title = heading, lang = "en")`,
    file: 'interactive.fmyr',
    result: '<html lang="en"> + <title>',
  },
]

export const COMMANDS: Command[] = [
  ['./run <file>', 'Execute a program. Only print() and top-level elements produce output.'],
  ['./run --tokenize <file>', 'Dump the token stream with kinds, lexemes, and lines.'],
  ['./run --parse <file>', 'Print the parsed tree without executing anything.'],
  ['./run --eval <file>', 'Run the program and print each bare expression value.'],
  ['./run', 'Open the REPL. Bare expression values are printed.'],
]

export const CLONE_STEPS = [
  `git clone ${REPO}.git`,
  'cd cmsc124-Interpreter',
  './build.sh',
  './run examples/interactive.fmyr',
]

export const CLONE_OUTPUT = 'Rendered examples/interactive.html'

export const EXAMPLES: Example[] = [
  {
    file: 'scoped-button.fmyr',
    title: 'Shadowing without surprises',
    blurb: 'A div reads the global shade, an inner binding turns the button red, and print still sees blue.',
    code: `let shade = "blue"
div(color = shade) {
  "Choose an action: "
  let shade = "red"
  button(color = shade) { "Submit" }
}
print(shade)`,
  },
  {
    file: 'components.fmyr',
    title: 'Compose once, reuse anywhere',
    blurb: 'A heading and card are bound as component values, then inserted into the rendered document.',
    code: `let heading = text() { "Components as values" }
let card = div() {
  heading
  par() { "The card is bound once and passed to render." }
}
render(card, title = "Component values")`,
  },
  {
    file: 'interactive.fmyr',
    title: 'A button that talks',
    blurb: 'Document options, raw script components, and an on_click handler wired together.',
    code: `let hello = script() { "alert('Hello!')" }
render(div() {
  text() { "Interactive Demo" }
  button(on_click = hello) { "Say hello" }
}, title = "Interactive Demo", lang = "en")`,
  },
]

export const PROJECT_LINKS: SiteLink[] = [
  { label: 'Repository', href: REPO },
  { label: 'README', href: `${REPO}#readme` },
  { label: 'Examples', href: `${REPO}/tree/main/examples` },
]

export const CREATORS: Creator[] = [
  { name: 'Renz Fredrick Banas', href: 'https://github.com/d3nzus' },
  { name: 'John Romyr Lopez', href: 'https://github.com/romyr05' },
]
