// cell.ts — All cellular life (prokaryotes and eukaryotes) extends this.
//
// The three abstract methods model biology as a call stack:
//   replicate()         — replication strategy (binary fission vs. mitosis)
//   synthesizeProtein() — transcription → translation (shows antibiotic targets at each step)
//   respondToStress()   — what the cell does under antibiotic or immune attack
//
// Running any subclass and calling these methods prints the full cascade.

import { BiologicalEntity } from './biological-entity';

export abstract class Cell extends BiologicalEntity {
  abstract readonly hasNucleus: boolean;
  abstract readonly hasMitochondria: boolean;
  abstract readonly hasCellWall: boolean;
  abstract readonly membraneComposition: string;
  abstract readonly ribosomeSize: '70S' | '80S';
  abstract readonly diameter: string; // e.g. "0.5–5 μm"

  // Derived — no abstract needed
  cellType(): 'prokaryote' | 'eukaryote' {
    return this.hasNucleus ? 'eukaryote' : 'prokaryote';
  }

  // Each subclass implements these as a private-method call chain.
  // Every private method console.logs one step of the biology.
  abstract replicate(): void;
  abstract synthesizeProtein(): void;
  abstract respondToStress(): void;

  cellSummary(): Record<string, unknown> {
    return {
      name: this.name,
      domain: this.domain,
      type: this.cellType(),
      hasNucleus: this.hasNucleus,
      hasMitochondria: this.hasMitochondria,
      ribosomeSize: this.ribosomeSize,
      diameter: this.diameter,
    };
  }
}
