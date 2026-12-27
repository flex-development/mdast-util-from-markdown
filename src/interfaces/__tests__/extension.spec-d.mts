/**
 * @file Type Tests - Extension
 * @module mdast-util-from-markdown/interfaces/tests/unit-d/Extension
 */

import type * as tree from '@flex-development/mark/tree'
import type { Nilable, OptionalKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../extension.mts'

describe('unit-d:interfaces/Extension', () => {
  it('should extend tree.Extension', () => {
    expectTypeOf<TestSubject>().toExtend<tree.Extension>()
  })

  it('should have all optional keys', () => {
    expectTypeOf<keyof TestSubject>().toEqualTypeOf<OptionalKeys<TestSubject>>()
  })

  it('should match [canContainEols?: string[] | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('canContainEols')
      .toEqualTypeOf<Nilable<string[]>>()
  })
})
