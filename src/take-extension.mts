/**
 * @file takeExtension
 * @module mdast-util-from-markdown/takeExtension
 */

import type * as tree from '@flex-development/mark/tree'

/**
 * Merge `extension` into the `combined` configuration.
 *
 * @see {@linkcode tree.Config}
 * @see {@linkcode tree.Extension}
 * @see {@linkcode tree.TakeExtension}
 *
 * @this {void}
 *
 * @param {tree.Config} combined
 *  The current configuration
 * @param {tree.Extension} extension
 *  The extension to merge
 * @param {keyof tree.Extension | undefined} [field]
 *  The current `extension` field
 * @return {undefined}
 */
function takeExtension(
  this: void,
  combined: tree.Config,
  extension: tree.Extension,
  field?: keyof tree.Extension | undefined
): undefined {
  if (field === 'canContainEols') {
    /**
     * The list of node types where line endings are allowed.
     *
     * @const {string[] | null | undefined} value
     */
    const value: string[] | null | undefined = extension[field]

    if (value) {
      combined[field] ??= []
      combined[field].push(...value)
    }
  }

  return void field
}

export default takeExtension
