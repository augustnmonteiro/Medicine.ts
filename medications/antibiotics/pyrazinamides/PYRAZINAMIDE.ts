// PYRAZINAMIDE.ts — TB sterilizing agent; kills dormant bacilli in acidic macrophage environment.

import { Medication, Patient, DoseResult, Posology } from '../../medication';

export class Pyrazinamide extends Medication {
  readonly name = 'Pyrazinamide (PZA)';
  readonly drugClass = 'Pyrazine analogue';
  readonly mechanismOfAction = 'Prodrug activated by PncA (pyrazinamidase) → pyrazinoic acid → acidifies bacterial cytoplasm + disrupts membrane potential + inhibits fatty acid synthase I (FasI) → active ONLY in acidic environment (pH <5.5) → kills dormant/latent intracellular bacilli';
  readonly spectrum = [
    'M. tuberculosis (first-line, sterilizing activity)',
    'NOT: MAC, most NTM (lack PncA), rifampin-resistant TB (PZA alone insufficient)',
  ];
  readonly sideEffects = [
    'Hepatotoxicity (most hepatotoxic first-line TB drug; monitor LFTs)',
    'Hyperuricemia (blocks uric acid excretion) → gout flares in susceptible patients',
    'Arthralgias (polyarthralgia — most common side effect, usually manageable)',
    'Photosensitivity (rash)',
    'Nausea, vomiting',
  ];
  readonly posology: Posology = {
    standardDose: '25 mg/kg PO q24h (max 2000 mg/day)',
    renalAdjustment: {
      severe: '25–35 mg/kg PO 3×/week',
      esrd: '25–35 mg/kg PO 3×/week (dose after HD)',
    },
    route: 'PO',
    halfLifeHours: 9.5,
  };

  protected weightBasedDose(weightKg: number): string {
    const dose = Math.min(Math.round(weightKg * 25), 2000);
    return `${dose} mg PO q24h (25 mg/kg × ${weightKg} kg, max 2000 mg)`;
  }

  calculate(patient: Patient): DoseResult {
    const result = super.calculate(patient);
    result.notes.push('Only used for first 2 months of TB therapy (RIPE phase) — thereafter discontinued');
    result.notes.push('Unique mechanism: kills dormant bacilli in macrophage phagolysosomes (acidic pH)');
    result.notes.push('Check uric acid at baseline; use NSAIDs (not allopurinol) for arthralgias during therapy');
    return result;
  }
}

function main() {
  const pza = new Pyrazinamide();
  pza.printProfile();

  const patient: Patient = { weightKg: 65, renalFunction: 'normal' };
  const dose = pza.calculate(patient);
  console.log('\nDosing for 65 kg, normal renal function:');
  console.log(`  Dose: ${dose.dose}`);
  dose.notes.forEach(n => console.log(`  Note: ${n}`));
}

main();
