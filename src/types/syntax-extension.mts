/**
 * @file Type Aliases - SyntaxExtension
 * @module mdast-util-from-markdown/types/SyntaxExtension
 */

import type * as parse from '@flex-development/mark/parse'
import type * as mut from 'micromark-util-types'

/**
 * A syntax extension.
 *
 * > 👉 **Note**: Users are responsible for ensuring {@linkcode parse.Extension}
 * > is compatible with `micromark`.\
 * > The `mark` tokenization context ({@linkcode parse.TokenizeContext}) is not
 * > only more permissive than the default `micromark` context, but also has
 * > more methods and capabilities.\
 * > Some analogous methods also support additional parameters and signatures.
 *
 * @see {@linkcode mut.Extension}
 * @see {@linkcode parse.Extension}
 */
type SyntaxExtension = mut.Extension | parse.Extension

export type { SyntaxExtension as default }
