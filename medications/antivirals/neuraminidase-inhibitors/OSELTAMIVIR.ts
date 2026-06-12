// OSELTAMIVIR.ts — Influenza A+B; effective only within 48h of symptom onset.

import { Medication, Patient, DoseResult, Posology } from '../../medication';

export class Oseltamivir extends Medication {
  readonly name = 'Oseltamivir (Tamiflu)';
  readonly drugClass = 'Antiviral — Neuraminidase inhibitor';
  readonly mechanismOfAction = 'Competitive inhibitor of influenza neuraminidase (NA) — binds active site (Arg118, Arg292, Arg371 key residues) → prevents cleavage of sialic acid on host cell surface → newly formed virions cannot be released (trapped) → no cell-to-cell spread; does NOT kill virus inside cell';
  readonly spectrum = [
    'Influenza A (all subtypes including H5N1, H1N1pdm09)',
    'Influenza B',
    'NOT: SARS-CoV-2, RSV, parainfluenza',
  ];
  readonly sideEffects = [
    'Nausea, vomiting (most common — take with food)',
    'Neuropsychiatric events (delirium, self-injury — reported in Japan, mainly children; unclear causality)',
    'H275Y mutation (oseltamivir resistance — H1N1 seasonal strains 2008-2009; monitor)',
  ];
  readonly posology: Posology = {
    standardDose: '75 mg PO q12h × 5 days (treatment); 75 mg PO q24h × 10 days (prophylaxis)',
    renalAdjustment: {
      moderate: '30 mg PO q12h (CrCl 30–60)',
      severe: '30 mg PO q24h (CrCl 10–30)',
      esrd: '30 mg after each HD (CrCl <10)',
    },
    route: 'PO (suspension available for children)',
    halfLifeHours: 6,
  };

  protected weightBasedDose(weightKg: number): string | null {
    if (weightKg <= 15) return '30 mg PO q12h';
    if (weightKg <= 23) return '45 mg PO q12h';
    if (weightKg <= 40) return '60 mg PO q12h';
    return null;
  }

  calculate(patient: Patient): DoseResult {
    const result = super.calculate(patient);
    result.notes.push('Must start within 48h of symptom onset for benefit in uncomplicated flu');
    result.notes.push('High-risk patients (elderly, immunocompromised, pregnant): treat regardless of time since onset');
    result.notes.push('Hospitalized patients: 150 mg q12h may be used (severe influenza)');
    result.notes.push('Baloxavir marboxil (Xofluza): single-dose alternative — cap-snatching inhibitor');
    return result;
  }
}

function main() {
  const oselt = new Oseltamivir();
  oselt.printProfile();

  const adult: Patient = { weightKg: 70, renalFunction: 'normal' };
  const dose = oselt.calculate(adult);
  console.log('\nDosing for 70 kg adult, normal renal function:');
  console.log(`  Dose: ${dose.dose}`);
  dose.notes.forEach(n => console.log(`  Note: ${n}`));

  const child: Patient = { weightKg: 12, renalFunction: 'normal' };
  const childDose = oselt.calculate(child);
  console.log('\nDosing for 12 kg child:');
  console.log(`  Dose: ${childDose.dose}`);
}

main();
