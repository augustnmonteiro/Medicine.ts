// HEMAGGLUTININ.ts — Influenza; binds sialic acid; target of neutralizing antibodies; basis of H subtype.

import { Protein } from '../protein';

export class Hemagglutinin extends Protein {
  readonly name = 'Hemagglutinin (HA)';
  readonly producedBy = 'Influenza A virus (18 subtypes H1–H18 in animals; H1, H2, H3 in humans)';
  readonly structure = 'membrane-anchored' as const;
  readonly aminoAcidCount = 560;
  readonly isInhibitedBy = [
    'Neutralizing antibodies (head domain — strain-specific)',
    'Cross-reactive antibodies (stem domain — conserved — target of universal flu vaccine research)',
  ];

  function(): void {
    console.log('\n[Hemagglutinin: sialic acid receptor binding and membrane fusion]');
    this.structureAndSubtypes();
    this.receptorBinding();
    this.speciesTropism();
    this.cleavageActivation();
    this.fusionAtLowPH();
  }

  private structureAndSubtypes(): void {
    console.log('  [1] HA is a homotrimer; each monomer: HA1 (receptor-binding head) + HA2 (fusion stalk)');
    console.log('      → ~500 HA trimers on virion surface (most abundant surface protein)');
    console.log('      → H subtype defined by HA antigenicity — H1N1, H3N2 are current human strains');
  }

  private receptorBinding(): void {
    console.log('  [2] HA1 receptor-binding site (RBS): binds sialic acid (N-acetylneuraminic acid)');
    console.log('      → α2,6 linkage: found on human upper respiratory tract epithelium');
    console.log('      → α2,3 linkage: found on avian gut epithelium, human lower respiratory tract');
  }

  private speciesTropism(): void {
    console.log('  [3] Human influenza: preferentially binds α2,6-SA → efficient URT replication → spreads person-to-person');
    console.log('      Avian influenza (H5N1, H7N9): preferentially binds α2,3-SA → requires deep inhalation → LRT infection');
    console.log('      → H5N1 highly lethal but poor person-to-person spread (needs α2,6 binding mutations)');
    console.log('      Swine trachea: both α2,3 and α2,6 → mixing vessel for reassortment');
  }

  private cleavageActivation(): void {
    console.log('  [4] HA0 → HA1 + HA2 (cleavage required for fusion activity)');
    console.log('      Seasonal flu: cleaved by trypsin-like proteases in respiratory tract only');
    console.log('      H5N1/H7N7: polybasic cleavage site → cleaved by ubiquitous furin → systemic spread');
  }

  private fusionAtLowPH(): void {
    console.log('  [5] After endocytosis: endosomal pH drops → HA2 spring-loaded helix ejects fusion peptide');
    console.log('      → Viral and endosomal membranes fuse → viral RNA released into cytoplasm');
    console.log('      → Amantadine/rimantadine: block M2 ion channel (acidification) — H3N2 resistant');
  }
}

function main() {
  const ha = new Hemagglutinin();
  console.log('=== Hemagglutinin ===');
  console.log(ha.describe());
  ha.function();
  console.log('\nAntigenic drift: point mutations in HA head → annual vaccine update needed');
  console.log('Antigenic shift: reassortment → new HA subtype → pandemic potential');
}

main();
