// prokaryote.ts — All bacteria extend this.
//
// Concrete values for the "no nucleus, 70S ribosome, phospholipid bilayer" facts.
// The three required Cell methods are implemented here as call chains — subclasses
// (Bacterium → Staphylococcus → StaphAureus) inherit these without re-implementing.

import { Cell } from './cell';

export abstract class Prokaryote extends Cell {
  readonly hasNucleus = false;
  readonly hasMitochondria = false;
  readonly ribosomeSize = '70S' as const;
  readonly membraneComposition = 'phospholipid bilayer — no sterol (sterol = eukaryote)';

  // Subclasses set these; Bacterium provides safe defaults so existing organisms compile.
  abstract readonly hasPlasmids: boolean;
  abstract readonly canFormSpores: boolean;

  // ----------------------------------------------------------------
  // replicate() — Binary fission as a call stack
  // ----------------------------------------------------------------
  replicate(): void {
    console.log('\n[Prokaryotic replication: binary fission]');
    this.initiateAtOriC();
    this.unwindAndPrime();
    this.synthesizeNewStrands();
    this.segregateChromosomes();
    this.divideByCytokinesis();
  }

  private initiateAtOriC(): void {
    console.log('  [1] DnaA proteins bind oriC (origin of replication) → initiation complex forms');
    console.log('      → Prokaryotes: 1 circular chromosome + optional plasmids (no histones)');
  }

  private unwindAndPrime(): void {
    console.log('  [2] DnaB helicase unwinds dsDNA → SSB proteins stabilize ssDNA strands');
    console.log('      → Primase synthesizes RNA primer → two replication forks form (bidirectional)');
    console.log('      → DNA gyrase relieves torsional stress ahead of fork');
    console.log('      *** Drug target: fluoroquinolones inhibit DNA gyrase (GyrA subunit) and topo IV ***');
  }

  private synthesizeNewStrands(): void {
    console.log('  [3] DNA Pol III synthesizes 5\'→3\': leading strand (continuous) + lagging (Okazaki fragments)');
    console.log('      → DNA ligase joins Okazaki fragments → DNA Pol I removes RNA primers');
  }

  private segregateChromosomes(): void {
    console.log('  [4] MreB/ParABS system segregates replicated chromosomes to opposite poles');
    console.log('      → No mitotic spindle — bacterial chromosome segregation is mechanistically simpler');
  }

  private divideByCytokinesis(): void {
    console.log('  [5] FtsZ ring contracts at cell midpoint → peptidoglycan synthesis fills the division septum');
    console.log('      → Two daughter cells — each with a complete chromosome copy');
    console.log('      → E. coli generation time: ~20 min (optimal); S. aureus: ~30 min');
  }

  // ----------------------------------------------------------------
  // synthesizeProtein() — Transcription → translation as a call stack
  // Every step names the antibiotic class that attacks there.
  // ----------------------------------------------------------------
  synthesizeProtein(): void {
    console.log('\n[Prokaryotic protein synthesis]');
    this.bindSigmaFactor();
    this.transcribemRNA();
    this.initiateTranslation();
    this.elongatePolypeptide();
    this.releaseAndFold();
  }

  private bindSigmaFactor(): void {
    console.log('  [1] σ (sigma) factor guides RNA polymerase core to -10 and -35 promoter elements');
    console.log('      *** Drug target: rifampin binds β subunit of RNA polymerase → blocks elongation ***');
  }

  private transcribemRNA(): void {
    console.log('  [2] RNA polymerase synthesizes mRNA 5\'→3\' — no splicing, no introns');
    console.log('      → Translation begins before transcription finishes (no nuclear membrane to cross)');
  }

  private initiateTranslation(): void {
    console.log('  [3] 30S subunit + fMet-tRNA bind mRNA at Shine-Dalgarno (AGGAGG) sequence');
    console.log('      *** 30S targets: tetracyclines (block aminoacyl-tRNA entry), aminoglycosides (cause misreading) ***');
    console.log('      → 50S joins → 70S initiation complex');
  }

  private elongatePolypeptide(): void {
    console.log('  [4] Peptidyl transferase (23S rRNA in 50S) catalyzes peptide bond formation');
    console.log('      *** 50S targets: macrolides (block exit tunnel), chloramphenicol (peptidyl transferase) ***');
    console.log('      ***             linezolid (blocks 70S assembly), clindamycin (inhibits translocation) ***');
  }

  private releaseAndFold(): void {
    console.log('  [5] Release factor (RF1/RF2) recognizes stop codon → polypeptide released → chaperone-assisted folding');
  }

  // ----------------------------------------------------------------
  // respondToStress() — Antibiotic resistance mechanisms as a call stack
  // ----------------------------------------------------------------
  respondToStress(): void {
    console.log('\n[Prokaryotic stress response — antibiotic pressure]');
    this.activateSOSResponse();
    this.expressResistanceEnzymes();
    this.upregulateEffluxPumps();
    this.downregulatePortins();
  }

  private activateSOSResponse(): void {
    console.log('  [1] DNA damage → RecA activates → LexA repressor auto-cleaved → SOS genes de-repressed');
    console.log('      → Error-prone DNA polymerases (Pol IV, V) synthesize across lesions');
    console.log('      → Accelerates mutation accumulation → resistance evolution under pressure');
  }

  private expressResistanceEnzymes(): void {
    console.log('  [2] Beta-lactam stress → induces beta-lactamase gene transcription (where present)');
    console.log('      → Beta-lactamase hydrolyzes the beta-lactam ring → antibiotic inactivated before it reaches PBP');
    console.log('      → MRSA solution: mecA encodes PBP2a (alternate target with low beta-lactam affinity)');
  }

  private upregulateEffluxPumps(): void {
    console.log('  [3] marA/ramA regulators upregulate AcrAB-TolC efflux pump (gram-negative)');
    console.log('      → Pumps out tetracyclines, fluoroquinolones, beta-lactams, chloramphenicol');
    console.log('      → MexAB-OprM (Pseudomonas), NorA (S. aureus) — similar role in other species');
  }

  private downregulatePortins(): void {
    console.log('  [4] OmpF/OmpC porin expression reduced → antibiotic influx decreases');
    console.log('      → Combined with efflux upregulation: very low intracellular antibiotic levels');
    console.log('      → Contributes to carbapenem resistance in Klebsiella (OmpK35/36 loss)');
  }
}
