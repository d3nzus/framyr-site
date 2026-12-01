export const REPO = 'https://github.com/Romyr05/framyr'
export const MARK = `${import.meta.env.BASE_URL}favicon.png`
export const YEAR = 2026

export interface NavLink {
  label: string
  to: string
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

export type Command = [cmd: string, description: string]

export interface SiteLink {
  label: string
  href: string
}

export interface Creator {
  name: string
  href: string
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Overview', to: '/#overview' },
  { label: 'Docs', to: '/docs' },
  { label: 'Playground', to: '/playground' },
]

export const HERO_WORDS = [
  'projects',
  'pages',
  'ideas',
  'interfaces',
  'work',
]

export const HERO_CODE = `const title = "Hello, Framyr"

function card(name) {
  return div(class = "card") {
    text() { "Hi, \${name}" }
    par() { "Built by a function, not a template." }
  }
}

render(div(class = "board") {
  card("Ada")
  card("Grace")
  button(on_click = "alert('Welcome!')") { "Say hello" }
}, title = title, lang = "en")`

export const OVERVIEW_SOURCE = `let day = "Monday"

function task(title, done) {
  return row(class = "task", gap = 10) {
    checkbox(checked = done)
    par() { title }
  }
}

render(div(class = "app", padding = 24) {
  text() { "Today's tasks" }
  par() { "A short list for \${day}." }
  task("Ship the docs", true)
  task("Style the cards", false)
  input(placeholder = "Add a task", on_change = "saveTask()")
  button(on_click = "addTask()") { "Add" }
}, title = "Today's tasks")`

export const FEATURES: Feature[] = [
  {
    number: '01',
    title: 'Atomic',
    body: 'Structure, style, and behavior live in one `.fmyr` file. One source renders one self-contained page.',
  },
  {
    number: '02',
    title: 'Abstractable',
    body: 'Name components, pass them to functions, and return fresh ones; Reusable UI without a separate template layer.',
  },
  {
    number: '03',
    title: 'Component-driven',
    body: 'Every part of the page is a component: elements, native controls, and your own functions compose into one tree.',
  },
  {
    number: '04',
    title: 'Stylable',
    body: '`id`, `class`, CSS attributes, and `stylesheet()` style components directly; numbers become pixels and CSS lands in `<head>`.',
  },
]

export const PIPELINE: PipelineStep[] = [
  { label: 'program.fmyr', note: 'source' },
  { label: 'Scanner', note: 'tokens' },
  { label: 'Parser', note: 'tree' },
  { label: 'Interpreter', note: 'values' },
  { label: 'page.html', note: 'output' },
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
  'cd framyr',
  './build.sh',
  './run examples/native-components.fmyr',
]

export const CLONE_OUTPUT = 'Rendered examples/native-components.html'

export const EXTENSION_COMMAND = 'code --install-extension extensions/framyr-0.1.0.vsix'

export const PROJECT_LINKS: SiteLink[] = [
  { label: 'Repository', href: REPO },
  { label: 'README', href: `${REPO}#readme` },
  { label: 'Examples', href: `${REPO}/tree/main/examples` },
  { label: 'VS Code extension', href: `${REPO}/tree/main/extensions` },
]

export const CREATORS: Creator[] = [
  { name: 'Renz Fredrick Banas', href: 'https://github.com/d3nzus' },
  { name: 'John Romyr Lopez', href: 'https://github.com/romyr05' },
]
