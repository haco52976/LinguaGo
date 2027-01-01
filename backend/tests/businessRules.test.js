import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { escapeCsvCell } from '../src/repositories/pgAdminRepository.js';
import { calcSM2Next, previewSM2Labels } from '../src/strategies/sm2Strategy.js';
import {
  classifyScore,
  countWords,
  analyzeWritingLocal,
  scorePronunciation,
} from '../src/strategies/gradingStrategy.js';
import { scorePronunciationBR04 } from '../src/services/pronunciationScorer.js';

describe('BR-01: SuperMemo-2 Spaced Repetition Strategy', () => {
  it('resets repetitions and returns < 1 phút when q < 3 (Quên)', () => {
    const res = calcSM2Next({ ef: 2.5, n: 4, iv: 15 }, 1);
    assert.equal(res.n, 0);
    assert.equal(res.iv, 0);
    assert.equal(res.label, '< 1 phút');
    assert.ok(res.ef >= 1.3, 'EF must never drop below 1.3');
  });

  it('enforces minimum EF floor of 1.3 even after repeated failures', () => {
    let card = { ef: 1.4, n: 2, iv: 6 };
    for (let i = 0; i < 5; i++) {
      card = calcSM2Next(card, 1);
    }
    assert.equal(card.ef, 1.3);
  });

  it('schedules first repetition intervals: q=3 -> 1d, q=4 -> 3d, q=5 -> 6d', () => {
    const fresh = { ef: 2.5, n: 0, iv: 0 };
    assert.equal(calcSM2Next(fresh, 3).iv, 1);
    assert.equal(calcSM2Next(fresh, 4).iv, 3);
    assert.equal(calcSM2Next(fresh, 5).iv, 6);
  });

  it('multiplies interval by updated EF on subsequent repetitions (n >= 2)', () => {
    const step1 = calcSM2Next({ ef: 2.5, n: 0, iv: 0 }, 5); // iv=6, ef=2.6, n=1
    const step2 = calcSM2Next(step1, 5); // ef=2.7, iv=round(6 * 2.7)=16
    assert.equal(step2.n, 2);
    assert.equal(step2.iv, Math.round(6 * step2.ef));
  });

  it('previewSM2Labels returns all 4 SRS button labels', () => {
    const labels = previewSM2Labels({ ef: 2.5, n: 0, iv: 0 });
    assert.equal(labels[1], '< 1 phút');
    assert.equal(labels[3], '1 ngày');
    assert.equal(labels[4], '3 ngày');
    assert.equal(labels[5], '6 ngày');
  });
});

describe('BR-02: MCQ Grading & 4-Tier Score Classification', () => {
  it('classifies >= 8.0 as Giỏi, >= 6.5 as Khá, >= 5.0 as Trung bình, < 5.0 as Cần ôn', () => {
    assert.equal(classifyScore(10).label, 'Giỏi');
    assert.equal(classifyScore(8.0).label, 'Giỏi');
    assert.equal(classifyScore(7.9).label, 'Khá');
    assert.equal(classifyScore(6.5).label, 'Khá');
    assert.equal(classifyScore(5.0).label, 'Trung bình');
    assert.equal(classifyScore(4.9).label, 'Cần ôn');
    assert.equal(classifyScore(0).label, 'Cần ôn');
  });
});

describe('BR-03: Writing Word Count & Local Analysis', () => {
  it('counts words accurately with multiple spaces and newlines', () => {
    assert.equal(countWords(''), 0);
    assert.equal(countWords('   \n\t  '), 0);
    assert.equal(countWords('Hello   world\nfrom   LinguaGo!'), 4);
  });

  it('detects common grammar, spelling, and vocabulary issues', () => {
    const res = analyzeWritingLocal("I am agree that he don't recieve teh very good report.", ['report']);
    assert.ok(res.suggestions.length >= 4);
    assert.deepEqual(res.matchedKeywords, ['report']);
    assert.ok(res.scorePct >= 50 && res.scorePct <= 100);
  });
});

describe('BR-04: Pronunciation Scorer (LCS 0–100)', () => {
  it('scores 100 for exact match ignoring punctuation and casing', () => {
    const res = scorePronunciation('The meeting starts at nine!', 'the meeting starts at nine');
    assert.equal(res.score, 100);
    assert.equal(res.matched, 5);
    assert.equal(res.total, 5);
    assert.ok(res.words.every((w) => w.ok));
  });

  it('scores partial matches accurately and marks missed words', () => {
    const res = scorePronunciation('Please confirm your flight reservation today', 'please confirm flight today');
    assert.equal(res.matched, 4);
    assert.equal(res.total, 6);
    assert.equal(res.score, Math.round((4 / 6) * 100));
    const missed = res.words.filter((w) => !w.ok).map((w) => w.word);
    assert.deepEqual(missed, ['your', 'reservation']);
  });

  it('scores 0 for empty speech without throwing', () => {
    const res = scorePronunciation('Good morning everyone', '');
    assert.equal(res.score, 0);
    assert.equal(res.matched, 0);
    assert.equal(res.total, 3);
  });

  it('HID-T2-04: splits glued punctuation ("Next,he") before token comparison in BR-04 scorer', () => {
    const res = scorePronunciationBR04({
      targetText: 'Next, he walked to the office.',
      spokenText: 'Next,he walked to the office',
    });
    assert.equal(res.score, 100);
    assert.equal(res.matched, 6);
    assert.equal(res.wrongCount, 0);
    assert.equal(res.missingCount, 0);
  });
});

describe('Admin CSV Export: Formula Injection & RFC-4180 Escaping', () => {
  it('prefixes formula-trigger characters (=, +, -, @) and quotes commas/newlines', () => {
    assert.equal(escapeCsvCell('=CMD("calc")'), `"'=CMD(""calc"")"`);
    assert.equal(escapeCsvCell('+1+1'), `'+1+1`);
    assert.equal(escapeCsvCell('-5'), `'-5`);
    assert.equal(escapeCsvCell('@SUM(A1:A2)'), `'@SUM(A1:A2)`);
    assert.equal(escapeCsvCell('Hello, "World"'), `"Hello, ""World"""`);
    assert.equal(escapeCsvCell('Bình thường'), 'Bình thường');
  });
});
