import assert from 'node:assert/strict';
import test from 'node:test';
import a1 from './data/grammar-a1.json' with { type: 'json' };
import a2 from './data/grammar-a2.json' with { type: 'json' };
import b1 from './data/grammar-b1.json' with { type: 'json' };
import { getGapTarget, hasFocusedTargets, practiceQuestionCount } from './chapterPractice.js';

const chapters = [...a1, ...a2, ...b1];

test('all A1–B1 chapters have complete lesson explanations and five examples', () => {
  assert.equal(a1.length, 40);
  assert.equal(a2.length, 35);
  assert.equal(b1.length, 35);

  for (const chapter of chapters) {
    assert.ok(chapter.title, `chapter ${chapter.id} needs a title`);
    assert.ok(chapter.rule.split(/\s+/).length >= 40, `${chapter.title} needs a detailed explanation`);
    assert.equal(chapter.worked.length, 2, `${chapter.title} needs two worked examples`);
    for (const [german, english, reason] of chapter.worked) {
      assert.ok(german.trim() && english.trim() && reason.trim(), `${chapter.title} has an incomplete worked example`);
    }
    assert.ok(chapter.model.trim(), `${chapter.title} needs a model answer`);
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
    assert.ok(hasFocusedTargets(chapter), `${chapter.title} needs a focused practice target`);
    assert.equal(practiceQuestionCount(chapter), 15);
    for (const [exampleIndex, [german]] of chapter.examples.entries()) {
      assert.ok(getGapTarget(chapter.id, german, exampleIndex), `${chapter.title} has an unfocused gap`);
    }
  }
});

test('sound and no-article lessons use tasks that match their topics', () => {
  const sounds = a1.find(chapter => chapter.id === 3);
  const noArticle = a1.find(chapter => chapter.id === 15);
  assert.deepEqual(sounds.examples.map(([sentence], index) => getGapTarget(3, sentence, index)?.answer), ['Ei', 'ie', 'eu', 'Sch', 'ch']);
  assert.ok(noArticle.examples.every(([sentence], index) => getGapTarget(15, sentence, index)?.answer === 'Ø'));
});
