// streptococcus.ts — Gram-positive cocci in chains, catalase-negative.
//
// Streptococcus and Staphylococcus look similar under the microscope (both gram+, cocci),
// but one test separates the genera: catalase. Add H2O2 — bubbles means Staphylococcus,
// silence means Streptococcus. From there, two classification systems run in parallel:
//
//   Hemolysis (what the colony does to red blood cells on agar):
//     beta  = complete lysis → clear halo
//     alpha = partial lysis  → green halo (hemoglobin oxidized to methemoglobin)
//     gamma = no lysis
//
//   Lancefield grouping (serological — carbohydrate antigen on the cell wall):
//     Group A, B, D, etc. — used mainly for beta-hemolytic strep

import { EnzymeTest, ClinicalProfile } from './core';
import { GramPositiveBacterium } from './gram';

export type LancefieldGroup = 'A' | 'B' | 'D' | 'none';
export type HemolysisType = 'alpha' | 'beta' | 'gamma';

// -------------------------------------------------------------------
// Abstract base
// -------------------------------------------------------------------
export abstract class Streptococcus extends GramPositiveBacterium {
  readonly morphology = 'cocci' as const;
  readonly arrangement = 'chain' as const; // "streptos" = twisted chain in Greek
  readonly oxygenRequirement = 'facultative' as const;

  // No catalase — this is what tells you "not Staphylococcus"
  readonly enzymeTests: EnzymeTest & { isCatalase: false } = { isCatalase: false };

  abstract readonly hemolysis: HemolysisType;
  abstract readonly lancefieldGroup: LancefieldGroup;
}

// -------------------------------------------------------------------
// Group A Streptococcus (GAS) — S. pyogenes
// -------------------------------------------------------------------
export class StreptPyogenes extends Streptococcus {
  readonly name = 'Streptococcus pyogenes (Group A Streptococcus, GAS)';
  readonly hemolysis = 'beta' as const; // complete lysis — the "aggressive" phenotype
  readonly lancefieldGroup = 'A' as const;

  readonly clinicalProfile: ClinicalProfile = {
    diseases: [
      'Pharyngitis ("strep throat") — most common bacterial cause in children',
      'Scarlet fever — pharyngitis + erythrogenic toxin → diffuse sandpaper rash',
      'Impetigo — superficial skin; honey-crusted lesions',
      'Necrotizing fasciitis ("flesh-eating bacteria") — deep tissue; surgical emergency',
      'Streptococcal toxic shock syndrome (strepTSS) — similar mechanism to TSST-1',
      // Non-suppurative sequelae (immune-mediated, not direct infection):
      'Rheumatic fever — molecular mimicry: anti-strep antibodies cross-react with cardiac valves',
      'Post-streptococcal glomerulonephritis (PSGN) — immune complex deposition in kidneys',
    ],
    transmission: ['Respiratory droplets (pharyngitis)', 'Direct contact (skin infections)'],
    virulenceFactors: [
      'M protein — antiphagocytic; structural similarity to cardiac myosin (→ rheumatic fever)',
      'Streptolysin O (SLO) — oxygen-labile hemolysin; immunogenic → ASO titer rises',
      'Streptolysin S (SLS) — oxygen-stable; causes beta-hemolysis on agar',
      'Streptokinase — dissolves clots, enabling tissue spread',
      'Hyaluronic acid capsule — mimics host tissue, hides from immune recognition',
      'Pyrogenic exotoxins A/C — superantigens → strepTSS',
    ],
    treatmentNotes: 'Penicillin G or amoxicillin (no known resistance). ' +
      'Treat pharyngitis promptly to prevent rheumatic fever (10-day course). ' +
      'PSGN cannot be prevented by treatment — it is immune-mediated.',
  };

  // ASO (anti-streptolysin O) titer — serological evidence of recent GAS infection
  // Rises 1–3 weeks after infection; used to diagnose rheumatic fever or PSGN retrospectively
  asoTiterInterpretation(titer: number): string {
    if (titer > 200) return 'Elevated — evidence of recent GAS infection';
    if (titer > 100) return 'Borderline — consider repeat in 2 weeks';
    return 'Normal — no recent GAS infection (or too early/too late to test)';
  }
}

