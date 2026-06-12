// TSST1.ts — Toxic Shock Syndrome Toxin-1; S. aureus superantigen.

import { Protein } from '../protein';

export class Tsst1 extends Protein {
  readonly name = 'TSST-1 (Toxic Shock Syndrome Toxin-1)';
  readonly producedBy = 'Staphylococcus aureus (TSST-1 gene on pathogenicity island SaPI1)';
  readonly structure = 'secreted' as const;
  readonly aminoAcidCount = 234;
  readonly isInhibitedBy: string[] = [];

  function(): void {
    console.log('\n[TSST-1: the superantigen causing cytokine storm]');
    this.bypassNormalActivation();
    this.massiveTCellActivation();
    this.cytokineStorm();
    this.clinicalSyndrome();
  }

  private bypassNormalActivation(): void {
    console.log('  [1] Normal antigen presentation: peptide processed → 1 in 10,000 T cells activated');
    console.log('      TSST-1 is a superantigen: binds MHC-II (outside peptide groove) + TCR Vβ region simultaneously');
    console.log('      → Crosslinks MHC-II and TCR without antigen specificity');
  }

  private massiveTCellActivation(): void {
    console.log('  [2] 5–30% of all T cells activated simultaneously (vs 0.01% in normal response)');
    console.log('      → Vβ2 T cells specifically targeted by TSST-1');
  }

  private cytokineStorm(): void {
    console.log('  [3] Massive IL-1, IL-2, TNF-α, IFN-γ release → cytokine storm');
    console.log('      → Fever, hypotension, end-organ damage (liver, kidney)');
    console.log('      → Rash: diffuse macular erythroderma → desquamation (especially palms/soles)');
  }

  private clinicalSyndrome(): void {
    console.log('  [4] Toxic Shock Syndrome (TSS): fever >38.9°C, SBP <90, multi-organ involvement');
    console.log('      Menstrual TSS: superabsorbent tampon (high O2, neutral pH, Mg²⁺) → TSST-1 production');
    console.log('      Non-menstrual: surgical wounds, nasal packing, burns');
    console.log('      Treatment: source control (remove tampon/drain) + clindamycin (blocks toxin synthesis) + IVF');
  }
}

function main() {
  const tsst = new Tsst1();
  console.log('=== TSST-1 ===');
  console.log(tsst.describe());
  tsst.function();
}

main();
