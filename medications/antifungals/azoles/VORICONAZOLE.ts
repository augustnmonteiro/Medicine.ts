// VORICONAZOLE.ts — DOC for invasive aspergillosis; broad mold coverage; requires TDM.

import { Medication, Patient, DoseResult, Posology } from '../../medication';

export class Voriconazole extends Medication {
  readonly name = 'Voriconazole';
  readonly drugClass = 'Antifungal — 2nd-generation triazole';
  readonly mechanismOfAction = 'Same CYP51 (lanosterol 14α-demethylase) inhibition as fluconazole but extended spectrum to molds; triazole ring + fluoropyrimidine side chain → improved binding to Aspergillus CYP51 (Cyp51A)';
  readonly spectrum = [
    'Aspergillus fumigatus (DOC for invasive aspergillosis)',
    'Candida spp. (including C. krusei — unlike fluconazole)',
    'Fusarium spp.',
    'Scedosporium spp.',
    'NOT: Mucor/Rhizopus (intrinsic resistance — use AmB)',
  ];
  readonly sideEffects = [
    'Visual disturbances (transient — photopsia, color changes; first 30 min post-dose; reversible)',
    'Hepatotoxicity (monitor LFTs weekly × 1 month then monthly)',
    'QTc prolongation',
    'Photosensitivity → squamous cell carcinoma with prolonged use (transplant patients)',
    'Hallucinations/encephalopathy (especially at high levels)',
    'CYP2C19 inhibitor (poor metabolizers — Asian patients — higher levels, more toxicity)',
    'IV formulation: SBECD vehicle nephrotoxic — use PO in renal failure',
  ];
  readonly posology: Posology = {
    standardDose: 'IV: 6 mg/kg q12h × 2 doses loading, then 4 mg/kg q12h | PO: 400 mg q12h × 1 day load, then 200 mg q12h',
    renalAdjustment: {
      severe: 'Use PO formulation (avoid IV — SBECD vehicle accumulates)',
      esrd: 'PO only — IV contraindicated with CrCl <50',
    },
    route: 'IV or PO (bioavailability 96%)',
    halfLifeHours: 6,
  };

  protected weightBasedDose(weightKg: number): string {
    const loading = Math.round(weightKg * 6);
    const maintenance = Math.round(weightKg * 4);
    return `${loading} mg IV q12h × 2 loads, then ${maintenance} mg IV q12h (${weightKg} kg)`;
  }

  calculate(patient: Patient): DoseResult {
    const result = super.calculate(patient);
    result.notes.push('TDM: target trough 1–5.5 μg/mL; <1 = inadequate; >5.5 = toxicity (neuro/liver)');
    result.notes.push('CYP2C19 genotyping if available — poor metabolizers need lower doses');
    result.notes.push('Invasive aspergillosis: voriconazole superior to AmB (VATS trial) — 1st line');
    result.notes.push('Photosensitivity: counsel on sunscreen; yearly skin cancer screening if >6 months');
    return result;
  }
}

function main() {
  const vori = new Voriconazole();
  vori.printProfile();

  const patient: Patient = { weightKg: 70, renalFunction: 'normal' };
  const dose = vori.calculate(patient);
  console.log('\nDosing for 70 kg, normal renal function:');
  console.log(`  Dose: ${dose.dose}`);
  dose.notes.forEach(n => console.log(`  Note: ${n}`));
}

main();
