// mycology.ts — Fungi: organisms that broke out of the prokaryote box.
//
// Fungi are eukaryotes — they have a nucleus, mitochondria, sterols in the membrane.
// That last point is the key to antifungal pharmacology: ergosterol (fungal) vs
// cholesterol (human) is different enough to exploit, but similar enough to cause toxicity.
//
// Three growth forms drive the class hierarchy:
//   Yeast     — unicellular, reproduce by budding
//   Mold      — multicellular hyphae (filaments); reproduce by spores/conidia
//   Dimorphic — switches form based on temperature:
//                "Mold in cold (environment), Yeast in heat (host body)"

import { ClinicalProfile } from './core';
import { Eukaryote } from './eukaryote';

export type FungalType = 'yeast' | 'mold' | 'dimorphic';
export type HyphaType = 'septate' | 'non-septate' | 'not-applicable';
export type AntifungalClass = 'polyene' | 'azole' | 'echinocandin' | 'antimetabolite';

// -------------------------------------------------------------------
// Base class — all fungi share eukaryotic biology
// -------------------------------------------------------------------
export abstract class Fungus extends Eukaryote {
  // BiologicalEntity required
  readonly domain = 'Eukarya' as const;

  // Eukaryote required: fungi use ergosterol (not cholesterol) — the drug target
  readonly membraneSterol = 'ergosterol' as const;

  // Cell required fields
  readonly hasCellWall = true;         // chitin-based cell wall — unique to fungi
  readonly diameter = '3–10 μm';       // larger than bacteria
  readonly membraneComposition = 'phospholipid bilayer with ergosterol (unique to fungi)';

  // Fungus-specific
  abstract readonly fungalType: FungalType;
  abstract readonly hyphaType: HyphaType;
  abstract readonly isEndemic: boolean;
  abstract readonly isOpportunistic: boolean;
  abstract readonly clinicalProfile: ClinicalProfile;

  identify(): Record<string, unknown> {
    return {
      name: this.name,
      fungalType: this.fungalType,
      hyphaType: this.hyphaType,
      isEndemic: this.isEndemic,
      isOpportunistic: this.isOpportunistic,
    };
  }

  // BiologicalEntity contract
  causeDiseases(): string[] {
    return this.clinicalProfile.diseases;
  }

  treatWith(): string {
    return this.clinicalProfile.treatmentNotes;
  }
}

// -------------------------------------------------------------------
// Yeast branch — unicellular, buds
// -------------------------------------------------------------------
export abstract class Yeast extends Fungus {
  readonly fungalType = 'yeast' as const;
  readonly hyphaType = 'not-applicable' as const;
}

export class CandidaAlbicans extends Yeast {
  readonly name = 'Candida albicans';
  readonly isEndemic = false; // ubiquitous commensal
  readonly isOpportunistic = true;

  // True hyphae + pseudohyphae are the invasive form — the switch from commensal to pathogen
  readonly isGermTubePositive = true; // Candida-specific: germ tube at 37°C in serum within 2h

  readonly clinicalProfile: ClinicalProfile = {
    diseases: [
      'Oropharyngeal candidiasis ("thrush") — white plaques on buccal mucosa; scrapable',
      'Vulvovaginal candidiasis — thick white discharge ("cottage cheese"); pruritis',
      'Esophageal candidiasis — AIDS-defining illness; dysphagia + odynophagia; CD4 < 100',
      'Invasive candidiasis / candidemia — ICULAT/central line setting; neutropenic patients',
      'Chronic mucocutaneous candidiasis — IL-17/STAT3 pathway defect; skin + nails',
    ],
    transmission: [
      'Endogenous — part of normal oral, GI, vaginal flora',
      'Nosocomial candidemia — central lines, broad-spectrum antibiotics (disrupt gut flora balance)',
    ],
    virulenceFactors: [
      'Germ tube / hyphal switching — invasive phenotype invades epithelial cells',
      'Adhesins (Als proteins) — bind host extracellular matrix',
      'Biofilm — on catheters; resistance to azoles inside biofilm',
      'Secreted aspartyl proteases (SAPs) — degrade host proteins',
      'Phenotypic switching — changes surface antigens, evades immune recognition',
    ],
    treatmentNotes: 'Superficial: fluconazole (oral/topical). ' +
      'Invasive/candidemia: echinocandin (caspofungin, micafungin) first-line in critically ill; ' +
      'fluconazole step-down after improvement. ' +
      'Biofilm on device: REMOVE THE CATHETER — antifungals don\'t penetrate biofilm effectively.',
  };

