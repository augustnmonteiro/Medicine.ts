// RIFAMPIN.ts — TB first-line; potent CYP450 inducer; never used as monotherapy.

import { Medication, Patient, DoseResult, Posology } from '../../medication';

export class Rifampin extends Medication {
  readonly name = 'Rifampin (Rifampicin)';
  readonly drugClass = 'Rifamycin';
  readonly mechanismOfAction = 'Binds beta subunit of bacterial RNA polymerase (rpoB gene product) → blocks initiation of transcription → no mRNA → no protein → bactericidal (intracellular + extracellular)';
  readonly spectrum = [
    'M. tuberculosis (first-line)',
    'M. leprae',
    'MRSA (never monotherapy — resistance develops in days)',
    'S. aureus prosthetic valve endocarditis (adjunct)',
    'N. meningitidis prophylaxis',
    'H. influenzae prophylaxis',
    'Brucella (with doxycycline)',
  ];
  readonly sideEffects = [
    'Orange/red discoloration of body fluids (urine, tears, sweat) — harmless; warn patients',
    'CYP3A4/2C9 induction (potent) — reduces levels of: OCPs, warfarin, antiretrovirals, methadone, steroids',
    'Hepatotoxicity (transaminase elevation; monitor LFTs)',
    'Flu-like syndrome (intermittent dosing)',
    'Thrombocytopenia, hemolytic anemia (rare)',
  ];
  readonly posology: Posology = {
    standardDose: '10 mg/kg PO q24h (max 600 mg/day)',
    renalAdjustment: {},
    route: 'PO (excellent bioavailability) or IV',
    halfLifeHours: 3,
  };

  protected weightBasedDose(weightKg: number): string {
    const dose = Math.min(Math.round(weightKg * 10), 600);
    return `${dose} mg PO q24h (10 mg/kg × ${weightKg} kg, max 600 mg)`;
  }

  calculate(patient: Patient): DoseResult {
    const result = super.calculate(patient);
    result.notes.push('NEVER use as monotherapy — single-step resistance via rpoB mutation');
    result.notes.push('Review ALL concurrent medications for CYP3A4 interactions before starting');
    result.notes.push('TB regimen: RIPE × 2 months (rifampin + isoniazid + pyrazinamide + ethambutol), then RI × 4 months');
    return result;
  }
}

function main() {
  const rif = new Rifampin();
  rif.printProfile();

  const patient: Patient = { weightKg: 70, renalFunction: 'normal' };
  const dose = rif.calculate(patient);
  console.log('\nDosing for 70 kg, normal renal function:');
  console.log(`  Dose: ${dose.dose}`);
  dose.notes.forEach(n => console.log(`  Note: ${n}`));
}

main();