// -------------------------------------------------------------------
// Group B Streptococcus (GBS) — S. agalactiae
// -------------------------------------------------------------------
export class StreptAgalactiae extends Streptococcus {
  readonly name = 'Streptococcus agalactiae (Group B Streptococcus, GBS)';
  readonly hemolysis = 'beta' as const;
  readonly lancefieldGroup = 'B' as const;

  readonly clinicalProfile: ClinicalProfile = {
    diseases: [
      'Neonatal sepsis (early-onset: 0–7 days; most serious)',
      'Neonatal meningitis (early-onset; high mortality and neurological sequelae)',
      'Late-onset neonatal infection (7–90 days; meningitis predominates)',
      'UTI and bacteremia in pregnant women',
      'Invasive disease in elderly and immunocompromised adults',
    ],
    transmission: [
      'Vertical transmission: maternal genital colonization (10–30%) → infant at delivery',
      'Community acquisition in adults',
    ],
    virulenceFactors: [
      'Polysaccharide capsule — antiphagocytic; basis for vaccine antigens',
      'CAMP factor — enhances S. aureus beta-hemolysin; CAMP test used for ID',
      'Sialic acid on capsule — mimics host, inhibits complement',
    ],
    treatmentNotes: 'Penicillin G (treatment and intrapartum prophylaxis). ' +
      'Screen pregnant women at 35–37 weeks; treat GBS+ mothers during labor.',
  };

  // CAMP test: GBS produces a factor that enhances S. aureus beta-hemolysin
  // On agar: a half-moon shaped enhanced lysis zone where the two organisms meet
  campTestResult(): string {
    return 'CAMP factor POSITIVE — arrowhead (half-moon) enhanced hemolysis adjacent to S. aureus streak';
  }
}

// -------------------------------------------------------------------
// S. pneumoniae — alpha-hemolytic, the leading cause of community pneumonia
// -------------------------------------------------------------------
export class StreptPneumoniae extends Streptococcus {
  readonly name = 'Streptococcus pneumoniae (Pneumococcus)';
  readonly hemolysis = 'alpha' as const; // partial lysis → green halo
  readonly lancefieldGroup = 'none' as const; // not Lancefield-grouped

  readonly clinicalProfile: ClinicalProfile = {
    diseases: [
      'Community-acquired pneumonia (CAP) — most common bacterial cause in adults',
      'Meningitis — most common bacterial cause in adults; high mortality',
      'Sinusitis and otitis media — most common bacterial cause in children',
      'Bacteremia/sepsis — especially in asplenic patients (no spleen = no opsonization)',
    ],
    transmission: ['Respiratory droplets', 'Endogenous spread from nasopharynx (normal flora)'],
    virulenceFactors: [
      'Polysaccharide capsule — primary virulence factor; >90 serotypes; antiphagocytic',
      'IgA protease — cleaves secretory IgA, disabling mucosal immunity',
      'Pneumolysin — pore-forming toxin; damages host cells',
      'Phosphorylcholine on surface — binds platelet-activating factor receptor on lung cells',
    ],
    treatmentNotes: 'Penicillin or amoxicillin for susceptible strains. ' +
      'Ceftriaxone + vancomycin for meningitis (pending sensitivities). ' +
      'Vaccines: PCV13 (conjugate, for children), PPSV23 (polysaccharide, for adults 65+).',
  };

  // Two tests are specific to pneumococcus among alpha-hemolytic strep:
  // 1. Optochin (P disc) sensitivity — S. pneumoniae inhibited; viridans group resistant
  // 2. Bile solubility — pneumococcus has autolysin activated by bile salts; viridans group intact
  diffFromViridans(optochinSensitive: boolean, bileSoluble: boolean): string {
    if (optochinSensitive && bileSoluble) {
      return 'S. pneumoniae confirmed — optochin-sensitive AND bile-soluble';
    }
    if (!optochinSensitive && !bileSoluble) {
      return 'Viridans group streptococcus — optochin-resistant AND bile-insoluble';
    }
    return 'Discordant results — repeat testing or use alternative methods';
  }
}

// -------------------------------------------------------------------
// Viridans group — alpha-hemolytic, optochin-resistant, endocarditis specialists
// -------------------------------------------------------------------
export class ViridansStrep extends Streptococcus {
  readonly name: string;
  readonly hemolysis = 'alpha' as const;
  readonly lancefieldGroup = 'none' as const;

  constructor(speciesName = 'Streptococcus viridans group') {
    super();
    this.name = speciesName;
  }