  // Germ tube test: fastest bedside-ish ID for C. albicans
  germTubeTest(incubatedAt37CInSerum: boolean): string {
    if (incubatedAt37CInSerum && this.isGermTubePositive) {
      return 'POSITIVE — germ tube (true hypha emerging without constriction) visible at 2h → C. albicans or C. dubliniensis';
    }
    return 'NEGATIVE — not C. albicans (use chromogenic agar or MALDI-TOF for species ID)';
  }
}

export class CryptococcusNeoformans extends Yeast {
  readonly name = 'Cryptococcus neoformans';
  readonly isEndemic = false; // soil and pigeon droppings worldwide
  readonly isOpportunistic = true;

  readonly isEncapsulated = true; // the capsule is the primary virulence factor
  readonly indiaInkPositive = true; // capsule creates clear halo around cell

  readonly clinicalProfile: ClinicalProfile = {
    diseases: [
      'Cryptococcal meningitis — most common CNS fungal infection; CD4 < 100 in HIV',
      'Cryptococcoma — pulmonary nodules or brain mass (more common in solid-organ transplant)',
      'Disseminated cryptococcosis — skin lesions resembling molluscum contagiosum',
    ],
    transmission: [
      'Inhalation of desiccated yeast from soil/pigeon droppings',
      'NOT person-to-person',
    ],
    virulenceFactors: [
      'Polysaccharide capsule — massive; blocks phagocytosis; sheds antigen (useful for diagnosis)',
      'Melanin production (laccase) — scavenges ROS in CSF (low antioxidant environment)',
      'Thermotolerance at 37°C (C. gattii also 30–37°C)',
      'Urease — contributes to CNS tropism via urea production',
    ],
    treatmentNotes: 'Induction: Amphotericin B + Flucytosine × 2 weeks. ' +
      'Consolidation: Fluconazole × 8 weeks. ' +
      'Maintenance: Fluconazole indefinitely (until CD4 > 100 on ART). ' +
      'Increased intracranial pressure (ICP) is lethal — serial lumbar punctures or LP drain to reduce ICP.',
  };

  diagnoseViaCSF(indiaInkPositive: boolean, antigenTiterPositive: boolean): string {
    if (indiaInkPositive && antigenTiterPositive) {
      return 'Cryptococcal meningitis confirmed — capsule visible on India ink + serum/CSF CrAg positive';
    }
    if (!indiaInkPositive && antigenTiterPositive) {
      return 'Likely cryptococcal meningitis — CrAg positive; India ink less sensitive (~50%)';
    }
    return 'Not diagnostic for Cryptococcus — consider other etiologies';
  }
}

// -------------------------------------------------------------------
// Mold branch — multicellular hyphae
// -------------------------------------------------------------------
export abstract class Mold extends Fungus {
  readonly fungalType = 'mold' as const;
  abstract readonly hyphaType: 'septate' | 'non-septate';
  abstract readonly branchingAngle: '45-degree' | '90-degree' | 'variable';
}

export class AspergillusFumigatus extends Mold {
  readonly name = 'Aspergillus fumigatus';
  readonly hyphaType = 'septate' as const;
  readonly branchingAngle = '45-degree' as const;
  readonly isEndemic = false;
  readonly isOpportunistic = true;

  readonly clinicalProfile: ClinicalProfile = {
    diseases: [
      'Invasive pulmonary aspergillosis (IPA) — neutropenic patients (AML, post-transplant); rapidly fatal',
      'Chronic cavitary aspergillosis — pre-existing lung cavities (TB, sarcoidosis)',
      'Aspergilloma ("fungal ball") — hyphae colonize pre-existing cavity; hemoptysis; no invasion',
      'Allergic bronchopulmonary aspergillosis (ABPA) — type I/III hypersensitivity in asthma/CF patients',
    ],
    transmission: ['Inhalation of ubiquitous airborne conidia (spores)'],
    virulenceFactors: [
      'Thermotolerance at 37°C (unique among Aspergillus)',
      'Gliotoxin — inhibits macrophage and neutrophil killing',
      'Voriconazole-resistance mutations (cyp51A) — emerging clinical problem',
    ],
    treatmentNotes: 'Voriconazole (first-line for IPA). ' +
      'Isavuconazole alternative. ' +
      'Aspergilloma: usually observed; surgery if severe hemoptysis. ' +
      'ABPA: corticosteroids (suppress hypersensitivity) + itraconazole.',
  };
}

export class RhizopusSpp extends Mold {
  readonly name = 'Rhizopus spp. (Mucormycosis)';
  readonly hyphaType = 'non-septate' as const;
  readonly branchingAngle = '90-degree' as const;
  readonly isEndemic = false;
  readonly isOpportunistic = true;

