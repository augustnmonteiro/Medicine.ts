// FLUCONAZOLE.ts — Candida DOC; no Aspergillus coverage; step-down after AmB.

import { Medication, Patient, DoseResult, Posology } from '../../medication';

export class Fluconazole extends Medication {
  readonly name = 'Fluconazole';
  readonly drugClass = 'Antifungal — Triazole';
  readonly mechanismOfAction = 'Inhibits CYP51 (lanosterol 14α-demethylase) → blocks ergosterol biosynthesis (lanosterol → ergosterol conversion blocked) → toxic methylated sterols accumulate → membrane dysfunction; fungistatic against Candida, fungicidal against Cryptococcus';
  readonly spectrum = [
    'Candida albicans, C. tropicalis, C. parapsilosis (DOC if susceptible)',
    'Cryptococcus neoformans (consolidation + maintenance therapy)',
    'Coccidioides immitis',
    'NOT: C. krusei (intrinsic), C. glabrata (often resistant), Aspergillus, Mucor',
  ];
  readonly sideEffects = [
    'Hepatotoxicity (mild transaminase elevation; rare severe)',
    'QTc prolongation (drug interactions)',
    'CYP2C9/3A4 inhibitor (moderate) — raises warfarin, calcineurin inhibitor levels',
    'Nausea, headache',
    'Rash (rare Stevens-Johnson in HIV patients)',
    'Teratogenic in high doses (avoid in first trimester)',
  ];
  readonly posology: Posology = {
    standardDose: '400 mg PO/IV loading, then 200–400 mg q24h (candidemia: 800 mg load, 400 mg/day)',
    renalAdjustment: {
      moderate: '200 mg PO q24h',
      severe: '100–200 mg PO q24h',
      esrd: '200 mg PO q48–72h; dose after HD (removed by HD)',
    },
    route: 'PO (bioavailability ~90% — PO = IV) or IV',
    halfLifeHours: 30,
  };

  calculate(patient: Patient): DoseResult {
    const result = super.calculate(patient);
    result.notes.push('Loading dose critical (long half-life): 800 mg × 1 for candidemia, then 400 mg/day');
    result.notes.push('Cryptococcus: step-down from L-AmB after 2 weeks induction → fluconazole 400 mg × 8 weeks (consolidation), then 200 mg indefinitely (maintenance/suppression in HIV)');
    result.notes.push('Check species susceptibility: C. glabrata and C. krusei → use echinocandin instead');
    return result;
  }
}

function main() {
  const flu = new Fluconazole();
  flu.printProfile();

  const patient: Patient = { weightKg: 70, renalFunction: 'normal' };
  const dose = flu.calculate(patient);
  console.log('\nDosing for 70 kg, normal renal function:');
  console.log(`  Dose: ${dose.dose}`);
  dose.notes.forEach(n => console.log(`  Note: ${n}`));
}

main();
