import { Pathology, printPathologyProfile } from './pathology';
import { Caspofungin } from '../medications/antifungals/echinocandins/CASPOFUNGIN';
import { Fluconazole } from '../medications/antifungals/azoles/FLUCONAZOLE';

const patient = { weightKg: 75, renalFunction: 'normal' as const };

const candidiasis: Pathology = {
  name: 'Invasive Candidiasis (Candidemia)',
  causativeOrganism: 'Candida albicans (most common); C. glabrata (azole-resistant); C. krusei (intrinsically azole-resistant); C. auris (multidrug-resistant, emerging)',
  pathogenesis: 'Normal commensal in GI tract and vagina → breach of mucosal barrier (surgery, TPN, broad-spectrum antibiotics, central line) → bloodstream invasion → dissemination to eyes (endophthalmitis), kidneys, liver, spleen, heart (endocarditis); biofilm formation on catheters → persistent bacteremia',

  diagnosticCriteria: {
    clinical: [
      'Fever not responding to antibiotics in ICU patient with risk factors',
      'Risk factors: central venous catheter, TPN, broad-spectrum antibiotics, abdominal surgery, neutropenia, renal replacement therapy',
      'Candida endophthalmitis: fluffy white retinal lesions (fundoscopic exam mandatory for all candidemia)',
      'Hepatosplenic candidiasis (in recovered neutropenic patients): fever + RUQ pain + CT showing bull\'s-eye lesions',
    ],
    laboratory: [
      'Blood cultures (2 sets): positive in 50–70% — low sensitivity',
      'Beta-D-glucan (BDG): sensitivity 75–80% for invasive fungal infection (not specific for Candida)',
      'Species identification: MALDI-TOF or sequencing — critical for antifungal selection',
      'Susceptibility testing: required for non-albicans species',
    ],
    imaging: [
      'Echo: rule out Candida endocarditis in persistent candidemia',
      'CT abdomen: hepatosplenic lesions (neutropenic patient)',
      'Fundoscopy: mandatory (endophthalmitis changes duration of therapy)',
    ],
  },

  treatmentRegimens: [
    {
      medication: new Caspofungin(),
      patient,
      indication: 'Empiric first-line for candidemia (ICU, non-albicans suspected, hemodynamically unstable)',
      durationWeeks: 2,
      getDose() { return this.medication.calculate(this.patient); },
    },
    {
      medication: new Fluconazole(),
      patient,
      indication: 'Step-down once C. albicans confirmed susceptible and patient stable',
      durationWeeks: 2,
      getDose() {
        const d = this.medication.calculate(this.patient);
        d.dose = '400 mg PO/IV q24h (step-down from echinocandin)';
        return d;
      },
    },
  ],

  complications: [
    'Candida endophthalmitis: requires prolonged systemic antifungal + ophthalmology (intravitreal if vision-threatening)',
    'Candida endocarditis: requires surgical valve replacement + prolonged antifungal (≥6 weeks)',
    'Splenic/hepatic abscesses: prolonged antifungal; consider surgical drainage',
    'Catheter-related candidemia: REMOVE central line immediately — biofilm harbors persistent source',
    'C. auris candidemia: contact precautions, infection control outbreak risk, limited treatment options',
  ],

  printProfile() { printPathologyProfile(this); },
};

candidiasis.printProfile();
