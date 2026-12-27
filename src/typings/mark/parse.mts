/**
 * @file Typings - mark/parse
 * @module mdast-util-from-markdown/typings/mark/parse
 */

import type * as micromark from 'micromark-util-types'

declare module '@flex-development/mark/parse' {
  /**
   * State shared between the phases of container tokenization.
   *
   * @see {@linkcode micromark.ContainerState}
   *
   * @extends {micromark.ContainerState}
   */
  interface ContainerState extends micromark.ContainerState {}

  /**
   * Registry of content types.
   *
   * @see {@linkcode micromark.ContentType}
   */
  interface ContentTypeMap {
    content: 'content'
    document: 'document'
    flow: 'flow'
    string: 'string'
    text: 'text'
  }

  interface ContextMap {
    /**
     * The micromark tokenization context.
     *
     * @see {@linkcode micromark.TokenizeContext}
     */
    micromark: micromark.TokenizeContext
  }

  interface EffectorsMap {
    /**
     * The context object to transition the micromark state machine.
     *
     * @see {@linkcode micromark.Effects}
     */
    micromark: micromark.Effects
  }

  interface ParseContext {
    /**
     * The list of defined markdown identifiers.
     */
    defined: string[]

    /**
     * At the `document` level, a record where each key is a line number, and
     * each value is a boolean indicating if the line is lazy (as opposed to the
     * line before it).
     *
     * For example:
     *
     * ```markdown
     * > a
     * b
     * ```
     *
     * L1 is not lazy, but L2 is.
     */
    lazy: { [line: number]: boolean }
  }

  interface TokenFields {
    /**
     * Whether a link opening is balanced:
     * it is not a link opening, but has a balanced closing.
     */
    _balanced?: boolean | undefined

    /**
     * Whether an attention sequence is a closer.
     *
     * Depending on the character before sequences (`**`), the sequence can
     * open, close, both, or none.
     */
    _close?: boolean | undefined

    /**
     * Whether the token represents a `document`-level container.
     */
    _container?: boolean | undefined

    /**
     * When {@linkcode contentType} is `string` or `text`, whether trailing
     * whitespace is sensitive and allowed.\
     * Normally, trailing spaces and tabs are dropped.
     */
    _contentTypeTextTrailing?: boolean | undefined

    /**
     * Whether a link opening cannot be used because links are incorrect.
     */
    _inactive?: boolean | undefined

    /**
     * When parsing GFM task lists, whether a token is in the first content of a
     * list item construct.
     */
    _isInFirstContentOfListItem?: boolean | undefined

    /**
     * When parsing lists, whether a list is loose or not.
     */
    _loose?: boolean | undefined

    /**
     * Whether an attention sequence is an opener.
     *
     * Depending on the character before sequences (`**`), the sequence can
     * open, close, both, or none.
     */
    _open?: boolean | undefined

    /**
     * Whether blank lines appear between list items.
     *
     * @internal
     */
    _spread?: boolean
  }

  /**
   * Registry of token types.
   *
   * @see {@linkcode micromark.TokenTypeMap}
   *
   * @extends {micromark.TokenTypeMap}
   */
  interface TokenTypeMap extends micromark.TokenTypeMap {}
}
