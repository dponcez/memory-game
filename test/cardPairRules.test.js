import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { resolveCardPair } from '../src/game-session/cardPairRules.js';

describe('resolveCardPair', () => {
  it('identifies matching cards and removes both from CPU memory', () => {
    const cpuMemory = [
      { index: '0', value: 'star' },
      { index: '1', value: 'moon' },
      { index: '2', value: 'star' }
    ];

    const result = resolveCardPair(
      { index: '0', value: 'star' },
      { index: '2', value: 'star' },
      cpuMemory
    );

    assert.equal(result.isMatch, true);
    assert.deepEqual(result.cpuMemory, [{ index: '1', value: 'moon' }]);
    assert.equal(cpuMemory.length, 3);
  });

  it('leaves CPU memory unchanged when the cards do not match', () => {
    const cpuMemory = [
      { index: '0', value: 'star' },
      { index: '1', value: 'moon' }
    ];

    const result = resolveCardPair(
      { index: '0', value: 'star' },
      { index: '1', value: 'moon' },
      cpuMemory
    );

    assert.equal(result.isMatch, false);
    assert.equal(result.cpuMemory, cpuMemory);
  });
});
