// CATALASE.ts — Neutralizes the neutrophil's primary weapon.
// 2 H2O2 → 2 H2O + O2 (the bubble test in the microbiology lab)
// Catalase-positive: Staphylococcus (all species)
// Catalase-negative: Streptococcus — this single test splits the genera

import { Enzyme } from '../enzyme';

export class Catalase extends Enzyme {
  readonly name = 'Catalase';
  readonly producedBy = 'Staphylococcus spp. (and most gram-negative bacteria)';
  readonly structure = 'globular' as const;
  readonly aminoAcidCount = 506;
  readonly isInhibitedBy = ['aminotriazole (experimental, not clinical)'];

  readonly substrate = 'Hydrogen peroxide (H2O2)';
  readonly product = 'Water (H2O) + Oxygen (O2)';
  readonly kineticType = 'Michaelis-Menten' as const;

  catalyze(): void {
    console.log('\n[Catalase: neutralizing the neutrophil\'s oxidative burst]');
    this.captureHydrogenPeroxide();
    this.oxidizeHemeIron();
    this.releaseOxygen();
    this.clinicalConsequence();
  }

  private captureHydrogenPeroxide(): void {
    console.log('  [1] H2O2 enters catalase active site → binds heme Fe³⁺ (iron in +3 state)');
    console.log('      → H2O2 is the neutrophil\'s chemical weapon — produced by NADPH oxidase (respiratory burst)');
  }

  private oxidizeHemeIron(): void {
    console.log('  [2] First H2O2: Fe³⁺ → Compound I (Fe⁴⁺=O) + H2O');
    console.log('      → Second H2O2: Compound I is reduced back to Fe³⁺ + H2O + O2');
  }

  private releaseOxygen(): void {
    console.log('  [3] Products: 2 H2O + O2 (harmless) — enzyme regenerated, can repeat');
    console.log('      → Lab test: drop H2O2 on colony → bubbles (O2) = catalase-positive');
  }

  private clinicalConsequence(): void {
    console.log('  [4] Bacteria survive inside neutrophil phagosome → cause persistent infection');
    console.log('      → Chronic Granulomatous Disease (CGD): NADPH oxidase absent → catalase+ bugs lethal');
    console.log('      → In CGD: S. aureus, Aspergillus, Nocardia — all catalase-positive — cause life-threatening disease');
  }
}

function main() {
  const catalase = new Catalase();
  console.log('=== Catalase ===');
  console.log(catalase.describe());
  catalase.catalyze();
  console.log('\nLab mnemonic: "CATS" = Catalase-positive organisms Affect Those with CGD (and are Staphylococci)');
}

main();
