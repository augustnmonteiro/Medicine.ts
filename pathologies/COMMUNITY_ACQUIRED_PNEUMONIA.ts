import { Pathology, printPathologyProfile } from './pathology';
import { Ceftriaxone } from '../medications/antibiotics/beta-lactams/CEFTRIAXONE';

const patient = { weightKg: 75, renalFunction: 'normal' as const };

const cap: Pathology = {
  name: 'Community-Acquired Pneumonia (CAP)',
  causativeOrganism: 'S. pneumoniae (most common), H. influenzae, atypicals (Mycoplasma, Chlamydophila, Legionella), viruses (influenza, SARS-CoV-2)',
  pathogenesis: 'Aspiration of oropharyngeal flora or inhalation of aerosols → lower respiratory tract → IgA protease (pneumococcus) neutralizes mucosal defense → pneumolysin lyses alveolar cells → inflammatory exudate → consolidation → impaired gas exchange',

  diagnosticCriteria: {
    clinical: [
      'Cough (productive), fever, pleuritic chest pain',
      'Tachypnea, decreased breath sounds, egophony, dullness to percussion',
      'CURB-65 score: Confusion, Urea >19 mg/dL, RR ≥30, BP <90/60, Age ≥65 (2+ = hospitalize)',
    ],
    laboratory: [
      'CBC: leukocytosis with left shift (bacterial); lymphocytosis (viral/atypical)',
      'Pneumococcal urinary antigen (sensitivity 70–80% for S. pneumoniae)',
      'Legionella urinary antigen (sensitivity 70–90% for L. pneumophila serogroup 1)',
      'Sputum Gram stain and culture',
      'BMP: Na+ (hyponatremia in Legionella), LDH, creatinine',
    ],
    imaging: [
      'CXR: lobar consolidation (S. pneumoniae), interstitial infiltrates (atypicals), cavitation (S. aureus, Klebsiella)',
      'CT chest: more sensitive — ground-glass opacities (viral), dense consolidation',
    ],
  },

  treatmentRegimens: [
    {
      medication: new Ceftriaxone(),
      patient,
      indication: 'Hospitalized non-ICU CAP — beta-lactam backbone (+ azithromycin for atypicals)',
      durationWeeks: 1,
      getDose() { return this.medication.calculate(this.patient); },
    },
  ],

  complications: [
    'Parapneumonic effusion → empyema (requires drainage if pH <7.2, LDH >1000, glucose <60)',
    'Bacteremia (S. pneumoniae bacteremia → 20% mortality)',
    'Respiratory failure (ARDS) — ICU, mechanical ventilation',
    'Lung abscess (especially Klebsiella, S. aureus, anaerobes)',
    'Organizing pneumonia (BOOP): COP — steroid-responsive',
  ],

  printProfile() { printPathologyProfile(this); },
};

cap.printProfile();
