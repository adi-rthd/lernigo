import assert from 'node:assert/strict';
import test from 'node:test';
import { dueCards, mistakeCards, recordReview, rematchWords } from './challenges.js';

const legacy = { daily: { 99: { finished: true } }, mistakes: {} };
const cards = [{ id: 'a' }, { id: 'b' }];

test('existing challenge history survives and early repeats do not advance the schedule', () => {
  let state = legacy;
  let today = 100;
  for (const interval of [1, 3, 7, 14, 30, 30]) {
    state = recordReview(state, 'a', true, today, false);
    assert.deepEqual(state.daily, legacy.daily);
    assert.deepEqual(recordReview(state, 'a', true, today, false), state);
    today += interval;
    assert.deepEqual(dueCards(cards, state, today - 1), []);
    assert.deepEqual(dueCards(cards, state, today), [cards[0]]);
  }
});

test('a miss resets the schedule and requires two later days to clear', () => {
  let state = recordReview(legacy, 'a', true, 100, false);
  state = recordReview(state, 'a', true, 101, false);
  state = recordReview(state, 'a', false, 101, false);
  state = recordReview(state, 'a', true, 101, true);
  assert.equal(state.reviews.a.due, 102);
  state = recordReview(state, 'a', true, 102, true);
  assert.deepEqual(mistakeCards(cards, {}, state.mistakes), [cards[0]]);
  state = recordReview(state, 'a', true, 103, true);
  assert.deepEqual(mistakeCards(cards, {}, state.mistakes), []);
});

test('only the selected deck is returned, oldest due first', () => {
  const state = { reviews: { a: { due: 4 }, b: { due: 1 }, other: { due: 2 } } };
  assert.deepEqual(dueCards(cards, state, 5), [cards[1], cards[0]]);
});

test('rematches group repeated chapter words and retain distinct spellings and meanings', () => {
  const conversation = { id: 'a', article: 'das', word: 'Gespräch', en: 'conversation' };
  const words = rematchWords([
    conversation, { ...conversation, id: 'b' },
    { id: 'c', word: 'zahlen', en: 'to pay' },
    { id: 'd', word: 'zählen', en: 'to count' },
    { id: 'e', word: 'die Bank', en: 'bench' },
    { id: 'f', word: 'die Bank', en: 'bank' },
  ]);
  assert.deepEqual(words.map(word => word.ids), [['a', 'b'], ['c'], ['d'], ['e'], ['f']]);
});
