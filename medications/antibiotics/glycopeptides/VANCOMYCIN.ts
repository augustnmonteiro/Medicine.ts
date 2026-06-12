// VANCOMYCIN.ts — Gold standard for MRSA; requires TDM (AUC/MIC-guided dosing).

import { Medication, Patient, DoseResult, Posology } from '../../medication';

export class Vancomycin extends Medication {
  readonly name = 'Vancomycin';
  readonly drugClass = 'Glycopeptide';
  readonly mechanismOfAction = 'Binds D-Ala-D-Ala terminus of peptidoglycan precursor (lipid II) → blocks transglycosylation and transpeptidation → cell wall synthesis failure';
  readonly spectrum = [
    'MRSA', 'MSSA (use nafcillin instead)', 'CoNS', 'Enterococcus (VRE resistant)',
    'S. pneumoniae (PCN-resistant)', 'C. difficile (oral only, not absorbed)',
  ];
  readonly sideEffects = [
    'Nephrotoxicity (especially with aminoglycosides)',
    'Red Man Syndrome (histamine release — infuse >60 min; not allergy)',
    'Ototoxicity (tinnitus, hearing loss at toxic levels)',
    'Thrombophlebitis at IV site',
  ];
  readonly posology: Posology = {
    standardDose: '15–20 mg/kg IV q8–12h (target AUC/MIC 400–600 mg·h/L)',
    renalAdjustment: {
      mild: '15 mg/kg IV q12–24h',
      moderate: '15 mg/kg IV q24–48h',
      severe: '15 mg/kg IV q48–72h — TDM mandatory',
      esrd: '15–25 mg/kg IV loading dose; redose by levels (HD removes ~50%)',
    },
    route: 'IV (systemic); PO (C. diff only — not absorbed)',
    halfLifeHours: 6,
  };

  protected weightBasedDose(weightKg: number): string {
    const dose = Math.round(weightKg * 17.5);
    const roundedDose = Math.round(dose / 250) * 250;
    return `${roundedDose} mg IV q8-12h (17.5 mg/kg × ${weightKg} kg)`;
  }

  calculate(patient: Patient): DoseResult {
    const result = super.calculate(patient);
    result.notes.push('Target: AUC/MIC ≥400 (AUC-guided preferred over trough-only monitoring)');
    result.notes.push('Obtain baseline SCr; recheck in 48–72h');
    if (patient.weightKg > 100) {
      result.notes.push('Obese patient: use actual body weight for loading, TDM-guided maintenance');
    }
    return result;
  }
}

function main() {
  const vanco = new Vancomycin();
  vanco.printProfile();

  const patient: Patient = { weightKg: 75, renalFunction: 'normal' };
  const dose = vanco.calculate(patient);
  console.log('\nDosing for 75 kg, normal renal function:');
  console.log(`  Dose: ${dose.dose}`);
  dose.notes.forEach(n => console.log(`  Note: ${n}`));

  const renalPatient: Patient = { weightKg: 70, renalFunction: 'severe' };
  const renalDose = vanco.calculate(renalPatient);
  console.log('\nDosing for 70 kg, severe renal impairment:');
  console.log(`  Dose: ${renalDose.dose}`);
  renalDose.notes.forEach(n => console.log(`  Note: ${n}`));
}

main();
