// GP120.ts — HIV; binds CD4 and CCR5/CXCR4 to initiate entry.

import { Protein } from '../protein';

export class Gp120 extends Protein {
  readonly name = 'gp120 (HIV-1 Envelope Glycoprotein)';
  readonly producedBy = 'HIV-1 (encoded by env gene; cleaved from gp160 by furin)';
  readonly structure = 'membrane-anchored' as const;
  readonly aminoAcidCount = 511;
  readonly isInhibitedBy = [
    'Ibalizumab (anti-CD4 mAb — blocks post-attachment conformational change)',
    'Broadly neutralizing antibodies (bnAbs): VRC01, 3BNC117 (CD4 binding site); 10E8 (MPER)',
  ];

  function(): void {
    console.log('\n[gp120: stepwise CD4 + co-receptor binding for entry]');
    this.envelopeComplex();
    this.cd4Binding();
    this.coreceptorBinding();
    this.coReceptorTropism();
    this.immuneEvasion();
  }

  private envelopeComplex(): void {
    console.log('  [1] gp120 non-covalently associates with gp41 (transmembrane) → gp120/gp41 heterodimer');
    console.log('      → Trimer of heterodimers (gp120)3(gp41)3 on virion surface');
    console.log('      → 72 trimers per virion; heavily glycosylated (~50% glycan by mass — "glycan shield")');
  }

  private cd4Binding(): void {
    console.log('  [2] Step 1: gp120 binds CD4 (D1 domain) on T helper cells / macrophages');
    console.log('      → Phenylalanine 43 of CD4 inserts into hydrophobic cavity in gp120');
    console.log('      → Conformational change in gp120 → V3 loop exposed → co-receptor binding site formed');
  }

  private coreceptorBinding(): void {
    console.log('  [3] Step 2: V3 loop + bridging sheet binds CCR5 or CXCR4 (chemokine receptors)');
    console.log('      → Co-receptor binding triggers gp41 refolding → fusion (see GP41.ts)');
  }

  private coReceptorTropism(): void {
    console.log('  [4] CCR5-tropic (R5): infects macrophages and CCR5+ T cells → early/transmitted virus');
    console.log('      CXCR4-tropic (X4): infects naïve T cells → late disease, rapid CD4 decline');
    console.log('      CCR5 Δ32 homozygotes: resistant to R5 HIV (natural experiment: Timothy Ray Brown "Berlin patient")');
    console.log('      Maraviroc: CCR5 antagonist → blocks R5 HIV (tropism test required before use)');
  }

  private immuneEvasion(): void {
    console.log('  [5] Glycan shield: N-linked glycans block antibody access to protein epitopes');
    console.log('      V1/V2/V3 loops: hypervariable → escape from strain-specific antibodies');
    console.log('      CD4 binding site: conserved but recessed and glycan-shielded');
    console.log('      → Very difficult to make a gp120-based vaccine → no effective HIV vaccine yet');
  }
}

function main() {
  const gp120 = new Gp120();
  console.log('=== gp120 ===');
  console.log(gp120.describe());
  gp120.function();
}

main();
