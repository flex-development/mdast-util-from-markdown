/**
 * @file Type Tests - CompileContext
 * @module mdast-util-from-markdown/interfaces/tests/unit-d/CompileContext
 */

import type * as tree from '@flex-development/mark/tree'
import type { Config, Resume } from '@flex-development/mdast-util-from-markdown'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../compile-context.mts'

describe('unit-d:interfaces/CompileContext', () => {
  it('should extend tree.CompileContext', () => {
    expectTypeOf<TestSubject>().toExtend<tree.CompileContext>()
  })

  it('should match [config: Config]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('config')
      .toEqualTypeOf<Config>()
  })

  it('should match [resume: Resume]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('resume')
      .toEqualTypeOf<Resume>()
  })
})
