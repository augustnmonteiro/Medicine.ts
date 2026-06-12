// PROTEIN_A.ts — S. aureus; binds IgG Fc region backwards to block opsonization.

import { Protein } from '../protein';

export class ProteinA extends Protein {
  readonly name = 'Protein A';
  readonly producedBy = 'Staphylococcus aureus';
  readonly structure = 'membrane-anchored' as const;
  readonly aminoAcidCount = 508;
  readonly isInhibitedBy: string[] = [];

  function(): void {
    console.log('\n[Protein A: Fc decoy that blindfolds opsonizing antibodies]');
    this.bindIgGFc();
    this.blockOpsonization();
    this.bActivation();
    this.laboratoryUse();
  }

  private bindIgGFc(): void {
    console.log('  [1] Protein A has 5 Ig-binding domains (E, D, A, B, C) — each can bind IgG Fc region');
    console.log('      → Binds IgG1, IgG2, IgG4 (not IgG3) with high affinity (Kd ~10 nM)');
    console.log('      → Fc binding site: CH2-CH3 junction of IgG');
  }

  private blockOpsonization(): void {
    console.log('  [2] IgG bound to Protein A is orientated with Fc facing inward, Fab facing outward');
    console.log('      → Fab is still free → IgG can still bind antigen (but now anchored to bacteria)');
    console.log('      → Fc region unavailable to FcγR on phagocytes → no opsonophagocytosis');
    console.log('      → Complement: C1q binds Fc → Protein A blocks this → no classical complement');
  }

  private bActivation(): void {
    console.log('  [3] Protein A crosslinks B cell receptor (IgM) via Fab domains → polyclonal B cell activation');
    console.log('      → Non-specific B cell proliferation → may contribute to immune dysregulation');
  }

  private laboratoryUse(): void {
    console.log('  [4] Lab use: Protein A-coated beads/columns for antibody purification (Protein A affinity chromatography)');
    console.log('      → IgG from serum passes through → binds Protein A → eluted with low pH');
    console.log('      → Standard method for monoclonal antibody purification in biopharmaceuticals');
  }
}

function main() {
  const pA = new ProteinA();
  console.log('=== Protein A ===');
  console.log(pA.describe());
  pA.function();
}

main();
