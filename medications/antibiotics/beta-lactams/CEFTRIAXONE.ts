// CEFTRIAXONE.ts — 3rd-gen cephalosporin; DOC for CAP, meningitis, gonorrhea.

import { Medication, Patient, DoseResult, Posology } from '../../medication';

export class Ceftriaxone extends Medication {
  readonly name = 'Ceftriaxone';
  readonly drugClass = 'Beta-lactam (3rd-generation cephalosporin)';
  readonly mechanismOfAction = 'Binds PBP1, PBP2, PBP3 → blocks transpeptidation → cell wall lysis; exceptional CNS penetration via lipophilicity; long half-life from albumin binding';
  readonly spectrum = [
    'S. pneumoniae (including PCN-intermediate strains — high dose)',
    'N. meningitidis, N. gonorrhoeae',
    'H. influenzae (including beta-lactamase+)',
    'E. coli, Klebsiella (non-ESBL)',
    'Salmonella typhi (enteric fever)',
    'Borrelia burgdorferi (Lyme disease)',
    'NOT: Pseudomonas, MRSA, Enterococcus, Listeria, anaerobes',
  ];
  readonly sideEffects = [
    'Biliary sludge/pseudolithiasis (ceftriaxone calcium salts precipitate in bile)',
    'Hypersensitivity (cross-reactivity with penicillin ~1%)',
    'Disulfiram-like reaction with alcohol (some cephalosporins — not ceftriaxone)',
    'Do NOT use with calcium-containing IV solutions in neonates (fatal precipitates)',
  ];
  readonly posology: Posology = {
    standardDose: '1–2 g IV/IM q24h (meningitis: 2 g IV q12h)',
    renalAdjustment: {},
    route: 'IV or IM (single daily dose possible — convenient for outpatient/OPAT)',
    halfLifeHours: 8,
  };

  protected weightBasedDose(weightKg: number): string | null {
    if (weightKg < 50) {
      const dose = Math.round(weightKg * 50);
      return `${dose} mg IV q24h (50 mg/kg × ${weightKg} kg — pediatric)`;
    }
    return null;
  }

  calculate(patient: Patient): DoseResult {
    const result = super.calculate(patient);
    result.notes.push('No renal dose adjustment — dual elimination (biliary + renal)');
    result.notes.push('Meningitis: 2 g q12h to maximize CNS penetration; add dexamethasone for S. pneumoniae');
    result.notes.push('Gonorrhea: 500 mg IM × 1 (500 mg if >150 kg) — now preferred over 250 mg due to resistance');
    return result;
  }
}

function main() {
  const ctx = new Ceftriaxone();
  ctx.printProfile();

  const adult: Patient = { weightKg: 80, renalFunction: 'normal' };
  const dose = ctx.calculate(adult);
  console.log('\nDosing for 80 kg adult, normal renal function:');
  console.log(`  Dose: ${dose.dose}`);
  dose.notes.forEach(n => console.log(`  Note: ${n}`));

  const peds: Patient = { weightKg: 20, renalFunction: 'normal' };
  const pedDose = ctx.calculate(peds);
  console.log('\nDosing for 20 kg child:');
  console.log(`  Dose: ${pedDose.dose}`);
  pedDose.notes.forEach(n => console.log(`  Note: ${n}`));
}

main();
