// ACYCLOVIR.ts — HSV/VZV; requires viral thymidine kinase for activation.

import { Medication, Patient, DoseResult, Posology } from '../../medication';

export class Acyclovir extends Medication {
  readonly name = 'Acyclovir';
  readonly drugClass = 'Antiviral — Nucleoside analogue (guanosine analogue)';
  readonly mechanismOfAction = 'Prodrug: phosphorylated by viral thymidine kinase (TK) → acyclovir monophosphate → cellular kinases → acyclovir triphosphate → competes with dGTP → incorporated into viral DNA → chain termination (no 3\'-OH) + viral DNA polymerase inhibition; selective (1000× more TK in infected cells)';
  readonly spectrum = [
    'HSV-1, HSV-2 (DOC)',
    'VZV (higher doses required)',
    'EBV (limited clinical benefit)',
    'NOT: CMV (lacks TK → use ganciclovir), HHV-8',
  ];
  readonly sideEffects = [
    'IV: nephrotoxicity (crystalline nephropathy — ensure adequate hydration, infuse slowly)',
    'Neurotoxicity (confusion, tremors, encephalopathy — usually with high IV doses or renal failure)',
    'Phlebitis at IV site',
    'Nausea (oral)',
    'PO bioavailability: 15–30% (valacyclovir ester → better absorption → 55%)',
  ];
  readonly posology: Posology = {
    standardDose: 'HSV encephalitis: 10 mg/kg IV q8h × 14–21 days; Genital HSV: 400 mg PO q8h × 7–10 days; VZV: 800 mg PO × 5/day × 5 days',
    renalAdjustment: {
      mild: '10 mg/kg IV q12h',
      moderate: '10 mg/kg IV q24h',
      severe: '5 mg/kg IV q24h',
      esrd: '2.5–5 mg/kg IV q24h (dose after HD)',
    },
    route: 'IV (serious infections), PO, topical',
    halfLifeHours: 3,
  };

  protected weightBasedDose(weightKg: number): string {
    const dose = Math.round(weightKg * 10);
    return `${dose} mg IV q8h (10 mg/kg × ${weightKg} kg)`;
  }

  calculate(patient: Patient): DoseResult {
    const result = super.calculate(patient);
    result.notes.push('Hydrate well during IV therapy: ≥500 mL NS before each dose to prevent crystalluria');
    result.notes.push('HSV encephalitis: empirically treat while awaiting PCR — delay worsens mortality');
    result.notes.push('Resistance: TK mutation → treat with foscarnet or cidofovir');
    return result;
  }
}

function main() {
  const acv = new Acyclovir();
  acv.printProfile();

  const patient: Patient = { weightKg: 70, renalFunction: 'normal' };
  const dose = acv.calculate(patient);
  console.log('\nDosing for HSV encephalitis, 70 kg:');
  console.log(`  Dose: ${dose.dose}`);
  dose.notes.forEach(n => console.log(`  Note: ${n}`));
}

main();
