/**
 * @file Type Tests - Resume
 * @module mdast-util-from-markdown/types/tests/unit-d/Resume
 */

import type * as tree from '@flex-development/mark/tree'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../resume.mts'

describe('unit-d:types/Resume', () => {
  it('should extend tree.Resume', () => {
    expectTypeOf<TestSubject>().toExtend<tree.Resume>()
  })
})
