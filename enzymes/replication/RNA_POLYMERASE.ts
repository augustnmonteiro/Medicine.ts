// RNA_POLYMERASE.ts — Influenza; transcribes and replicates the segmented RNA genome.

import { Enzyme } from '../enzyme';

export class RnaPolymerase extends Enzyme {
  readonly name = 'Influenza RNA-Dependent RNA Polymerase (RdRp / PB1-PB2-PA complex)';
  readonly producedBy = 'Influenza A/B virus';
  readonly structure = 'globular' as const;
  readonly aminoAcidCount = 2233;
  readonly isInhibitedBy = [
    'Baloxavir marboxil (cap-snatching inhibitor — targets PA endonuclease subunit)',
    'Favipiravir (nucleoside analogue — purine analogue, broadly active against RNA viruses)',
  ];

  readonly substrate = 'Viral (-)RNA genome (8 segments) + host mRNA caps';
  readonly product = 'Viral mRNAs (for translation) and (+)cRNA (for genome replication)';
  readonly kineticType = 'Michaelis-Menten' as const;

  catalyze(): void {
    console.log('\n[Influenza RdRp: cap-snatching and genome replication]');
    this.capSnatching();
    this.transcription();
    this.replication();
    this.reassortment();
    this.inhibition();
  }

  private capSnatching(): void {
    console.log('  [1] Cap-Snatching (unique to influenza):');
    console.log('      PB2 subunit binds 5\' m7G cap of host pre-mRNA in nucleus');
    console.log('      PA subunit (endonuclease) cleaves host mRNA 10-13 nt downstream of cap');
    console.log('      → Stolen cap+fragment used to prime viral mRNA synthesis');
    console.log('      → Host mRNAs truncated → host protein synthesis suppressed');
  }

  private transcription(): void {
    console.log('  [2] Primary Transcription: (-)RNA → (+)mRNA');
    console.log('      PB1 (polymerase) reads (-)RNA 3\'→5\' → synthesizes (+)mRNA 5\'→3\'');
    console.log('      Stutters at poly-U sequence → polyadenylates mRNA → stable mRNA exported for translation');
    console.log('      Products: HA, NA, M1, M2, NS1, NEP, NP, PB1, PB2, PA, PA-X');
  }

  private replication(): void {
    console.log('  [3] Genome Replication: (-)RNA → (+)cRNA → (-)RNA');
    console.log('      NP coats (+)cRNA → no polyadenylation → used as template for new (-)RNA genomes');
    console.log('      8 genome segments packaged individually (selective packaging via segment-specific signals)');
  }

  private reassortment(): void {
    console.log('  [4] Reassortment = the source of pandemic influenza:');
    console.log('      Two strains co-infect one cell → segments mix randomly → new subtype combinations');
    console.log('      1918: H1N1 (avian + human reassortant) → 50 million deaths');
    console.log('      2009: H1N1 (swine + human + avian triple reassortant) → pandemic');
  }

  private inhibition(): void {
    console.log('  [5] Baloxavir: inhibits PA endonuclease → no cap-snatching → no viral mRNA');
    console.log('      Single dose oral; active against influenza A + B; oseltamivir-resistant strains susceptible');
  }
}

function main() {
  const rdp = new RnaPolymerase();
  console.log('=== Influenza RdRp ===');
  console.log(rdp.describe());
  rdp.catalyze();
}

main();
