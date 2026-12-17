import assert from 'node:assert/strict';
import test from 'node:test';
import a1 from './data/grammar-a1.json' with { type: 'json' };
import a2 from './data/grammar-a2.json' with { type: 'json' };
import b1 from './data/grammar-b1.json' with { type: 'json' };
import { hasFocusedTargets, practiceQuestionCount, targetWord } from './chapterPractice.js';

const chapters = [...a1, ...a2, ...b1];

test('all A1–B1 chapters have complete lesson explanations and five examples', () => {
  assert.equal(a1.length, 40);
  assert.equal(a2.length, 35);
  assert.equal(b1.length, 35);

  for (const chapter of chapters) {
    assert.ok(chapter.title, `chapter ${chapter.id} needs a title`);
    assert.ok(chapter.rule, `${chapter.title} needs an explanation`);
    assert.ok(chapter.pattern, `${chapter.title} needs a pattern`);
    assert.ok(chapter.note, `${chapter.title} needs a common-error note`);
    assert.ok(chapter.usage, `${chapter.title} needs a real-life use`);
    assert.equal(chapter.examples.length, 5, `${chapter.title} needs five examples`);
    for (const [german, english] of chapter.examples) {
      assert.ok(german.trim(), `${chapter.title} has an empty German example`);
      assert.ok(english.trim(), `${chapter.title} has an empty English explanation`);
    }
  }
});

test('missing-word practice only runs when every example has a chapter-focused target', () => {
  for (const chapter of chapters) {
    if (!hasFocusedTargets(chapter)) {
      assert.equal(practiceQuestionCount(chapter), 10);
      continue;
    }

    assert.equal(practiceQuestionCount(chapter), 15);
    for (const [german] of chapter.examples) {
      const words = [...german.matchAll(/[\p{L}0-9]+/gu)].map(match => match[0]);
      assert.notEqual(targetWord(chapter.id, words), -1, `${chapter.title} has an unfocused gap`);
    }
  }
});
