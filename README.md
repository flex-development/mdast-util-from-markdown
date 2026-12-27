# mdast-util-from-markdown

[![github release](https://img.shields.io/github/v/release/flex-development/mdast-util-from-markdown.svg?include_prereleases\&sort=semver)](https://github.com/flex-development/mdast-util-from-markdown/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/mdast-util-from-markdown.svg)](https://npmjs.com/package/@flex-development/mdast-util-from-markdown)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/mdast-util-from-markdown.svg)](https://www.npmcharts.com/compare/@flex-development/mdast-util-from-markdown?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/mdast-util-from-markdown?cache)](https://bundlephobia.com/package/@flex-development/mdast-util-from-markdown)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/mdast-util-from-markdown)](https://packagephobia.now.sh/result?p=@flex-development/mdast-util-from-markdown)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/mdast-util-from-markdown)](https://bundlephobia.com/package/@flex-development/mdast-util-from-markdown)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/mdast-util-from-markdown.svg)](LICENSE.md)
[![codecov](https://codecov.io/github/flex-development/mdast-util-from-markdown/graph/badge.svg?token=qLeyGURlL3)](https://codecov.io/gh/flex-development/mdast-util-from-markdown)
[![conventional commits](https://img.shields.io/badge/-conventional%20commits-fe5196?logo=conventional-commits\&logoColor=ffffff)](https://conventionalcommits.org)
[![typescript](https://img.shields.io/badge/-typescript-3178c6?logo=typescript\&logoColor=ffffff)](https://typescriptlang.org)
[![vitest](https://img.shields.io/badge/-vitest-6e9f18?style=flat\&logo=vitest\&logoColor=ffffff)](https://vitest.dev)
[![yarn](https://img.shields.io/badge/-yarn-2c8ebb?style=flat\&logo=yarn\&logoColor=ffffff)](https://yarnpkg.com)

**[mdast][]** utility to turn markdown into a syntax tree

## Contents

- [What is this?](#what-is-this)
  - [Features](#features)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
  - [`fromMarkdown(value[, encoding][, options])`][api-from-markdown]
  - [`compiler([options])`][api-compiler]
  - [`preprocess(events)`][api-preprocess]
  - [`takeExtension(combined, extension[, field])`][api-take-extension]
  - [Subpath exports](#subpath-exports)
    - [`/creators`][api-creators]
    - [`/handles`][api-handles]
    - [`/mark/parse`][api-mark-parse]
    - [`/mark/tree`][api-mark-tree]
- [Types](#types)
  - [`CompileContext`][types-compile-context]
  - [`Config`][types-config]
  - [`Extension`][types-extension]
  - [`Options`][types-options]
  - [`Resume`][types-resume]
  - [`SyntaxExtension`][types-syntax-extension]
- [List of extensions](#list-of-extensions)
- [Syntax](#syntax)
- [Syntax tree](#syntax-tree)
- [Security](#security)
- [Related](#related)
- [Project](#project)
  - [Comparison](#comparison)
  - [Version](#version)
  - [Contribute](#contribute)

## What is this?

This package is a utility that takes markdown input and turns it into a [markdown abstract syntax tree][mdast].

This utility uses [`micromark`][micromark], which turns markdown into tokens, and then turns those tokens into nodes.

### Features

- CommonMark parsing powered by [`micromark`][micromark]
- [Syntax][micromark-extension] and compilation extensions
- Integration with the [`mark`][mark] ecosystem
- Configurable parser content type
- Configurable source positions and character encoding
- Support for strings, binary data, and file-like objects
- Reusable node creators and token event handlers
- Compilation of compatible event streams produced by other parsers
- Opt-in module augmentations for [`mark`][mark]
- Fully typed with [TypeScript][]

## When should I use this?

If you want to handle syntax trees manually, use this.\
When you *just* want to turn markdown into HTML, use [`micromark`][micromark] instead.\
For an easier time processing content, use the **[remark][]** ecosystem instead.

## Install

This package is [ESM only][esm].

In Node.js (version 18+) with [yarn][]:

```sh
yarn add @flex-development/mdast-util-from-markdown
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { fromMarkdown } from 'https://esm.sh/@flex-development/mdast-util-from-markdown'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { fromMarkdown } from 'https://esm.sh/@flex-development/mdast-util-from-markdown'
</script>
```

## Use

Say we have the following markdown file `example.md`:

```markdown
## Hello, *World*!
```

…and our module `example.mjs` looks as follows:

```js
import { fromMarkdown } from '@flex-development/mdast-util-from-markdown'
import { inspect } from '@flex-development/unist-util-inspect'
import { read } from 'to-vfile'

const file = await read('example.md')
const tree = fromMarkdown(file)

console.log(inspect(tree))
```

…now running `node example.mjs` yields:

```sh
root[1] (1:1-2:1, 0-19)
└─0 heading[3] (1:1-1:19, 0-18)
    │ depth: 2
    ├─0 text "Hello, " (1:4-1:11, 3-10)
    ├─1 emphasis[1] (1:11-1:18, 10-17)
    │   └─0 text "World" (1:12-1:17, 11-16)
    └─2 text "!" (1:18-1:19, 17-18)
```

## API

This package exports the identifiers [`fromMarkdown`][api-from-markdown], [`compiler`][api-compiler],
[`preprocess`][api-preprocess], and [`takeExtension`][api-take-extension].\
The default export is `fromMarkdown`.

Additional exports are located at [`@flex-development/mdast-util-from-markdown/creators`][api-creators]
and [`@flex-development/mdast-util-from-markdown/handles`][api-handles].

Module augmentations are located at [`@flex-development/mdast-util-from-markdown/mark/parse`][api-mark-parse]
and [`@flex-development/mdast-util-from-markdown/mark/tree`][api-mark-tree].

### `fromMarkdown(value[, encoding][, options])`

Turn markdown into a syntax tree.

#### Overloads

```ts
function fromMarkdown<T extends Root>(
  this: void,
  value: parse.FileLike | parse.Value | null | undefined,
  encoding?: parse.Encoding | null | undefined,
  options?: Options | null | undefined
): T
```

```ts
function fromMarkdown<T extends Root>(
  this: void,
  value: parse.FileLike | parse.Value | null | undefined,
  options?: Options | null | undefined
): T
```

#### Type Parameters

- `T` ([`Root`][mdast])
  — mdast

#### Parameters

- `value` ([`parse.FileLike`][parse-file-like] | [`parse.Value`][parse-value] | `null` | `undefined`)
  — the markdown to parse
- `encoding` ([`parse.Encoding`][parse-encoding] | `null` | `undefined`, optional)
  — the [character encoding][encoding] to use when `value`, or its contents, is an [`Uint8Array`][uint8-array]
  - default: `'utf8'`
- `options` ([`Options`][types-options] | `null` | `undefined`, optional)
  — the configuration options

#### Returns

(`T`) mdast

### `compiler([options])`

Create an [mdast][] compiler.\
The compiler only understands complete buffering, not streaming.\
It is intended to be used once.

The compiler can consume event streams produced by [`micromark`][micromark],
as well as compatible event streams produced by parsers built with [`mark`][mark].

> 👉 **Note**: Native `micromark` tokenization contexts
> do not support `mark`'s [`SerializeOptions`][parse-serialize-options].\
> Event handlers intended to work with both ecosystems should use the boolean serialization option when expanding tabs.

#### Parameters

- `options` ([`Options`][types-options] | `null` | `undefined`, optional)
  — the configuration options

#### Returns

([`tree.Compile`][tree-compile]) The mdast compiler

### `preprocess(events)`

Prepare `events` before compilation begins.

Lists are prepared in the order their exit events are encountered.
Each list is prepared while it is at the end of the prepared event list to avoid shifting subsequent events.

#### Parameters

- **`this`** ([`tree.Context`][tree-context])
  — the event compilation context
- `events` ([`parse.Event[]`][parse-event])
  — the current list of events

#### Returns

(`undefined`) Nothing

### `takeExtension(combined, extension[, field])`

Merge `extension` into the `combined` configuration.

#### Parameters

- `combined` ([`tree.Config`][tree-config])
  — the current configuration
- `extension` ([`tree.Extension`][tree-extension])
  — the extension to merge
- `field` ([`keyof tree.Extension`][tree-extension] | `undefined`, optional)
  — the current `extension` field

#### Returns

(`undefined`) Nothing

### Subpath exports

#### `/creators`

`@flex-development/mdast-util-from-markdown/creators` exports default [`Node`][tree-node] factories by name.

#### `/handles`

`@flex-development/mdast-util-from-markdown/handles` exports default token [`Handle`][tree-handle]s by name.

#### `/mark/parse`

To register [`micromark` types][micromark-util-types] with `@flex-development/mark`,
import `@flex-development/mdast-util-from-markdown/mark/parse`.

```ts
import type {} from '@flex-development/mdast-util-from-markdown/mark/parse'
```

#### `/mark/tree`

To register [`mdast` types][mdast] and compilation data with `@flex-development/mark`,
import `@flex-development/mdast-util-from-markdown/mark/tree`.

This module augmentation requires [`mdast-util-from-markdown`][upstream] to be installed for `CompileData` support.\
If you don't need the original `CompileData` typings, you do **not** need to install the original package.\
In this case, TypeScript may report an unresolved module error if `skipLibCheck` is disabled,
as the declaration file references the original package.

```ts
import type {} from '@flex-development/mdast-util-from-markdown/mark/tree'
```

## Types

This package is fully typed with [TypeScript][].

### `CompileContext`

The event compilation context (`interface`).

Event compilation consumes the events of a parser to produce a syntax tree.

During compilation, event handlers orchestrate [`Node`][tree-node] creation, `enter` nodes onto the `stack`,
and `exit` them later.

The compilation `config` defines how token types map to compilation behavior.
After the initial compilation, [`Transform`][tree-transform]s can be applied to manipulate the final tree.

#### Extends

- [`tree.CompileContext`][tree-compile-context]

#### Properties

- `config` ([`Config`][types-config])
  — the compilation configuration
- `resume` ([`Resume`][types-resume])
  — stop `buffer`ing and serialize the captured node

### `Config`

The event compilation configuration (`interface`).

#### Extends

- [`tree.Config`][tree-config]

#### Properties

- `canContainEols` (`string[]`)
  — the list of node types that can contain line endings

### `Extension`

An event compilation extension (`interface`).

Compilation extensions define event handlers, listeners, processing hooks,
and transforms that customize compilation behavior.

They can be used to change how tokens are turned into nodes, as well as apply transformations to the final syntax tree.

#### Extends

- [`tree.Extension`][tree-extension]

#### Properties

- `canContainEols` (`string[]` | `null` | `undefined`, optional)
  — the list of node types that can contain line endings

### `Options`

Options for creating a syntax tree (`interface`).

#### Properties

- `contentType` ([`mut.ContentType`][micromark-util-types] | `null` | `undefined`, optional)
  — the content type of the parser to run
  - **default**: [`constants.contentTypeDocument`][micromark-util-symbol]
- `encoding` ([`parse.Encoding`][parse-encoding] | `null` | `undefined`, optional)
  — the character encoding to use when a value is an `Uint8Array`.\
  an explicitly supplied, non-nullish encoding takes precedence
- `extensions` ([`SyntaxExtension[]`][types-syntax-extension] | `null` | `undefined`, optional)
  — the [`micromark`][micromark] syntax extensions to apply
- `from` ([`parse.Point`][parse-point] | `null` | `undefined`, optional)
  — the point before the first character in the content.\
  node positions will be relative to this point
  - **default**: `{ column: 1, line: 1, offset: 0 }`
- `mdastExtensions` ([`List<Extension | List<Extension>>`][types-extension] | `null` | `undefined`, optional)
  — the list of extensions to apply.\
  extensions are mainly used to change how token types are turned into nodes

### `Resume`

Stop capturing output and serialize the captured node (`type`).

```ts
type Resume = (this: tree.Context) => string
```

#### Parameters

- **`this`** ([`tree.Context`][tree-context])
  — the event compilation context

#### Returns

(`string`) The serialized node

### `SyntaxExtension`

A syntax extension (`type`).

See [`mut.Extension`][micromark-util-types] and [`parse.Extension`][parse-extension] for more info.

> 👉 **Note**: Users are responsible for ensuring [`parse.Extension`][parse-extension] is compatible with `micromark`.\
> The `mark` tokenization context ([`parse.TokenizeContext`][parse-tokenize-context]) is not only more permissive
> than the default `micromark` context, but also has more methods and capabilities.\
> Some analogous methods also support additional parameters and signatures.

```ts
type SyntaxExtension = mut.Extension | parse.Extension
```

## List of extensions

- [`mdast-util-directive`][mdast-util-directive]
  — directives
- [`mdast-util-frontmatter`][mdast-util-frontmatter]
  — frontmatter (YAML, TOML, more)
- [`mdast-util-gfm`][mdast-util-gfm]
  — GFM
- [`mdast-util-gfm-autolink-literal`][mdast-util-gfm-autolink-literal]
  — GFM autolink literals
- [`mdast-util-gfm-footnote`][mdast-util-gfm-footnote]
  — GFM footnotes
- [`mdast-util-gfm-strikethrough`][mdast-util-gfm-strikethrough]
  — GFM strikethrough
- [`mdast-util-gfm-table`][mdast-util-gfm-table]
  — GFM tables
- [`mdast-util-gfm-task-list-item`][mdast-util-gfm-task-list-item]
  — GFM task list items
- [`syntax-tree/mdast-util-math`][mdast-util-math]
  — math
- [`syntax-tree/mdast-util-mdx`][mdast-util-mdx]
  — MDX
- [`syntax-tree/mdast-util-mdx-expression`][mdast-util-mdx-expression]
  — MDX expressions
- [`syntax-tree/mdast-util-mdx-jsx`][mdast-util-mdx-jsx]
  — MDX JSX
- [`syntax-tree/mdast-util-mdxjs-esm`][mdast-util-mdxjs-esm]
  — MDX ESM

## Syntax

Markdown is parsed according to CommonMark.
Extensions can add support for other syntax.
If you’re interested in extending markdown, [more information is available in micromark’s readme][micromark-extension].

## Syntax tree

The syntax tree is [mdast][].

## Security

As markdown is sometimes used for HTML,
and improper use of HTML can open you up to a [cross-site scripting (XSS)][xss] attack,
using this package can also be unsafe.

When going to HTML, use this utility
in combination with [`hast-util-sanitize`][hast-util-sanitize] to make the tree safe.

## Related

- [`mdast-util-to-markdown`][mdast-util-to-markdown]
  — serialize mdast as markdown
- [`micromark`][micromark]
  — parse markdown
- [`remark`][remark]
  — process markdown

## Project

### Comparison

This project is based on [`syntax-tree/mdast-util-from-markdown`][upstream].

The primary difference is its integration with the [`mark`][mark] ecosystem,
which allows its compilation infrastructure, node creators, and event handlers
to be reused in other parsing and compilation systems.

This package also supports additional configuration options,
including the starting position and content type of the markdown parser.

If you only need to convert markdown into [`mdast`][mdast] and do not need these additional capabilities,
consider using the original package instead.

### Version

mdast-util-from-markdown adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

[api-compiler]: #compileroptions

[api-creators]: #creators

[api-from-markdown]: #frommarkdownvalue-encoding-options

[api-handles]: #handles

[api-mark-parse]: #markparse

[api-mark-tree]: #marktree

[api-preprocess]: #preprocessevents

[api-take-extension]: #takeextensioncombined-extension-field

[code-of-conduct]: ./CODE_OF_CONDUCT.md

[contributing]: ./CONTRIBUTING.md

[encoding]: https://nodejs.org/api/util.html#whatwg-supported-encodings

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh/

[hast-util-sanitize]: https://github.com/syntax-tree/hast-util-sanitize

[mark]: https://github.com/flex-development/mark

[mdast-util-directive]: https://github.com/syntax-tree/mdast-util-directive

[mdast-util-frontmatter]: https://github.com/syntax-tree/mdast-util-frontmatter

[mdast-util-gfm-autolink-literal]: https://github.com/syntax-tree/mdast-util-gfm-autolink-literal

[mdast-util-gfm-footnote]: https://github.com/syntax-tree/mdast-util-gfm-footnote

[mdast-util-gfm-strikethrough]: https://github.com/syntax-tree/mdast-util-gfm-strikethrough

[mdast-util-gfm-table]: https://github.com/syntax-tree/mdast-util-gfm-table

[mdast-util-gfm-task-list-item]: https://github.com/syntax-tree/mdast-util-gfm-task-list-item

[mdast-util-gfm]: https://github.com/syntax-tree/mdast-util-gfm

[mdast-util-math]: https://github.com/syntax-tree/mdast-util-math

[mdast-util-mdx-expression]: https://github.com/syntax-tree/mdast-util-mdx-expression

[mdast-util-mdx-jsx]: https://github.com/syntax-tree/mdast-util-mdx-jsx

[mdast-util-mdx]: https://github.com/syntax-tree/mdast-util-mdx

[mdast-util-mdxjs-esm]: https://github.com/syntax-tree/mdast-util-mdxjs-esm

[mdast-util-to-markdown]: https://github.com/syntax-tree/mdast-util-to-markdown

[mdast]: https://github.com/syntax-tree/mdast

[micromark-extension]: https://github.com/micromark/micromark#extensions

[micromark-util-symbol]: https://github.com/micromark/micromark/tree/main/packages/micromark-util-symbol

[micromark-util-types]: https://github.com/micromark/micromark/tree/main/packages/micromark-util-types

[micromark]: https://github.com/micromark/micromark

[parse-encoding]: https://github.com/flex-development/mark/blob/main/packages/mark/src/parse/types/encoding.mts

[parse-event]: https://github.com/flex-development/mark/blob/main/packages/mark/src/parse/types/event.mts

[parse-extension]: https://github.com/flex-development/mark/blob/main/packages/mark/src/parse/interfaces/extension.mts

[parse-file-like]: https://github.com/flex-development/mark/blob/main/packages/mark/src/parse/interfaces/file-like.mts

[parse-point]: https://github.com/flex-development/mark/blob/main/packages/mark/src/parse/interfaces/point.mts

[parse-serialize-options]: https://github.com/flex-development/mark/blob/main/packages/mark/src/parse/interfaces/serialize-options.mts

[parse-tokenize-context]: https://github.com/flex-development/mark/blob/main/packages/mark/src/parse/interfaces/tokenize-context.mts

[parse-value]: https://github.com/flex-development/mark/blob/main/packages/mark/src/parse/types/value.mts

[remark]: https://github.com/remarkjs/remark

[semver]: https://semver.org

[tree-compile-context]: https://github.com/flex-development/mark/blob/main/packages/mark/src/tree/interfaces/compile-context.mts

[tree-compile]: https://github.com/flex-development/mark/blob/main/packages/mark/src/tree/types/compile.mts

[tree-config]: https://github.com/flex-development/mark/blob/main/packages/mark/src/tree/interfaces/config.mts

[tree-context]: https://github.com/flex-development/mark/blob/main/packages/mark/src/tree/types/context.mts

[tree-extension]: https://github.com/flex-development/mark/blob/main/packages/mark/src/tree/interfaces/extension.mts

[tree-handle]: https://github.com/flex-development/mark/blob/main/packages/mark/src/tree/types/handle.mts

[tree-node]: https://github.com/flex-development/mark/blob/main/packages/mark/src/tree/types/node.mts

[tree-transform]: https://github.com/flex-development/mark/blob/main/packages/mark/src/tree/types/transform.mts

[types-compile-context]: #compilecontext

[types-config]: #config

[types-extension]: #extension

[types-options]: #options

[types-resume]: #resume

[types-syntax-extension]: #syntaxextension

[typescript]: https://www.typescriptlang.org

[uint8-array]: https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array

[upstream]: https://github.com/syntax-tree/mdast-util-from-markdown

[xss]: https://en.wikipedia.org/wiki/Cross-site_scripting

[yarn]: https://yarnpkg.com
