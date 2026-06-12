import { Medication, Patient, DoseResult } from '../medications/medication';

export interface TreatmentRegimen {
  medication: Medication;
  patient: Patient;
  indication: string;
  durationWeeks: number;
  getDose(): DoseResult;
}

export interface DiagnosticCriteria {
  clinical: string[];
  laboratory: string[];
  imaging?: string[];
}

export interface Pathology {
  name: string;
  causativeOrganism: string;
  pathogenesis: string;
  diagnosticCriteria: DiagnosticCriteria;
  treatmentRegimens: TreatmentRegimen[];
  complications: string[];
  printProfile(): void;
}

export function printPathologyProfile(p: Pathology): void {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`PATHOLOGY: ${p.name}`);
  console.log(`${'='.repeat(60)}`);
  console.log(`Causative organism: ${p.causativeOrganism}`);
  console.log(`\nPathogenesis:\n  ${p.pathogenesis}`);

  console.log('\nDiagnostic Criteria:');
  console.log('  Clinical:');
  p.diagnosticCriteria.clinical.forEach(c => console.log(`    • ${c}`));
  console.log('  Laboratory:');
  p.diagnosticCriteria.laboratory.forEach(l => console.log(`    • ${l}`));
  if (p.diagnosticCriteria.imaging) {
    console.log('  Imaging:');
    p.diagnosticCriteria.imaging.forEach(i => console.log(`    • ${i}`));
  }

  console.log('\nTreatment Regimens:');
  p.treatmentRegimens.forEach((regimen, i) => {
    const dose = regimen.getDose();
    console.log(`  [${i + 1}] ${regimen.indication} — ${regimen.medication.name}`);
    console.log(`      Dose: ${dose.dose}`);
    console.log(`      Duration: ${regimen.durationWeeks} weeks`);
    dose.notes.forEach(n => console.log(`      Note: ${n}`));
  });

  console.log('\nComplications:');
  p.complications.forEach(c => console.log(`  • ${c}`));
}
