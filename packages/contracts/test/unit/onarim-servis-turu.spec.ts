import { describe, it, expect } from 'vitest';
import { OnarimServisTuru } from '../../src/common.coverage.js';
import type { KaskoCoverage } from '../../src/common.coverage.js';
import type { KaskoCoverageChoices } from '../../src/coverage.js';
import { ProductBranch } from '../../src/common.base.js';

describe('OnarimServisTuru (core OnarimServisTuru parity)', () => {
  it('lists the core JSON names in the core declaration order (0..7)', () => {
    expect(Object.values(OnarimServisTuru)).toEqual([
      'BELIRSIZ',
      'ANLASMALI_OZEL_SERVIS',
      'ANLASMALI_YETKILI_SERVIS',
      'YETKILI_SERVIS',
      'OZEL_SERVIS',
      'SIGORTALI_BELIRLER',
      'DOGA_OPTIMUM_SERVIS',
      'ANLASMALI_MARKA_YETKILI_SERVIS',
    ]);
  });

  it('serializes the new members on a kasko coverage with their wire names', () => {
    const coverage: KaskoCoverage = {
      $type: 'kasko',
      productBranch: ProductBranch.Kasko,
      onarimServisTuru: OnarimServisTuru.AnlasmaliMarkaYetkiliServis,
    };
    expect(JSON.parse(JSON.stringify(coverage))).toEqual({
      $type: 'kasko',
      productBranch: 'KASKO',
      onarimServisTuru: 'ANLASMALI_MARKA_YETKILI_SERVIS',
    });
  });

  it('accepts the new members in the kasko coverage choices', () => {
    const choices: Pick<KaskoCoverageChoices, 'onarimServisTuru'> = {
      onarimServisTuru: [
        OnarimServisTuru.DogaOptimumServis,
        OnarimServisTuru.AnlasmaliMarkaYetkiliServis,
      ],
    };
    expect(JSON.parse(JSON.stringify(choices))).toEqual({
      onarimServisTuru: ['DOGA_OPTIMUM_SERVIS', 'ANLASMALI_MARKA_YETKILI_SERVIS'],
    });
  });
});
