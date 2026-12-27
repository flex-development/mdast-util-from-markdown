/**
 * @file fromMarkdown
 * @module mdast-util-from-markdown/fromMarkdown
 */

import type * as parse from '@flex-development/mark/parse'
import type { Options } from '@flex-development/mdast-util-from-markdown'
import type { Root } from 'mdast'
import * as micromark from 'micromark'
import type * as mut from 'micromark-util-types'
import compiler from './compiler.mts'

export default fromMarkdown

/**
 * Turn markdown into a syntax tree.
 *
 * @see {@linkcode Options}
 * @see {@linkcode Root}
 * @see {@linkcode parse.Encoding}
 * @see {@linkcode parse.FileLike}
 * @see {@linkcode parse.Value}
 *
 * @template {Root} T
 *  mdast
 *
 * @this {void}
 *
 * @param {parse.FileLike | parse.Value | null | undefined} value
 *  The markdown to parse
 * @param {parse.Encoding | null | undefined} [encoding]
 *  The character encoding to use when `value`, or its contents,
 *  is an {@linkcode Uint8Array}
 * @param {Options | null | undefined} [options]
 *  The configuration options
 * @return {T}
 *  mdast
 */
function fromMarkdown<T extends Root>(
  this: void,
  value: parse.FileLike | parse.Value | null | undefined,
  encoding?: parse.Encoding | null | undefined,
  options?: Options | null | undefined
): T

/**
 * Turn markdown into a syntax tree.
 *
 * @see {@linkcode Options}
 * @see {@linkcode Root}
 * @see {@linkcode parse.FileLike}
 * @see {@linkcode parse.Value}
 *
 * @template {Root} T
 *  mdast
 *
 * @this {void}
 *
 * @param {parse.FileLike | parse.Value | null | undefined} value
 *  The markdown to parse
 * @param {Options | null | undefined} [options]
 *  The configuration options
 * @return {T}
 *  mdast
 */
function fromMarkdown<T extends Root>(
  this: void,
  value: parse.FileLike | parse.Value | null | undefined,
  options?: Options | null | undefined
): T

/**
 * Turn markdown into a syntax tree.
 *
 * @see {@linkcode Options}
 * @see {@linkcode Root}
 * @see {@linkcode parse.Encoding}
 * @see {@linkcode parse.FileLike}
 * @see {@linkcode parse.Value}
 *
 * @this {void}
 *
 * @param {parse.FileLike | parse.Value | null | undefined} value
 *  The markdown to parse
 * @param {Options | parse.Encoding | null | undefined} [encoding]
 *  The character encoding to use when `value`, or its contents,
 *  is an {@linkcode Uint8Array}, or configuration options
 * @param {Options | null | undefined} [options]
 *  The configuration options
 * @return {Root}
 *  mdast
 */
function fromMarkdown(
  this: void,
  value: parse.FileLike | parse.Value | null | undefined,
  encoding?: parse.Encoding | Options | null | undefined,
  options?: Options | null | undefined
): Root {
  if (encoding && typeof encoding === 'object') {
    options = encoding
    encoding = options.encoding
  }

  if (value && typeof value === 'object' && 'value' in value) {
    value = value.value
  } else if (!value) {
    value = ''
  }

  /**
   * The list of chunks to write.
   *
   * @const {mut.Chunk[]} chunks
   */
  const chunks: mut.Chunk[] = micromark.preprocess()(
    value,
    encoding ?? options?.encoding,
    true
  )

  /**
   * The parse context.
   *
   * @const {mut.ParseContext} parser
   */
  const parser: mut.ParseContext = micromark.parse(options as mut.ParseOptions)

  /**
   * Create a tokenization context.
   *
   * @const {mut.Create} create
   */
  const create: mut.Create = options?.contentType
    ? parser[options.contentType]
    : parser.document

  /**
   * The tokenization context.
   *
   * @const {mut.TokenizeContext} context
   */
  const context: mut.TokenizeContext = create(options?.from ?? undefined)

  /**
   * The list of `micromark` events.
   *
   * > 👉 **Note**: `micromark` does not support `_graphIndex`.
   *
   * @const {mut.Event[]} events
   */
  const events: mut.Event[] = context.write(chunks)

  // compile micromark events.
  return compiler(options)(micromark.postprocess(events) as parse.Event[])
}
