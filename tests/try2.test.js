import {test,describe} from 'node:test'
import assert from 'node:assert'
import { maxOrNull } from '../try2.js'

describe('',() => {
    test('',() => {
        assert.strictEqual(maxOrNull([1, 2, 3]),3)
        assert.strictEqual(maxOrNull([]),null)
        assert.strictEqual(maxOrNull([1, -4, 2]),2)
        assert.strictEqual(maxOrNull([-5, -2]),-2)
    })
})