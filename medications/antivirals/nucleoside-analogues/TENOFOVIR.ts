// TENOFOVIR.ts — HIV/HBV NRTI; does not need viral TK activation; nephrotoxic.

import { Medication, Patient, DoseResult, Posology } from '../../medication';

export class Tenofovir extends Medication {
  readonly name = 'Tenofovir Disoproxil Fumarate (TDF) / Tenofovir Alafenamide (TAF)';
  readonly drugClass = 'Antiviral — Nucleotide analogue NRTI (acyclic nucleoside phosphonate)';
  readonly mechanismOfAction = 'TDF → tenofovir (in cells) → tenofovir diphosphate → competes with dATP → incorporated into HIV RT or HBV polymerase → chain termination; does NOT require viral enzyme for first phosphorylation (nucleotide, not nucleoside) → active against TK-deficient mutants';
  readonly spectrum = [
    'HIV-1, HIV-2 (backbone of most first-line ART regimens)',
    'HBV (hepatitis B — also active; discontinuation reactivates HBV)',
    'NOT: other DNA viruses (HSV, CMV)',
  ];
  readonly sideEffects = [
    'TDF: nephrotoxicity (proximal tubular dysfunction → Fanconi syndrome) + bone density loss',
    'TAF: lower nephrotoxicity (stays intracellular as prodrug) — preferred if renal disease',
    'HBV flare on discontinuation (HBV-coinfected patients)',
    'Lactic acidosis (rare, class effect of NRTIs — mitochondrial toxicity)',
  ];
  readonly posology: Posology = {
    standardDose: 'TDF: 300 mg PO q24h | TAF: 25 mg PO q24h (as part of combination regimen)',
    renalAdjustment: {
      moderate: 'TDF: 300 mg PO q48h (CrCl 30–49) | TAF: no adjustment',
      severe: 'TDF: avoid (CrCl <30) | TAF: no adjustment',
      esrd: 'TDF: avoid or 300 mg after each HD | TAF: 25 mg q7d (HD only)',
    },
    route: 'PO',
    halfLifeHours: 17,
  };

  calculate(patient: Patient): DoseResult {
    const result = super.calculate(patient);
    result.notes.push('Never used as monotherapy for HIV — always part of ≥3 drug ART regimen');
    result.notes.push('Backbone combinations: TDF/FTC (Truvada) + NNRTI or INSTI');
    result.notes.push('PrEP (HIV pre-exposure prophylaxis): TDF/FTC (Truvada) or TAF/FTC (Descovy)');
    result.notes.push('Screen for HBV before starting; stopping without HBV treatment can cause reactivation');
    return result;
  }
}

function main() {
  const tdf = new Tenofovir();
  tdf.printProfile();

  const patient: Patient = { weightKg: 75, renalFunction: 'normal' };
  const dose = tdf.calculate(patient);
  console.log('\nDosing for 75 kg, normal renal function:');
  console.log(`  Dose: ${dose.dose}`);
  dose.notes.forEach(n => console.log(`  Note: ${n}`));
}

main();
