import { Pathology, printPathologyProfile } from './pathology';
import { Tenofovir } from '../medications/antivirals/nucleoside-analogues/TENOFOVIR';

const patient = { weightKg: 70, renalFunction: 'normal' as const };

const hivAids: Pathology = {
  name: 'HIV/AIDS',
  causativeOrganism: 'Human Immunodeficiency Virus type 1 (HIV-1) — Retroviridae, Lentivirus; ssRNA(+), enveloped',
  pathogenesis: 'gp120 binds CD4 + CCR5/CXCR4 → gp41 fusion → reverse transcription → integration (provirus) → CD4+ T cell destruction (cytopathic + CTL-mediated) → progressive immunodeficiency → CD4 <200/μL = AIDS; opportunistic infections emerge',

  diagnosticCriteria: {
    clinical: [
      'Acute HIV (2–4 weeks post-exposure): mononucleosis-like syndrome — fever, LAD, rash, pharyngitis',
      'Asymptomatic phase: years to decades (average 10y without ART)',
      'AIDS-defining conditions: PCP, CMV retinitis, Cryptococcus, Toxoplasma, MAC, Kaposi sarcoma, wasting',
      'CD4 <200: PCP, Histoplasma, Coccidioides risk',
      'CD4 <100: Cryptococcus, Toxoplasma, CMV, MAC risk',
    ],
    laboratory: [
      'HIV-1/2 Ab/Ag combination test (4th gen): detects p24 antigen (earlier) + antibodies',
      'Western blot or HIV RNA NAAT for confirmation',
      'CD4 count and HIV RNA viral load at diagnosis and on ART',
      'Resistance testing (genotype) before starting ART',
      'CBC, LFTs, BMP, STI screen, TB IGRA/TST',
    ],
    imaging: [
      'CXR: PCP → bilateral interstitial infiltrates; CMV → retinal lesions on fundoscopy',
      'CT head: Toxoplasma → ring-enhancing lesions; PML → non-enhancing white matter lesions',
    ],
  },

  treatmentRegimens: [
    {
      medication: new Tenofovir(),
      patient,
      indication: 'ART backbone (NRTI component) — combined with emtricitabine + INSTI (dolutegravir preferred)',
      durationWeeks: Infinity,
      getDose() { return this.medication.calculate(this.patient); },
    },
  ],

  complications: [
    'Immune Reconstitution Inflammatory Syndrome (IRIS): paradoxical worsening 2–8 weeks after ART start',
    'OI prophylaxis thresholds: CD4 <200 → TMP-SMX (PCP); <100 → TMP-SMX adds Toxoplasma; <50 → azithromycin (MAC)',
    'Metabolic: dyslipidemia (PIs), insulin resistance, bone loss',
    'Cardiovascular: 2× atherosclerosis risk (chronic inflammation + dyslipidemia)',
    'Malignancy: AIDS-defining (Kaposi, NHL, invasive cervical Ca); non-AIDS-defining (lung, liver, anal Ca)',
    'Neurocognitive: HIV-associated neurocognitive disorder (HAND), HIV encephalopathy',
  ],

  printProfile() { printPathologyProfile(this); },
};

hivAids.printProfile();
