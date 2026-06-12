// AMPHOTERICIN_B.ts — Broad-spectrum fungicidal; nephrotoxic; lipid formulations safer.

import { Medication, Patient, DoseResult, Posology } from '../../medication';

export class AmphotericinB extends Medication {
  readonly name = 'Amphotericin B (AmB)';
  readonly drugClass = 'Antifungal — Polyene macrolide';
  readonly mechanismOfAction = 'Binds ergosterol in fungal cell membrane (much higher affinity than cholesterol in mammalian cells) → inserts into membrane → forms transmembrane pores → ion leakage (K+, H+) → osmotic disruption → fungicidal; also immunomodulatory (TLR activation)';
  readonly spectrum = [
    'Candida spp. (including fluconazole-resistant C. krusei, C. glabrata)',
    'Cryptococcus neoformans (induction therapy)',
    'Aspergillus spp.',
    'Mucor/Rhizopus (mucormycosis — DOC with surgery)',
    'Histoplasma, Coccidioides, Blastomyces',
    'NOT: Candida lusitaniae (intrinsic resistance), Trichosporon',
  ];
  readonly sideEffects = [
    'Nephrotoxicity (most significant — dose-limiting; distal tubular acidosis, Na+ wasting)',
    'Infusion-related reactions: fever, rigors, headache, hypotension (premedicate with acetaminophen + diphenhydramine ± meperidine for rigors)',
    'Hypokalemia, hypomagnesemia (tubular dysfunction)',
    'Anemia (EPO suppression)',
    'Lipid formulations (L-AmB, ABLC): significantly less nephrotoxic — preferred if renal disease',
  ];
  readonly posology: Posology = {
    standardDose: 'Conventional: 0.5–1.5 mg/kg IV q24h | L-AmB: 3–5 mg/kg IV q24h',
    renalAdjustment: {
      moderate: 'Use lipid formulation (L-AmB 3–5 mg/kg)',
      severe: 'Use L-AmB 3–5 mg/kg; monitor SCr daily',
      esrd: 'L-AmB 3 mg/kg; not removed by dialysis',
    },
    route: 'IV only (not absorbed PO — nystatin used topically)',
    halfLifeHours: 360,
  };

  protected weightBasedDose(weightKg: number): string {
    const conventional = (weightKg * 1.0).toFixed(0);
    const lipid = (weightKg * 3).toFixed(0);
    return `Conventional: ${conventional} mg IV q24h | L-AmB: ${lipid} mg IV q24h (${weightKg} kg)`;
  }

  calculate(patient: Patient): DoseResult {
    const result = super.calculate(patient);
    result.notes.push('Prehydrate with 500 mL NS before infusion to reduce nephrotoxicity');
    result.notes.push('Monitor: daily BMP (K+, Mg2+, Cr); correct electrolytes aggressively');
    result.notes.push('Cryptococcal meningitis induction: L-AmB 3–4 mg/kg + flucytosine × 2 weeks, then fluconazole');
    result.notes.push('Mucormycosis: L-AmB 5–10 mg/kg; surgical debridement mandatory');
    return result;
  }
}

function main() {
  const amb = new AmphotericinB();
  amb.printProfile();

  const patient: Patient = { weightKg: 70, renalFunction: 'normal' };
  const dose = amb.calculate(patient);
  console.log('\nDosing for 70 kg, normal renal function:');
  console.log(`  Dose: ${dose.dose}`);
  dose.notes.forEach(n => console.log(`  Note: ${n}`));
}

main();
