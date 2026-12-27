/**
 * @file Integration Tests - fromMarkdown
 * @module mdast-util-from-markdown/tests/integration/fromMarkdown
 */

import type { FileLike, Value } from '@flex-development/mark/parse'
import type { Options } from '@flex-development/mdast-util-from-markdown'
import { commonmark } from 'commonmark.json'
import { ok } from 'devlop'
import type * as hast from 'hast'
import { fromHtml } from 'hast-util-from-html'
import { toHtml } from 'hast-util-to-html'
import { fromMarkdown as baseline } from 'mdast-util-from-markdown'
import { toHast } from 'mdast-util-to-hast'
import { toString } from 'mdast-util-to-string'
import { constants } from 'micromark-util-symbol'
import type { ContentType, Encoding } from 'micromark-util-types'
import { beforeAll, describe, expect, it } from 'vitest'
import testSubject from '../from-markdown.mts'

describe('integration:fromMarkdown', () => {
  let encoding: Encoding

  beforeAll(() => {
    encoding = 'utf-16le'
  })

  it.each<[string, Value | null | undefined]>([
    ['autolink (email)', '<aa@bb.cc>'],
    ['autolink (protocol)', '<tel:123>'],
    ['blockquote', '> a'],
    ['character escape', 'a\\*b'],
    ['character reference', 'a&amp;b'],
    ['code (fenced)', '```a b\nc\n```'],
    ['code (indented)', '    a'],
    ['code (text)', '`a`'],
    ['definition', '[a]: b "c"'],
    ['emphasis', '*a*'],
    ['empty (document)', ''],
    ['empty (nil)', null],
    ['empty (typed array)', new Uint8Array()],
    ['hard break (escape)', 'a\\\nb'],
    ['hard break (prefix)', 'a  \nb'],
    ['heading (atx)', '## a'],
    ['heading (setext)', 'a\n='],
    ['html (flow)', '<a>\nb\n</a>'],
    ['html (text)', '<a>b</a>'],
    ['image (collapsed reference)', '![a][]\n\n[a]: b'],
    ['image (full reference)', '![a][b]\n\n[b]: c'],
    ['image (resource)', '![a](b "c")'],
    ['image (shortcut reference)', '![a]\n\n[a]: b'],
    ['link (collapsed reference + inline code label)', '[`a`][]\n\n[`a`]: b'],
    ['link (collapsed reference)', '[a][]\n\n[a]: b'],
    ['link (full reference)', '[a][b]\n\n[b]: c'],
    ['link (resource)', '[a](b "c")'],
    ['link (shortcut reference)', '[a]\n\n[a]: b'],
    ['paragraph', 'a\nb'],
    ['strong', '**a**'],
    ['thematic break', '***']
  ])('should parse %s', (_, value) => {
    expect(testSubject(value)).to.eql(baseline(value ?? ''))
  })

  it('should support encoding', () => {
    // Arrange
    const value: Value = new Uint8Array([0xff, 0xfe, 0x61, 0x00, 0x62, 0x00])

    // Act
    const result = testSubject(value, encoding)

    // Expect
    expect(result).to.eql(baseline(value, encoding))
    expect(toString(result)).to.eq('ab')
  })

  it('should support options', () => {
    // Arrange
    const contentType: ContentType = constants.contentTypeDocument
    const file: FileLike = { value: '' }
    const options: Options = { contentType, encoding }

    // Setup
    file.value = new Uint8Array([0xff, 0xfe, 0x63, 0x00, 0x64, 0x00])

    // Act
    const result = testSubject(file, options)

    // Expect
    expect(result).to.eql(baseline(file.value, options.encoding))
    expect(toString(result)).to.eq('cd')
  })

  it('should support options and encoding', () => {
    // Arrange
    const options: Options = { contentType: constants.contentTypeDocument }
    const value: Value = new Uint8Array([0xff, 0xfe, 0x65, 0x00, 0x66, 0x00])

    // Act
    const result = testSubject(value, encoding, options)

    // Expect
    expect(result).to.eql(baseline(value, encoding))
    expect(toString(result)).to.eq('ef')
  })

  describe('commonmark', () => {
    it.each(commonmark.map(x => {
      return [x.section.toLowerCase(), x]
    }))('%s (%#)', (_, example) => {
      // Arrange
      const expected: string = example.html.slice(0, -1)
      let actual: string

      // Act
      const mdast = testSubject(example.markdown.slice(0, -1), {})
      const hast = toHast(mdast, { allowDangerousHtml: true })
      ok(hast as hast.Nodes | null && hast.type === 'root', 'expected `root`')
      actual = toHtml(hast, { allowDangerousHtml: true })
      actual = toHtml(fromHtml(actual, { fragment: true }))

      // Expect
      expect(actual).to.eq(toHtml(fromHtml(expected, { fragment: true })))
    })
  })
})
