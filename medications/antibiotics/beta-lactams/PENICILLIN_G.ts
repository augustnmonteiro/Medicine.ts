// PENICILLIN_G.ts — Drug of choice for syphilis, streptococcal infections, pneumococcal meningitis (if susceptible).

import { Medication, Patient, DoseResult, Posology } from '../../medication';

export class PenicillinG extends Medication {
  readonly name = 'Penicillin G';
  readonly drugClass = 'Beta-lactam (natural penicillin)';
  readonly mechanismOfAction = 'Binds PBP1/PBP2/PBP3 (transpeptidases) → blocks peptidoglycan crosslinking → cell wall defect → osmotic lysis; bactericidal, time-dependent killing';
  readonly spectrum = [
    'Streptococcus pyogenes (GAS — always susceptible)',
    'Streptococcus pneumoniae (if MIC ≤0.06 μg/mL)',
    'Treponema pallidum (syphilis — DOC)',
    'Neisseria meningitidis',
    'Actinomyces israelii',
    'Clostridium perfringens',
  ];
  readonly sideEffects = [
    'Hypersensitivity (urticaria, anaphylaxis — cross-react with other beta-lactams ~1-2%)',
    'Seizures at very high doses (CNS GABA-A antagonism)',
    'Hypokalemia (high-dose IV — penicillin acts as non-reabsorbable anion)',
    'Jarisch-Herxheimer reaction (syphilis treatment — TNF/IL-6 release from dying spirochetes)',
  ];
  readonly posology: Posology = {
    standardDose: '2–4 million units IV q4h (meningitis/serious infections)',
    renalAdjustment: {
      moderate: '2 million units IV q6h',
      severe: '2 million units IV q8–12h',
      esrd: '2 million units IV q12h',
    },
    route: 'IV or IM (not oral — acid-labile; use amoxicillin PO)',
    halfLifeHours: 0.5,
  };

  calculate(patient: Patient): DoseResult {
    const result = super.calculate(patient);
    result.notes.push('Time-dependent killing: keep T>MIC >50% of dosing interval → frequent dosing or CI');
    result.notes.push('Neurosyphilis: 3–4 MU IV q4h × 10–14 days — outpatient alternatives insufficient');
    return result;
  }
}

function main() {
  const pcnG = new PenicillinG();
  pcnG.printProfile();

  const patient: Patient = { weightKg: 70, renalFunction: 'normal' };
  const dose = pcnG.calculate(patient);
  console.log('\nDosing for 70 kg, normal renal function:');
  console.log(`  Dose: ${dose.dose}`);
  dose.notes.forEach(n => console.log(`  Note: ${n}`));
}

main();
