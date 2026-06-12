// IGA_PROTEASE.ts — S. pneumoniae; cleaves secretory IgA at mucosal surfaces.

import { Enzyme } from '../enzyme';

export class IgAProtease extends Enzyme {
  readonly name = 'IgA1 Protease';
  readonly producedBy = 'Streptococcus pneumoniae; Haemophilus influenzae; Neisseria meningitidis';
  readonly structure = 'secreted' as const;
  readonly aminoAcidCount = 1963;
  readonly isInhibitedBy: string[] = [];

  readonly substrate = 'Secretory IgA1 (hinge region)';
  readonly product = 'Fab fragment + Fc fragment (both non-functional as antibody)';
  readonly kineticType = 'irreversible' as const;

  catalyze(): void {
    console.log('\n[IgA Protease: disarming the mucosal immune barrier]');
    console.log('  [1] S. pneumoniae secretes IgA1 protease into the mucosal environment');
    console.log('  [2] Protease cleaves IgA1 at the hinge region (Pro-Ser or Pro-Thr bonds)');
    console.log('  [3] Fab fragments remain bound to antigen but lose Fc-mediated effector functions');
    console.log('      → No complement activation, no FcαRI signaling, no neutrophil recruitment');
    console.log('  [4] Mucosal surface now undefended → S. pneumoniae adheres to epithelium');
    console.log('  [5] Colonization established → invasion → pneumonia, meningitis, bacteremia');
    console.log('  Why IgA1 specifically: IgA2 lacks the hinge region → not cleaved → mucosal defense partially preserved');
  }
}

function main() {
  const prot = new IgAProtease();
  console.log('=== IgA1 Protease ===');
  console.log(prot.describe());
  prot.catalyze();
}

main();
