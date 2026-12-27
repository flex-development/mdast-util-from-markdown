/**
 * @file Type Tests - SyntaxExtension
 * @module mdast-util-from-markdown/types/tests/unit-d/SyntaxExtension
 */

import type * as parse from '@flex-development/mark/parse'
import type * as mut from 'micromark-util-types'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../syntax-extension.mts'

describe('unit-d:types/SyntaxExtension', () => {
  it('should allow mut.Extension', () => {
    expectTypeOf<TestSubject>().extract<mut.Extension>().not.toBeNever()
  })

  it('should allow parse.Extension', () => {
    expectTypeOf<TestSubject>().extract<parse.Extension>().not.toBeNever()
  })
})
