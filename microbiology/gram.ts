// gram.ts — The Gram stain is microbiology's first type discriminant.
//
// Crystal violet dye + iodine forms a complex inside the cell wall.
// The decolorizer step is the fork: thick walls trap the dye (positive);
// thin walls with an outer membrane flush it out (negative).
// This single test splits bacteria into two major branches of the type tree.

import { Bacterium, GramStain, Morphology, Arrangement, OxygenRequirement, EnzymeTest, ClinicalProfile } from './core';

// -------------------------------------------------------------------
// The wall type is the discriminant field — every subclass narrows it
// -------------------------------------------------------------------

export type WallType = GramPositiveWall | GramNegativeWall | AtypicalWall;

export interface GramPositiveWall {
  readonly kind: 'gram-positive';
  // Thick peptidoglycan (20–80 nm) directly on the membrane — traps crystal violet
  readonly peptidoglycanThickness: 'thick';
  readonly hasOuterMembrane: false;
  // Teichoic acids are surface antigens — important for complement activation
  readonly hasTeichoicAcids: true;
}

export interface GramNegativeWall {
  readonly kind: 'gram-negative';
  // Thin peptidoglycan (2–7 nm) sandwiched between two membranes
  readonly peptidoglycanThickness: 'thin';
  readonly hasOuterMembrane: true;
  // LPS (lipopolysaccharide) = the "crash flag" — triggers septic shock via TLR4
  readonly hasLPS: true;
  // Porins are membrane channels — many antibiotics cross here; losing porins = resistance
  readonly hasPorins: true;
}

export interface AtypicalWall {
  readonly kind: 'atypical';
  // Mycobacteria: mycolic acids make the wall nearly impermeable — Gram stain can't penetrate
  // Mycoplasma: no wall at all — beta-lactams have nothing to bind
  readonly reason: 'mycolic-acid-wall' | 'no-cell-wall';
}

// -------------------------------------------------------------------
// Abstract subclasses — each narrows gram to a literal type
// -------------------------------------------------------------------

export abstract class GramPositiveBacterium extends Bacterium {
  readonly gram = 'positive' as const;

  readonly wall: GramPositiveWall = {
    kind: 'gram-positive',
    peptidoglycanThickness: 'thick',
    hasOuterMembrane: false,
    hasTeichoicAcids: true,
  };

  // Gram-positives stain purple — thick wall traps the crystal violet-iodine complex
  stainResult(): string {
    return 'PURPLE — crystal violet trapped in thick peptidoglycan';
  }

  // Beta-lactams (penicillin, amoxicillin) attack peptidoglycan cross-linking.
  // Gram-positives expose thick peptidoglycan directly → generally susceptible (unless resistant)
  betaLactamAccess(): string {
    return 'Direct access to peptidoglycan — beta-lactams usually effective';
  }
}

export abstract class GramNegativeBacterium extends Bacterium {
  readonly gram = 'negative' as const;

  readonly wall: GramNegativeWall = {
    kind: 'gram-negative',
    peptidoglycanThickness: 'thin',
    hasOuterMembrane: true,
    hasLPS: true,
    hasPorins: true,
  };

  stainResult(): string {
    return 'PINK/RED — safranin counterstain after decolorizer flushed crystal violet';
  }

  // LPS fires the immune system's "critical error" handler (TLR4 → NF-κB → cytokine storm)
  endotoxinRisk(): string {
    return 'High — LPS release during lysis can trigger septic shock via TLR4/NF-κB';
  }

  // Outer membrane is a barrier: hydrophilic antibiotics need porins to cross
  betaLactamAccess(): string {
    return 'Must pass through porins — outer membrane reduces penetration; efflux pumps add resistance';
  }
}

export abstract class AtypicalBacterium extends Bacterium {
  readonly gram = 'indeterminate' as const;

  abstract readonly wall: AtypicalWall;

