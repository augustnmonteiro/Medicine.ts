// UREASE.ts — Splits urea → ammonia; used by S. saprophyticus and Cryptococcus neoformans.

import { Enzyme } from '../enzyme';

export class Urease extends Enzyme {
  readonly name = 'Urease';
  readonly producedBy = 'Staphylococcus saprophyticus; Cryptococcus neoformans; H. pylori';
  readonly structure = 'globular' as const;
  readonly aminoAcidCount = 840;
  readonly isInhibitedBy = ['acetohydroxamic acid (AHA) — urease inhibitor, used in UTI management'];

  readonly substrate = 'Urea (CH4N2O)';
  readonly product = 'Ammonia (NH3) + Carbon dioxide (CO2)';
  readonly kineticType = 'Michaelis-Menten' as const;

  catalyze(): void {
    console.log('\n[Urease: splitting urea → ammonia]');
    console.log('  Urea + H2O → 2 NH3 + CO2  (nickel-containing active site)');
    console.log('  [1] NH3 alkalinizes urine → urine pH rises above 7');
    console.log('  [2] Alkaline urine → magnesium ammonium phosphate (struvite) crystallizes → kidney stones');
    console.log('  [3] S. saprophyticus: UTI in young women; struvite stones distinguish from E. coli UTI');
    console.log('  [4] Cryptococcus: urease + melanin + capsule = "virulence triad"');
    console.log('  [5] H. pylori: urease creates NH3 buffer around the organism → survives gastric acid (pH 2)');
    console.log('  Lab: CLO (Campylobacter-like organism) test = urease biopsy test for H. pylori');
  }
}

function main() {
  const urease = new Urease();
  console.log('=== Urease ===');
  console.log(urease.describe());
  urease.catalyze();
}

main();
