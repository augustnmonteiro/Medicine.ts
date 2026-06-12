// staphylococcus.ts — Gram-positive cocci in clusters, catalase-positive.
//
// The genus Staphylococcus is split by one test: coagulase.
// Think of coagulase as the "admin flag" — only S. aureus has it set to true,
// and it's the single discriminant that separates the dangerous pathogen from
// the opportunists. The lab tree is exactly two branches.

import { EnzymeTest, ClinicalProfile } from './core';
import { GramPositiveBacterium } from './gram';

// -------------------------------------------------------------------
// Abstract base — all staph share these properties
// -------------------------------------------------------------------
export abstract class Staphylococcus extends GramPositiveBacterium {
  readonly morphology = 'cocci' as const;
  readonly arrangement = 'cluster' as const; // "staphyle" = bunch of grapes in Greek
  readonly oxygenRequirement = 'facultative' as const;

  // All staphylococci are catalase-positive — this is what distinguishes them from Streptococcus
  // Catalase breaks H2O2 → H2O + O2; drop H2O2 on the colony, bubbles = catalase-positive
  abstract readonly enzymeTests: EnzymeTest & { isCatalase: true };

  // The master discriminant of the genus
  abstract readonly isCoagulase: boolean;

  identifyBranch(): 'coagulase-positive' | 'coagulase-negative (CoNS)' {
    return this.isCoagulase ? 'coagulase-positive' : 'coagulase-negative (CoNS)';
  }

  // Novobiocin sensitivity splits the CoNS (coagulase-negative staphylococci) into two species
  abstract readonly isNovobiocinSensitive: boolean | 'not-applicable';
}

// -------------------------------------------------------------------
// S. aureus — the coagulase-positive species
// -------------------------------------------------------------------
export class StaphAureus extends Staphylococcus {
  readonly name = 'Staphylococcus aureus';
  readonly isCoagulase = true; // "aureus" = gold; golden yellow pigment on agar
  readonly isNovobiocinSensitive = 'not-applicable' as const; // only tested in CoNS
  readonly enzymeTests: EnzymeTest & { isCatalase: true } = {
    isCatalase: true,
    isCoagulase: true,
  };

  readonly clinicalProfile: ClinicalProfile = {
    diseases: [
      'Skin/soft tissue infections (furuncles, carbuncles, cellulitis)',
      'Bacteremia and endocarditis (tricuspid → IV drug users; mitral/aortic → hematogenous)',
      'Food poisoning (heat-stable enterotoxin — preformed; no live bacteria needed)',
      'Toxic shock syndrome (TSST-1 acts as superantigen → massive T-cell activation)',
      'Pneumonia (post-influenza)',
      'Osteomyelitis',
    ],
    transmission: ['Contact (skin-to-skin, fomites)', 'Nasal carriage (30% of population)'],
    virulenceFactors: [
      'Protein A — binds IgG Fc region backwards, blocking opsonization',
      'Coagulase — clots fibrinogen around the bacterium, hiding it from phagocytes',
      'TSST-1 — superantigen: bridges MHC II and TCR non-specifically → cytokine storm',
      'PVL (Panton-Valentine leukocidin) — punches holes in neutrophil membranes',
      'Catalase — neutralizes the neutrophil\'s H2O2 weapon',
    ],
    treatmentNotes: 'MSSA: nafcillin or oxacillin. MRSA: vancomycin or daptomycin. ' +
      'MRSA = mecA gene encodes PBP2a, a penicillin-binding protein with low affinity for all beta-lactams.',
  };

  // MRSA check: mecA gene product (PBP2a) has altered PBP target — beta-lactams can't bind
  checkMRSA(mecAPresent: boolean): string {
    return mecAPresent
      ? 'MRSA — PBP2a (mecA product) has low beta-lactam affinity; use vancomycin'
      : 'MSSA — normal PBP targets; nafcillin/oxacillin effective';
  }
}

// -------------------------------------------------------------------
// S. epidermidis — CoNS, novobiocin-sensitive, biofilm specialist
// -------------------------------------------------------------------
export class StaphEpidermidis extends Staphylococcus {
  readonly name = 'Staphylococcus epidermidis';
  readonly isCoagulase = false;
  readonly isNovobiocinSensitive = true; // sensitive = susceptible to novobiocin disc
  readonly enzymeTests: EnzymeTest & { isCatalase: true } = {
    isCatalase: true,
    isCoagulase: false,
  };

