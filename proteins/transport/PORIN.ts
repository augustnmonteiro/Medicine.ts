// PORIN.ts — Gram-negative outer membrane channel; controls antibiotic entry.

import { Protein } from '../protein';

export class Porin extends Protein {
  readonly name = 'Porin (OmpF/OmpC family)';
  readonly producedBy = 'All gram-negative bacteria (outer membrane essential component)';
  readonly structure = 'membrane-anchored' as const;
  readonly aminoAcidCount = 340;
  readonly isInhibitedBy: string[] = [];

  function(): void {
    console.log('\n[Porin: gatekeeping outer membrane channel in gram-negative bacteria]');
    this.structureAndFunction();
    this.selectivity();
    this.antibioticEntry();
    this.resistanceMechanism();
  }

  private structureAndFunction(): void {
    console.log('  [1] Beta-barrel structure: 16–18 antiparallel beta-strands span outer membrane');
    console.log('      → Forms homotrimer — 3 channels side by side');
    console.log('      → Channel diameter: 7–11 Å → allows small hydrophilic molecules (<600 Da) to pass');
    console.log('      → Outer membrane of gram-neg: lipopolysaccharide (LPS) outer leaflet + porins');
  }

  private selectivity(): void {
    console.log('  [2] OmpF: larger pore, cation-selective, expressed at low osmolarity');
    console.log('      OmpC: smaller pore, expressed at high osmolarity (osmoregulated)');
    console.log('      → Constriction loop (L3) narrows channel → size + charge selectivity');
    console.log('      → Gram-positive lack outer membrane → no porins needed; drugs diffuse through peptidoglycan');
  }

  private antibioticEntry(): void {
    console.log('  [3] Many antibiotics enter gram-neg bacteria through porins:');
    console.log('      → Beta-lactams (small, zwitterionic): OmpF/OmpC-mediated uptake');
    console.log('      → Carbapenems: use OprD (Pseudomonas-specific porin) — specialized channel');
    console.log('      → Fluoroquinolones: lipophilic → partially bypass porins; OmpF still contributes');
    console.log('      → Aminoglycosides: positive charge → self-promoted uptake + PMF-dependent');
  }

  private resistanceMechanism(): void {
    console.log('  [4] Porin loss = major carbapenem resistance mechanism in Pseudomonas:');
    console.log('      → OprD downregulation/mutation → imipenem MIC rises ×4–32 → carbapenem resistance');
    console.log('      → Combined with carbapenemase (KPC, NDM) + efflux → pan-resistant strains');
    console.log('      → K. pneumoniae: OmpK35/OmpK36 loss → beta-lactam resistance (with ESBL)');
  }
}

function main() {
  const porin = new Porin();
  console.log('=== Porin ===');
  console.log(porin.describe());
  porin.function();
}

main();
