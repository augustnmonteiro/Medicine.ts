// COAGULASE.ts — S. aureus virulence enzyme.
// Converts fibrinogen → fibrin clot that surrounds the bacterium.
// This is the single test that identifies S. aureus in the genus Staphylococcus.

import { Enzyme } from '../enzyme';

export class Coagulase extends Enzyme {
  readonly name = 'Coagulase';
  readonly producedBy = 'Staphylococcus aureus';
  readonly structure = 'secreted' as const;
  readonly aminoAcidCount = 643;
  readonly isInhibitedBy: string[] = [];

  readonly substrate = 'Fibrinogen (plasma protein)';
  readonly product = 'Fibrin clot';
  readonly kineticType = 'Michaelis-Menten' as const;

  catalyze(): void {
    console.log('\n[Coagulase: fibrin cloak formation]');
    this.bindProthrombin();
    this.convertFibrinogen();
    this.formProtectiveFibrinClot();
    this.evadePhagocytosis();
  }

  private bindProthrombin(): void {
    console.log('  [1] Coagulase (ClfA) binds and activates prothrombin → staphylothrombin complex');
    console.log('      → Bypasses normal coagulation cascade — no factor Xa needed');
  }

  private convertFibrinogen(): void {
    console.log('  [2] Staphylothrombin cleaves fibrinogen at Arg-Gly bonds → fibrin monomers');
    console.log('      → Fibrin monomers polymerize spontaneously → fibrin mesh');
  }

  private formProtectiveFibrinClot(): void {
    console.log('  [3] Fibrin clot deposits on bacterial surface → bacteria encased in fibrin "armor"');
    console.log('      → Visible in blood cultures: bacterial aggregates in fibrin matrix');
  }

  private evadePhagocytosis(): void {
    console.log('  [4] Fibrin coat masks surface antigens (PRRs can\'t bind pattern molecules)');
    console.log('      → Complement deposition reduced → opsonization blocked');
    console.log('      → Macrophage and neutrophil phagocytosis significantly impaired');
    console.log('      → Clinical consequence: S. aureus bacteremia persists → endocarditis, metastatic foci');
  }
}

function main() {
  const coagulase = new Coagulase();
  console.log('=== Coagulase ===');
  console.log(coagulase.describe());
  console.log('Substrate:', coagulase.substrate, '→', coagulase.product);
  coagulase.catalyze();
}

main();
