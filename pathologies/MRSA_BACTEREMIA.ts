import { Pathology, printPathologyProfile } from './pathology';
import { Vancomycin } from '../medications/antibiotics/glycopeptides/VANCOMYCIN';

const patient = { weightKg: 80, renalFunction: 'normal' as const };

const mrsaBacteremia: Pathology = {
  name: 'MRSA Bacteremia',
  causativeOrganism: 'Staphylococcus aureus (methicillin-resistant — mecA gene → PBP2a, low beta-lactam affinity)',
  pathogenesis: 'Skin/IV catheter breach → bacteremia → coagulase forms fibrin cloak → evades phagocytosis → metastatic seeding: endocarditis (tricuspid in IVDU, aortic/mitral hematogenously), osteomyelitis, septic emboli, epidural abscess',

  diagnosticCriteria: {
    clinical: [
      'Fever, rigors, hemodynamic instability',
      'Source: IV catheter, skin/soft tissue, prosthetic material',
      'Septic emboli: Janeway lesions (painless, palms/soles), Osler nodes (painful, fingertips)',
    ],
    laboratory: [
      'Blood cultures ×2 sets: gram-positive cocci in clusters → S. aureus',
      'MRSA: oxacillin MIC ≥4 μg/mL or mecA gene PCR positive',
      'Vancomycin MIC: ≥2 μg/mL → "MIC creep" → higher treatment failure',
      'Repeat blood cultures at 48–72h to document clearance',
    ],
    imaging: [
      'Echo (TEE preferred over TTE): rule out endocarditis — required for all S. aureus bacteremia',
      'MRI spine if back pain or bacteremia >72h — epidural abscess',
      'PET-CT or tagged WBC scan: metastatic foci',
    ],
  },

  treatmentRegimens: [
    {
      medication: new Vancomycin(),
      patient,
      indication: 'MRSA bacteremia — AUC-guided therapy',
      durationWeeks: 6,
      getDose() { return this.medication.calculate(this.patient); },
    },
  ],

  complications: [
    'Endocarditis: 4–6 weeks IV antibiotics (6 weeks if prosthetic valve)',
    'Persistent bacteremia (>3 days): source control failure, endocarditis, embolic seeding',
    'Vancomycin treatment failure (MIC ≥2): consider daptomycin (6 mg/kg/day) or ceftaroline',
    'Hematogenous osteomyelitis: 4–6 weeks IV → oral step-down with TMP-SMX or linezolid',
    'Septic pulmonary emboli (IVDU tricuspid endocarditis): cavitary lung lesions',
    'MRSA tolerance to vancomycin (hVISA/VISA): rare but increasing',
  ],

  printProfile() { printPathologyProfile(this); },
};

mrsaBacteremia.printProfile();
