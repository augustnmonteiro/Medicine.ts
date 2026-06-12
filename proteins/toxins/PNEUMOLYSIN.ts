// PNEUMOLYSIN.ts — S. pneumoniae; cholesterol-dependent cytolysin; intracellular (no signal peptide).

import { Protein } from '../protein';

export class Pneumolysin extends Protein {
  readonly name = 'Pneumolysin (PLY)';
  readonly producedBy = 'Streptococcus pneumoniae (cytoplasmic; released by autolysis)';
  readonly structure = 'globular' as const;
  readonly aminoAcidCount = 471;
  readonly isInhibitedBy = ['Cholesterol (sequester PLY — same as SLO)'];

  function(): void {
    console.log('\n[Pneumolysin: cytoplasmic toxin unleashed by autolysis]');
    this.unusualRelease();
    this.poreFormation();
    this.immuneSubversion();
    this.clinicalRoles();
  }

  private unusualRelease(): void {
    console.log('  [1] Pneumolysin has NO signal peptide → stays cytoplasmic during growth');
    console.log('      → Released when S. pneumoniae undergoes autolysis (LytA autolysin cleaves cell wall)');
    console.log('      → Antibiotic-induced lysis releases PLY in a burst → may worsen inflammation briefly');
  }

  private poreFormation(): void {
    console.log('  [2] PLY binds cholesterol in host cell membranes → oligomerizes → 40-mer ring');
    console.log('      → Forms ~26 nm pore (CDC family — Cholesterol-Dependent Cytolysin)');
    console.log('      → Structurally similar to SLO and perfringolysin O');
  }

  private immuneSubversion(): void {
    console.log('  [3] Sub-lytic concentrations of PLY:');
    console.log('      → Activates complement (classical pathway via Fc region of IgG — PLY mimics immune complex)');
    console.log('      → Reduces ciliary beat frequency → impairs mucociliary clearance');
    console.log('      → Inhibits neutrophil chemotaxis and respiratory burst');
    console.log('      → TLR4 activation → pro-inflammatory cytokines (PLY has TLR4-agonist domain)');
  }

  private clinicalRoles(): void {
    console.log('  [4] Pneumonia: alveolar epithelial damage → barrier breakdown → consolidation');
    console.log('      Meningitis: blood-brain barrier disruption → neuronal apoptosis');
    console.log('      Otitis media: eustachian tube epithelial damage');
    console.log('      Vaccine candidate: toxoid PLY in next-gen pneumococcal vaccines (protein vaccines)');
  }
}

function main() {
  const ply = new Pneumolysin();
  console.log('=== Pneumolysin ===');
  console.log(ply.describe());
  ply.function();
}

main();
