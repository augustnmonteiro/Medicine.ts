// enzyme.ts — Abstract base for all enzymes.
//
// Enzymes extend Protein (an enzyme IS a protein).
// The catalyze() method is the call chain — function() delegates to catalyze().

import { Protein, ProteinStructure } from '../proteins/protein';

export type KineticType = 'Michaelis-Menten' | 'allosteric' | 'irreversible';

export abstract class Enzyme extends Protein {
  abstract readonly substrate: string;
  abstract readonly product: string;
  abstract readonly kineticType: KineticType;

  abstract catalyze(): void;

  function(): void {
    this.catalyze();
  }
}
