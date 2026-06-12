// M_PROTEIN.ts — S. pyogenes; antiphagocytic; basis of serotyping; molecular mimicry → rheumatic fever.

import { Protein } from '../protein';

export class MProtein extends Protein {
  readonly name = 'M Protein';
  readonly producedBy = 'Streptococcus pyogenes (Group A Streptococcus)';
  readonly structure = 'membrane-anchored' as const;
  readonly aminoAcidCount = 484;
  readonly isInhibitedBy: string[] = [];

  function(): void {
    console.log('\n[M Protein: antiphagocytic virulence factor and molecular mimic]');
    this.structureAndAnchor();
    this.blockOpsonization();
    this.molecularMimicry();
    this.typingAndEpidemiology();
  }

  private structureAndAnchor(): void {
    console.log('  [1] M protein: coiled-coil alpha-helical dimer anchored to cell wall via LPXTG motif (sortase)');
    console.log('      → Variable N-terminal region (hypervariable) extends outward → basis of >200 serotypes (emm types)');
    console.log('      → Conserved C-terminal region anchored in membrane');
  }

  private blockOpsonization(): void {
    console.log('  [2] N-terminal binds fibrinogen, serum factor H, C4b-binding protein');
    console.log('      → Factor H: complement regulator → bound to M protein → inactivates C3b on bacterial surface');
    console.log('      → No C3b → no opsonophagocytosis → S. pyogenes survives in blood');
    console.log('      → M protein-negative mutants: avirulent in mouse models');
  }

  private molecularMimicry(): void {
    console.log('  [3] M protein has structural homology to cardiac proteins:');
    console.log('      → Cardiac myosin (M5, M6, M18, M19 types most commonly implicated)');
    console.log('      → Valvular endothelium, laminin');
    console.log('      → Anti-M antibodies cross-react → Rheumatic Fever: carditis, Sydenham chorea');
    console.log('      → Molecular mimicry: immune system trained against M protein attacks heart');
  }

  private typingAndEpidemiology(): void {
    console.log('  [4] emm typing (sequencing N-terminal hypervariable region) used for epidemiology');
    console.log('      → emm1: most common invasive GAS strain globally');
    console.log('      → emm3, emm28: associated with necrotizing fasciitis');
    console.log('      → emm18: historically associated with rheumatic fever outbreaks');
    console.log('      → Penicillin prophylaxis in RF prevents recurrence (carditis cumulative with each episode)');
  }
}

function main() {
  const m = new MProtein();
  console.log('=== M Protein ===');
  console.log(m.describe());
  m.function();
}

main();