  readonly isAngioinvasive = true;

  readonly clinicalProfile: ClinicalProfile = {
    diseases: [
      'Rhinocerebral mucormycosis — diabetic ketoacidosis (DKA); extends from sinuses to orbit to brain',
      'Pulmonary mucormycosis — neutropenic; rapidly fatal',
      'Cutaneous mucormycosis — wound contamination',
      'Gastrointestinal mucormycosis — premature neonates',
    ],
    transmission: ['Inhalation of spores from soil/decaying vegetation'],
    virulenceFactors: [
      'Angioinvasion — grows through vessel walls → ischemic necrosis → black eschar',
      'Iron uptake systems — high iron (DKA, deferoxamine use) fuels growth',
      'Spore germination at low pH — DKA creates ideal acidic environment',
    ],
    treatmentNotes: 'Amphotericin B (lipid formulation) STAT — do not delay. ' +
      'Surgical debridement of necrotic tissue (critical — antifungals cannot penetrate dead tissue). ' +
      'Correct underlying condition (DKA, neutropenia). ' +
      'Note: Mucorales are RESISTANT to voriconazole — a common pitfall if Aspergillus was the assumed diagnosis.',
  };
}

// -------------------------------------------------------------------
// Dimorphic branch — "Mold in cold, yeast in heat"
// -------------------------------------------------------------------
export abstract class DimorphicFungus extends Fungus {
  readonly fungalType = 'dimorphic' as const;
  readonly hyphaType = 'septate' as const;

  abstract readonly endemicRegion: string;

  morphAtTemperature(temp: '37C' | 'ambient'): string {
    return temp === '37C'
      ? `${this.name}: YEAST form — intracellular in host macrophages`
      : `${this.name}: MOLD form — produces infectious conidia in environment`;
  }
}

export class HistoplasmaCapsulatuma extends DimorphicFungus {
  readonly name = 'Histoplasma capsulatum';
  readonly endemicRegion = 'Ohio and Mississippi River valleys (USA); Central and South America';
  readonly isEndemic = true;
  readonly isOpportunistic = false;

  readonly clinicalProfile: ClinicalProfile = {
    diseases: [
      'Pulmonary histoplasmosis — usually self-limiting; flu-like; "cave fever" in spelunkers/bird-excavation workers',
      'Disseminated histoplasmosis — HIV (CD4 < 150); fever, weight loss, hepatosplenomegaly',
      'Oral ulcers — characteristic in disseminated disease',
      'Mediastinal fibrosis — late complication; obstructs mediastinal structures',
    ],
    transmission: ['Inhalation of conidia from soil contaminated with bat/bird droppings'],
    virulenceFactors: [
      'Obligate intracellular yeast in macrophages — survives phagolysosome',
      'alpha-1,3-glucan on yeast wall — inhibits recognition',
      'Urea and catalase — neutralize oxidative killing',
    ],
    treatmentNotes: 'Mild: itraconazole. Severe/disseminated: amphotericin B, then step-down to itraconazole.',
  };
}

export class CoccidioidesImmitis extends DimorphicFungus {
  readonly name = 'Coccidioides immitis / posadasii';
  readonly endemicRegion = 'Southwestern USA (California, Arizona), Mexico, Central America';
  readonly isEndemic = true;
  readonly isOpportunistic = false;

  readonly hostForm = 'spherule-with-endospores' as const;

  readonly clinicalProfile: ClinicalProfile = {
    diseases: [
      'Valley fever (acute pulmonary coccidioidomycosis) — flu-like; self-limited in most',
      'Erythema nodosum — tender red nodules on shins; immune-mediated; sign of active immune response (good prognostic sign)',
      'Disseminated coccidioidomycosis — meningitis (chronic, basilar, lethal if untreated), bone, skin',
      'Pregnancy and dark-skinned individuals have higher dissemination risk',
    ],
    transmission: ['Inhalation of arthroconidia (barrel-shaped spores) from desert soil'],
    virulenceFactors: [
      'Spherule endospores — each spherule releases 200–300 endospores; massive amplification',
      'Antigen diversity — spherule-phase antigens different from mold; immune evasion',
    ],
    treatmentNotes: 'Mild: fluconazole or itraconazole. Severe/meningitis: fluconazole (lifelong for meningitis). ' +
      'Amphotericin B for very severe disease.',
  };
}

export class BlastomycesDermatitidis extends DimorphicFungus {
  readonly name = 'Blastomyces dermatitidis';
  readonly endemicRegion = 'Southeastern and south-central USA; Great Lakes region; Mississippi and Ohio River valleys';
  readonly isEndemic = true;
  readonly isOpportunistic = false;

