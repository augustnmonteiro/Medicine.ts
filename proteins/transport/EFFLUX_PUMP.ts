// EFFLUX_PUMP.ts — Active antibiotic extrusion; major multi-drug resistance mechanism.

import { Protein } from '../protein';

export class EffluxPump extends Protein {
  readonly name = 'MexAB-OprM Efflux Pump (RND family)';
  readonly producedBy = 'Pseudomonas aeruginosa (also: MexCD-OprJ, MexEF-OprN, MexXY-OprM)';
  readonly structure = 'membrane-anchored' as const;
  readonly aminoAcidCount = 1046;
  readonly isInhibitedBy = [
    'Phenylalanine-arginine beta-naphthylamide (PAβN) — experimental efflux inhibitor',
  ];

  function(): void {
    console.log('\n[Efflux Pump: energy-driven antibiotic extrusion machine]');
    this.threeComponentStructure();
    this.pumpMechanism();
    this.substrate();
    this.resistanceContribution();
  }

  private threeComponentStructure(): void {
    console.log('  [1] RND (Resistance-Nodulation-Division) tripartite system:');
    console.log('      MexB: inner membrane transporter (RND family) — 12 TM helices, proton/drug antiporter');
    console.log('      MexA: periplasmic adaptor (MFP — membrane fusion protein) — bridges MexB and OprM');
    console.log('      OprM: outer membrane channel — barrel that opens to exterior');
    console.log('      → Forms continuous tunnel from cytoplasm to outside — drug never enters periplasm');
  }

  private pumpMechanism(): void {
    console.log('  [2] MexB uses proton motive force (PMF) — proton influx drives drug efflux (antiport)');
    console.log('      → 3 protons in → 1 drug molecule out (per cycle)');
    console.log('      → Peristaltic mechanism: three MexB protomers rotate through L/T/O conformations');
    console.log('      → High throughput: can extrude ~1000 drug molecules/second per pump complex');
  }

  private substrate(): void {
    console.log('  [3] MexAB-OprM substrates (broad):');
    console.log('      → Beta-lactams (except imipenem), fluoroquinolones, tetracyclines, chloramphenicol');
    console.log('      → Macrolides, novobiocin, dyes, detergents, bile salts');
    console.log('      → MexXY-OprM: aminoglycosides (unique — only RND pump that extrudes AGs)');
  }

  private resistanceContribution(): void {
    console.log('  [4] Overexpression (nalB mutations in mexR repressor) → multi-drug resistant Pseudomonas');
    console.log('      → Combined with OprD loss → carbapenem + fluoroquinolone resistance simultaneously');
    console.log('      → Intrinsic low-level resistance in wild-type P. aeruginosa partly due to constitutive MexAB');
    console.log('      → Efflux + ESBL + porin loss = extremely drug-resistant (XDR) phenotype');
    console.log('  Other clinically relevant efflux families: MFS (TetA for tetracycline), ABC (MacAB for macrolides)');
  }
}

function main() {
  const pump = new EffluxPump();
  console.log('=== MexAB-OprM Efflux Pump ===');
  console.log(pump.describe());
  pump.function();
}

main();
