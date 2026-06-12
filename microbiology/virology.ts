// virology.ts — Viruses classified by the Baltimore system.
//
// David Baltimore's 1971 classification is the most useful mental model for
// a developer: every virus solves the same problem in one of seven ways —
// how do you get from your genome to mRNA that a ribosome can read?
// The answer to that question determines the replication strategy,
// the drug targets, and the vaccine design space.
//
// Baltimore classes:
//   I   — dsDNA → mRNA (like a normal cell)
//   II  — ssDNA → dsDNA → mRNA
//   III — dsRNA → mRNA (needs its own RNA polymerase)
//   IV  — (+)ssRNA → direct translation; also → replication template
//   V   — (-)ssRNA → must transcribe to (+) sense first → mRNA
//   VI  — ssRNA → DNA (reverse transcriptase) → dsDNA → mRNA
//   VII — dsDNA with RNA intermediate (reverse transcription during replication)

import { BiologicalEntity } from './biological-entity';

export type BaltimoreClass = 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI' | 'VII';
export type NucleicAcid = 'DNA' | 'RNA';
export type Strandedness = 'double-stranded' | 'single-stranded';
export type Sense = 'positive' | 'negative' | 'ambisense' | 'not-applicable';

// -------------------------------------------------------------------
// Base class
// -------------------------------------------------------------------
export abstract class Virus extends BiologicalEntity {
  // Viruses are NOT cells — no nucleus, no ribosomes, no metabolism of their own.
  // They extend BiologicalEntity (not Cell) because they cause disease and have treatments,
  // but they are obligate intracellular parasites that hijack host cell machinery.
  readonly domain = 'Virus' as const;
  readonly isAcellular = true;
  readonly isObligateIntracellular = true;
  abstract readonly name: string;
  abstract readonly baltimore: BaltimoreClass;
  abstract readonly nucleicAcid: NucleicAcid;
  abstract readonly strandedness: Strandedness;
  abstract readonly isEnveloped: boolean;       // envelope = lipid membrane; key for disinfection
  abstract readonly hasSurfaceGlycoprotein: boolean; // binds host receptor; vaccine antigen
  abstract readonly diseases: string[];
  abstract readonly treatmentNotes: string;

  // BiologicalEntity contract — delegate to existing properties
  causeDiseases(): string[] { return this.diseases; }
  treatWith(): string { return this.treatmentNotes; }

  replicationStrategy(): string {
    const strategies: Record<BaltimoreClass, string> = {
      'I':   'dsDNA → nucleus → mRNA (standard transcription, like host)',
      'II':  'ssDNA → dsDNA → mRNA',
      'III': 'dsRNA → mRNA via viral RNA-dependent RNA polymerase (no host equivalent)',
      'IV':  '(+)ssRNA → direct translation; also acts as replication template',
      'V':   '(-)ssRNA → must transcribe to (+)ssRNA first, then translate',
      'VI':  'ssRNA → DNA (reverse transcriptase) → integrates into host genome → mRNA',
      'VII': 'dsDNA → pregenomic RNA → DNA (reverse transcriptase); circular DNA (cccDNA) persists',
    };
    return `Baltimore ${this.baltimore}: ${strategies[this.baltimore]}`;
  }

  disinfectionSensitivity(): string {
    // Enveloped viruses have a lipid membrane — soap/alcohol destroys it instantly
    // Non-enveloped viruses are naked protein capsids — more resistant to disinfection
    if (this.isEnveloped) {
      return 'Enveloped — SENSITIVE to soap, alcohol, detergents (disrupts lipid membrane)';
    }
    return 'Non-enveloped — RESISTANT to alcohol/soap; needs bleach or UV for reliable inactivation';
  }
}

// -------------------------------------------------------------------
// Class I — dsDNA viruses
// -------------------------------------------------------------------

export class HSV1 extends Virus {
  readonly name = 'Herpes Simplex Virus 1 (HSV-1)';
  readonly baltimore = 'I' as const;
  readonly nucleicAcid = 'DNA' as const;
  readonly strandedness = 'double-stranded' as const;
  readonly isEnveloped = true;
  readonly hasSurfaceGlycoprotein = true; // gB, gC, gD, gH — fusion and entry

