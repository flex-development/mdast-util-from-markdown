/**
 * @file Type Tests - Config
 * @module mdast-util-from-markdown/interfaces/tests/unit-d/Config
 */

import type * as tree from '@flex-development/mark/tree'
import type { RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../config.mts'

describe('unit-d:interfaces/Config', () => {
  it('should extend tree.Config', () => {
    expectTypeOf<TestSubject>().toExtend<tree.Config>()
  })

  it('should have all required keys', () => {
    expectTypeOf<keyof TestSubject>().toEqualTypeOf<RequiredKeys<TestSubject>>()
  })

  it('should match [canContainEols: string[]]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('canContainEols')
      .toEqualTypeOf<string[]>()
  })
})
