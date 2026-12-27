import assert from 'node:assert/strict'
import test from 'node:test'
import { decodeModifiers, encodeModifiers } from '../src/plugins/store/share.js'

const defaults = { speed: 1, goodSize: 1, frequency: 7000, advertise: 'advertise_02', v: 1 }

test('a share string carries only the changes and restores them', () => {
  const mine = { ...defaults, speed: 1.5, advertise: 'advertise_03' }
  const text = encodeModifiers(mine, defaults)
  assert.equal(text, 'speed:1.5,advertise:advertise_03')
  assert.deepEqual(decodeModifiers(text, defaults), mine)
})

test('edited share strings cannot set bad values', () => {
  const result = decodeModifiers('speed:999,frequency:-5,goodSize:abc,v:9,__proto__:1,advertise:x', defaults)
  assert.deepEqual(result, { ...defaults, speed: 2.5, frequency: 1000 })
})
