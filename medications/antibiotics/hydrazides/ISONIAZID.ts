// ISONIAZID.ts — TB bactericidal for actively dividing bacilli; requires pyridoxine supplement.

import { Medication, Patient, DoseResult, Posology } from '../../medication';

export class Isoniazid extends Medication {
  readonly name = 'Isoniazid (INH)';
  readonly drugClass = 'Hydrazide (isonicotinic acid hydrazide)';
  readonly mechanismOfAction = 'Prodrug activated by KatG (mycobacterial catalase-peroxidase) → isonicotinoyl radical → inhibits InhA (enoyl-ACP reductase) → blocks mycolic acid biosynthesis → cell wall synthesis failure; bactericidal for dividing bacilli';
  readonly spectrum = [
    'M. tuberculosis (first-line)',
    'M. kansasii',
    'NOT: MAC (M. avium complex), M. abscessus, most NTM',
  ];
  readonly sideEffects = [
    'Peripheral neuropathy (B6 deficiency — INH competes with pyridoxine; prevent with B6 25–50 mg/day)',
    'Hepatotoxicity (monitor LFTs; 0.1–0.15% severe hepatitis; risk increases with age)',
    'Drug-induced lupus (anti-histone antibodies)',
    'CNS effects: seizures, psychosis (rare; B6 depletion)',
    'Sideroblastic anemia (B6-dependent heme synthesis impaired)',
  ];
  readonly posology: Posology = {
    standardDose: '5 mg/kg PO q24h (max 300 mg/day)',
    renalAdjustment: {
      esrd: '5 mg/kg PO q24h — dialyzable; dose after HD',
    },
    route: 'PO (excellent bioavailability) or IV/IM',
    halfLifeHours: 1,
  };

  protected weightBasedDose(weightKg: number): string {
    const dose = Math.min(Math.round(weightKg * 5), 300);
    return `${dose} mg PO q24h (5 mg/kg × ${weightKg} kg, max 300 mg)`;
  }

  calculate(patient: Patient): DoseResult {
    const result = super.calculate(patient);
    result.notes.push('ALWAYS prescribe pyridoxine (B6) 25–50 mg/day with INH to prevent neuropathy');
    result.notes.push('Slow vs fast acetylators (NAT2 polymorphism): slow acetylators → higher drug levels → more toxicity');
    result.notes.push('LTBI (latent TB): INH 300 mg × 9 months OR 3HP (INH + rifapentine × 12 weekly doses)');
    return result;
  }
}

function main() {
  const inh = new Isoniazid();
  inh.printProfile();

  const patient: Patient = { weightKg: 60, renalFunction: 'normal' };
  const dose = inh.calculate(patient);
  console.log('\nDosing for 60 kg, normal renal function:');
  console.log(`  Dose: ${dose.dose}`);
  dose.notes.forEach(n => console.log(`  Note: ${n}`));
}

main();
