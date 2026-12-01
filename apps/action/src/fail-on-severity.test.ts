import { describe, expect, test } from 'vitest';

import type { Finding, Severity } from '@gigadrive/lupe-core';

import { blockingFindings } from './fail-on-severity';

function finding(severity: Severity): Finding {
  return {
    ruleId: 'lupe/correctness/x',
    title: 't',
    path: 'a.ts',
    startLine: 1,
    endLine: 1,
    side: 'RIGHT',
    severity,
    category: 'correctness',
    message: 'm',
    confidence: 0.9,
    evidence: [],
  };
}

describe('blockingFindings (fail-on-severity gate)', () => {
  test('returns nothing when the gate is off', () => {
    expect(blockingFindings([finding('high'), finding('critical')], 'none')).toEqual([]);
  });

  test('returns nothing for an unknown severity value', () => {
    expect(blockingFindings([finding('high')], 'bogus')).toEqual([]);
  });

  test('returns findings at or above the bar, and only those', () => {
    const findings = [finding('critical'), finding('high'), finding('medium'), finding('low')];
    expect(blockingFindings(findings, 'high').map((f) => f.severity)).toEqual(['critical', 'high']);
    expect(blockingFindings(findings, 'medium').map((f) => f.severity)).toEqual(['critical', 'high', 'medium']);
    expect(blockingFindings(findings, 'low')).toHaveLength(4);
  });

  test('a standing high finding blocks when fail-on-severity is high (empty-intersection path)', () => {
    expect(blockingFindings([finding('high')], 'high')).toHaveLength(1);
  });

  test('a standing medium finding does not block when fail-on-severity is high', () => {
    expect(blockingFindings([finding('medium')], 'high')).toEqual([]);
  });

  test('returns nothing when no finding meets the bar', () => {
    expect(blockingFindings([finding('info')], 'low')).toEqual([]);
  });
});
