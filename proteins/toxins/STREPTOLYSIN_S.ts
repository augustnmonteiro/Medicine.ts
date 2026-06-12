// STREPTOLYSIN_S.ts — GAS oxygen-stable pore-former; responsible for beta-hemolysis on agar plates.

import { Protein } from '../protein';

export class StreptolyssinS extends Protein {
  readonly name = 'Streptolysin S (SLS)';
  readonly producedBy = 'Streptococcus pyogenes (Group A Streptococcus)';
  readonly structure = 'membrane-anchored' as const;
  readonly aminoAcidCount = 53;
  readonly isInhibitedBy: string[] = [];

  function(): void {
    console.log('\n[Streptolysin S: oxygen-stable contact-dependent cytolysin]');
    this.oxygenStability();
    this.membraneInteraction();
    this.betaHemolysis();
    this.clinicalSignificance();
  }

  private oxygenStability(): void {
    console.log('  [1] SLS is oxygen-stable (unlike SLO) → active in aerobic environments');
    console.log('      → Small peptide (53 aa) — non-immunogenic (no antibodies formed unlike SLO)');
    console.log('      → Cell-associated or carried by RNA or lipoteichoic acid as a "carrier"');
  }

  private membraneInteraction(): void {
    console.log('  [2] SLS requires a carrier molecule (RNA, lipids) for activity');
    console.log('      → Carrier-SLS complex inserts into target cell membranes');
    console.log('      → Pore formation: smaller pores than SLO (~4 nm diameter)');
  }

  private betaHemolysis(): void {
    console.log('  [3] Responsible for the clear zone of complete hemolysis (beta-hemolysis) on blood agar');
    console.log('      → Works at O2 tension present on plate surface — SLO would be inactivated there');
    console.log('      → Used diagnostically: GAS isolates always beta-hemolytic');
  }

  private clinicalSignificance(): void {
    console.log('  [4] Lyses neutrophils → impairs phagocytosis');
    console.log('      → Damages platelets → contributes to vascular injury in necrotizing fasciitis');
    console.log('      → Non-immunogenic → cannot use ASO-equivalent titer to detect SLS (use anti-DNase B)');
    console.log('      → Contributes to tissue destruction in GAS pharyngitis and skin infections');
  }
}

function main() {
  const sls = new StreptolyssinS();
  console.log('=== Streptolysin S ===');
  console.log(sls.describe());
  sls.function();
  console.log('\nSLO vs SLS: O = Oxygen-labile, Immunogenic, large pore; S = Stable in O2, non-immunogenic, small pore');
}

main();
