// SPIKE.ts — SARS-CoV-2; mediates ACE2 binding and membrane fusion.

import { Protein } from '../protein';

export class SpikeProtein extends Protein {
  readonly name = 'Spike Glycoprotein (S protein)';
  readonly producedBy = 'SARS-CoV-2 (encoded by S gene; ~1/3 of genome)';
  readonly structure = 'membrane-anchored' as const;
  readonly aminoAcidCount = 1273;
  readonly isInhibitedBy = [
    'Neutralizing antibodies (mRNA vaccines target S) — RBD-directed',
    'Sotrovimab, bebtelovimab (monoclonal antibodies)',
    'Nirmatrelvir (Paxlovid): targets Mpro, not spike directly',
  ];

  function(): void {
    console.log('\n[Spike Protein: two-step fusion machine]');
    this.structuralDomains();
    this.ace2Binding();
    this.priming();
    this.fusion();
    this.vaccineBasis();
  }

  private structuralDomains(): void {
    console.log('  [1] S1 subunit: N-terminal domain (NTD) + Receptor Binding Domain (RBD)');
    console.log('      S2 subunit: fusion peptide + heptad repeats HR1/HR2 + TM domain + cytoplasmic tail');
    console.log('      Trimer of S1-S2 heterodimers on virion surface');
  }

  private ace2Binding(): void {
    console.log('  [2] RBD binds ACE2 (angiotensin-converting enzyme 2) on host cell surface');
    console.log('      → ACE2 expressed on: type II pneumocytes, enterocytes, cardiomyocytes, endothelium');
    console.log('      → RBD-ACE2 contact: 17 residues on RBD ↔ 20 residues on ACE2 (buried surface ~1700 Å²)');
  }

  private priming(): void {
    console.log('  [3] Priming: S must be cleaved at two sites to activate:');
    console.log('      S1/S2 cleavage (furin site — PRRAR↓S): occurs in producer cell (Golgi)');
    console.log('      S2\' cleavage: by TMPRSS2 (cell-surface serine protease) after ACE2 binding');
    console.log('      → TMPRSS2 route: fast, direct membrane fusion');
    console.log('      → Without TMPRSS2: cathepsin L route (endosomal) — slower');
  }

  private fusion(): void {
    console.log('  [4] After S2\' cleavage: fusion peptide inserts into host membrane');
    console.log('      HR1 and HR2 fold together (6-helix bundle) → bring viral and host membranes together');
    console.log('      → Membranes merge → viral RNA delivered to cytoplasm');
  }

  private vaccineBasis(): void {
    console.log('  [5] mRNA vaccines (BNT162b2, mRNA-1273): encode prefusion-stabilized S (2 Pro substitutions)');
    console.log('      → Antibodies against RBD block ACE2 binding → sterilizing immunity');
    console.log('      → Omicron: 32 spike mutations → immune evasion; XBB/JN.1 variants further evade');
  }
}

function main() {
  const s = new SpikeProtein();
  console.log('=== SARS-CoV-2 Spike Protein ===');
  console.log(s.describe());
  s.function();
}

main();
