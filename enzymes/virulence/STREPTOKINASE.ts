// STREPTOKINASE.ts — S. pyogenes; dissolves fibrin clots to enable tissue spread.
// Opposite of coagulase: S. aureus forms clots (hides); S. pyogenes dissolves them (spreads).

import { Enzyme } from '../enzyme';

export class Streptokinase extends Enzyme {
  readonly name = 'Streptokinase';
  readonly producedBy = 'Streptococcus pyogenes (Group A Streptococcus)';
  readonly structure = 'secreted' as const;
  readonly aminoAcidCount = 414;
  readonly isInhibitedBy: string[] = [];

  readonly substrate = 'Plasminogen';
  readonly product = 'Plasmin (active fibrinolytic enzyme)';
  readonly kineticType = 'irreversible' as const;

  catalyze(): void {
    console.log('\n[Streptokinase: dissolving fibrin to spread through tissue]');
    console.log('  [1] Streptokinase binds plasminogen → conformational change activates it → plasmin');
    console.log('  [2] Plasmin degrades fibrin clots and fibronectin in extracellular matrix');
    console.log('  [3] Tissue barriers dissolve → S. pyogenes spreads through fascial planes');
    console.log('  [4] Enables: necrotizing fasciitis ("flesh-eating bacteria"), cellulitis spread, bacteremia');
    console.log('  Clinical use: recombinant streptokinase used as thrombolytic (STEMI, PE) — same mechanism');
    console.log('  Anti-streptokinase antibodies develop after GAS infection → may reduce effectiveness as drug');
  }
}

function main() {
  const sk = new Streptokinase();
  console.log('=== Streptokinase ===');
  console.log(sk.describe());
  sk.catalyze();
}

main();
