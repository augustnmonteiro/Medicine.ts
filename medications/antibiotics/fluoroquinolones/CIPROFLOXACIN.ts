// CIPROFLOXACIN.ts — Gram-negative coverage; anthrax; avoid in growing children.

import { Medication, Patient, DoseResult, Posology } from '../../medication';

export class Ciprofloxacin extends Medication {
  readonly name = 'Ciprofloxacin';
  readonly drugClass = 'Fluoroquinolone (2nd-generation)';
  readonly mechanismOfAction = 'Inhibits DNA gyrase (gram-neg primary target) and Topoisomerase IV (gram-pos primary target) → stabilizes DNA-enzyme cleavage complex → double-strand breaks → SOS response → bactericidal; concentration-dependent killing';
  readonly spectrum = [
    'Gram-negative aerobes: E. coli, Klebsiella, Pseudomonas, Enterobacter, Salmonella',
    'Neisseria gonorrhoeae (resistance increasing)',
    'Bacillus anthracis (anthrax — DOC with doxycycline)',
    'Atypicals: Legionella, Chlamydia',
    'WEAK: S. pneumoniae, S. aureus (use respiratory FQs — levo/moxi for pneumo)',
    'NOT: anaerobes (use metronidazole), MRSA',
  ];
  readonly sideEffects = [
    'QTc prolongation (check ECG with concurrent QT-prolonging drugs)',
    'Tendinopathy/tendon rupture (Achilles most common; risk: age >60, steroids, renal failure)',
    'Cartilage damage in growing animals → avoid in children <18 (except anthrax)',
    'CNS: seizures, dizziness, insomnia (especially elderly)',
    'C. difficile colitis',
    'Photosensitivity',
    'Drug interactions: chelation with divalent cations (Ca, Mg, Al, Fe) → take 2h apart from antacids/dairy',
  ];
  readonly posology: Posology = {
    standardDose: '500 mg PO q12h or 400 mg IV q12h',
    renalAdjustment: {
      moderate: '500 mg PO q24h or 400 mg IV q24h',
      severe: '250–500 mg PO q24h',
      esrd: '250 mg PO q24h (dose after HD)',
    },
    route: 'PO (bioavailability 70–80%) or IV',
    halfLifeHours: 4,
  };

  calculate(patient: Patient): DoseResult {
    const result = super.calculate(patient);
    result.notes.push('Concentration-dependent: PK/PD target = AUC/MIC ≥125; Cmax/MIC ≥8-10');
    result.notes.push('Pseudomonas UTI/prostatitis: preferred; pneumonia/bacteremia: use higher dose (750 mg q12h)');
    result.notes.push('Anthrax: 500 mg PO q12h × 60 days (inhalation anthrax post-exposure prophylaxis)');
    return result;
  }
}

function main() {
  const cipro = new Ciprofloxacin();
  cipro.printProfile();

  const patient: Patient = { weightKg: 75, renalFunction: 'normal' };
  const dose = cipro.calculate(patient);
  console.log('\nDosing for 75 kg, normal renal function:');
  console.log(`  Dose: ${dose.dose}`);
  dose.notes.forEach(n => console.log(`  Note: ${n}`));
}

main();
