// BETA_LACTAMASE.ts — Hydrolyzes the beta-lactam ring; primary mechanism of penicillin resistance.

import { Enzyme } from '../enzyme';

export class BetaLactamase extends Enzyme {
  readonly name = 'Beta-Lactamase';
  readonly producedBy = 'S. aureus (MSSA); E. coli; Klebsiella (ESBL); Bacteroides; H. influenzae';
  readonly structure = 'secreted' as const;
  readonly aminoAcidCount = 286;
  readonly isInhibitedBy = [
    'Clavulanic acid (irreversible inhibitor — suicide substrate)',
    'Sulbactam',
    'Tazobactam',
    'Avibactam (inhibits class A + C + some D, not class B metallolactamases)',
  ];

  readonly substrate = 'Beta-lactam ring (amide bond in the 4-membered ring)';
  readonly product = 'Penicilloic acid (linear, inactive)';
  readonly kineticType = 'irreversible' as const;

  catalyze(): void {
    console.log('\n[Beta-Lactamase: destroying the beta-lactam ring before it reaches PBP]');
    this.recognizeBetaLactam();
    this.formAcylEnzyme();
    this.hydrolyzeRing();
    this.resistanceMechanisms();
  }

  private recognizeBetaLactam(): void {
    console.log('  [1] Beta-lactam antibiotic enters periplasm → encounters beta-lactamase');
    console.log('      → Serine in active site (Ambler class A/C/D) OR Zn²⁺ (class B metallo-beta-lactamase)');
    console.log('      → Drug mimics D-Ala-D-Ala transpeptidase substrate → enzyme binds it tightly');
  }

  private formAcylEnzyme(): void {
    console.log('  [2] Serine-OH attacks the beta-lactam carbonyl → acyl-enzyme intermediate');
    console.log('      → Same step occurs with PBP (transpeptidase) — but beta-lactamase goes further');
  }

  private hydrolyzeRing(): void {
    console.log('  [3] Water molecule enters → deacylates the intermediate → ring opens irreversibly');
    console.log('      → Penicilloic acid released (inactive, cannot bind PBP)');
    console.log('      → Enzyme is free and recycled → can destroy thousands of drug molecules');
  }

  private resistanceMechanisms(): void {
    console.log('  [4] Clinically important variants:');
    console.log('      • MSSA: penicillinase (narrow-spectrum, inducible)');
    console.log('      • ESBL (Extended-Spectrum Beta-Lactamase): Klebsiella/E. coli; destroys all cephalosporins');
    console.log('      • MRSA: mecA gene → altered PBP2a, low affinity for ALL beta-lactams → not a beta-lactamase');
    console.log('      • Carbapenemases (KPC, NDM, OXA-48): destroy carbapenems → last-resort agents useless');
    console.log('  Beta-lactam + inhibitor combos: amoxicillin-clavulanate; piperacillin-tazobactam');
  }
}

function main() {
  const bla = new BetaLactamase();
  console.log('=== Beta-Lactamase ===');
  console.log(bla.describe());
  bla.catalyze();
  console.log('\nAmbler classification: A (serine, broad) | B (metallo, carbapenem) | C (AmpC) | D (OXA)');
}

main();
