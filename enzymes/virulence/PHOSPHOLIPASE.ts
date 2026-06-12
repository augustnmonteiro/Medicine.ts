// PHOSPHOLIPASE.ts — Degrades cell membrane phospholipids; used by S. aureus (alpha-toxin overlaps),
// Bacillus anthracis, Listeria monocytogenes, and Clostridium perfringens.

import { Enzyme } from '../enzyme';

export class Phospholipase extends Enzyme {
  readonly name = 'Phospholipase C';
  readonly producedBy = 'Clostridium perfringens (alpha-toxin); Listeria monocytogenes; Bacillus anthracis';
  readonly structure = 'secreted' as const;
  readonly aminoAcidCount = 370;
  readonly isInhibitedBy: string[] = [];

  readonly substrate = 'Phosphatidylcholine (major phospholipid in eukaryotic membranes)';
  readonly product = 'Diacylglycerol (DAG) + Phosphocholine';
  readonly kineticType = 'Michaelis-Menten' as const;

  catalyze(): void {
    console.log('\n[Phospholipase C: membrane lysis and phagosome escape]');
    this.bindMembrane();
    this.cleavePolarHead();
    this.releaseDAG();
    this.clinicalConsequence();
  }

  private bindMembrane(): void {
    console.log('  [1] Phospholipase C secreted → binds phosphatidylcholine at the membrane surface');
    console.log('      → Zn²⁺ in active site coordinates the phospholipid head group');
  }

  private cleavePolarHead(): void {
    console.log('  [2] Cleaves phosphodiester bond between glycerol and phosphocholine head group');
    console.log('      → Hydrolyzes the phospholipid into DAG (membrane-retained) + phosphocholine (released)');
  }

  private releaseDAG(): void {
    console.log('  [3] DAG accumulates in membrane → disrupts lipid bilayer integrity');
    console.log('      → Listeria: phospholipase cleaves phagosomal membrane → Listeria escapes into cytoplasm');
    console.log('      → Cytoplasmic DAG also activates protein kinase C → inflammatory signaling');
  }

  private clinicalConsequence(): void {
    console.log('  [4] C. perfringens alpha-toxin (a phospholipase C): massive RBC and muscle cell lysis');
    console.log('      → Gas gangrene (clostridial myonecrosis): tissue destruction, crepitus, rapidly fatal');
    console.log('      → Also lyses platelets, WBCs, endothelium → shock');
    console.log('  Listeria consequence: cytosolic escape → intercellular spread via actin tails (ActA)');
  }
}

function main() {
  const plc = new Phospholipase();
  console.log('=== Phospholipase C ===');
  console.log(plc.describe());
  plc.catalyze();
}

main();
