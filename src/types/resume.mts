/**
 * @file Type Aliases - Resume
 * @module mdast-util-from-markdown/types/Resume
 */

import type * as tree from '@flex-development/mark/tree'

/**
 * Stop capturing output and serialize the captured node.
 *
 * @see {@linkcode tree.Context}
 *
 * @this {tree.Context}
 *
 * @return {string}
 *  The serialized node
 */
type Resume = (this: tree.Context) => string

export type { Resume as default }
