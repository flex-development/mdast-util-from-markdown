/**
 * @file Type Tests - Options
 * @module mdast-util-from-markdown/interfaces/tests/unit-d/Options
 */

import type { List } from '@flex-development/mark/core'
import type * as parse from '@flex-development/mark/parse'
import type {
  Extension,
  SyntaxExtension
} from '@flex-development/mdast-util-from-markdown'
import type { Nilable, OptionalKeys } from '@flex-development/tutils'
import type * as mut from 'micromark-util-types'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../options.mts'

describe('unit-d:interfaces/Options', () => {
  it('should have all optional keys', () => {
    expectTypeOf<keyof TestSubject>().toEqualTypeOf<OptionalKeys<TestSubject>>()
  })

  it('should match [contentType?: mut.ContentType | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('contentType')
      .toEqualTypeOf<Nilable<mut.ContentType>>()
  })

  it('should match [encoding?: parse.Encoding | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('encoding')
      .toEqualTypeOf<Nilable<parse.Encoding>>()
  })

  it('should match [extensions?: SyntaxExtension[] | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('extensions')
      .toEqualTypeOf<Nilable<SyntaxExtension[]>>()
  })

  it('should match [from?: parse.Point | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('from')
      .toEqualTypeOf<Nilable<parse.Point>>()
  })

  it('should match [mdastExtensions?: List<Extension | List<Extension>> | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('mdastExtensions')
      .toEqualTypeOf<Nilable<List<Extension | List<Extension>>>>()
  })
})
