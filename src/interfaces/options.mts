/**
 * @file Interfaces - Options
 * @module mdast-util-from-markdown/interfaces/Options
 */

import type { List } from '@flex-development/mark/core'
import type * as parse from '@flex-development/mark/parse'
import type {
  Extension,
  SyntaxExtension
} from '@flex-development/mdast-util-from-markdown'
import type * as mut from 'micromark-util-types'

/**
 * Options for creating a syntax tree.
 */
interface Options {
  /**
   * The content type of the parser to run.
   *
   * @see {@linkcode mut.ContentType}
   *
   * @default constants.contentTypeDocument
   */
  contentType?: mut.ContentType | null | undefined

  /**
   * The character encoding to use when a value is an {@linkcode Uint8Array}.
   *
   * An explicitly supplied, non-nullish encoding takes precedence.
   *
   * @see {@linkcode parse.Encoding}
   */
  encoding?: parse.Encoding | null | undefined

  /**
   * The `micromark` syntax extensions to apply.
   *
   * @see {@linkcode SyntaxExtension}
   */
  extensions?: SyntaxExtension[] | null | undefined

  /**
   * The point before the first character in the content.
   *
   * Node positions will be relative to this point.
   *
   * @see {@linkcode parse.Point}
   *
   * @default
   *  { column: 1, line: 1, offset: 0 }
   */
  from?: parse.Point | null | undefined

  /**
   * The list of extensions to apply.
   *
   * Extensions are mainly used to change how token types are turned into nodes.
   *
   * @see {@linkcode Extension}
   * @see {@linkcode List}
   */
  mdastExtensions?: List<Extension | List<Extension>> | null | undefined
}

export type { Options as default }
