import { Pathology, printPathologyProfile } from './pathology';
import { Oseltamivir } from '../medications/antivirals/neuraminidase-inhibitors/OSELTAMIVIR';

const patient = { weightKg: 70, renalFunction: 'normal' as const };

const influenza: Pathology = {
  name: 'Influenza',
  causativeOrganism: 'Influenza A (H1N1, H3N2) or Influenza B — Orthomyxoviridae; (-)RNA, segmented (8 segments), enveloped',
  pathogenesis: 'Hemagglutinin binds α2,6-sialic acid on URT epithelium → endocytosis → gp41-analogous HA2 fusion at low pH → RdRp cap-snatches host mRNA → replicates → neuraminidase cleaves sialic acid → virion release → epithelial cell death → mucociliary dysfunction → secondary bacterial invasion (S. aureus, S. pneumoniae, H. influenzae)',

  diagnosticCriteria: {
    clinical: [
      'Abrupt onset (hallmark) — distinguishes flu from common cold',
      'High fever (38.5–40°C), myalgias, headache, fatigue (prominent)',
      'Cough (usually non-productive), sore throat',
      'GI symptoms more common in children (vomiting, diarrhea)',
    ],
    laboratory: [
      'Rapid influenza diagnostic test (RIDT): sensitivity 50–70%; specificity >95%',
      'Molecular test (PCR): sensitivity >95%; preferred in hospitalized/high-risk',
      'Respiratory viral panel (BioFire): differentiates flu A/B + SARS-CoV-2 + RSV',
    ],
    imaging: [
      'CXR: usually normal or perihilar infiltrates',
      'CT: bilateral ground-glass opacities in severe influenza pneumonia',
    ],
  },

  treatmentRegimens: [
    {
      medication: new Oseltamivir(),
      patient,
      indication: 'Treat within 48h of symptom onset; always treat hospitalized patients',
      durationWeeks: 1,
      getDose() { return this.medication.calculate(this.patient); },
    },
  ],

  complications: [
    'Primary influenza pneumonia: severe hypoxemia, ARDS — especially pregnancy, obesity, immunosuppression',
    'Secondary bacterial pneumonia: S. aureus (MRSA/MSSA), S. pneumoniae, H. influenzae — days after initial improvement',
    'Myocarditis, pericarditis (rare)',
    'Neurologic: febrile seizures (children), encephalopathy',
    'Reye syndrome (aspirin + influenza in children → hepatic failure + encephalopathy — avoid aspirin <18y)',
    'Pandemic potential (H5N1, H7N9): high lethality, limited person-to-person spread currently',
  ],

  printProfile() { printPathologyProfile(this); },
};

influenza.printProfile();