  readonly diseases = [
    'Orolabial herpes ("cold sores", "fever blisters") — reactivation from trigeminal ganglion',
    'Herpes encephalitis — most common sporadic fatal encephalitis; temporal lobe; treat FAST',
    'Herpetic whitlow — finger inoculation (healthcare workers)',
    'Neonatal herpes — from maternal genital HSV-2 (but HSV-1 causes ~30%)',
    'Keratoconjunctivitis — corneal ulcers; leading cause of infectious blindness in developed world',
  ];

  readonly treatmentNotes = 'Acyclovir (or valacyclovir as prodrug). ' +
    'Mechanism: acyclovir → phosphorylated by viral thymidine kinase (TK) → inhibits viral DNA polymerase. ' +
    'Selectivity: viral TK phosphorylates acyclovir 3000× better than host TK → minimal host toxicity. ' +
    'Encephalitis: IV acyclovir — do not wait for PCR confirmation.';

  // Latency is the defining feature of herpesviruses — the virus hides in neurons
  latencyMechanism(): string {
    return 'Establishes latency in trigeminal ganglion (sensory neurons). ' +
      'Virus travels retrograde along axon to ganglion after primary infection. ' +
      'Latent state: only LAT (latency-associated transcripts) expressed — no viral proteins to present to CTLs. ' +
      'Reactivation triggers: UV light, fever, stress, immunosuppression. ' +
      'Virus travels anterograde back to epithelium — clinical recurrence or asymptomatic shedding.';
  }
}

export class CMV extends Virus {
  readonly name = 'Cytomegalovirus (CMV, HHV-5)';
  readonly baltimore = 'I' as const;
  readonly nucleicAcid = 'DNA' as const;
  readonly strandedness = 'double-stranded' as const;
  readonly isEnveloped = true;
  readonly hasSurfaceGlycoprotein = true; // gB — primary vaccine target

  readonly diseases = [
    'CMV mononucleosis — heterophile-NEGATIVE mono (vs. EBV which is positive)',
    'CMV retinitis — HIV with CD4 < 50; "pizza-pie" fundus; leads to blindness',
    'CMV pneumonitis — solid-organ transplant / BMT; bilateral interstitial infiltrates',
    'CMV colitis — severe diarrhea in transplant/HIV; "owl-eye" inclusions on biopsy',
    'Congenital CMV — TORCH; most common congenital infection; sensorineural hearing loss, periventricular calcifications',
  ];

  readonly treatmentNotes = 'Ganciclovir (IV) or valganciclovir (oral prodrug). ' +
    'Mechanism: ganciclovir → phosphorylated by CMV UL97 kinase → inhibits viral DNA polymerase. ' +
    'Foscarnet or cidofovir for ganciclovir-resistant CMV (UL97 mutations). ' +
    'Prophylaxis in transplant recipients (valganciclovir for 3–6 months post-transplant).';

  // "Owl-eye" inclusions: nuclear inclusion surrounded by clear halo — pathognomonic on biopsy
  histopathology(): string {
    return '"Owl-eye" intranuclear inclusions — enlarged cell (cytomegalo = large cell) with large nuclear inclusion surrounded by clear halo; cytoplasmic inclusions also present';
  }
}

// -------------------------------------------------------------------
// Class III — dsRNA viruses
// -------------------------------------------------------------------

export class Rotavirus extends Virus {
  readonly name = 'Rotavirus (Reoviridae)';
  readonly baltimore = 'III' as const;
  readonly nucleicAcid = 'RNA' as const;
  readonly strandedness = 'double-stranded' as const;
  readonly isEnveloped = false; // naked — highly stable in environment
  readonly hasSurfaceGlycoprotein = true; // VP4 and VP7 — vaccine antigens; define G and P serotypes

