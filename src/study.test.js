import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { choicesFor, english, german } from './study.js';

for (const file of ['vocabulary', 'a2-vocabulary']) {
  const deck = JSON.parse(readFileSync(new URL('./data/' + file + '.json', import.meta.url), 'utf8'));

  test(file + ' offers four distinct choices in both directions', () => {
    for (const card of deck) {
      for (const reverse of [true, false]) {
        const choices = choicesFor(card, deck, reverse);
        assert.equal(new Set(choices.map(choice => choice.text)).size, 4, card.word);
        assert.deepEqual(choices.filter(choice => choice.correct).map(choice => choice.text),
          [reverse ? german(card) : english(card)]);
      }
    }
  });
}

test('transport alternatives outrank unrelated nouns and exclude synonyms', () => {
  const deck = [
    ['Zug', 'train'], ['Bahn', 'railway | train'], ['Hund', 'dog'],
    ['Bus', 'bus'], ['Fahrrad', 'bicycle'], ['Auto', 'car'],
  ].map(([word, en]) => ({ id: word, word, en, kind: 'noun' }));
  const choices = choicesFor(deck[0], deck, false);
  assert.deepEqual(choices.map(choice => choice.text).sort(), ['bicycle', 'bus', 'car', 'train']);
});
