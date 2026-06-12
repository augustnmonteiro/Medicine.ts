import { Pathology, printPathologyProfile } from './pathology';
import { Nafcillin } from '../medications/antibiotics/beta-lactams/NAFCILLIN';
import { Vancomycin } from '../medications/antibiotics/glycopeptides/VANCOMYCIN';

const patient = { weightKg: 80, renalFunction: 'normal' as const };

const staph: Pathology = {
  name: 'Staphylococcal Skin and Soft Tissue Infection (SSTI)',
  causativeOrganism: 'Staphylococcus aureus (MSSA or MRSA); community-MRSA (USA300 strain) — PVL toxin producer',
  pathogenesis: 'Skin barrier breach → S. aureus inoculation → coagulase forms local fibrin wall → catalase neutralizes PMN ROS → Panton-Valentine Leukocidin (PVL) pore-forms and lyses neutrophils → tissue necrosis → abscess (pus = dead neutrophils); alpha-toxin + delta-toxin → dermonecrosis',

  diagnosticCriteria: {
    clinical: [
      'Furuncle (boil): single hair follicle abscess; Carbuncle: multiple interconnected furuncles',
      'Cellulitis: spreading non-purulent infection (no abscess) — usually strep, not staph',
      'Abscess: fluctuant, tender collection → drainage is treatment',
      'Impetigo: honey-crusted superficial lesions (exfoliatin toxin — ETA, ETB)',
      'Necrotizing fasciitis: severe pain out of proportion, crepitus, skin discoloration → surgical emergency',
    ],
    laboratory: [
      'Wound culture + susceptibility: MRSA vs MSSA determines antibiotic choice',
      'Blood cultures if systemic signs (fever, tachycardia, hypotension)',
      'CBC, CRP (systemic inflammatory response)',
      'Imaging if deep infection suspected: CT to detect fascial plane involvement',
    ],
    imaging: [
      'Ultrasound: point-of-care for abscess detection and guidance for drainage',
      'CT: deep tissue infection, necrotizing fasciitis (gas in fascial planes)',
      'MRI: myositis, osteomyelitis extension',
    ],
  },

  treatmentRegimens: [
    {
      medication: new Nafcillin(),
      patient,
      indication: 'MSSA — systemic infection (bacteremia, deep tissue, requires IV)',
      durationWeeks: 2,
      getDose() { return this.medication.calculate(this.patient); },
    },
    {
      medication: new Vancomycin(),
      patient,
      indication: 'MRSA — systemic infection or unknown susceptibility with risk factors',
      durationWeeks: 2,
      getDose() { return this.medication.calculate(this.patient); },
    },
  ],

  complications: [
    'Bacteremia and metastatic seeding (endocarditis, osteomyelitis, septic arthritis)',
    'Necrotizing fasciitis: 30–70% mortality without rapid surgical debridement',
    'Toxic Shock Syndrome (TSST-1 or exotoxin producing strains)',
    'Scalded Skin Syndrome (Ritter\'s disease): exfoliatin A/B cleave desmoglein-1 → superficial skin separation',
    'Recurrence: decolonization with mupirocin nasal ointment + chlorhexidine washes (MRSA household clusters)',
  ],

  printProfile() { printPathologyProfile(this); },
};

staph.printProfile();
