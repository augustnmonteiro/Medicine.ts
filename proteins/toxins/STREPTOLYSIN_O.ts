// STREPTOLYSIN_O.ts — GAS oxygen-labile pore-forming toxin; antigen for ASO titer.

import { Protein } from '../protein';

export class StreptolyssinO extends Protein {
  readonly name = 'Streptolysin O (SLO)';
  readonly producedBy = 'Streptococcus pyogenes (Group A Streptococcus)';
  readonly structure = 'secreted' as const;
  readonly aminoAcidCount = 571;
  readonly isInhibitedBy = ['Cholesterol (binds SLO → prevents pore formation — basis of serum neutralization)'];

  function(): void {
    console.log('\n[Streptolysin O: cholesterol-dependent cytolysin]');
    this.bindCholesterol();
    this.formPore();
    this.lyseTarget();
    this.immuneConsequence();
  }

  private bindCholesterol(): void {
    console.log('  [1] SLO secreted → binds cholesterol in target cell membrane via Trp-rich undecapeptide');
    console.log('      → Oxygen-labile: active only in reduced (anaerobic) environments — inactivated by O2');
    console.log('      → Only active in deep tissues (anaerobic) — SLS handles aerobic surfaces');
  }

  private formPore(): void {
    console.log('  [2] SLO monomers oligomerize on membrane surface → 40–80 monomer ring');
    console.log('      → TMH (transmembrane hairpin) domain inserts → large pore (25–30 nm diameter)');
  }

  private lyseTarget(): void {
    console.log('  [3] Pore disrupts osmotic barrier → ion flux, water influx → cell lysis');
    console.log('      → Targets: RBCs (hemolysis), neutrophils, platelets, cardiac myocytes');
    console.log('      → Beta-hemolysis on blood agar (with SLS, the aerobic counterpart)');
  }

  private immuneConsequence(): void {
    console.log('  [4] SLO is highly immunogenic → anti-streptolysin O (ASO) antibodies formed');
    console.log('      → ASO titer: >200 IU/mL suggests recent GAS infection');
    console.log('      → Used to diagnose Rheumatic Fever and post-streptococcal glomerulonephritis');
    console.log('      → NOT useful for skin infections (SLO inactivated in skin by cholesterol + O2)');
    console.log('      → Use anti-DNase B titer for streptococcal pyoderma instead');
  }
}

function main() {
  const slo = new StreptolyssinO();
  console.log('=== Streptolysin O ===');
  console.log(slo.describe());
  slo.function();
}

main();