  readonly clinicalProfile: ClinicalProfile = {
    diseases: [
      'Prosthetic valve endocarditis',
      'Catheter-related bloodstream infections',
      'Prosthetic joint infections',
      'Neonatal sepsis (low birthweight, NICU)',
    ],
    transmission: ['Skin flora contamination during device insertion'],
    virulenceFactors: [
      'Biofilm (polysaccharide intercellular adhesin) — device surfaces; antibiotic penetration near-zero inside biofilm',
      'Urease — not a major weapon, but helps in urinary tract',
    ],
    treatmentNotes: 'Vancomycin (most strains are methicillin-resistant). Device removal is often required — ' +
      'biofilm physically shields bacteria from antibiotics and phagocytes.',
  };

  // Common blood culture contaminant — the challenge is knowing when it's real
  assessClinicalSignificance(numberOfPositiveBottles: number, hasDevice: boolean): string {
    if (numberOfPositiveBottles >= 2 && hasDevice) {
      return 'Likely TRUE pathogen — multiple bottles + device present';
    }
    if (numberOfPositiveBottles === 1 && !hasDevice) {
      return 'Likely CONTAMINANT — single bottle, no device; repeat culture';
    }
    return 'Ambiguous — clinical context required (fever, WBC, device, repeat cultures)';
  }
}

// -------------------------------------------------------------------
// S. saprophyticus — CoNS, novobiocin-resistant, UTI pathogen
// -------------------------------------------------------------------
export class StaphSaprophyticus extends Staphylococcus {
  readonly name = 'Staphylococcus saprophyticus';
  readonly isCoagulase = false;
  readonly isNovobiocinSensitive = false; // resistant = key differentiator from S. epidermidis
  readonly enzymeTests: EnzymeTest & { isCatalase: true } = {
    isCatalase: true,
    isCoagulase: false,
  };

  readonly clinicalProfile: ClinicalProfile = {
    diseases: [
      'UTI in sexually active young women (second only to E. coli)',
    ],
    transmission: ['Perineal/periurethral colonization; sexual activity increases risk'],
    virulenceFactors: [
      'Urease — splits urea → NH3, alkalinizes urine → struvite stone formation',
      'Surface adhesins (SSP-1, SSP-2) — attach to uroepithelium',
      'Novobiocin resistance — distinguishes it from S. epidermidis on lab disk',
    ],
    treatmentNotes: 'TMP-SMX or nitrofurantoin. Usually uncomplicated; short course (3–5 days).',
  };
}

// -------------------------------------------------------------------
// Identification tree — mirrors the actual lab algorithm
// -------------------------------------------------------------------
function identifyStaph(isolate: Staphylococcus): string {
  // Step 1: all staph are gram-positive cocci in clusters, catalase-positive
  // Step 2: coagulase test splits the genus
  if (isolate.isCoagulase) {
    return `${isolate.name} — coagulase POSITIVE → S. aureus (only species in the genus that is coagulase+)`;
  }
  // Step 3: novobiocin disk differentiates the two major CoNS species
  if (isolate.isNovobiocinSensitive === true) {
    return `${isolate.name} — coagulase NEGATIVE, novobiocin SENSITIVE → S. epidermidis`;
  }
  if (isolate.isNovobiocinSensitive === false) {
    return `${isolate.name} — coagulase NEGATIVE, novobiocin RESISTANT → S. saprophyticus`;
  }
  return `${isolate.name} — identification incomplete`;
}

// -------------------------------------------------------------------
// main() — run the identification algorithm against all three species
// -------------------------------------------------------------------
function main() {
  const isolates: Staphylococcus[] = [
    new StaphAureus(),
    new StaphEpidermidis(),
    new StaphSaprophyticus(),
  ];

  console.log('=== Staphylococcus: Identification Tree ===\n');
  console.log('All staphylococci are: Gram-positive, cocci, clusters, catalase-positive\n');
  console.log('The algorithm after that:\n');
  console.log('  coagulase? ──YES──> S. aureus');
  console.log('             └─NO──> CoNS ─ novobiocin sensitive? ──YES──> S. epidermidis');
  console.log('                                                   └──NO──> S. saprophyticus\n');

  for (const isolate of isolates) {
    console.log(`--- ${isolate.name} ---`);
    console.log('Branch:', isolate.identifyBranch());
    console.log('Lab ID:', identifyStaph(isolate));
    console.log('Diseases:', isolate.causedDiseases().join('; '));
    console.log('Treatment:', isolate.treatWith());
    console.log();
  }

  // Demonstrate the MRSA check
  const aureus = new StaphAureus();
  console.log('--- MRSA check ---');
  console.log(aureus.checkMRSA(false));
  console.log(aureus.checkMRSA(true));

  // Demonstrate contamination assessment for epidermidis
  const epi = new StaphEpidermidis();
  console.log('\n--- S. epidermidis: contamination vs. pathogen ---');
  console.log('1 bottle, no device:', epi.assessClinicalSignificance(1, false));
  console.log('2 bottles, with PICC:', epi.assessClinicalSignificance(2, true));
}

main();
