// DNA_GYRASE.ts — Bacterial topoisomerase II; target of fluoroquinolones.

import { Enzyme } from '../enzyme';

export class DnaGyrase extends Enzyme {
  readonly name = 'DNA Gyrase (Topoisomerase II)';
  readonly producedBy = 'All bacteria (essential; encoded by gyrA + gyrB genes)';
  readonly structure = 'globular' as const;
  readonly aminoAcidCount = 1354;
  readonly isInhibitedBy = [
    'Fluoroquinolones: ciprofloxacin, levofloxacin, moxifloxacin (intercalate into gyrase-DNA cleavage complex)',
    'Novobiocin (aminocoumarin — targets GyrB ATPase; not commonly used clinically)',
  ];

  readonly substrate = 'Supercoiled bacterial chromosomal DNA (positive supercoils ahead of replication fork)';
  readonly product = 'Relaxed DNA (negative supercoiling introduced to allow strand separation)';
  readonly kineticType = 'irreversible' as const;

  catalyze(): void {
    console.log('\n[DNA Gyrase: managing topological stress during bacterial DNA replication]');
    this.recognizeSupercoil();
    this.doubleStrandBreak();
    this.strandPassage();
    this.religation();
    this.fluoroquinoloneMechanism();
  }

  private recognizeSupercoil(): void {
    console.log('  [1] As replication fork advances, positive supercoils accumulate ahead');
    console.log('      → DNA becomes overwound → strand separation impossible → replication stalls');
    console.log('      → Gyrase (A2B2 tetramer) binds positive supercoil region');
  }

  private doubleStrandBreak(): void {
    console.log('  [2] GyrA subunits each cleave one strand → 4-nt staggered DSB');
    console.log('      → Tyrosine residue (Tyr122) forms covalent 5\'-phosphotyrosyl bond → "cleavage complex"');
    console.log('      → Gates open in GyrA → DNA ends stabilized covalently');
  }

  private strandPassage(): void {
    console.log('  [3] GyrB ATPase binds 2 ATP → conformational change → second DNA segment passed through gate');
    console.log('      → Net result: one negative supercoil introduced per ATPase cycle');
  }

  private religation(): void {
    console.log('  [4] Gate closes → broken ends religated → enzyme released');
    console.log('      → Superhelical tension relieved ahead of fork → replication continues');
    console.log('      → Gyrase also decatenates intertwined daughter chromosomes after replication');
  }

  private fluoroquinoloneMechanism(): void {
    console.log('  [5] Fluoroquinolones intercalate into gyrase-DNA cleavage complex (step 2 above)');
    console.log('      → Stabilize broken DNA ends → prevent religation → DSBs persist');
    console.log('      → SOS response triggered → DNA damage → bacterial cell death');
    console.log('      Resistance: gyrA mutation (Ser83Leu/Asp87Asn) → reduced drug binding');
    console.log('      Also targets Topoisomerase IV (parC): needed for chromosome segregation');
  }
}

function main() {
  const gyrase = new DnaGyrase();
  console.log('=== DNA Gyrase ===');
  console.log(gyrase.describe());
  gyrase.catalyze();
  console.log('\nMnemonic: Gyrase = Gram-negative primary target; Topo IV = Gram-positive primary target');
  console.log('Fluoroquinolone spectrum: gram-neg (cipro) < respiratory (levo) < anaerobes (moxi)');
}

main();
