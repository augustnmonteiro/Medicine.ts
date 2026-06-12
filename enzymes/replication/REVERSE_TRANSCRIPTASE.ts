// REVERSE_TRANSCRIPTASE.ts — HIV; converts ssRNA genome to dsDNA for chromosomal integration.

import { Enzyme } from '../enzyme';

export class ReverseTranscriptase extends Enzyme {
  readonly name = 'HIV-1 Reverse Transcriptase';
  readonly producedBy = 'HIV-1 (encoded by pol gene; processed from Gag-Pol polyprotein by HIV Protease)';
  readonly structure = 'globular' as const;
  readonly aminoAcidCount = 560;
  readonly isInhibitedBy = [
    'NRTIs (Nucleoside RT Inhibitors): tenofovir, emtricitabine, abacavir — chain terminators',
    'NNRTIs (Non-Nucleoside RT Inhibitors): efavirenz, rilpivirine — allosteric pocket binders',
  ];

  readonly substrate = 'HIV ssRNA (+) genome + tRNA primer (Lys3)';
  readonly product = 'Linear dsDNA (ready for integrase)';
  readonly kineticType = 'Michaelis-Menten' as const;

  catalyze(): void {
    console.log('\n[Reverse Transcriptase: RNA → DNA (central dogma reversed)]');
    this.primingByTRNA();
    this.rnaTemplateSynthesis();
    this.rnaDegradation();
    this.secondStrandSynthesis();
    this.inhibitionMechanism();
  }

  private primingByTRNA(): void {
    console.log('  [1] tRNA-Lys3 hybridizes to PBS (primer binding site) near 5\' end of viral RNA');
    console.log('      → RT has dual activity: RNA-dependent DNA polymerase + RNase H');
  }

  private rnaTemplateSynthesis(): void {
    console.log('  [2] RT synthesizes (-)DNA strand using RNA genome as template (5\'→3\' on DNA strand)');
    console.log('      → Reaches 5\' end of RNA → strand transfer using U3-R-U5 repeats (LTR)');
    console.log('      → (-)DNA transferred to 3\' end of RNA → continues synthesis');
  }

  private rnaDegradation(): void {
    console.log('  [3] RNase H domain degrades RNA in RNA:DNA hybrid → leaves PPT (polypurine tract) intact');
    console.log('      → PPT serves as primer for (+) DNA strand synthesis');
  }

  private secondStrandSynthesis(): void {
    console.log('  [4] (+) DNA strand synthesized → tRNA and PPT primers removed → dsDNA formed');
    console.log('      → Complete LTRs (U3-R-U5) at both ends → blunt-ended dsDNA');
    console.log('      → Product: linear dsDNA ~9.7 kb ready for nuclear import and integration');
  }

  private inhibitionMechanism(): void {
    console.log('  [5] NRTI (e.g., tenofovir-DP): competes with dATP → incorporated → lacks 3\'-OH → chain terminates');
    console.log('      NNRTI (e.g., efavirenz): binds hydrophobic pocket ~10 Å from active site → conformational shift → catalysis impaired');
    console.log('      High mutation rate (~1 error/3,300 bp) → rapid resistance selection → needs combination ART (3 drugs)');
  }
}

function main() {
  const rt = new ReverseTranscriptase();
  console.log('=== HIV-1 Reverse Transcriptase ===');
  console.log(rt.describe());
  rt.catalyze();
}

main();
