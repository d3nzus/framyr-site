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
  { label: 'Overview', to: '/#overview' },
  { label: 'Language', to: '/#language' },
  { label: 'Examples', to: '/#examples' },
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

export const DEMO_SOURCE = `const shade = "blue"
div(color = shade) {
  "Choose an action: "
  let shade = "red"
  button(color = shade) { "Submit" }
}
print(shade)`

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

export const TOUR: TourItem[] = [
  {
    id: 'bindings',
    tab: 'Bindings',
    title: 'Names, shadowing, and the nearest scope',
    body: 'The div header reads the global shade before its body runs. Inside, a new shade shadows it for the button. When the body ends, the global is untouched.',
    points: [
      'const declares a name that cannot be reassigned.',
      'Element headers run in the enclosing scope.',
      'A let inside a body belongs to that body.',
      'Assignment finds an existing binding outward.',
    ],
    code: DEMO_SOURCE,
    file: 'bindings.fmyr',
    result: 'print(shade) → blue',
  },
  {
    id: 'control',
    tab: 'Control',
    title: 'Branch on values, place elements inline',
    body: 'if and while use the language’s truthiness rule: 0 and empty strings are falsey. Inside an element body, a branch can contribute elements directly.',
    points: [
      '0, -0, and "" are falsey; everything else is truthy.',
      'Braces and parentheses are required.',
      'Elements in a branch join the enclosing element.',
      'Each branch gets its own scope.',
    ],
    code: `let score = 82
let pending = 0

div() {
  if (pending) {
    par() { "Waiting" }
  } else {
    par() { "Ready" }
  }

  if (score > 50) {
    text() { "Pass" }
  } else {
    text() { "Fail" }
  }
}`,
    file: 'control-flow.fmyr',
    result: 'div → <p>Ready</p><h1>Pass</h1>',
  },
  {
    id: 'functions',
    tab: 'Functions',
    title: 'Reusable pages from functions and closures',
    body: 'A function that returns an element is a parameterized component. Closures keep their own state, so the counter numbers each card as it is built.',
    points: [
      'function name(a, b) { } binds a name; function(a, b) { } is a value.',
      'Closures capture variables, not copies.',
      'return ends the call; no return gives null.',
      'Calls are checked for arity and recursion depth.',
      'Natives: print, to_string, length, and type_of.',
    ],
    code: `function makeCounter() {
  let n = 0
  return function() {
    n = n + 1
    return n
  }
}

let next = makeCounter()

function card(title) {
  return div(color = "steelblue") {
    text() { to_string(next()) + ". " + title }
  }
}

render(div() {
  card("Declarations")
  card("Closures")
}, title = "Functions")`,
    file: 'functions.fmyr',
    result: 'writes functions.html',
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
      'A function that returns an element builds a fresh component.',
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
    id: 'styling',
    tab: 'Styling',
    title: 'Style with attributes, not a second file',
    body: 'id and class become HTML attributes. Spacing, color, and borders become CSS, and a stylesheet() component is collected into the page head.',
    points: [
      'id and class are escaped HTML attributes.',
      'Numbers become pixels for lengths; strings are raw CSS.',
      'stylesheet() is an alias for style(); both land in <head>.',
      'box is a div with a default border that a border attribute overrides.',
      'src inlines linked CSS and JavaScript files.',
    ],
    code: `let theme = stylesheet() {
  ".card { border-radius: 12px; }"
}

render(div(id = "page", padding = 24) {
  theme
  box(class = "card", border = "1px dashed #5088a8", padding = 12) {
    text(color = "steelblue") { "Styled by name" }
  }
}, title = "Styling")`,
    file: 'styles.fmyr',
    result: 'style → <head>',
  },
  {
    id: 'forms',
    tab: 'Forms',
    title: 'Form controls are native components',
    body: 'input, checkbox, radio, slider, dropdown, and option build form markup directly. Options are contextual names, so name, value, and checked stay ordinary variables elsewhere.',
    points: [
      'Void controls take no body: input(), checkbox(), radio(), slider().',
      'A true boolean option emits a bare attribute; false emits nothing.',
      'on_change accepts a string or a script component.',
      'grid, row, and column ship with the controls for layout.',
    ],
    code: `let save = script() { "console.log('saved')" }

render(div() {
  input(name = "user", placeholder = "Name", on_change = save)
  checkbox(name = "news", checked = true)
  dropdown(name = "team") {
    option(value = "dev", selected = true) { "Developer" }
    option(value = "ops") { "Operations" }
  }
}, title = "Form controls")`,
    file: 'native-components.fmyr',
    result: '<input> + <select>',
  },
  {
    id: 'render',
    tab: 'Render',
    title: 'From a component to a finished document',
    body: 'render writes the page and stops interpretation. title and lang shape the wrapper, on_click emits an inline handler, and styles and scripts are placed for you.',
    points: [
      'One render per file, top level only.',
      'Output path is the source name with .html.',
      'on_click accepts a string or script component.',
      'Styles go to <head>; scripts move to the end of <body>.',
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
  'cd framyr',
  './build.sh',
  './run examples/native-components.fmyr',
]

export const CLONE_OUTPUT = 'Rendered examples/native-components.html'

export const EXTENSION_COMMAND = 'code --install-extension extensions/framyr-0.1.0.vsix'

export const EXAMPLES: Example[] = [
  {
    file: 'scoped-button.fmyr',
    title: 'Shadowing without surprises',
    blurb: 'A div reads the global shade, an inner let turns the button red, and print still sees blue.',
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
    file: 'functions.fmyr',
    title: 'Pages built by functions',
    blurb: 'A closure numbers the cards, a recursive countdown fills the page, and one call renders the result.',
    code: `# A page built by functions: each card comes from one call, a closure numbers
# the cards, and a recursive function builds the countdown row.

# makeCounter returns a function that remembers its own count (a closure)
function makeCounter() {
  let count = 0
  return function() {
    count = count + 1
    return count
  }
}
let nextNumber = makeCounter()

# one card: the number comes from the closure, so every card gets the next one
function card(title, body, shade) {
  let number = nextNumber()
  return div(color = shade) {
    text() { to_string(number) + ". " + title }
    par() { body }
  }
}

# "3 2 1 go": recursion with a base case
function countdown(n) {
  if (n == 0) { return "go" }
  return to_string(n) + " " + countdown(n - 1)
}

# while loop + function call: a string of n stars
function stars(n) {
  let out = ""
  let i = 0
  while (i < n) {
    out = out + "*"
    i = i + 1
  }
  return out
}

let page = div() {
  text() { "Framyr functions" }
  card("Declarations", "function name(params) { body } binds a name.", "steelblue")
  card("Expressions", "function(params) { body } is a value you can store.", "seagreen")
  card("Closures", "Each card's number comes from one counter.", "darkorange")
  par() { countdown(3) }
  par() { stars(length("framyr")) }
}

print("cards made: " + to_string(nextNumber() - 1))
render(page, title = "Functions showcase", lang = "en")`,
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
  {
    file: 'native-components.fmyr',
    title: 'Forms and layout out of the box',
    blurb: 'Text inputs, a checkbox, a slider, a dropdown, a list, and a grid, all built from native components.',
    code: `# Native components: form controls, media, and layout.
let save = script() { "console.log('saved')" }

render(column(gap = 12) {
  text() { "Profile" }
  icon(name = "star", label = "Featured")
  input(name = "user", placeholder = "Username", on_change = save)
  input(type = "password", name = "pass", placeholder = "Password")
  checkbox(name = "news", checked = true)
  radio(name = "role", value = "dev", checked = true)
  slider(name = "volume", min = 0, max = 100, value = 50)
  dropdown(name = "team") {
    option(value = "design", selected = true) { "Design" }
    option(value = "build") { "Engineering" }
  }
  list() {
    item() { "First" }
    item() { "Second" }
  }
  grid(columns = 2, gap = 8) {
    par() { "A" }
    par() { "B" }
  }
}, title = "Native components")`,
  },
  {
    file: 'styles.fmyr',
    title: 'CSS that lives with the markup',
    blurb: 'id, class, spacing, and borders become attributes; a stylesheet component adds rules to the page head.',
    code: `# Styling without a separate CSS file: attributes become CSS, and a
# stylesheet component collects rules into <head>.

let theme = stylesheet() {
  ".chip:hover { border-color: #2f607d; }"
}

render(div(id = "page", padding = 24) {
  theme
  text(color = "#001820") { "Styled components" }
  par(color = "#5b6d72") {
    "id, class, spacing, and borders are attributes on the element."
  }

  row(gap = 12) {
    box(class = "chip", padding = 8) {
      par(color = "#2f607d") { "box" }
    }
    div(class = "chip", padding = 8, border = "1px dashed #5088a8") {
      par(color = "#a0453c") { "border" }
    }
  }
}, title = "Styling showcase", lang = "en")`,
  },
]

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
