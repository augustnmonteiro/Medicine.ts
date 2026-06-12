// eukaryote.ts — Fungi extend this (and so would human cells, if we modeled them).
//
// The key clinical field: membraneSterol.
//   Fungi → ergosterol    ← target of polyenes (amphotericin B) and azoles (fluconazole)
//   Human → cholesterol   ← explains why antifungals spare human cells
//
// This is the type-level encoding of antifungal selectivity.

import { Cell } from './cell';

export abstract class Eukaryote extends Cell {
  readonly hasNucleus = true;
  readonly hasMitochondria = true;
  readonly ribosomeSize = '80S' as const;

  // THE drug-target discriminant between fungi and human cells
  abstract readonly membraneSterol: 'ergosterol' | 'cholesterol';

  replicate(): void {
    console.log('\n[Eukaryotic replication: mitotic cell division]');
    this.initiateSPhase();
    this.replicateFromMultipleOrigins();
    this.assembleMitoticSpindle();
    this.segregateChromosomes();
    this.undergoCytokinesis();
  }

  private initiateSPhase(): void {
    console.log('  [1] G1 → S phase: CDK4/6-CyclinD phosphorylates Rb → releases E2F → S-phase genes transcribed');
    console.log('      → Multiple origins of replication fire simultaneously (linear chromosomes require this)');
  }

  private replicateFromMultipleOrigins(): void {
    console.log('  [2] Thousands of origins fire → replication bubbles → bidirectional forks');
    console.log('      → Histones recycled ahead of fork + new histones deposited on daughter strands');
    console.log('      → Telomerase extends chromosome ends (preventing shortening)');
  }

  private assembleMitoticSpindle(): void {
    console.log('  [3] G2 → M: centrosomes duplicate → mitotic spindle assembles (tubulin polymers)');
    console.log('      *** Antifungal: griseofulvin disrupts fungal microtubule assembly → arrests mitosis ***');
  }

  private segregateChromosomes(): void {
    console.log('  [4] Kinetochore microtubules attach → chromosomes align at metaphase plate');
    console.log('      → Anaphase: sister chromatids separated → pulled to opposite poles');
    console.log('      → Spindle assembly checkpoint: ensures all chromosomes attached before proceeding');
  }

  private undergoCytokinesis(): void {
    console.log('  [5] Cleavage furrow (actomyosin ring) or cell plate (plant/fungi) → two daughter cells');
  }

  synthesizeProtein(): void {
    console.log('\n[Eukaryotic protein synthesis]');
    this.transcribeInNucleus();
    this.processPreMRNA();
    this.exportToRibosomes();
    this.translateOn80S();
  }

  private transcribeInNucleus(): void {
    console.log('  [1] RNA Pol II binds promoter (TATA box + enhancers) with general transcription factors');
    console.log('      → Synthesizes pre-mRNA in nucleus → capped at 5\' end, poly-A tail added at 3\' end');
  }

  private processPreMRNA(): void {
    console.log('  [2] Spliceosome removes introns → exons joined → mature mRNA');
    console.log('      → Alternative splicing: one gene → multiple proteins');
  }

  private exportToRibosomes(): void {
    console.log('  [3] Nuclear pore complex exports mature mRNA to cytoplasm');
    console.log('      → mRNA binds 40S small subunit → 80S initiation complex forms');
  }

  private translateOn80S(): void {
    console.log('  [4] 80S ribosome (40S + 60S) translates mRNA → polypeptide');
    console.log('      → 80S ribosomes NOT targeted by most antibacterials (selectivity principle)');
    console.log('      → Exception: aminoglycosides can affect 80S at high doses → ototoxicity/nephrotoxicity');
  }

  respondToStress(): void {
    console.log('\n[Eukaryotic stress response]');
    console.log('  [1] Heat shock proteins (HSP70, HSP90) upregulated → stabilize misfolded proteins');
    console.log('  [2] Unfolded protein response (UPR): ER stress → XBP1/ATF6/PERK pathways');
    console.log('  [3] Antifungal resistance: azole resistance via ERG11 mutation (target alteration)');
    console.log('      → or CYP51A upregulation (target overexpression) → less drug effect per molecule');
  }
}