  readonly isBroadBasedBudding = true;

  readonly clinicalProfile: ClinicalProfile = {
    diseases: [
      'Pulmonary blastomycosis — often mimics bacterial pneumonia or malignancy',
      'Cutaneous blastomycosis — verrucous (warty) or ulcerative skin lesions; painless',
      'Bone blastomycosis — osteolytic lesions',
      'CNS blastomycosis — meningitis or abscess; more common in immunocompromised',
    ],
    transmission: ['Inhalation of conidia from moist soil near rivers/lakes/forests'],
    virulenceFactors: [
      'BAD-1 (WI-1) antigen — adhesin; immunomodulatory; required for virulence',
      'alpha-1,3-glucan — masks beta-glucan from Dectin-1 recognition',
      'Thermotolerance switch to yeast form at 37°C',
    ],
    treatmentNotes: 'Mild-moderate: itraconazole. Severe/CNS: amphotericin B, then step-down to itraconazole.',
  };
}

// -------------------------------------------------------------------
// Antifungal drug classes summary
// -------------------------------------------------------------------
const ANTIFUNGAL_CLASSES: Record<AntifungalClass, { mechanism: string; examples: string[]; limitation: string }> = {
  polyene: {
    mechanism: 'Binds ergosterol → forms pores in fungal membrane → cell death. Fungicidal.',
    examples: ['Amphotericin B', 'Nystatin (topical)'],
    limitation: 'Amphotericin B nephrotoxicity (use lipid formulation to reduce); Nystatin not absorbed — topical only',
  },
  azole: {
    mechanism: 'Inhibits lanosterol 14-alpha-demethylase (CYP51) → blocks ergosterol synthesis. Fungistatic (usually).',
    examples: ['Fluconazole', 'Itraconazole', 'Voriconazole', 'Posaconazole', 'Isavuconazole'],
    limitation: 'CYP450 drug interactions; Candida and Aspergillus resistance emerging; not active against Mucorales',
  },
  echinocandin: {
    mechanism: 'Inhibits beta-1,3-glucan synthase → weakens fungal cell wall. Fungicidal against Candida.',
    examples: ['Caspofungin', 'Micafungin', 'Anidulafungin'],
    limitation: 'NOT active against Cryptococcus (no glucan in its wall). IV only. Poor CNS penetration.',
  },
  antimetabolite: {
    mechanism: 'Flucytosine: converted to 5-FU inside fungal cells → inhibits DNA/RNA synthesis',
    examples: ['Flucytosine (5-FC)'],
    limitation: 'Rapid resistance if used as monotherapy; always combine with amphotericin B',
  },
};

// -------------------------------------------------------------------
// main()
// -------------------------------------------------------------------
function main() {
  const organisms: Fungus[] = [
    new CandidaAlbicans(),
    new CryptococcusNeoformans(),
    new AspergillusFumigatus(),
    new RhizopusSpp(),
    new HistoplasmaCapsulatuma(),
    new CoccidioidesImmitis(),
    new BlastomycesDermatitidis(),
  ];

  console.log('=== Mycology: The Fungal Kingdom ===\n');

  for (const f of organisms) {
    console.log(`--- ${f.name} ---`);
    console.log('Type:', f.fungalType);
    console.log('Opportunistic:', f.isOpportunistic);
    console.log('Endemic:', f.isEndemic);
    console.log('Membrane sterol:', f.membraneSterol);
    console.log('Cell type:', f.cellType());
    if (f instanceof DimorphicFungus) {
      console.log('Endemic region:', f.endemicRegion);
      console.log('In host (37°C):', f.morphAtTemperature('37C'));
    }
    console.log('Key diseases:', f.causeDiseases().slice(0, 2).join('; '));
    console.log('Treatment:', f.treatWith());
    console.log();
  }

  console.log('=== Antifungal Drug Classes ===\n');
  for (const [cls, info] of Object.entries(ANTIFUNGAL_CLASSES)) {
    console.log(`--- ${cls.toUpperCase()} ---`);
    console.log('Mechanism:', info.mechanism);
    console.log('Examples:', info.examples.join(', '));
    console.log('Limitation:', info.limitation);
    console.log();
  }

  // Specific demos
  const candida = new CandidaAlbicans();
  console.log('--- Candida germ tube test ---');
  console.log(candida.germTubeTest(true));

  const crypto = new CryptococcusNeoformans();
  console.log('\n--- Cryptococcus CSF diagnosis ---');
  console.log(crypto.diagnoseViaCSF(true, true));
  console.log(crypto.diagnoseViaCSF(false, true));
}

main();
