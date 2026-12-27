/**
 * @file Interfaces - Extension
 * @module mdast-util-from-markdown/interfaces/Extension
 */

import type * as tree from '@flex-development/mark/tree'

/**
 * An event compilation extension.
 *
 * Compilation extensions define event handlers, listeners, processing hooks,
 * and transforms that customize compilation behavior.
 *
 * They can be used to change how tokens are turned into nodes,
 * as well as apply transformations to the final syntax tree.
 *
 * @see {@linkcode tree.Extension}
 *
 * @extends {tree.Extension}
 */
interface Extension extends tree.Extension {
  /**
   * The list of node types that can contain line endings.
   */
  canContainEols?: string[] | null | undefined
}

export type { Extension as default }
