// GP41.ts — HIV; transmembrane fusion subunit; target of enfuvirtide.

import { Protein } from '../protein';

export class Gp41 extends Protein {
  readonly name = 'gp41 (HIV-1 Transmembrane Glycoprotein)';
  readonly producedBy = 'HIV-1 (encoded by env gene; cleaved from gp160 by furin along with gp120)';
  readonly structure = 'membrane-anchored' as const;
  readonly aminoAcidCount = 345;
  readonly isInhibitedBy = [
    'Enfuvirtide (T-20): peptide that mimics HR2 → blocks 6-helix bundle formation → prevents fusion',
  ];

  function(): void {
    console.log('\n[gp41: the fusion engine activated by gp120 co-receptor binding]');
    this.metastableState();
    this.fusionPeptideInsertion();
    this.sixHelixBundle();
    this.membraneFeusion();
    this.enfuvirtideMechanism();
  }

  private metastableState(): void {
    console.log('  [1] gp41 in native trimer: metastable, spring-loaded conformation — held in check by gp120');
    console.log('      → ectodomain: N-terminal fusion peptide (FP) + HR1 + loop + HR2 + MPER + TM + cytoplasmic tail');
  }

  private fusionPeptideInsertion(): void {
    console.log('  [2] After gp120 binds CD4 + co-receptor → conformational change propagates to gp41');
    console.log('      → Fusion peptide (hydrophobic) ejected → inserts into host cell membrane');
    console.log('      → Prehairpin intermediate: FP in host membrane, TM in viral membrane — bridging the gap');
  }

  private sixHelixBundle(): void {
    console.log('  [3] HR1 (N-terminal heptad repeat) and HR2 (C-terminal heptad repeat) fold back');
    console.log('      → HR2 wraps around HR1 → antiparallel 6-helix bundle (3 HR1 + 3 HR2)');
    console.log('      → This is the "hairpin" — highly stable, drives membrane apposition');
  }

  private membraneFeusion(): void {
    console.log('  [4] 6-helix bundle pulls viral and host membranes together → hemifusion stalk → fusion pore');
    console.log('      → Viral core delivered to cytoplasm → reverse transcription begins');
    console.log('      → MPER (membrane-proximal external region): target of 10E8 bnAb — conserved, functionally critical');
  }

  private enfuvirtideMechanism(): void {
    console.log('  [5] Enfuvirtide (36-mer peptide) mimics HR2 → competes with native HR2 for HR1 groove');
    console.log('      → Prevents 6-helix bundle formation → prehairpin intermediate stalls → no fusion');
    console.log('      → Subcutaneous injection (peptide, not oral bioavailable)');
    console.log('      → Reserved for treatment-experienced patients with resistant virus');
  }
}

function main() {
  const gp41 = new Gp41();
  console.log('=== gp41 ===');
  console.log(gp41.describe());
  gp41.function();
}

main();