  stainResult(): string {
    if (this.wall.reason === 'mycolic-acid-wall') {
      return 'DOES NOT STAIN — waxy mycolic-acid coat blocks crystal violet entirely; use Ziehl-Neelsen (acid-fast stain)';
    }
    return 'DOES NOT STAIN — no cell wall to interact with dye';
  }
}

// -------------------------------------------------------------------
// Concrete examples for each branch
// -------------------------------------------------------------------

class EcoliExample extends GramNegativeBacterium {
  name = 'Escherichia coli (demo)';
  morphology = 'bacillus' as const;
  arrangement = 'single' as const;
  oxygenRequirement = 'facultative' as const;
  enzymeTests: EnzymeTest = { isCatalase: true, isOxidase: false };
  clinicalProfile: ClinicalProfile = {
    diseases: ['UTI', 'neonatal meningitis', 'traveler\'s diarrhea'],
    transmission: ['fecal-oral', 'ascending urinary tract'],
    virulenceFactors: ['LPS endotoxin', 'fimbriae (adhesion)', 'type III secretion (EPEC)'],
    treatmentNotes: 'TMP-SMX or fluoroquinolones for UTI; carbapenem for severe/resistant',
  };
}

class StaphAureusExample extends GramPositiveBacterium {
  name = 'Staphylococcus aureus (demo)';
  morphology = 'cocci' as const;
  arrangement = 'cluster' as const;
  oxygenRequirement = 'facultative' as const;
  enzymeTests: EnzymeTest = { isCatalase: true, isCoagulase: true };
  clinicalProfile: ClinicalProfile = {
    diseases: ['skin infections', 'endocarditis', 'toxic shock syndrome'],
    transmission: ['contact', 'nasal carriage'],
    virulenceFactors: ['protein A', 'TSST-1', 'coagulase', 'leukocidin'],
    treatmentNotes: 'Nafcillin/oxacillin (MSSA); vancomycin (MRSA)',
  };
}

// -------------------------------------------------------------------
// Type guard — narrows WallType to specific branch
// -------------------------------------------------------------------
function describeWall(wall: WallType): string {
  // This switch is exhaustive — if you add a new wall kind, TypeScript forces you to handle it
  switch (wall.kind) {
    case 'gram-positive':
      return `Thick peptidoglycan, no outer membrane — stains PURPLE`;
    case 'gram-negative':
      return `Thin peptidoglycan + outer membrane with LPS — stains PINK; endotoxin risk`;
    case 'atypical':
      return wall.reason === 'mycolic-acid-wall'
        ? `Mycolic acid wall — acid-fast, Gram stain useless`
        : `No cell wall — beta-lactams have no target`;
  }
}

// -------------------------------------------------------------------
// main() — run to see the Gram stain fork in action
// -------------------------------------------------------------------
function main() {
  const ecoli = new EcoliExample();
  const staph = new StaphAureusExample();

  console.log('=== Gram Stain: The First Type Discriminant ===\n');

  for (const bug of [ecoli, staph]) {
    console.log(`--- ${bug.name} ---`);
    console.log('Gram:', bug.gram);
    console.log('Stain result:', bug.stainResult());
    console.log('Wall:', describeWall(bug.wall));
    console.log('Beta-lactam access:', bug.betaLactamAccess());
    if (bug instanceof GramNegativeBacterium) {
      console.log('Endotoxin risk:', bug.endotoxinRisk());
    }
    console.log();
  }

  console.log('--- Gram stain steps (the algorithm) ---');
  const steps = [
    '1. Crystal violet (primary stain) — all cells turn purple',
    '2. Iodine (mordant) — forms crystal violet-iodine complex inside wall',
    '3. Decolorizer (acetone/ethanol) — thin walls lose the complex; thick walls keep it',
    '4. Safranin (counterstain) — unstained (gram-negative) cells turn pink',
  ];
  steps.forEach(s => console.log(s));
}

main();
