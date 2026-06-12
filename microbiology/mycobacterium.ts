// mycobacterium.ts — The organisms that break the Gram stain.
//
// Mycobacteria have a wall so waxy — packed with mycolic acids and arabinogalactan —
// that crystal violet can't penetrate, and neither can most antibiotics.
// The solution: acid-fast staining (Ziehl-Neelsen). Hot carbol-fuchsin forces dye
// in; then a strong acid-alcohol decolorizer is applied. Normal cells lose the dye.
// Mycobacteria don't — their wall holds the red fuchsin. They are "acid-fast bacilli" (AFB).
//
// The class hierarchy here maps the three major clinical species:
//   M. tuberculosis — the slow-growing respiratory pathogen
//   M. leprae       — the obligate intracellular, unculturable species
//   MAC complex     — the environmental opportunist in late HIV

import { Bacterium, ClinicalProfile, EnzymeTest } from './core';

export type ZiehlNielsenResult = 'acid-fast-positive' | 'acid-fast-negative' | 'variably-acid-fast';
export type GrowthRate = 'slow' | 'rapid' | 'non-culturable';

// -------------------------------------------------------------------
// Abstract base
// -------------------------------------------------------------------
export abstract class Mycobacterium extends Bacterium {
  // Gram stain is indeterminate — the waxy wall doesn't interact predictably
  readonly gram = 'indeterminate' as const;
  readonly morphology = 'bacillus' as const;
  readonly arrangement = 'single' as const;

  // All mycobacteria are aerobic (M. tuberculosis is obligate aerobe)
  readonly oxygenRequirement = 'obligate-aerobe' as const;

  // AFB-specific
  abstract readonly acidFastResult: ZiehlNielsenResult;
  abstract readonly growthRate: GrowthRate;

  readonly enzymeTests: EnzymeTest = { isCatalase: true };

  stainMethod(): string {
    return 'Ziehl-Neelsen acid-fast stain (NOT Gram stain)';
  }
}

// -------------------------------------------------------------------
// M. tuberculosis — Koch's bacillus
// -------------------------------------------------------------------
export class MTuberculosis extends Mycobacterium {
  readonly name = 'Mycobacterium tuberculosis (Koch\'s bacillus)';
  readonly acidFastResult = 'acid-fast-positive' as const;
  readonly growthRate = 'slow' as const; // doubling time ~20 hours vs. 20 min for E. coli

  readonly clinicalProfile: ClinicalProfile = {
    diseases: [
      'Primary tuberculosis — initial infection; often asymptomatic; Ghon focus (lower lobe) + hilar adenopathy',
      'Secondary (reactivation) TB — upper lobe cavitary disease; fever, night sweats, hemoptysis',
      'Miliary TB — hematogenous spread; millet-seed nodules on CXR; highest risk: immunocompromised',
      'TB meningitis — most severe extrapulmonary form; high mortality, neurological sequelae',
      'Pleural TB, peritoneal TB, pericardial TB, bone TB (Pott\'s disease of the spine)',
      'Latent TB infection (LTBI) — positive TST/IGRA, no active disease; 10% lifetime reactivation risk',
    ],
    transmission: [
      'Airborne — droplet nuclei (<5 μm) remain suspended; 10–200 bacilli sufficient to infect',
      'NOT fomite or surface transmission',
    ],
    virulenceFactors: [
      'Cord factor (trehalose dimycolate) — forms serpentine cords; toxic to mitochondria; inhibits neutrophil migration',
      'Sulfatides — inhibit phagosome-lysosome fusion (the bacteria "hack" the macrophage)',
      'Lipoarabinomannan (LAM) — TLR2 agonist; modulates immune response',
      'Catalase-peroxidase (KatG) — neutralizes reactive oxygen species (also activates isoniazid)',
      'Slow growth — evades immunity by being nearly metabolically silent in granulomas',
    ],
    treatmentNotes: 'RIPE regimen: Rifampin + Isoniazid + Pyrazinamide + Ethambutol × 2 months, then RI × 4 months. ' +
      'Each drug attacks a different target — combination prevents resistance emergence. ' +
      'Rifampin: RNA polymerase; Isoniazid: mycolic acid synthesis (KatG activates it); ' +
      'Pyrazinamide: membrane potential (works at low pH inside granulomas); Ethambutol: arabinosyl transferase.',
  };

