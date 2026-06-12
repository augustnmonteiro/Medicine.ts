import { Pathology, printPathologyProfile } from './pathology';
import { Nafcillin } from '../medications/antibiotics/beta-lactams/NAFCILLIN';
import { Vancomycin } from '../medications/antibiotics/glycopeptides/VANCOMYCIN';

const patient = { weightKg: 75, renalFunction: 'normal' as const };

const endocarditis: Pathology = {
  name: 'Infective Endocarditis (IE)',
  causativeOrganism: 'S. aureus (most common native valve, IVDU), Viridans Streptococci (dental, subacute), Enterococcus (GU procedures), HACEK organisms (gram-neg), S. bovis (colon cancer association)',
  pathogenesis: 'Turbulent blood flow (valve disease, prosthetic) → endothelial damage → platelet-fibrin thrombus (NBTE) → bacteremia seeds NBTE → vegetation forms → coagulase (S. aureus) or polysaccharide capsule (VGS) promotes adherence → embolic phenomena + local valve destruction',

  diagnosticCriteria: {
    clinical: [
      'Modified Duke Criteria — MAJOR: ≥2 separate blood cultures positive for typical organism OR echo evidence of endocardial involvement (oscillating mass, abscess, new dehiscence)',
      'MINOR: predisposing condition, fever >38°C, vascular phenomena (Janeway lesions, septic emboli), immunologic phenomena (Osler nodes, Roth spots, positive RF), single positive culture',
      '2 major = definite; 1 major + 3 minor = definite; 1 major + 1 minor = possible',
      'Osler nodes: painful, fingertip (immune complex deposition); Janeway lesions: painless, palms/soles (septic emboli)',
    ],
    laboratory: [
      'Blood cultures ×3 sets (from different sites, before antibiotics): highest yield diagnostic test',
      'Echo: TTE (sensitivity 60%) → TEE (sensitivity 90%) — always get TEE if TTE negative and suspicion high',
      'CBC, CRP, ESR; Rheumatoid factor (positive in subacute IE)',
      'UA: hematuria (immune complex GN, emboli)',
      'PCR on vegetation tissue if culture-negative (Bartonella, Tropheryma whipplei)',
    ],
    imaging: [
      'TEE: vegetations, perivalvular abscess, fistula, prosthetic dehiscence',
      'CT head: silent cerebral emboli in 35–65% at diagnosis',
      'PET-CT: prosthetic valve IE — inflammation around valve',
    ],
  },

  treatmentRegimens: [
    {
      medication: new Nafcillin(),
      patient,
      indication: 'MSSA native valve endocarditis — 6 weeks IV',
      durationWeeks: 6,
      getDose() { return this.medication.calculate(this.patient); },
    },
    {
      medication: new Vancomycin(),
      patient,
      indication: 'MRSA or PCN-allergic native valve endocarditis — 6 weeks; prosthetic: + rifampin + gentamicin',
      durationWeeks: 6,
      getDose() { return this.medication.calculate(this.patient); },
    },
  ],

  complications: [
    'Perivalvular abscess (S. aureus): requires surgery → AV block on ECG in aortic IE = abscess until proven otherwise',
    'Embolic stroke: vegetation >10 mm or mobile → early surgery may be indicated',
    'Heart failure from valvular destruction: urgent surgery if acute regurgitation + hemodynamic compromise',
    'Mycotic aneurysm: septic embolus to vasa vasorum → intracranial aneurysm → subarachnoid hemorrhage',
    'Prosthetic valve endocarditis (PVE): early (<60d) = S. epidermidis; late = VGS; requires surgery + prolonged antibiotics',
    'S. bovis (S. gallolyticus) IE: must perform colonoscopy to rule out colon cancer (30–50% association)',
  ],

  printProfile() { printPathologyProfile(this); },
};

endocarditis.printProfile();
