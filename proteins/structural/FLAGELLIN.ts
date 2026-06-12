// FLAGELLIN.ts — Bacterial motility protein; TLR5 PAMP; basis of motility-based lab tests.

import { Protein } from '../protein';

export class Flagellin extends Protein {
  readonly name = 'Flagellin (FliC)';
  readonly producedBy = 'Most motile bacteria: E. coli, Salmonella, H. pylori, Listeria, Pseudomonas';
  readonly structure = 'fibrous' as const;
  readonly aminoAcidCount = 498;
  readonly isInhibitedBy: string[] = [];

  function(): void {
    console.log('\n[Flagellin: motility engine and innate immune trigger]');
    this.flagellarAssembly();
    this.motorMechanism();
    this.tlr5Activation();
    this.clinicalRelevance();
  }

  private flagellarAssembly(): void {
    console.log('  [1] Flagellin monomers self-polymerize → helical filament (~20 nm diameter, ~10 μm long)');
    console.log('      → Basal body: spans inner membrane, peptidoglycan, outer membrane (gram-neg)');
    console.log('      → Hook: flexible coupling between motor and filament');
    console.log('      → Flagellin added at distal tip — secreted through hollow core (type III-like secretion)');
  }

  private motorMechanism(): void {
    console.log('  [2] Motor: proton motive force (PMF) drives rotation of MotA/MotB stator');
    console.log('      → ~100 protons per rotation; up to 100,000 rpm');
    console.log('      → CCW rotation: "run" (straight swimming)');
    console.log('      → CW rotation: "tumble" (random reorientation toward gradient)');
    console.log('      → Chemotaxis: CheY-P signals CW rotation; sensory gradient biases direction');
  }

  private tlr5Activation(): void {
    console.log('  [3] Flagellin is a PAMP recognized by TLR5 (extracellular) and NLRC4 inflammasome (cytoplasmic)');
    console.log('      → Conserved D1 domain (required for polymerization) = TLR5 binding site');
    console.log('      → H. pylori: altered flagellin → reduced TLR5 activation → immune evasion');
    console.log('      → TLR5 signaling: NF-κB → IL-6, TNF, IL-8 → neutrophil recruitment');
  }

  private clinicalRelevance(): void {
    console.log('  [4] Lab: motility agar (soft agar) — motile bacteria spread from stab → diffuse growth');
    console.log('      → Salmonella: H antigens = flagellar antigens → part of Kauffmann-White serotyping (O:H)');
    console.log('      → Listeria: characteristic "tumbling" motility at 25°C (not 37°C) — umbrella pattern in soft agar');
    console.log('      → Pseudomonas: monotrichous polar flagellum → rapid motility in CF airways');
  }
}

function main() {
  const flagellin = new Flagellin();
  console.log('=== Flagellin ===');
  console.log(flagellin.describe());
  flagellin.function();
}

main();
