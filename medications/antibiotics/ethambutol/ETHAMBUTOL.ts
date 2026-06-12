// ETHAMBUTOL.ts — TB 4th drug; protects against INH resistance; causes optic neuritis.

import { Medication, Patient, DoseResult, Posology } from '../../medication';

export class Ethambutol extends Medication {
  readonly name = 'Ethambutol (EMB)';
  readonly drugClass = 'Ethylenediamine derivative';
  readonly mechanismOfAction = 'Inhibits arabinosyltransferases (EmbB encoded; part of Emb complex) → blocks arabinan synthesis → arabinogalactan polymer cannot be assembled → mycobacterial cell wall integrity lost; bacteriostatic';
  readonly spectrum = [
    'M. tuberculosis (first-line)',
    'M. avium complex (MAC) — at higher doses',
    'M. kansasii',
  ];
  readonly sideEffects = [
    'Optic neuritis (dose- and duration-dependent) — red-green color blindness first sign; monthly vision testing',
    'Hyperuricemia (blocks uric acid excretion — similar to PZA)',
    'Peripheral neuropathy (rare)',
    'Contraindicated in children too young to report visual changes (<5–6 years)',
  ];
  readonly posology: Posology = {
    standardDose: '15–25 mg/kg PO q24h (max 1600 mg/day)',
    renalAdjustment: {
      moderate: '15 mg/kg PO q24–36h',
      severe: '15 mg/kg PO q48h',
      esrd: '15–25 mg/kg PO 3×/week (dose after HD)',
    },
    route: 'PO',
    halfLifeHours: 4,
  };

  protected weightBasedDose(weightKg: number): string {
    const dose = Math.min(Math.round(weightKg * 20), 1600);
    return `${dose} mg PO q24h (20 mg/kg × ${weightKg} kg, max 1600 mg)`;
  }

  calculate(patient: Patient): DoseResult {
    const result = super.calculate(patient);
    result.notes.push('Baseline visual acuity and color vision testing before starting');
    result.notes.push('Monthly ophthalmology assessment during therapy');
    result.notes.push('Protect against INH resistance during intensive phase (first 2 months)');
    result.notes.push('Discontinue if any visual changes develop — optic neuritis is reversible if caught early');
    return result;
  }
}

function main() {
  const emb = new Ethambutol();
  emb.printProfile();

  const patient: Patient = { weightKg: 70, renalFunction: 'normal' };
  const dose = emb.calculate(patient);
  console.log('\nDosing for 70 kg, normal renal function:');
  console.log(`  Dose: ${dose.dose}`);
  dose.notes.forEach(n => console.log(`  Note: ${n}`));
}

main();
