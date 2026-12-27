import {test} from 'node:test';
import assert from 'node:assert/strict';
import content from './data/a1-exam-reading-writing.json' with { type: 'json' };
import { drills } from './data/a1-exam.js';
import { resources } from '../billing/content.mjs';

const nonempty = value => typeof value === 'string' && value.trim().length > 0;
const stringArray = value => Array.isArray(value) && value.length > 0 && value.every(nonempty);

test('editable reading tasks have a valid answer, explanation and passage', () => {
  assert.ok(Array.isArray(content.reading));
  for (const task of content.reading) {
    assert.ok(task.topic === undefined || nonempty(task.topic));
    assert.ok(nonempty(task.paragraph));
    assert.ok(nonempty(task.question));
    assert.ok(stringArray(task.options) && task.options.length >= 2);
    assert.equal(new Set(task.options).size, task.options.length);
    assert.ok(Number.isInteger(task.correct) && task.correct >= 0 && task.correct < task.options.length);
    assert.ok(nonempty(task.explanation));
  }
  assert.deepEqual(drills.reading, content.reading.map(({paragraph, ...task}) => ({...task, stimulus: paragraph})));
});

test('editable writing tasks have a prompt, model answer and self-checks', () => {
  assert.ok(Array.isArray(content.writing));
  for (const task of content.writing) {
    assert.ok(task.topic === undefined || nonempty(task.topic));
    assert.ok(task.paragraph === undefined || nonempty(task.paragraph));
    assert.ok(nonempty(task.question));
    assert.ok(stringArray(task.model));
    assert.ok(stringArray(task.checks));
    assert.ok(task.fields === undefined || (stringArray(task.fields) && new Set(task.fields).size === task.fields.length));
  }
  assert.deepEqual(drills.writing, content.writing);
});

test('the existing protected exam resource supplies all four skills', () => {
  assert.deepEqual(resources.exam.drills, drills);
  assert.ok(drills.listening.length > 0);
  assert.ok(drills.speaking.length > 0);
  assert.ok(resources.exam.exams.goethe);
  assert.ok(resources.exam.exams.telc);
});
