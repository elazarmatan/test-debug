import {test, describe} from 'node:test'
import assert from 'node:assert'
import { sumTo } from '../try1.js'

describe('',() => {
    test('',()=> {
        assert.strictEqual(sumTo(0),0)
        assert.strictEqual(sumTo(-1),0)
        assert.strictEqual(sumTo(4),10)
    })
})
