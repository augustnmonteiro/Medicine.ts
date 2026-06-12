import { Pathology, printPathologyProfile } from './pathology';
import { Voriconazole } from '../medications/antifungals/azoles/VORICONAZOLE';

const patient = { weightKg: 70, renalFunction: 'normal' as const };

const invasiveAspergillosis: Pathology = {
  name: 'Invasive Pulmonary Aspergillosis (IPA)',
  causativeOrganism: 'Aspergillus fumigatus (most common, 90%); A. flavus (sinuses, aflatoxin); A. niger (ear); A. terreus (amphotericin-resistant)',
  pathogenesis: 'Inhalation of conidia (2–3 μm) → alveoli → normally cleared by neutrophil oxidative burst and macrophage phagocytosis → in neutropenia/CGD: conidia germinate → hyphae → angioinvasion (hallmark) → tissue necrosis, infarction, pulmonary hemorrhage → dissemination to brain, kidney, liver; gliotoxin + catalase inhibit phagocyte killing',

  diagnosticCriteria: {
    clinical: [
      'Host factors: neutropenia (<500/μL >10 days), allogeneic HSCT, solid organ transplant, prolonged steroids, CGD',
      'Fever + new pulmonary infiltrates not responding to antibiotics',
      'Pleuritic chest pain, hemoptysis (angioinvasion + infarction)',
      'Sinusitis extending beyond sinus walls (angioinvasive — black eschar)',
    ],
    laboratory: [
      'Serum galactomannan (GM): sensitivity 71%, specificity 89% (best in neutropenic — less reliable on antifungal prophylaxis)',
      'Beta-D-glucan: sensitive but not specific for Aspergillus',
      'BAL galactomannan + culture: diagnostic if positive',
      'PCR (serum or BAL): improving sensitivity — component of EORTC/MSGERC criteria',
      'Culture: positive in only 10–30% of IPA (angioinvasion isolates organisms from circulation)',
    ],
    imaging: [
      'CT chest: halo sign (GGO surrounding nodule) = early IPA in neutropenic; air crescent sign = late (recovering neutrophils)',
      'Dense nodule or wedge-shaped consolidation (infarct pattern)',
    ],
  },

  treatmentRegimens: [
    {
      medication: new Voriconazole(),
      patient,
      indication: 'First-line therapy for IPA (VATS-2002 trial: superior to conventional AmB)',
      durationWeeks: 12,
      getDose() { return this.medication.calculate(this.patient); },
    },
  ],

  complications: [
    'Angioinvasive spread: CNS (fatal if untreated within hours/days), disseminated aspergillosis',
    'Hemoptysis: erosion of pulmonary vessel by hyphae → massive hemorrhage',
    'Aspergilloma: colonization of pre-existing cavity (e.g., old TB cavity) → "fungus ball" → hemoptysis (treat with itraconazole or surgery)',
    'Chronic pulmonary aspergillosis (CPA): in non-neutropenic, chronic lung disease — long-term azole',
    'Azole-resistant Aspergillus (TR34/L98H in cyp51A): emerging globally; test for resistance in treatment failure',
    'Prophylaxis: posaconazole (neutropenic AML/MDS or GVHD) or voriconazole (HSCT) prevents IPA',
  ],

  printProfile() { printPathologyProfile(this); },
};

invasiveAspergillosis.printProfile();
