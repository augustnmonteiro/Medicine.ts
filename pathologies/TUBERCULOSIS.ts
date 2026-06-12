import { Pathology, TreatmentRegimen, printPathologyProfile } from './pathology';
import { Rifampin } from '../medications/antibiotics/rifamycins/RIFAMPIN';
import { Isoniazid } from '../medications/antibiotics/hydrazides/ISONIAZID';
import { Pyrazinamide } from '../medications/antibiotics/pyrazinamides/PYRAZINAMIDE';
import { Ethambutol } from '../medications/antibiotics/ethambutol/ETHAMBUTOL';

const patient = { weightKg: 70, renalFunction: 'normal' as const };

const tuberculosis: Pathology = {
  name: 'Pulmonary Tuberculosis',
  causativeOrganism: 'Mycobacterium tuberculosis (acid-fast bacillus, obligate aerobe)',
  pathogenesis: 'Inhaled droplet nuclei (<5 μm) reach alveoli → ingested by alveolar macrophages → survive by inhibiting phagolysosome fusion (LiY gene) → granuloma formed (caseous necrosis at center) → latent vs active disease determined by immune status; reactivation in immunocompromised',

  diagnosticCriteria: {
    clinical: [
      'Productive cough >2 weeks',
      'Night sweats, weight loss, fatigue (constitutional symptoms)',
      'Hemoptysis (cavitary disease)',
      'Low-grade fever',
    ],
    laboratory: [
      'AFB smear and culture (gold standard; culture takes 4–6 weeks)',
      'NAAT (GeneXpert MTB/RIF) — rapid detection + rifampin resistance',
      'TST (tuberculin skin test) or IGRA (interferon-gamma release assay)',
      'CBC: lymphocytosis, anemia of chronic disease',
    ],
    imaging: [
      'CXR: upper lobe cavitary lesion, infiltrates, Ghon complex (primary TB)',
      'CT: tree-in-bud pattern, consolidation, mediastinal lymphadenopathy',
    ],
  },

  treatmentRegimens: [
    {
      medication: new Rifampin(),
      patient,
      indication: 'RIPE Phase 1 (months 1–2)',
      durationWeeks: 8,
      getDose() { return this.medication.calculate(this.patient); },
    },
    {
      medication: new Isoniazid(),
      patient,
      indication: 'RIPE Phase 1 + RI Phase 2 (months 1–6 total)',
      durationWeeks: 26,
      getDose() { return this.medication.calculate(this.patient); },
    },
    {
      medication: new Pyrazinamide(),
      patient,
      indication: 'RIPE Phase 1 only (months 1–2)',
      durationWeeks: 8,
      getDose() { return this.medication.calculate(this.patient); },
    },
    {
      medication: new Ethambutol(),
      patient,
      indication: 'RIPE Phase 1 — protect against INH resistance (months 1–2)',
      durationWeeks: 8,
      getDose() { return this.medication.calculate(this.patient); },
    },
  ],

  complications: [
    'MDR-TB (resistant to at least INH + RIF) — requires 18–20 months of therapy',
    'XDR-TB (MDR + fluoroquinolone + injectable resistance)',
    'Miliary TB (hematogenous dissemination — small millet-seed lesions on CXR)',
    'TB meningitis (high mortality, requires dexamethasone)',
    'Pericarditis, Pott\'s disease (vertebral osteomyelitis)',
    'Reactivation in TNF-inhibitor therapy (screen with IGRA/TST before biologic start)',
  ],

  printProfile() { printPathologyProfile(this); },
};

tuberculosis.printProfile();
