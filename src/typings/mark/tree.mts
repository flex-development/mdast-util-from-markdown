/**
 * @file Typings - mark/tree
 * @module mdast-util-from-markdown/typings/mark/tree
 */

import type * as util from '@flex-development/mdast-util-from-markdown'
import type { PhrasingContentMap, Root, RootContent } from 'mdast'
import type * as mdast from 'mdast-util-from-markdown'

declare module '@flex-development/mark/tree' {
  /**
   * Registry of data tracked during compilation.
   *
   * @see {@linkcode mdast.CompileData}
   *
   * @extends {mdast.CompileData}
   */
  interface CompileData extends mdast.CompileData {}

  interface ContextMap {
    /**
     * The markdown event compilation context.
     *
     * @see {@linkcode util.CompileContext}
     */
    mdast: util.CompileContext
  }

  interface Extension {
    /**
     * The list of node types that can contain line endings.
     */
    canContainEols?: string[] | null | undefined
  }

  /**
   * Registry of `fragment` child nodes.
   *
   * @see {@linkcode PhrasingContentMap}
   *
   * @extends {PhrasingContentMap}
   */
  interface FragmentChildMap extends PhrasingContentMap {}

  /**
   * Registry of nodes that can be created during event compilation.
   */
  interface NodeMap {
    /**
     * Markdown syntax tree nodes.
     *
     * @see {@linkcode RootContent}
     * @see {@linkcode Root}
     */
    mdast: Root | RootContent
  }
}
