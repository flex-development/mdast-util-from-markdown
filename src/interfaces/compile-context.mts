/**
 * @file Interfaces - CompileContext
 * @module mdast-util-from-markdown/interfaces/CompileContext
 */

import type * as tree from '@flex-development/mark/tree'
import type { Config, Resume } from '@flex-development/mdast-util-from-markdown'

/**
 * The event compilation context.
 *
 * Event compilation consumes the events of a parser to produce a syntax tree.
 *
 * During compilation, event handlers orchestrate {@linkcode tree.Node}
 * creation, {@linkcode enter} nodes onto the {@linkcode stack},
 * and {@linkcode exit} them later.
 *
 * The compilation {@linkcode config} defines how token types
 * map to compilation behavior.
 * After the initial compilation, {@linkcode tree.Transform}s can be applied to
 * manipulate the final tree.
 *
 * @see {@linkcode tree.CompileContext}
 *
 * @extends {tree.CompileContext}
 */
interface CompileContext extends tree.CompileContext {
  /**
   * The compilation configuration.
   *
   * @see {@linkcode Config}
   *
   * @override
   */
  config: Config

  /**
   * Stop {@linkcode buffer}ing and serialize the captured node.
   *
   * @see {@linkcode Resume}
   *
   * @override
   */
  resume: Resume
}

export type { CompileContext as default }
