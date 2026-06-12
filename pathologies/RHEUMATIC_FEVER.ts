import { Pathology, printPathologyProfile } from './pathology';
import { PenicillinG } from '../medications/antibiotics/beta-lactams/PENICILLIN_G';

const patient = { weightKg: 45, renalFunction: 'normal' as const };

const rheumaticFever: Pathology = {
  name: 'Acute Rheumatic Fever (ARF)',
  causativeOrganism: 'Post-infectious immune response to Streptococcus pyogenes (GAS) — molecular mimicry (M protein ↔ cardiac myosin)',
  pathogenesis: 'GAS pharyngitis (NOT skin infection) → anti-M protein antibodies → cross-react with cardiac myosin, valve endothelium, brain basal ganglia (GM1 ganglioside) → Aschoff bodies (granulomatous carditis), migratory polyarthritis, chorea',

  diagnosticCriteria: {
    clinical: [
      'Jones Criteria (2026 revision) — MAJOR: Carditis (pancarditis — pericarditis, myocarditis, endocarditis), Polyarthritis (migratory, large joints), Chorea (Sydenham — purposeless movements), Erythema marginatum (ring-shaped rash, trunk), Subcutaneous nodules',
      'MINOR: Prolonged PR interval, elevated ESR/CRP, fever, arthralgias (only if arthritis not major criterion)',
      'Evidence of preceding GAS infection required (+ throat culture, RADT, or ↑ASO/anti-DNase B)',
      'Sydenham chorea: involuntary, purposeless, irregular movements (hand grip fluctuates = "milkmaid\'s grip")',
    ],
    laboratory: [
      'ASO titer: >200 Todd units (rises 3–6 weeks after pharyngitis)',
      'Anti-DNase B: more sensitive for skin infections; stays elevated longer',
      'ESR, CRP elevated',
      'CBC: leukocytosis',
      'ECG: prolonged PR interval (AV block — minor criterion)',
    ],
    imaging: [
      'Echo: mitral regurgitation (most common valve lesion — posterior leaflet), aortic regurgitation',
      'Clinical carditis + subclinical carditis on echo both count as major criterion',
    ],
  },

  treatmentRegimens: [
    {
      medication: new PenicillinG(),
      patient,
      indication: 'Eradicate residual GAS (treat active pharyngitis if present)',
      durationWeeks: 1,
      getDose() {
        const d = this.medication.calculate(this.patient);
        d.dose = 'Benzathine PCN G 1.2 MU IM × 1 dose';
        d.notes.push('Secondary prophylaxis (continuous): Benzathine PCN G 1.2 MU IM q3–4 weeks × 5–10 years (or until 21y)');
        d.notes.push('Carditis without residual: 5 years; Carditis with residual: 10 years or age 40 (whichever longer)');
        return d;
      },
    },
  ],

  complications: [
    'Valvular heart disease (RHD — Rheumatic Heart Disease): mitral stenosis after repeated episodes',
    'Cumulative valve damage: each recurrence worsens scarring → prophylaxis prevents this',
    'Heart failure from severe valvular disease',
    'Chronic Sydenham chorea (rare)',
    'Atrial fibrillation (mitral stenosis → left atrial dilation)',
  ],

  printProfile() { printPathologyProfile(this); },
};

rheumaticFever.printProfile();
