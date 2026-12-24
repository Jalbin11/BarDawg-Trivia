// Validates the bundled offline question pack: shape, no duplicates, no
// answer collisions, and that pickRound avoids repeats until the pool is spent.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const pack = require('../Assets/js/offline-pack.js');

test('pack has enough questions for several rounds', () => {
    assert.ok(pack.questions.length >= 50, `only ${pack.questions.length} questions`);
});

test('every question is well-formed', () => {
    for (const q of pack.questions) {
        assert.equal(typeof q.question, 'string');
        assert.ok(q.question.trim().length > 0);
        assert.equal(typeof q.category, 'string');
        assert.equal(typeof q.correct_answer, 'string');
        assert.equal(q.incorrect_answers.length, 3, q.question);
        const all = [q.correct_answer, ...q.incorrect_answers];
        assert.equal(new Set(all).size, 4, `duplicate answer in: ${q.question}`);
        for (const s of [q.question, ...all]) {
            assert.ok(!/&[a-z#0-9]+;|[<>]/i.test(s), `HTML in: ${s}`);
        }
    }
});

test('no duplicate questions', () => {
    const texts = pack.questions.map((q) => q.question.toLowerCase());
    assert.equal(new Set(texts).size, texts.length);
});

test('pickRound returns unique questions and avoids used ones', () => {
    const used = {};
    const seen = new Set();
    const rounds = Math.floor(pack.questions.length / 10);
    for (let r = 0; r < rounds; r++) {
        const round = pack.pickRound(10, used);
        assert.equal(round.length, 10);
        assert.equal(new Set(round.map((q) => q.question)).size, 10);
        for (const q of round) {
            assert.ok(!seen.has(q.question), `repeat before pool spent: ${q.question}`);
            seen.add(q.question);
            used[q.question] = true;
        }
    }
});

test('pickRound never dead-ends once every question is used', () => {
    const used = {};
    for (const q of pack.questions) used[q.question] = true;
    assert.equal(pack.pickRound(10, used).length, 10);
});
