import { findingsForInlineComment, SEVERITY_RANK, type Finding, type Severity } from '@gigadrive/lupe-core';

/** The fail-on-severity input value that disables the gate. */
export const FAIL_ON_SEVERITY_NONE = 'none';

/**
 * Findings at or above the fail-on-severity bar. Returns an empty list when
 * the gate is off ('none') or the value is not a known severity. Shared by
 * the normal review path and the empty-intersection early return so a merge
 * of the base branch cannot turn a blocking run green.
 */
export function blockingFindings(findings: readonly Finding[], failOn: string): readonly Finding[] {
  if (failOn === FAIL_ON_SEVERITY_NONE) return [];
  if (!(failOn in SEVERITY_RANK)) return [];
  return findingsForInlineComment(findings, failOn as Severity);
}