  readonly diseases = [
    'Acute gastroenteritis — leading cause of severe diarrhea in children < 5 worldwide',
    'Watery (non-bloody) diarrhea — enterotoxin (NSP4) disrupts Ca2+ signaling → chloride secretion',
    'Dehydration and electrolyte imbalance — primary cause of mortality in resource-limited settings',
  ];

  readonly treatmentNotes = 'No antivirals — supportive care only. ' +
    'Oral rehydration solution (ORS) saves lives — sodium-glucose cotransporter still functional. ' +
    'Vaccine: RotaTeq (pentavalent, oral) or Rotarix (monovalent, oral) — dramatic reduction in childhood mortality.';

  // Segmented genome (11 segments) → reassortment is possible (like Influenza, but less clinically significant)
  reassortmentRisk(): string {
    return '11-segment dsRNA genome — reassortment possible between animal and human strains; ' +
      'basis for vaccine design using attenuated bovine-human reassortants';
  }
}

// -------------------------------------------------------------------
// Class IV — (+)ssRNA viruses
// -------------------------------------------------------------------

export class SARSCoV2 extends Virus {
  readonly name = 'SARS-CoV-2 (Betacoronavirus)';
  readonly baltimore = 'IV' as const;
  readonly nucleicAcid = 'RNA' as const;
  readonly strandedness = 'single-stranded' as const;
  readonly isEnveloped = true;
  readonly hasSurfaceGlycoprotein = true; // Spike (S) protein — receptor binding and membrane fusion

  // The (+) sense RNA is directly readable by host ribosomes — no transcription step needed
  // This is why mRNA vaccines work: deliver the Spike mRNA → host cells make the antigen → immune response

  readonly diseases = [
    'COVID-19 — spectrum from asymptomatic to ARDS and multi-organ failure',
    'SARS (original SARS-CoV-1 for comparison) — 2003 outbreak; higher CFR but less transmissible',
  ];

  readonly treatmentNotes = 'Antivirals: nirmatrelvir/ritonavir (Paxlovid) — inhibits 3CL protease. ' +
    'Remdesivir — RdRp inhibitor. ' +
    'Dexamethasone — for hospitalized patients requiring O2 (immunomodulation). ' +
    'Vaccines: mRNA (Pfizer/Moderna), adenovector (AZ/J&J), protein subunit (Novavax).';

  // ACE2 receptor binding — the molecular "lock and key" for cell entry
  entryMechanism(): string {
    return 'Spike S1 RBD binds ACE2 (angiotensin-converting enzyme 2) on host cells. ' +
      'TMPRSS2 protease cleaves Spike → fusion of viral and host membranes. ' +
      'High ACE2 expression in: lung type II pneumocytes, intestinal enterocytes, nasal epithelium. ' +
      'mRNA vaccines encode full-length or stabilized Spike → antibodies block S1-ACE2 binding.';
  }
}

export class DengueVirus extends Virus {
  readonly name = 'Dengue Virus (DENV 1–4, Flaviviridae)';
  readonly baltimore = 'IV' as const;
  readonly nucleicAcid = 'RNA' as const;
  readonly strandedness = 'single-stranded' as const;
  readonly isEnveloped = true;
  readonly hasSurfaceGlycoprotein = true; // E (envelope) protein — receptor binding

  readonly diseases = [
    'Dengue fever ("breakbone fever") — high fever, severe myalgia, retro-orbital pain, rash',
    'Dengue hemorrhagic fever (DHF) — thrombocytopenia, vascular leakage, plasma leakage → shock',
    'Dengue shock syndrome (DSS) — severe hypovolemia; life-threatening',
  ];

  readonly treatmentNotes = 'No approved antivirals. Supportive: fluid management is critical. ' +
    'DHF/DSS: careful IV fluids (overhydration worsens edema). ' +
    'Avoid NSAIDs (thrombocytopenia + antiplatelet effect = hemorrhage risk). ' +
    'Dengvaxia vaccine: only in seropositive individuals — seronegative vaccinees have HIGHER risk of severe dengue.';

