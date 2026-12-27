/**
 * @file preprocess
 * @module mdast-util-from-markdown/preprocess
 */

import { splice } from '@flex-development/mark-util-chunked'
import type * as parse from '@flex-development/mark/parse'
import type * as tree from '@flex-development/mark/tree'
import { u } from '@flex-development/unist-util-builder'
import { ok } from 'devlop'
import { types } from 'micromark-util-symbol'

export default preprocess

/**
 * Prepare `events` before compilation begins.
 *
 * Lists are prepared in the order their exit events are encountered.
 * Each list is prepared while it is at the end of the prepared event list
 * to avoid shifting subsequent events.
 *
 * @see {@linkcode parse.Event}
 * @see {@linkcode tree.Context}
 *
 * @this {tree.Context}
 *
 * @param {parse.Event[]} events
 *  The current list of events
 * @return {undefined}
 */
function preprocess(this: tree.Context, events: parse.Event[]): undefined {
  /**
   * The `enter` event positions for each list in {@linkcode prepared}.
   *
   * @const {number[]} listStack
   */
  const listStack: number[] = []

  /**
   * The prepared events.
   *
   * @const {parse.Event[]} prepared
   */
  const prepared: parse.Event[] = []

  /**
   * The index of the current event.
   *
   * @var {number} index
   */
  let index: number = -1

  // preprocess lists to add `listItem` tokens,
  // and to infer whether list items are spread out.
  while (++index < events.length) {
    ok(events[index], 'expected `events[index]`')

    /**
     * The current event.
     *
     * @const {parse.Event} event
     */
    const event: parse.Event = events[index]!

    // add new prepared event.
    prepared.push(event)

    // prepare lists.
    if (
      event[1].type === types.listOrdered ||
      event[1].type === types.listUnordered
    ) {
      if (event[0] === 'enter') {
        listStack.push(prepared.length - 1)
      } else {
        /**
         * The last list token index in {@linkcode prepared}.
         *
         * @const {number | undefined} tail
         */
        const tail: number | undefined = listStack.pop()

        ok(typeof tail === 'number', 'expected list to be open')
        prepareList(prepared, tail)
      }
    }
  }

  // replace the original events with the prepared events.
  return void splice(events, 0, events.length, prepared)
}

/**
 * Preprocess a list to add `listItem` tokens,
 * and to infer whether list items are spread out.
 *
 * The list being prepared must be at the end of `events`.
 *
 * List item events are queued during traversal and merged into the event list
 * afterward to avoid repeatedly shifting existing events.
 *
 * @internal
 *
 * @this {void}
 *
 * @param {parse.Event[]} events
 *  The current list of events
 * @param {number} start
 *  The index of the list enter event
 * @return {undefined}
 */
