// AMOXICILLIN.ts — Broadened-spectrum oral penicillin; H. pylori, otitis, dental prophylaxis.

import { Medication, Patient, DoseResult, Posology } from '../../medication';

export class Amoxicillin extends Medication {
  readonly name = 'Amoxicillin';
  readonly drugClass = 'Beta-lactam (aminopenicillin)';
  readonly mechanismOfAction = 'Same PBP binding as penicillin G; amino group extends spectrum to gram-negatives by improving outer membrane penetration; bactericidal, time-dependent';
  readonly spectrum = [
    'Streptococcus (GAS, S. pneumoniae if susceptible)',
    'Enterococcus (UTI)',
    'H. influenzae (non-beta-lactamase producing)',
    'E. coli (non-ESBL)',
    'Listeria monocytogenes',
    'H. pylori (part of triple/quadruple therapy)',
    'NOT: MRSA, beta-lactamase+ organisms',
  ];
  readonly sideEffects = [
    'Diarrhea (most common — disrupts gut flora)',
    'Maculopapular rash (especially in EBV mononucleosis — ampicillin rash, not penicillin allergy)',
    'Hypersensitivity (urticaria, anaphylaxis)',
    'C. difficile colitis',
  ];
  readonly posology: Posology = {
    standardDose: '500 mg PO q8h or 875 mg PO q12h',
    renalAdjustment: {
      moderate: '500 mg PO q12h',
      severe: '500 mg PO q24h',
      esrd: '250–500 mg PO q24h (dose after HD)',
    },
    route: 'PO (acid-stable, good oral bioavailability ~90%) or IV',
    halfLifeHours: 1.5,
  };

  calculate(patient: Patient): DoseResult {
    const result = super.calculate(patient);
    result.notes.push('Amoxicillin rash in mono: 80% of EBV patients given ampicillin/amoxicillin get rash — not true PCN allergy');
    result.notes.push('+ Clavulanate (Augmentin): extends to beta-lactamase producers (H. influenzae, S. aureus MSSA, anaerobes)');
    return result;
  }
}

function main() {
  const amox = new Amoxicillin();
  amox.printProfile();

  const patient: Patient = { weightKg: 65, renalFunction: 'normal' };
  const dose = amox.calculate(patient);
  console.log('\nDosing for 65 kg, normal renal function:');
  console.log(`  Dose: ${dose.dose}`);
  dose.notes.forEach(n => console.log(`  Note: ${n}`));
}

main();
