import assert from 'node:assert/strict';
import test from 'node:test';
import { gameFirebase } from './gameFirebase.js';

function roomInPhase(phase) {
  const room = { phase, host: 'host', players: { guest: 'Alex' } };
  const transaction = {
    get: async () => ({ data: () => room }),
    update: (_, changes) => Object.assign(room, changes),
  };
  return gameFirebase({}, { doc: () => 'ABC234', runTransaction: (_, run) => run(transaction) });
}

test('returning players retain their seats while a match is in progress', async () => {
  for (const phase of ['playing', 'results']) {
    const game = roomInPhase(phase);
    await game.removePlayer('ABC234', 'guest');
    await game.join('ABC234', 'guest');
    await assert.rejects(game.join('ABC234', 'new', 'New player'), /already started/);
  }
});

test('finished codes are retired even for the host and existing players', async () => {
  const game = roomInPhase('finished');
  for (const uid of ['host', 'guest', 'new']) {
    await assert.rejects(game.join('ABC234', uid, 'Alex'), /finished/);
  }
});