  // ADE (Antibody-Dependent Enhancement) — the key immunological concept
  // First infection with serotype 1 → IgG against DENV-1
  // Second infection with serotype 2 → sub-neutralizing DENV-1 antibodies bind DENV-2
  //   but can't neutralize it; Fc receptor uptake INCREASES viral entry into macrophages
  // This is why second dengue infections are more severe — the first antibody "helps" the second virus
  adeRisk(previousDengueInfection: boolean, sameSerotype: boolean): string {
    if (!previousDengueInfection) return 'First infection — primary dengue; ADE not applicable';
    if (sameSerotype) return 'Same serotype reinfection — pre-existing neutralizing antibodies; usually mild or asymptomatic';
    return 'SECONDARY INFECTION WITH DIFFERENT SEROTYPE — ADE risk: sub-neutralizing antibodies enhance macrophage uptake → higher viremia → DHF/DSS risk';
  }
}

// -------------------------------------------------------------------
// Class V — (-)ssRNA viruses
// -------------------------------------------------------------------

export class InfluenzaA extends Virus {
  readonly name = 'Influenza A (Orthomyxoviridae)';
  readonly baltimore = 'V' as const;
  readonly nucleicAcid = 'RNA' as const;
  readonly strandedness = 'single-stranded' as const;
  readonly isEnveloped = true;
  readonly hasSurfaceGlycoprotein = true; // Hemagglutinin (H) + Neuraminidase (N) — antigenic targets

  readonly diseases = [
    'Seasonal influenza — fever, myalgia, dry cough, headache; 3–7 days self-limited',
    'Primary influenza pneumonia — direct viral; severe; ARDS',
    'Secondary bacterial pneumonia — S. aureus, S. pneumoniae, S. pyogenes post-influenza',
    'Pandemic influenza — H1N1 (2009), H2N2 (1957), H3N2 (1968), H1N1 (1918)',
  ];

  readonly treatmentNotes = 'Oseltamivir (Tamiflu) or zanamivir — neuraminidase inhibitors. ' +
    'Neuraminidase releases newly made virions from the host cell surface. ' +
    'Baloxavir marboxil — PA endonuclease inhibitor; single dose. ' +
    'Amantadine/rimantadine: M2 ion channel blockers; now widely resistant. ' +
    'Vaccine: annual (drift) — IIV, RIV4, LAIV; quadrivalent recommended.';

  // The two mechanisms of immune escape:
  // Antigenic drift: point mutations in H/N → gradual change → seasonal vaccine updates needed
  // Antigenic shift: reassortment between human and animal influenza segments → new H/N combination
  //   → pandemic potential (no pre-existing immunity in population)
  antigenicVariation(type: 'drift' | 'shift'): string {
    if (type === 'drift') {
      return 'Antigenic DRIFT: accumulation of point mutations in HA/NA genes → gradual change. ' +
        'Reason annual vaccination is needed. Small change in surface antigens.';
    }
    return 'Antigenic SHIFT: reassortment of 8 genome segments between human + animal strains → ' +
      'entirely new H/N subtype. Pandemic potential. No pre-existing population immunity. ' +
      'Requires co-infection of same cell with two different influenza strains.';
  }
}

// -------------------------------------------------------------------
// Class VI — ssRNA viruses with reverse transcriptase
// -------------------------------------------------------------------

export class HIV1 extends Virus {
  readonly name = 'HIV-1 (Human Immunodeficiency Virus, Retroviridae)';
  readonly baltimore = 'VI' as const;
  readonly nucleicAcid = 'RNA' as const;
  readonly strandedness = 'single-stranded' as const;
  readonly isEnveloped = true;
  readonly hasSurfaceGlycoprotein = true; // gp120 (binds CD4+CCR5/CXCR4) + gp41 (fusion)

  readonly diseases = [
    'Acute HIV infection (AHI) — mononucleosis-like; high viremia; very infectious',
    'Clinical latency — asymptomatic; slow CD4 decline; can last years without ART',
    'AIDS — CD4 < 200/μL OR AIDS-defining illness; opportunistic infections / malignancies',
    'AIDS-defining conditions: PCP, CMV retinitis, MAC, Toxoplasma encephalitis, Cryptococcal meningitis, Kaposi sarcoma, NHL',
  ];

