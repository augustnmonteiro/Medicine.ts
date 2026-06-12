// core.ts — The shared vocabulary every bacterium inherits from.
//
// Bacterium extends Prokaryote (→ Cell → BiologicalEntity).
// The three Cell abstract methods (replicate, synthesizeProtein, respondToStress)
// are already implemented in Prokaryote — bacteria inherit them without re-implementing.

import { Prokaryote } from './prokaryote';

export type GramStain = 'positive' | 'negative' | 'indeterminate';

// Morphology is the shape field on the Bacterium object
export type Morphology = 'cocci' | 'bacillus' | 'coccobacillus' | 'spirochete' | 'vibrio';

// How cells arrange themselves after dividing — directly observable under the microscope
export type Arrangement = 'single' | 'diplo' | 'chain' | 'cluster' | 'tetrad';

// Oxygen is a config flag: some organisms crash without it, others crash with it
export type OxygenRequirement =
  | 'obligate-aerobe'
  | 'obligate-anaerobe'
  | 'facultative'
  | 'microaerophilic';

export type Hemolysis = 'alpha' | 'beta' | 'none';

export interface EnzymeTest {
  isCatalase: boolean;
  isCoagulase?: boolean;
  isOxidase?: boolean;
}

export interface ClinicalProfile {
  diseases: string[];
  transmission: string[];
  virulenceFactors: string[];
  treatmentNotes: string;
}

// -------------------------------------------------------------------
// The root of the microbiology class tree.
// Every concrete organism must implement all abstract members.
// -------------------------------------------------------------------
export abstract class Bacterium extends Prokaryote {
  // BiologicalEntity required fields
  readonly domain = 'Bacteria' as const;

  // Cell required fields — defaults so existing subclasses compile without change
  readonly hasCellWall = true;
  readonly diameter = '0.5–5 μm';

  // Prokaryote required fields — defaults; override where clinically meaningful
  readonly hasPlasmids = false;
  readonly canFormSpores = false;

  // Bacterium-specific (still abstract — each organism sets these)
  abstract readonly gram: GramStain;
  abstract readonly morphology: Morphology;
  abstract readonly arrangement: Arrangement;
  abstract readonly oxygenRequirement: OxygenRequirement;
  abstract readonly enzymeTests: EnzymeTest;
  abstract readonly clinicalProfile: ClinicalProfile;

  // BiologicalEntity contract
  causeDiseases(): string[] {
    return this.clinicalProfile.diseases;
  }

  treatWith(): string {
    return this.clinicalProfile.treatmentNotes;
  }

  // Backward-compat alias — existing main() blocks call this
  causedDiseases(): string[] {
    return this.causeDiseases();
  }

  // Returns a one-liner a lab would write on a slide label
  classify(): string {
    return `Gram-${this.gram} ${this.arrangement} ${this.morphology}`;
  }

  // Structured dump — useful as a debug breakpoint target
  identify(): Record<string, unknown> {
    return {
      name: this.name,
      gram: this.gram,
      morphology: this.morphology,
      arrangement: this.arrangement,
      oxygenRequirement: this.oxygenRequirement,
      enzymeTests: this.enzymeTests,
    };
  }
}

// -------------------------------------------------------------------
// Demo — run this file directly to see the base class contract
// -------------------------------------------------------------------
class ExampleBacterium extends Bacterium {
  name = 'Example organism';
  gram = 'positive' as const;
  morphology = 'cocci' as const;
  arrangement = 'single' as const;
  oxygenRequirement = 'facultative' as const;
  enzymeTests = { isCatalase: true };
  clinicalProfile = {
    diseases: ['none — this is a demo'],
    transmission: ['n/a'],
    virulenceFactors: [],
    treatmentNotes: 'No treatment needed',
  };
}

function main() {
  const demo = new ExampleBacterium();
  console.log('Bacterium extends Prokaryote → Cell → BiologicalEntity');
  console.log('cellType()       →', demo.cellType());
  console.log('classify()       →', demo.classify());
  console.log('identify()       →', JSON.stringify(demo.identify(), null, 2));
  console.log('causeDiseases()  →', demo.causeDiseases());
  console.log('treatWith()      →', demo.treatWith());
}

main();