  readonly clinicalProfile: ClinicalProfile = {
    diseases: [
      'Subacute bacterial endocarditis (SBE) — insidious onset; damaged valves are the landing pad',
      'Dental abscess',
      'Brain abscess (S. intermedius group)',
      'Bacteremia after dental procedures',
    ],
    transmission: ['Endogenous — oral flora entering bloodstream during dental manipulation'],
    virulenceFactors: [
      'Dextran production — sticky glucan polymer; facilitates adhesion to fibrin-platelet clots on valves',
      'Intrinsic low virulence — causes subacute, not acute endocarditis',
    ],
    treatmentNotes: 'Penicillin + gentamicin (synergy) for 2–4 weeks for endocarditis. ' +
      'Prophylaxis with amoxicillin before dental procedures in high-risk valve patients ' +
      '(prosthetic valves, prior endocarditis, certain congenital heart defects).',
  };

  // Endocarditis risk stratification: dental procedure + abnormal valve = high risk
  endocarditisRisk(hasDamagedValve: boolean, recentDentalProcedure: boolean): string {
    if (hasDamagedValve && recentDentalProcedure) {
      return 'HIGH RISK — damaged valve + dental procedure = classic SBE setup';
    }
    if (hasDamagedValve) {
      return 'MODERATE RISK — existing valve disease; monitor for fever and new murmur';
    }
    return 'Low risk — normal valve anatomy';
  }
}

// -------------------------------------------------------------------
// Identification key
// -------------------------------------------------------------------
function identifyStrep(isolate: Streptococcus): string {
  // Catalase-negative + gram+ cocci in chains = Streptococcus genus confirmed

  if (isolate.hemolysis === 'beta') {
    if (isolate.lancefieldGroup === 'A') return 'S. pyogenes (GAS) — beta-hemo, Group A, bacitracin-sensitive';
    if (isolate.lancefieldGroup === 'B') return 'S. agalactiae (GBS) — beta-hemo, Group B, CAMP+';
    return `Beta-hemolytic strep, group ${isolate.lancefieldGroup} — further testing needed`;
  }

  if (isolate.hemolysis === 'alpha') {
    // For alpha-hemolytic: optochin and bile solubility are the discriminants
    return 'Alpha-hemolytic strep → run optochin disc and bile solubility: ' +
      'sensitive+soluble = pneumococcus; resistant+insoluble = viridans';
  }

  return 'Gamma-hemolytic (no hemolysis) — consider Enterococcus or non-pathogenic strep';
}

// -------------------------------------------------------------------
// main()
// -------------------------------------------------------------------
function main() {
  const isolates: Streptococcus[] = [
    new StreptPyogenes(),
    new StreptAgalactiae(),
    new StreptPneumoniae(),
    new ViridansStrep('Streptococcus mutans'),
  ];

  console.log('=== Streptococcus: Identification Tree ===\n');
  console.log('All streptococci: Gram-positive, cocci, chains, catalase-NEGATIVE\n');

  for (const isolate of isolates) {
    console.log(`--- ${isolate.name} ---`);
    console.log('Hemolysis:', isolate.hemolysis);
    console.log('Lancefield:', isolate.lancefieldGroup);
    console.log('Lab path:', identifyStrep(isolate));
    console.log('Key diseases:', isolate.causedDiseases().slice(0, 2).join('; '));
    console.log('Treatment:', isolate.treatWith());
    console.log();
  }

  // Demonstrate specific clinical methods
  console.log('--- S. pyogenes: ASO titer ---');
  const pyogenes = new StreptPyogenes();
  console.log('Titer 250:', pyogenes.asoTiterInterpretation(250));
  console.log('Titer 80:', pyogenes.asoTiterInterpretation(80));

  console.log('\n--- S. pneumoniae vs. Viridans differentiation ---');
  const pneumo = new StreptPneumoniae();
  console.log('Optochin-S + bile-soluble:', pneumo.diffFromViridans(true, true));
  console.log('Optochin-R + bile-insoluble:', pneumo.diffFromViridans(false, false));

  console.log('\n--- Viridans: endocarditis risk ---');
  const viridans = new ViridansStrep();
  console.log('Damaged valve + dental:', viridans.endocarditisRisk(true, true));
  console.log('Healthy valve, no dental:', viridans.endocarditisRisk(false, false));
}

main();
