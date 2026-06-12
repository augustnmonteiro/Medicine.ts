// INTEGRASE.ts — HIV; inserts dsDNA provirus into host chromosome.

import { Enzyme } from '../enzyme';

export class Integrase extends Enzyme {
  readonly name = 'HIV-1 Integrase';
  readonly producedBy = 'HIV-1 (encoded by pol gene; same Gag-Pol polyprotein as RT and Protease)';
  readonly structure = 'globular' as const;
  readonly aminoAcidCount = 288;
  readonly isInhibitedBy = [
    'INSTIs (Integrase Strand Transfer Inhibitors): raltegravir, elvitegravir, dolutegravir, bictegravir',
  ];

  readonly substrate = 'Linear viral dsDNA (3\' ends) + host chromosomal DNA';
  readonly product = 'Integrated proviral DNA (permanent part of host genome)';
  readonly kineticType = 'irreversible' as const;

  catalyze(): void {
    console.log('\n[HIV Integrase: permanently splicing the viral genome into host DNA]');
    this.threeProcessing();
    this.nuclearImport();
    this.strandTransfer();
    this.repairAndConsequence();
  }

  private threeProcessing(): void {
    console.log('  [1] 3\' Processing (cytoplasm): Integrase removes 2 nt from each 3\' end of viral dsDNA');
    console.log('      → Exposes reactive 3\'-OH groups (recessed 3\' end: 5\'...CA-OH-3\')');
    console.log('      → DDE catalytic triad (Asp64, Asp116, Glu152) coordinates Mg²⁺ ion');
  }

  private nuclearImport(): void {
    console.log('  [2] Preintegration complex (PIC) = viral dsDNA + integrase + LEDGF/p75 + other factors');
    console.log('      → LEDGF/p75 tethers PIC to host chromatin → targets actively transcribed genes');
    console.log('      → HIV can infect non-dividing cells (unlike retroviruses that need mitosis) because of nuclear pores');
  }

  private strandTransfer(): void {
    console.log('  [3] Strand Transfer: 3\'-OH of viral DNA attacks host dsDNA (staggered cut, 5 bp apart)');
    console.log('      → Concerted strand transfer — both ends inserted simultaneously');
    console.log('      → Forms gapped intermediate: viral blunt ends covalently joined to host, but 5\' viral ends are flaps');
  }

  private repairAndConsequence(): void {
    console.log('  [4] Host DNA repair machinery (PCNA, DNA ligase) fills gaps and removes 5\' viral flaps');
    console.log('      → 5 bp target site duplication flanks provirus in host chromosome');
    console.log('      → Provirus is permanent — no cure possible with existing antivirals');
    console.log('      → LTR promoters drive viral gene expression when host cell activates');
    console.log('  INSTI mechanism: dolutegravir/bictegravir chelate Mg²⁺ → displace viral DNA 3\' end from active site');
    console.log('  High barrier to resistance: dolutegravir requires 2+ mutations for resistance');
  }
}

function main() {
  const integrase = new Integrase();
  console.log('=== HIV-1 Integrase ===');
  console.log(integrase.describe());
  integrase.catalyze();
}

main();
