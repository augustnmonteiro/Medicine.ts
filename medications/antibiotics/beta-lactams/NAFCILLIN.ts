// NAFCILLIN.ts — Anti-staphylococcal penicillin; DOC for MSSA bacteremia.

import { Medication, Patient, DoseResult, Posology } from '../../medication';

export class Nafcillin extends Medication {
  readonly name = 'Nafcillin';
  readonly drugClass = 'Beta-lactam (antistaphylococcal penicillin)';
  readonly mechanismOfAction = 'Penicillinase-resistant (bulky side chain shields beta-lactam ring from staphylococcal penicillinase) → binds PBP2a in MSSA → cell wall synthesis blockade; bactericidal';
  readonly spectrum = [
    'MSSA (methicillin-sensitive S. aureus) — DOC',
    'MSSE (methicillin-sensitive S. epidermidis)',
    'Streptococcus (less active than PCN-G)',
  ];
  readonly sideEffects = [
    'Interstitial nephritis (immune-mediated; reversible on discontinuation)',
    'Neutropenia (prolonged use >2 weeks)',
    'Hepatotoxicity (mild transaminase elevation)',
    'Phlebitis at IV site (highly irritating — use large vein or PICC)',
    'No dose adjustment for renal impairment (hepatically eliminated — unique among beta-lactams)',
  ];
  readonly posology: Posology = {
    standardDose: '2 g IV q4h (12 g/day for serious infections)',
    renalAdjustment: {},
    route: 'IV only (poor oral bioavailability)',
    halfLifeHours: 0.75,
  };

  calculate(patient: Patient): DoseResult {
    const result = super.calculate(patient);
    result.notes.push('No renal dose adjustment needed — biliary/hepatic elimination');
    result.notes.push('MSSA bacteremia: nafcillin superior to vancomycin (lower mortality, faster clearance)');
    result.notes.push('Check weekly CBC for neutropenia if >2 weeks of therapy');
    return result;
  }
}

function main() {
  const nafcillin = new Nafcillin();
  nafcillin.printProfile();

  const patient: Patient = { weightKg: 80, renalFunction: 'severe' };
  const dose = nafcillin.calculate(patient);
  console.log('\nDosing for 80 kg, severe renal impairment:');
  console.log(`  Dose: ${dose.dose}`);
  dose.notes.forEach(n => console.log(`  Note: ${n}`));
}

main();