  readonly treatmentNotes = 'ART (antiretroviral therapy): minimum 3 drugs from 2+ classes. ' +
    'Goal: undetectable viral load (<50 copies/mL) → "Undetectable = Untransmittable" (U=U). ' +
    'Drug classes: NRTI (tenofovir/emtricitabine backbone), NNRTI, PI, InSTI (integrase inhibitors — first-line). ' +
    'Preferred regimen: bictegravir/tenofovir/emtricitabine (Biktarvy) — 1 pill/day.';

  // Replication cycle — each step is a drug target
  replicationCycle(): string[] {
    return [
      '1. Attachment: gp120 binds CD4 + coreceptor (CCR5 early; CXCR4 late) — CCR5 antagonists (maraviroc)',
      '2. Fusion: gp41 mediates membrane fusion — fusion inhibitors (enfuvirtide)',
      '3. Reverse transcription: ssRNA → dsDNA via reverse transcriptase — NRTIs, NNRTIs',
      '4. Integration: integrase inserts viral dsDNA into host genome (provirus) — InSTIs',
      '5. Transcription/translation: host machinery makes viral proteins',
      '6. Assembly + budding: viral protease cleaves polyprotein → mature virion — Protease inhibitors (PIs)',
    ];
  }

  cd4Staging(cd4Count: number): string {
    if (cd4Count < 200) return `CD4 ${cd4Count}: AIDS — prophylaxis for PCP, MAC, CMV based on level`;
    if (cd4Count < 350) return `CD4 ${cd4Count}: Symptomatic HIV — start ART immediately`;
    if (cd4Count < 500) return `CD4 ${cd4Count}: Asymptomatic HIV — start ART immediately`;
    return `CD4 ${cd4Count}: Within normal range — still start ART (U=U)`;
  }
}

// -------------------------------------------------------------------
// Class VII — dsDNA with RNA intermediate
// -------------------------------------------------------------------

export class HBV extends Virus {
  readonly name = 'Hepatitis B Virus (HBV, Hepadnaviridae)';
  readonly baltimore = 'VII' as const;
  readonly nucleicAcid = 'DNA' as const;
  readonly strandedness = 'double-stranded' as const; // partially — one strand is incomplete
  readonly isEnveloped = true;
  readonly hasSurfaceGlycoprotein = true; // HBsAg (surface antigen) — vaccine antigen, diagnostic marker

  readonly diseases = [
    'Acute hepatitis B — jaundice, fatigue, elevated transaminases; 90% adults clear it',
    'Chronic hepatitis B — failure to clear (>6 months); HBeAg + = active replication; risk of cirrhosis',
    'Cirrhosis — fibrosis from ongoing inflammation; end-stage liver disease',
    'Hepatocellular carcinoma (HCC) — HBV integrates into genome → can cause HCC even WITHOUT cirrhosis',
    'Glomerulonephritis — immune complex deposition',
  ];

  readonly treatmentNotes = 'Antivirals for chronic HBV: tenofovir or entecavir (nucleoside/nucleotide analogs, inhibit HBV RT). ' +
    'Goal: suppress viral replication, normalize transaminases, reduce HCC risk. ' +
    'cccDNA (covalently closed circular DNA) in nucleus persists despite treatment — cure is rare. ' +
    'Vaccine: highly effective 3-dose recombinant HBsAg vaccine; part of childhood schedule.';

