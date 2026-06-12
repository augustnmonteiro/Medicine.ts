// CASPOFUNGIN.ts — Echinocandin; inhibits beta-glucan synthase; DOC for Candida in ICU.

import { Medication, Patient, DoseResult, Posology } from '../../medication';

export class Caspofungin extends Medication {
  readonly name = 'Caspofungin';
  readonly drugClass = 'Antifungal — Echinocandin';
  readonly mechanismOfAction = 'Noncompetitive inhibitor of beta-(1,3)-D-glucan synthase (Fks1/Fks2 encoded) → blocks polymerization of glucan polymer into cell wall → osmotic lysis; fungal cell wall-specific target (mammals have no glucan synthase) → excellent safety profile; fungicidal against Candida, fungistatic against Aspergillus';
  readonly spectrum = [
    'Candida spp. (including C. krusei, C. glabrata, C. auris — DOC for ICU candidemia)',
    'Aspergillus spp. (salvage therapy)',
    'NOT: Cryptococcus (lacks significant glucan), Mucor, Fusarium',
  ];
  readonly sideEffects = [
    'Hepatotoxicity (mild — monitor LFTs)',
    'Infusion-related: histamine release (facial flushing) — infuse >1h',
    'Hypokalemia',
    'Minimal drug interactions (not a major CYP substrate/inducer)',
    'No renal dose adjustment needed (not renally cleared)',
  ];
  readonly posology: Posology = {
    standardDose: '70 mg IV × 1 loading dose, then 50 mg IV q24h',
    renalAdjustment: {},
    route: 'IV only (not absorbed orally)',
    halfLifeHours: 11,
  };

  calculate(patient: Patient): DoseResult {
    const result = super.calculate(patient);
    result.notes.push('No renal dose adjustment — hepatically metabolized');
    result.notes.push('Hepatic impairment (Child-Pugh B): reduce to 35 mg/day');
    result.notes.push('C. auris (emerging pan-resistant yeast): echinocandins are first-line (most strains susceptible)');
    result.notes.push('Step-down to fluconazole PO acceptable after clinical improvement + susceptibility confirmed');
    result.notes.push('Fks1 mutation (S645P) → echinocandin resistance — MIC testing critical for treatment failure');
    if (patient.weightKg > 80) {
      result.notes.push(`Patient >80 kg: consider 70 mg/day maintenance for invasive aspergillosis`);
    }
    return result;
  }
}

function main() {
  const caspo = new Caspofungin();
  caspo.printProfile();

  const patient: Patient = { weightKg: 75, renalFunction: 'severe' };
  const dose = caspo.calculate(patient);
  console.log('\nDosing for 75 kg, severe renal impairment:');
  console.log(`  Dose: ${dose.dose}`);
  dose.notes.forEach(n => console.log(`  Note: ${n}`));
}

main();
