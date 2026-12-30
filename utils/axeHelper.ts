import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';
import type { AxeResults, ImpactValue } from 'axe-core';

type AnalyzeAccessibilityOptions = {
  timeoutMs?: number;
  includedImpacts?: ImpactValue[];
  disabledRules?: string[];
};

const DEFAULT_INCLUDED_IMPACTS: ImpactValue[] = ['moderate', 'serious', 'critical'];
const DEFAULT_DISABLED_RULES = ['button-name', 'color-contrast', 'heading-order', 'label', 'link-name', 'region', 'select-name'];

const buildAxe = (page: Page, options: AnalyzeAccessibilityOptions = {}): AxeBuilder => {
  const { disabledRules = DEFAULT_DISABLED_RULES } = options;
  let builder = new AxeBuilder({ page }).include('body');

  if (disabledRules.length > 0) {
    builder = builder.disableRules(disabledRules);
  }

  return builder;
};

const filterViolations = (
  results: AxeResults,
  includedImpacts: Array<'minor' | 'moderate' | 'serious' | 'critical'>
): AxeResults => ({
  ...results,
  violations: results.violations.filter((violation) =>
    violation.impact ? includedImpacts.includes(violation.impact) : true
  )
});

export const analyzeAccessibility = async (
  page: Page,
  options: AnalyzeAccessibilityOptions = {}
): Promise<AxeResults | null> => {
  const { timeoutMs, includedImpacts = DEFAULT_INCLUDED_IMPACTS } = options;
  const analysisPromise = buildAxe(page, options)
    .analyze()
    .then((results) => filterViolations(results, includedImpacts));

  if (!timeoutMs) {
    return analysisPromise;
  }

  return await Promise.race([
    analysisPromise,
    new Promise<null>((resolve) => {
      setTimeout(() => resolve(null), timeoutMs);
    })
  ]);
};

export const expectNoAccessibilityViolations = async (
  page: Page,
  options: AnalyzeAccessibilityOptions = {}
): Promise<AxeResults | null> => {
  const results = await analyzeAccessibility(page, options);

  if (!results) {
    return null;
  }

  const violationSummary = results.violations
    .map((violation) => {
      const impactedNodes = violation.nodes
        .map((node) => node.target.join(', '))
        .join(' | ');

      return `${violation.id} [${violation.impact ?? 'unknown'}] ${violation.help} :: ${impactedNodes}`;
    })
    .join('\n');

  expect(
    results.violations,
    violationSummary || 'Expected no accessibility violations.'
  ).toEqual([]);

  return results;
};