  // HBV serology is a 4-marker matrix — developers: think of it as enum flags
  interpretSerology(
    HBsAg: boolean, antiHBs: boolean, HBeAg: boolean, antiHBc: boolean
  ): string {
    if (!HBsAg && antiHBs && !HBeAg && !antiHBc) return 'Vaccinated (no natural infection)';
    if (!HBsAg && antiHBs && !HBeAg && antiHBc)  return 'Recovered — past infection, now immune';
    if (HBsAg  && !antiHBs && HBeAg && antiHBc)  return 'Chronic HBV — active replication (HBeAg+)';
    if (HBsAg  && !antiHBs && !HBeAg && antiHBc) return 'Chronic HBV — inactive carrier or HBeAg-negative chronic hepatitis';
    if (!HBsAg && !antiHBs && !HBeAg && antiHBc) return 'Isolated anti-HBc — window period, or old resolved infection, or false positive';
    if (HBsAg  && !antiHBs && !HBeAg && !antiHBc) return 'Acute HBV — early infection (anti-HBc not yet developed)';
    return 'Indeterminate serology — clinical correlation required';
  }
}

// -------------------------------------------------------------------
// Baltimore classification summary table
// -------------------------------------------------------------------
const BALTIMORE_SUMMARY: Record<BaltimoreClass, { description: string; examples: string[] }> = {
  'I':   { description: 'dsDNA — transcribed directly in nucleus', examples: ['HSV', 'CMV', 'EBV', 'Adenovirus'] },
  'II':  { description: 'ssDNA → dsDNA → mRNA', examples: ['Parvovirus B19'] },
  'III': { description: 'dsRNA — segmented; encodes own RdRp', examples: ['Rotavirus', 'Reovirus'] },
  'IV':  { description: '(+)ssRNA — directly translated; also replication template', examples: ['SARS-CoV-2', 'Dengue', 'Poliovirus', 'HCV'] },
  'V':   { description: '(-)ssRNA — must transcribe to (+) first; segmented often', examples: ['Influenza', 'Measles', 'Rabies', 'Ebola'] },
  'VI':  { description: 'ssRNA-RT — reverse transcriptase; integrates into host', examples: ['HIV-1', 'HTLV-1'] },
  'VII': { description: 'dsDNA-RT — replicates via RNA intermediate (pregenomic RNA)', examples: ['HBV'] },
};

// -------------------------------------------------------------------
// main()
// -------------------------------------------------------------------
function main() {
  const viruses: Virus[] = [
    new HSV1(), new CMV(), new Rotavirus(),
    new SARSCoV2(), new DengueVirus(), new InfluenzaA(),
    new HIV1(), new HBV(),
  ];

  console.log('=== Virology: Baltimore Classification ===\n');
  console.log('The Baltimore system answers: "How does this virus get from genome → mRNA?"\n');

  console.log('Class | Genome         | Examples');
  console.log('------+----------------+---------');
  for (const [cls, info] of Object.entries(BALTIMORE_SUMMARY)) {
    console.log(`  ${cls}   | ${info.description.padEnd(30)} | ${info.examples.join(', ')}`);
  }
  console.log();

  for (const v of viruses) {
    console.log(`--- ${v.name} ---`);
    console.log('Replication:', v.replicationStrategy());
    console.log('Envelope:', v.disinfectionSensitivity());
    console.log('Diseases:', v.diseases.slice(0, 2).join('; '));
    console.log('Treatment:', v.treatmentNotes.split('.')[0]);
    console.log();
  }

  // Specific method demos
  console.log('--- HIV replication cycle (every step = drug target) ---');
  const hiv = new HIV1();
  hiv.replicationCycle().forEach(step => console.log(step));
  console.log('\nCD4 staging:');
  [450, 350, 180].forEach(cd4 => console.log(hiv.cd4Staging(cd4)));

  console.log('\n--- HBV serology ---');
  const hbv = new HBV();
  console.log('Vaccinated only:', hbv.interpretSerology(false, true, false, false));
  console.log('Chronic active:', hbv.interpretSerology(true, false, true, true));
  console.log('Recovered:', hbv.interpretSerology(false, true, false, true));

  console.log('\n--- Influenza antigenic variation ---');
  const flu = new InfluenzaA();
  console.log(flu.antigenicVariation('drift'));
  console.log(flu.antigenicVariation('shift'));

  console.log('\n--- Dengue ADE ---');
  const dengue = new DengueVirus();
  console.log(dengue.adeRisk(false, false));
  console.log(dengue.adeRisk(true, false));
}

main();