function prepareList(
  this: void,
  events: parse.Event[],
  start: number
): undefined {
  /**
   * The index of the list `exit` event.
   *
   * @const {number} end
   */
  const end: number = events.length - 1

  /**
   * The list of pending event insertions in traversal order.
   *
   * Each insertion contains the event to insert
   * and the index of the existing event before which it should be inserted.
   *
   * @const {{ at: number, event: parse.Event }[]} insertions
   */
  const insertions: { at: number; event: parse.Event }[] = []

  /**
   * Whether we're at a list item marker.
   *
   * @var {boolean | undefined} atMarker
   */
  let atMarker: boolean | undefined

  /**
   * The current container nesting depth relative to the list.
   *
   * @var {number} containerBalance
   */
  let containerBalance: number = -1

  /**
   * The index of the first blank line.
   *
   * @var {number | undefined} firstBlankLineIndex
   */
  let firstBlankLineIndex: number | undefined

  /**
   * The index of the current event.
   *
   * @var {number} index
   */
  let index: number = start - 1

  /**
   * The index of the current line ending.
   *
   * @var {number | undefined} lineIndex
   */
  let lineIndex: number | undefined

  /**
   * The list item token.
   *
   * @var {parse.Token | undefined} listItem
   */
  let listItem: parse.Token | undefined

  /**
   * Whether one or more children is separated by a blank line.
   *
   * @var {boolean} listSpread
   */
  let listSpread: boolean = false

  while (++index <= end) {
    ok(events[index], 'expected `events[index]`')
    const [event, token, context] = events[index]!

    switch (token.type) {
      case types.blockQuote:
      case types.listOrdered:
      case types.listUnordered:
        event === 'enter' ? containerBalance++ : containerBalance--
        atMarker = undefined
        break
      case types.lineEndingBlank:
        if (event === 'enter') {
          if (
            listItem &&
            !atMarker &&
            !containerBalance &&
            !firstBlankLineIndex
          ) {
            firstBlankLineIndex = index
          }

          atMarker = undefined
        }

        break
      case types.linePrefix:
      case types.listItemMarker:
      case types.listItemPrefix:
      case types.listItemPrefixWhitespace:
      case types.listItemValue:
        break
      default:
        atMarker = undefined
    }

    if (
      (
        !containerBalance &&
        event === 'enter' &&
        token.type === types.listItemPrefix
      ) ||
      (
        containerBalance === -1 &&
        event === 'exit' &&
        (
          token.type === types.listOrdered ||
          token.type === types.listUnordered
        )
      )
    ) {
      if (listItem) {
        /**
         * The last index.
         *
         * @var {number} tailIndex
         */
        let tailIndex: number = index

        lineIndex = undefined

        while (tailIndex--) {
          const [ev, token] = events[tailIndex]!

          if (
            token.type === types.lineEnding ||
            token.type === types.lineEndingBlank
          ) {
            if (ev === 'exit') continue

            if (lineIndex) {
              events[lineIndex]![1].type = types.lineEndingBlank
              listSpread = true
            }

            token.type = types.lineEnding
            lineIndex = tailIndex
          } else if (
            token.type === types.blockQuoteMarker ||
            token.type === types.blockQuotePrefix ||
            token.type === types.blockQuotePrefixWhitespace ||
            token.type === types.linePrefix ||
            token.type === types.listItemIndent
          ) {
            // empty
          } else {
            break
          }
        }

        if (
          firstBlankLineIndex &&
          (!lineIndex || firstBlankLineIndex < lineIndex)
        ) {
          listItem._spread = true
        }

        // fix position.
        listItem.end = Object.assign(
          {},
          lineIndex ? events[lineIndex]![1].start : token.end
        )

        // queue the list item exit event for insertion.
        insertions.push({
          // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
          at: lineIndex || index,
          event: ['exit', listItem, context]
        })
      }

      // create new list item.
      if (token.type === types.listItemPrefix) {
        listItem = u('listItem', {
          _spread: false,
          end: undefined as never,
          start: Object.assign({}, token.start)
        })

        // queue the list item enter event for insertion.
        insertions.push({
          at: index,
          event: ['enter', listItem, context]
        })

        firstBlankLineIndex = undefined
        atMarker = true
      }
    }
  }

  /**
   * The events spanning the list being prepared.
   *
   * @const {parse.Event[]} listEvents
   */
  const listEvents: parse.Event[] = splice(events, start, end - start + 1, null)

  /**
   * The index of the current pending insertion.
   *
   * @var {number} insertion
   */
  let insertion: number = 0

  index = -1

  // restore the list events, merging pending insertions in traversal order.
  // the list being prepared was at the end of `events`, so restoring events
  // does not require shifting any existing events.
  while (++index < listEvents.length) {
    while (
      insertion < insertions.length &&
      insertions[insertion]!.at === start + index
    ) {
      events.push(insertions[insertion++]!.event)
    }

    events.push(listEvents[index]!)
  }

  ok(insertion === insertions.length, 'expected insertions to be merged')

  events[start]![1]._spread = listSpread
  return void events
}
