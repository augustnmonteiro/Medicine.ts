// protein.ts — Abstract base for all proteins in this codebase.
//
// Virulence proteins (TSST-1, M protein, Spike), structural proteins (flagellin),
// and transport proteins (porins, efflux pumps) all extend this.
//
// The function() method is modeled as a call chain — each private method logs one step.

export type ProteinStructure = 'globular' | 'fibrous' | 'membrane-anchored' | 'secreted';

export abstract class Protein {
  abstract readonly name: string;
  abstract readonly producedBy: string;
  abstract readonly structure: ProteinStructure;
  abstract readonly aminoAcidCount: number;
  abstract readonly isInhibitedBy: string[];

  // What this protein does — implemented as a private-method call chain
  abstract function(): void;

  describe(): string {
    return `${this.name} (produced by ${this.producedBy}) — ${this.structure}`;
  }
}