  // TST (tuberculin skin test) / IGRA: detect immune sensitization to TB antigens
  interpretTST(indurationMm: number, isImmunocompromised: boolean, hasTBContact: boolean): string {
    const threshold = isImmunocompromised || hasTBContact ? 5 : 10;
    if (indurationMm >= threshold) {
      return `POSITIVE (≥${threshold} mm threshold met) — evidence of M. tuberculosis sensitization; rule out active disease`;
    }
    return `NEGATIVE (<${threshold} mm) — no evidence of TB sensitization (note: immunocompromised may be anergic)`;
  }

  // Granuloma formation is the host's "containment strategy" — macrophages wall off the bacteria
  granulomaStatus(cd4Count?: number): string {
    if (cd4Count !== undefined && cd4Count < 200) {
      return 'HIGH RISK of granuloma breakdown — CD4 < 200; cannot maintain macrophage activation; reactivation likely';
    }
    if (cd4Count !== undefined && cd4Count < 500) {
      return 'ELEVATED RISK — impaired cell-mediated immunity; consider IGRA testing and LTBI treatment';
    }
    return 'Intact granulomas likely — containment functional; LTBI; 10% lifetime reactivation risk';
  }
}

// -------------------------------------------------------------------
// M. leprae — Hansen's bacillus
// -------------------------------------------------------------------
export class MLeprae extends Mycobacterium {
  readonly name = 'Mycobacterium leprae (Hansen\'s bacillus)';
  readonly acidFastResult = 'acid-fast-positive' as const;
  readonly growthRate = 'non-culturable' as const; // cannot be grown in any artificial medium
  readonly oxygenRequirement = 'obligate-aerobe' as const; // but prefers cool temperatures (skin, nerves)

  readonly clinicalProfile: ClinicalProfile = {
    diseases: [
      'Leprosy (Hansen\'s disease) — spectrum determined entirely by host T-cell response',
      'Tuberculoid leprosy — strong Th1 response; few lesions, well-demarcated, hypoesthetic; few bacilli (paucibacillary)',
      'Lepromatous leprosy — weak/absent Th1; diffuse infiltration; leonine facies; many bacilli (multibacillary)',
      'Borderline leprosy — intermediate; most common; can shift toward either pole',
      'Peripheral neuropathy — predilection for cool superficial nerves (ulnar, radial, peroneal, sural)',
    ],
    transmission: [
      'Prolonged close contact with untreated multibacillary patient',
      'Respiratory route (nasal secretions) — most likely',
      'NOT easily transmitted; most people are naturally resistant',
    ],
    virulenceFactors: [
      'Obligate intracellular — infects macrophages and Schwann cells',
      'Phenolic glycolipid I (PGL-1) — binds laminin in peripheral nerve myelin sheaths',
      'Lipoarabinomannan — suppresses macrophage activation',
      'Extreme cold tolerance — thrives in 30–33°C (skin and superficial nerves)',
    ],
    treatmentNotes: 'WHO regimen: Dapsone + Rifampin (paucibacillary, 6 months); ' +
      'Dapsone + Rifampin + Clofazimine (multibacillary, 12 months). ' +
      'Dapsone blocks folate synthesis; Clofazimine: membrane disruption + anti-inflammatory.',
  };

  // The Ridley-Jopling scale: T-cell immunity is the runtime variable
  classifyByImmunity(cd4FunctionStrong: boolean, bacillarLoad: 'low' | 'high'): string {
    if (cd4FunctionStrong && bacillarLoad === 'low') {
      return 'Tuberculoid pole — robust Th1; granulomas formed; few bacilli; better prognosis';
    }
    if (!cd4FunctionStrong && bacillarLoad === 'high') {
      return 'Lepromatous pole — Th2 skewed (IL-4/IL-10); no granulomas; bacilli everywhere; contagious';
    }
    return 'Borderline — intermediate T-cell function; clinically unstable; prone to reactions';
  }
}

