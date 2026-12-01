export interface DocsSection {
  id: string
  number: string
  title: string
  body: string
  points?: string[]
  code?: string
  file?: string
  result?: string
}

export interface DocsChapter {
  id: number
  title: string
  body: string
  points: string[]
  code?: string
  file?: string
  result?: string
  preview?: string
  sections?: DocsSection[]
}

export const DOCS_CHAPTERS: DocsChapter[] = [
  {
    id: 0,
    title: 'Introduction',
    body: 'The Framyr language is designed to make building your GUI easier. Built on top of the Rust Programming Language, it abstracts on top of a robust and fast low-level interpreter and compiles to HTML, the most widely used markup language in the world. It utilizes component-based structuring similar to existing frameworks like React, while maintaining control over the DOM with its own language rules.',
    points: [],
  },
  {
    id: 1,
    title: 'Getting Started',
    body: 'Framyr is distributed as a Rust project. Clone the interpreter, build the release binary, and run a .fmyr file to produce a self-contained HTML page. The repository pins its toolchain, so a stable Rust and Cargo install plus a Bash shell are all you need; Python 3 is only required for the course test harness.',
    points: [
      'Install Rust with rustup, then confirm that cargo --version works.',
      'Clone the repository and enter it: git clone https://github.com/Romyr05/framyr.git, then cd framyr.',
      'Build the interpreter with ./build.sh; run it again after changing Rust sources.',
      './run <file> executes a program, while ./run with no file opens the REPL.',
      'Optional editor support: code --install-extension extensions/framyr-0.1.0.vsix',
    ],
    code: `git clone https://github.com/Romyr05/framyr.git
cd framyr
./build.sh
./run examples/scoped-button.fmyr`,
    file: 'bash',
    result: 'Rendered examples/scoped-button.html',
  },
  {
    id: 2,
    title: 'How to make your first .fmyr',
    body: 'A Framyr program is a plain text file with the .fmyr extension. Calling render once at the top level builds the document, writes it next to the source file, and stops the program. Save the program below as hello.fmyr, run it with ./run hello.fmyr, and open the generated hello.html in a browser.',
    points: [
      'Create a file named hello.fmyr and paste the program into it.',
      'render(...) takes an element and writes a sibling .html file named after the source.',
      'Run ./run hello.fmyr from the repository root; the interpreter prints Rendered hello.html.',
      'There is no server or separate build step: the .html file is the finished page.',
    ],
    code: `render(text() { "Hello, world!" }, title = "Hello, world")`,
    file: 'hello.fmyr',
    result: 'writes hello.html',
    preview:
      '<!DOCTYPE html><html lang="html"><head><title>Hello, world</title></head><body><h1>Hello, world!</h1></body></html>',
  },
  {
    id: 3,
    title: 'Common Programming Concepts',
    body: 'Framyr borrows the shape of everyday programming: bindings, types, functions, comments, and control flow. These chapters cover the pieces you will use in every program.',
    points: [],
    sections: [
      {
        id: 'variables',
        number: '3.1',
        title: 'Variables',
        body: 'let declares a mutable binding and const declares one that cannot be reassigned. Values are dynamically typed, so a binding can hold a number now and a string later. Assignment updates the nearest existing binding, while a new let in a nested body shadows the outer name until that body ends.',
        points: [
          'let name = "Ada" creates a binding; name = "Grace" updates it.',
          'const limit = 10 cannot be reassigned.',
          'let value with no initializer waits for its first assignment.',
          'A let inside an element, if, while, or function body shadows outer names.',
        ],
        code: `let count = 0
const label = "Views"

count = count + 1

div() {
  let count = 10
  text() { label + ": " + to_string(count) }
}

print(count)`,
        file: 'variables.fmyr',
        result: 'print(count) → 1',
      },
      {
        id: 'types',
        number: '3.2',
        title: 'Types',
        body: 'Every value has one of a small set of runtime types: number, string, bool, null, component, script, or function. Numbers are floating point, even for whole values. Types are checked when an operation runs, and type_of reports the type of any value.',
        points: [
          'number: 42 or 3.5, printed without a trailing .0.',
          'string: text in double quotes, with ${name} interpolation.',
          'bool: true or false; null is the absence of a value.',
          'component and script hold generated markup; function holds a callable value.',
        ],
        code: `let age = 42
let price = 3.5
let name = "Ada"
let ready = true
let missing = null

print(type_of(age))
print(type_of(price))
print(type_of(name))
print(type_of(ready))
print(type_of(missing))`,
        file: 'types.fmyr',
        result: 'number, number, string, bool, null',
      },
      {
        id: 'functions',
        number: '3.3',
        title: 'Functions',
        body: 'function name(a, b) { ... } binds a function, while function(a, b) { ... } is a value you can store or return. Functions capture the scope where they were created, so a returned function keeps its own state. Every call is checked for the right number of arguments.',
        points: [
          'return ends the call; a bare return, or no return, gives null.',
          'Closures capture variables, not copies.',
          'Recursion and mutual recursion work without special syntax.',
          'Natives: print, to_string, length, and type_of.',
        ],
        code: `function makeCounter() {
  let count = 0
  return function() {
    count = count + 1
    return count
  }
}

let next = makeCounter()

print(next())
print(next())
print(next())`,
        file: 'functions.fmyr',
        result: '1, 2, 3',
      },
      {
        id: 'comments',
        number: '3.4',
        title: 'Comments',
        body: 'Comments are ignored by the interpreter and are useful for leaving notes beside a program. A # starts a line comment and #* ... *# wraps a block comment.',
        points: [
          '# comments out the rest of the line.',
          '#* ... *# spans multiple lines.',
          'Block comments do not nest.',
        ],
        code: `# Say hello
#* This block comment spans
   two lines. *#
render(text() { "Hello, comments" }, title = "Comments")`,
        file: 'comments.fmyr',
        result: 'writes comments.html',
      },
      {
        id: 'control-flow',
        number: '3.5',
        title: 'Control Flow',
        body: 'if and while use the language’s truthiness rule: 0 and empty strings are falsey. Inside an element body, a branch can contribute elements directly, and each branch or loop iteration gets its own scope.',
        points: [
          '0, -0, and "" are falsey; everything else is truthy.',
          'Braces and parentheses are required.',
          'Elements in a branch join the enclosing element.',
          'else must follow the closing brace on the same line.',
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
    ],
  },
  {
    id: 4,
    title: 'Components',
    body: 'Every element is a component value. A binding stores the markup its body produced, so reusing the name inserts the same HTML fragment; calling a function that returns an element builds a fresh one. Native controls such as input, checkbox, dropdown, and grid are components too, and attributes such as color, padding, and class become HTML and CSS on the element.',
    points: [
      'Bodies run once, when the binding is evaluated.',
      'Strings are HTML-escaped; component values are inserted raw.',
      'A function that returns an element builds a fresh component on every call.',
      'Native components include form controls and layout helpers such as row, column, and grid.',
    ],
    code: `let heading = text() { "Components as values" }

function card(title) {
  return div(class = "card") {
    text() { title }
    par() { "Built by a function, not a template." }
  }
}

let page = div() {
  heading
  card("First card")
  card("Second card")
}

render(page, title = "Components")`,
    file: 'components.fmyr',
    result: 'writes components.html',
  },
  {
    id: 5,
    title: 'Render',
    body: 'render turns a component into a finished HTML document and stops interpretation. It takes one component plus optional title and lang options, writes the page next to the source file, and reports the output path. Only one render is allowed, at the top level.',
    points: [
      'One render per file, top level only.',
      'The output path replaces .fmyr with .html.',
      'title and lang shape the document wrapper; lang defaults to "html".',
      'Styles are collected into <head>; scripts move to the end of <body>.',
    ],
    code: `let hello = script() { "alert('Hello!')" }

render(div() {
  text() { "Interactive Demo" }
  button(on_click = hello) { "Say hello" }
}, title = "Interactive Demo", lang = "en")`,
    file: 'interactive.fmyr',
    result: 'writes interactive.html',
  },
]
