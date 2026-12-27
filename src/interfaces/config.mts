/**
 * @file Interfaces - Config
 * @module mdast-util-from-markdown/interfaces/Config
 */

import type * as tree from '@flex-development/mark/tree'

/**
 * The event compilation configuration.
 *
 * @see {@linkcode tree.Config}
 *
 * @extends {tree.Config}
 */
interface Config extends tree.Config {
  /**
   * The list of node types that can contain line endings.
   *
   * @override
   */
  canContainEols: string[]
}

export type { Config as default }