// -------------------------------------------------------------------
// MAC — Mycobacterium avium complex
// -------------------------------------------------------------------
export class MACComplex extends Mycobacterium {
  readonly name = 'Mycobacterium avium complex (MAC)';
  readonly acidFastResult = 'acid-fast-positive' as const;
  readonly growthRate = 'slow' as const;

  readonly clinicalProfile: ClinicalProfile = {
    diseases: [
      'Disseminated MAC (dMAC) — AIDS-defining illness; CD4 < 50; bacteremia, fever, weight loss, diarrhea',
      'Pulmonary MAC — in non-HIV patients: elderly women (Lady Windermere syndrome), bronchiectasis',
      'Lymphadenitis — in immunocompetent children (cervical nodes)',
    ],
    transmission: [
      'Environmental — ubiquitous in soil, water, aerosols; NOT human-to-human',
      'Ingestion or inhalation; never transmitted person-to-person',
    ],
    virulenceFactors: [
      'Glycopeptidolipid capsule — antiphagocytic',
      'Opportunist — only dangerous in profoundly immunocompromised hosts',
    ],
    treatmentNotes: 'Azithromycin + Ethambutol (± rifabutin for severe disease). ' +
      'Azithromycin prophylaxis when CD4 < 50 (now often deferred if ART initiated promptly). ' +
      'Rifabutin instead of rifampin (fewer drug interactions with antiretrovirals).',
  };

  // CD4 count threshold: MAC crosses from environmental exposure to disseminated disease
  riskByCD4(cd4Count: number): string {
    if (cd4Count < 50) return 'HIGH RISK — disseminated MAC likely without prophylaxis; start azithromycin or ART urgently';
    if (cd4Count < 100) return 'MODERATE RISK — screen for MAC; ART should be started';
    return 'Low risk — MAC prophylaxis not indicated';
  }
}

// -------------------------------------------------------------------
// Ziehl-Neelsen staining algorithm
// -------------------------------------------------------------------
const ZN_STEPS = [
  '1. Apply carbol-fuchsin — heat (classic ZN) or detergent (Kinyoun) forces dye through mycolic acid wall',
  '2. Decolorize with acid-alcohol (3% HCl in ethanol) — non-AFB cells lose the red dye',
  '3. Counterstain with methylene blue — non-AFB cells turn blue',
  '4. Read under oil immersion: RED bacilli = AFB; BLUE cells = everything else',
] as const;

// -------------------------------------------------------------------
// main()
// -------------------------------------------------------------------
function main() {
  const organisms: Mycobacterium[] = [
    new MTuberculosis(),
    new MLeprae(),
    new MACComplex(),
  ];

  console.log('=== Mycobacterium: The Acid-Fast Bacilli ===\n');
  console.log('These organisms are INVISIBLE to the Gram stain.');
  console.log('Use Ziehl-Neelsen (acid-fast) stain instead.\n');

  console.log('--- ZN Staining Algorithm ---');
  ZN_STEPS.forEach(step => console.log(step));
  console.log();

  for (const org of organisms) {
    console.log(`--- ${org.name} ---`);
    console.log('Stain method:', org.stainMethod());
    console.log('AFB result:', org.acidFastResult);
    console.log('Growth rate:', org.growthRate);
    console.log('Key diseases:', org.causedDiseases().slice(0, 2).join('\n  '));
    console.log('Treatment:', org.treatWith());
    console.log();
  }

  // Clinical method demos
  const mtb = new MTuberculosis();
  console.log('--- M. tuberculosis: TST interpretation ---');
  console.log('15mm, healthy:', mtb.interpretTST(15, false, false));
  console.log('7mm, HIV+:', mtb.interpretTST(7, true, false));
  console.log('Granuloma with CD4=150:', mtb.granulomaStatus(150));

  const leprae = new MLeprae();
  console.log('\n--- M. leprae: Ridley-Jopling classification ---');
  console.log(leprae.classifyByImmunity(true, 'low'));
  console.log(leprae.classifyByImmunity(false, 'high'));

  const mac = new MACComplex();
  console.log('\n--- MAC: CD4 risk stratification ---');
  console.log('CD4=30:', mac.riskByCD4(30));
  console.log('CD4=200:', mac.riskByCD4(200));
}

main();
