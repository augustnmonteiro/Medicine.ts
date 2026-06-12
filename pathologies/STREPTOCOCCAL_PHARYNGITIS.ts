import { Pathology, printPathologyProfile } from './pathology';
import { PenicillinG } from '../medications/antibiotics/beta-lactams/PENICILLIN_G';
import { Amoxicillin } from '../medications/antibiotics/beta-lactams/AMOXICILLIN';

const patient = { weightKg: 70, renalFunction: 'normal' as const };

const streptoPharyngitis: Pathology = {
  name: 'Streptococcal Pharyngitis (Strep Throat)',
  causativeOrganism: 'Streptococcus pyogenes (Group A Streptococcus — GAS)',
  pathogenesis: 'M protein + IgA protease evade mucosal immunity → GAS colonizes tonsillar crypts → Streptolysin S/O lyse epithelial cells → intense neutrophilic exudate → tonsillar exudate; streptokinase facilitates local spread; superantigen (SPEA, SPEC) production → scarlet fever rash',

  diagnosticCriteria: {
    clinical: [
      'Centor/McIsaac criteria: tonsillar exudate (+1), tender anterior cervical LAD (+1), fever >38°C (+1), absence of cough (+1), age 3-14 (+1)',
      'Sudden onset sore throat, odynophagia',
      'Scarlet fever: sandpaper rash, strawberry tongue, Pastia lines (antecubital/groin)',
      'Absence of: cough, rhinorrhea, conjunctivitis (suggests viral, not GAS)',
    ],
    laboratory: [
      'Rapid antigen detection test (RADT): sensitivity 70–90%, specificity >95%',
      'Throat culture: gold standard (sensitivity >90%); backup if RADT negative',
      'ASO titer: useful for Rheumatic Fever diagnosis retrospectively',
    ],
    imaging: [],
  },

  treatmentRegimens: [
    {
      medication: new Amoxicillin(),
      patient,
      indication: 'First-line (preferred over PCN G for compliance — once daily option)',
      durationWeeks: 1,
      getDose() { return this.medication.calculate(this.patient); },
    },
    {
      medication: new PenicillinG(),
      patient,
      indication: 'Penicillin G IM (benzathine PCN — single dose for compliance assurance)',
      durationWeeks: 1,
      getDose() {
        const d = this.medication.calculate(this.patient);
        d.dose = 'Benzathine PCN G 1.2 MU IM × 1 dose';
        d.notes.push('Single-dose IM: eliminates compliance concern; useful for RF prophylaxis');
        return d;
      },
    },
  ],

  complications: [
    'Peritonsillar abscess (quinsy): unilateral uvular deviation, muffled voice → drainage required',
    'Rheumatic Fever: Jones criteria (2 major or 1 major + 2 minor); treat to prevent',
    'Post-streptococcal glomerulonephritis: Cola-colored urine 1–3 weeks after pharyngitis (anti-DNase B elevated)',
    'Otitis media, sinusitis (direct spread)',
    'Scarlet fever (if erythrogenic toxin SPEA/SPEC producing strain)',
  ],

  printProfile() { printPathologyProfile(this); },
};

streptoPharyngitis.printProfile();
