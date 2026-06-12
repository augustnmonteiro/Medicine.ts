// HIV_PROTEASE.ts — Cleaves Gag-Pol polyprotein; required for viral maturation.

import { Enzyme } from '../enzyme';

export class HivProtease extends Enzyme {
  readonly name = 'HIV-1 Protease';
  readonly producedBy = 'HIV-1 (encoded by pol gene; auto-cleaves itself from Gag-Pol polyprotein)';
  readonly structure = 'globular' as const;
  readonly aminoAcidCount = 99;
  readonly isInhibitedBy = [
    'PIs (Protease Inhibitors): ritonavir, darunavir, lopinavir, atazanavir',
    'Ritonavir used as pharmacokinetic booster (CYP3A4 inhibitor) even at sub-therapeutic doses',
  ];

  readonly substrate = 'Gag and Gag-Pol polyproteins (at specific Phe-Pro cleavage sites)';
  readonly product = 'Mature structural proteins: MA, CA, NC, p6; enzymes: RT, Integrase, Protease';
  readonly kineticType = 'irreversible' as const;

  catalyze(): void {
    console.log('\n[HIV Protease: converting immature virion into infectious particle]');
    this.autoactivation();
    this.cleaveGag();
    this.cleaveGagPol();
    this.maturationConsequence();
    this.inhibitionMechanism();
  }

  private autoactivation(): void {
    console.log('  [1] Two PR monomers dimerize → active homodimer with two Asp25 residues forming catalytic dyad');
    console.log('      → Autocleaves itself from Gag-Pol → activates; cleavage occurs late in budding');
  }

  private cleaveGag(): void {
    console.log('  [2] Cleaves Gag (p55) into:');
    console.log('      MA (matrix, p17) — inner envelope lining');
    console.log('      CA (capsid, p24) — forms conical core around RNA');
    console.log('      NC (nucleocapsid, p7) — binds RNA genome');
    console.log('      p6 — recruits ESCRT machinery for budding');
  }

  private cleaveGagPol(): void {
    console.log('  [3] Cleaves Gag-Pol (p160) into Gag products + RT (p66/p51 heterodimer) + Integrase + Protease');
    console.log('      → All enzymatic machinery released into core → virion becomes mature');
  }

  private maturationConsequence(): void {
    console.log('  [4] Without cleavage: immature, spherical, non-infectious virion');
    console.log('      With cleavage: conical capsid forms → RNA genome condensed → virion infectious');
    console.log('      → Maturation window: occurs after budding, before next-cell attachment');
  }

  private inhibitionMechanism(): void {
    console.log('  [5] PIs are peptidomimetics → bind active site as transition-state analogues');
    console.log('      → Asp25-OH···OH-Asp25 hydrogen bond network disrupted → no cleavage');
    console.log('      → Immature virions released → dead-end infection');
    console.log('      Darunavir: extensive hydrogen bonds with backbone → very high barrier to resistance');
  }
}

function main() {
  const pr = new HivProtease();
  console.log('=== HIV-1 Protease ===');
  console.log(pr.describe());
  pr.catalyze();
}

main();
