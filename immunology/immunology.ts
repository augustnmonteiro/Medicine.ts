// immunology.ts — The immune system as a type-safe event bus with generic message passing.
//
// The central metaphor: an antibody is a generic function parameterized by
// the epitope it recognizes. Binding the wrong epitope is a compile-time error —
// exactly as it is in biology (a mismatched antibody has zero functional affinity).
//
// This file models:
//   - Antigens and their epitopes (the "keys" the immune system reads)
//   - The five immunoglobulin classes (IgG, IgM, IgA, IgE, IgD)
//   - Generic Antibody<E> — binding is type-checked at compile time
//   - B-cell activation, class switching, and somatic hypermutation as class methods
//   - Complement activation pathways as a discriminated union

// -------------------------------------------------------------------
// Epitopes — the specific molecular "handle" an antibody grabs
// -------------------------------------------------------------------

// An epitope is identified by a string literal type — the compiler verifies pairing
export interface Epitope<ID extends string = string> {
  readonly id: ID;
  readonly type: 'linear' | 'conformational'; // linear = sequence; conformational = 3D shape
  readonly aminoAcids: string;                // residues forming the epitope
  readonly isImmunodominant: boolean;         // whether most antibodies target this region
}

// -------------------------------------------------------------------
// Antigens — anything the immune system can recognize
// -------------------------------------------------------------------

export interface Antigen<E extends Epitope = Epitope> {
  readonly name: string;
  readonly source: 'bacterial' | 'viral' | 'fungal' | 'self' | 'allergen' | 'tumor';
  readonly epitopes: readonly E[];
  readonly isThymusDependent: boolean; // T-dependent = requires T-cell help for full IgG response
}

// -------------------------------------------------------------------
// Immunoglobulin classes
// -------------------------------------------------------------------

export type IgClass = 'IgG' | 'IgM' | 'IgA' | 'IgE' | 'IgD';

export interface IgProfile {
  readonly class: IgClass;
  readonly structure: string;
  readonly halfLifeDays: number;
  readonly crossesPlacenta: boolean;   // only IgG crosses via FcRn receptor
  readonly activatesComplement: boolean;
  readonly primaryFunction: string;
}

export const IG_PROFILES: Record<IgClass, IgProfile> = {
  IgG: {
    class: 'IgG',
    structure: 'Monomer (4 subclasses: IgG1, IgG2, IgG3, IgG4)',
    halfLifeDays: 23, // longest half-life; neonatal protection via maternal transfer
    crossesPlacenta: true,
    activatesComplement: true,
    primaryFunction: 'Secondary immune response; opsonization; ADCC; neutralization; neonatal immunity via placenta',
  },
  IgM: {
    class: 'IgM',
    structure: 'Pentamer (5 monomers joined by J chain) — 10 antigen-binding sites',
    halfLifeDays: 5,
    crossesPlacenta: false,
    activatesComplement: true, // best complement activator due to pentameric avidity
    primaryFunction: 'First antibody produced (primary response); best agglutinator; ABO blood group antibodies',
  },
  IgA: {
    class: 'IgA',
    structure: 'Serum: monomer. Secretory IgA (sIgA): dimer + secretory component + J chain',
    halfLifeDays: 6,
    crossesPlacenta: false,
    activatesComplement: false, // does NOT activate classical or alternative pathway
    primaryFunction: 'Mucosal immunity — tears, saliva, breast milk, respiratory/GI secretions; first line defense at body surfaces',
  },
  IgE: {
    class: 'IgE',
    structure: 'Monomer — Fc region binds FcεRI on mast cells and basophils',
    halfLifeDays: 2, // shortest half-life in serum; extremely long-lived when bound to mast cells
    crossesPlacenta: false,
    activatesComplement: false,
    primaryFunction: 'Allergy and anaphylaxis (mast cell degranulation); parasitic worm (helminth) defense',
  },
  IgD: {
    class: 'IgD',
    structure: 'Monomer — primarily membrane-bound on naive B cells',
    halfLifeDays: 3,
    crossesPlacenta: false,
    activatesComplement: false,
    primaryFunction: 'B-cell surface receptor (co-expressed with IgM on naive B cells); signals for B-cell activation',
  },
};

// -------------------------------------------------------------------
// Generic Antibody<E> — the paratope must match the epitope ID
// -------------------------------------------------------------------

export class Antibody<E extends Epitope> {
  readonly igClass: IgClass;
  readonly paratope: E['id']; // the compiler verifies this matches the epitope type parameter

  // Affinity matures through somatic hypermutation in germinal centers
  private _affinityMaturationRounds = 0;
  get affinityKd(): string {
    const base = 1e-8; // typical naive B cell: ~10 nM
    const matured = base / Math.pow(10, this._affinityMaturationRounds);
    return `Kd ≈ ${matured.toExponential(1)} M (${this._affinityMaturationRounds} SHM rounds)`;
  }

  constructor(igClass: IgClass, paratope: E['id']) {
    this.igClass = igClass;
    this.paratope = paratope;
  }

  // TypeScript enforces that you can only call this with an antigen that has a matching epitope
  bind(antigen: Antigen<E>): { success: boolean; message: string } {
    const matchingEpitope = antigen.epitopes.find(e => e.id === this.paratope);
    if (matchingEpitope) {
      return {
        success: true,
        message: `${this.igClass} antibody bound epitope "${matchingEpitope.id}" ` +
          `(${matchingEpitope.type}${matchingEpitope.isImmunodominant ? ', immunodominant' : ''})`,
      };
    }
    return {
      success: false,
      message: `No matching epitope for paratope "${this.paratope}" on antigen "${antigen.name}"`,
    };
  }

  matureAffinity(rounds: number): this {
    this._affinityMaturationRounds += rounds;
    return this;
  }

  profile(): IgProfile {
    return IG_PROFILES[this.igClass];
  }
}

// -------------------------------------------------------------------
// Class switching — B cells change constant region (IgM → IgG, IgA, IgE)
//   driven by cytokine signals from T helper cells
// -------------------------------------------------------------------

export type ThCytokine = 'IL-4' | 'IL-5' | 'IL-13' | 'IFN-γ' | 'TGF-β';

export function classSwitchOutcome(cytokine: ThCytokine): IgClass {
  // This switch is the immune system's compiler — each cytokine signal deterministically
  // routes the B cell to a specific Ig class
  switch (cytokine) {
    case 'IL-4':   return 'IgE'; // Th2 signal → allergy/helminth defense
    case 'IL-5':   return 'IgA'; // with IL-4; also drives eosinophil activation
    case 'IL-13':  return 'IgE'; // IL-4-like; Th2; allergy
    case 'IFN-γ':  return 'IgG'; // Th1 signal → opsonizing antibodies for intracellular pathogens
    case 'TGF-β':  return 'IgA'; // mucosal sites; also drives regulatory T cells
  }
}

// -------------------------------------------------------------------
// Complement activation — three pathways, same outcome (MAC)
// -------------------------------------------------------------------

export type ComplementPathway =
  | { kind: 'classical';    trigger: 'IgG or IgM bound to antigen' }
  | { kind: 'lectin';       trigger: 'MBL (mannose-binding lectin) binds mannose on pathogen surface' }
  | { kind: 'alternative';  trigger: 'spontaneous C3 hydrolysis on pathogen surface; no antibody needed' };

export function complementOutcome(pathway: ComplementPathway): string {
  // All three pathways converge at C3 convertase → C3b → C5 convertase → MAC (C5b-9)
  const shared = 'Converges at C3 → C3b (opsonin) + C3a (anaphylatoxin) → C5a (potent chemoattractant) + MAC (C5b-9, pore in membrane)';

  switch (pathway.kind) {
    case 'classical':
      return `Classical pathway: ${pathway.trigger} → C1q binding → C1r/C1s activation → C4/C2 → C3 convertase. ${shared}`;
    case 'lectin':
      return `Lectin pathway: ${pathway.trigger} → MASP-1/2 activation → C4/C2 → C3 convertase. ${shared}. No antibody required — innate.`;
    case 'alternative':
      return `Alternative pathway: ${pathway.trigger} → factor B/D/properdin → C3 convertase (C3bBb). ${shared}. First line of defense — no antibody needed.`;
  }
}

// -------------------------------------------------------------------
// Concrete example antigens and antibodies
// -------------------------------------------------------------------

// Spike protein of SARS-CoV-2 with its receptor-binding domain epitope
type SpikeEpitope = Epitope<'spike-RBD'>;

const spikeRBDEpitope: SpikeEpitope = {
  id: 'spike-RBD',
  type: 'conformational',
  aminoAcids: 'Y449, Y453, L455, F456, A475, S477, T478, E484, Q493, G496, Q498, T500, N501, G502, Y505',
  isImmunodominant: true,
};

const spikeAntigen: Antigen<SpikeEpitope> = {
  name: 'SARS-CoV-2 Spike protein',
  source: 'viral',
  epitopes: [spikeRBDEpitope],
  isThymusDependent: true, // protein antigen → requires T-cell help → IgG class switch
};

// Anti-spike IgG (produced by mRNA vaccination or natural infection)
const antiSpikeIgG = new Antibody<SpikeEpitope>('IgG', 'spike-RBD');

// Influenza hemagglutinin with stem epitope
type HAStemEpitope = Epitope<'HA-stem'>;

const haStemEpitope: HAStemEpitope = {
  id: 'HA-stem',
  type: 'conformational',
  aminoAcids: 'Highly conserved stem region (cross-reactive across subtypes)',
  isImmunodominant: false, // immunodominant epitopes are on the head (variable); stem is subdominant
};

const haAntigen: Antigen<HAStemEpitope> = {
  name: 'Influenza A Hemagglutinin',
  source: 'viral',
  epitopes: [haStemEpitope],
  isThymusDependent: true,
};

const broadlyNeutralizingAb = new Antibody<HAStemEpitope>('IgG', 'HA-stem');

// -------------------------------------------------------------------
// main()
// -------------------------------------------------------------------
function main() {
  console.log('=== Immunology: Antibodies as Generic Types ===\n');

  console.log('--- Immunoglobulin Class Profiles ---\n');
  for (const [cls, profile] of Object.entries(IG_PROFILES)) {
    console.log(`${cls}:`);
    console.log(`  Structure: ${profile.structure}`);
    console.log(`  Half-life: ${profile.halfLifeDays} days`);
    console.log(`  Crosses placenta: ${profile.crossesPlacenta}`);
    console.log(`  Activates complement: ${profile.activatesComplement}`);
    console.log(`  Function: ${profile.primaryFunction}`);
    console.log();
  }

  console.log('--- Antibody Binding (type-safe) ---\n');

  // Correct binding: anti-spike IgG + spike antigen → success
  const bindingResult = antiSpikeIgG.bind(spikeAntigen);
  console.log('Anti-spike IgG binding spike antigen:', bindingResult.message);

  // Affinity maturation
  antiSpikeIgG.matureAffinity(5);
  console.log('After 5 rounds of SHM:', antiSpikeIgG.affinityKd);

  // Cross-reactive universal flu antibody targeting conserved stem
  const stemBinding = broadlyNeutralizingAb.bind(haAntigen);
  console.log('\nBroadly neutralizing anti-HA stem Ab:', stemBinding.message);

  // Note: trying to bind the wrong antigen compiles and returns failure gracefully:
  // antiSpikeIgG.bind(haAntigen) — TypeScript would flag this at compile time
  // because Antigen<HAStemEpitope> doesn't satisfy Antigen<SpikeEpitope>

  console.log('\n--- Class Switch Outcomes (cytokine → Ig class) ---\n');
  const cytokines: ThCytokine[] = ['IL-4', 'IFN-γ', 'TGF-β', 'IL-13'];
  for (const c of cytokines) {
    console.log(`${c} → ${classSwitchOutcome(c)}`);
  }

  console.log('\n--- Complement Pathways ---\n');
  const pathways: ComplementPathway[] = [
    { kind: 'classical',   trigger: 'IgG or IgM bound to antigen' },
    { kind: 'lectin',      trigger: 'MBL (mannose-binding lectin) binds mannose on pathogen surface' },
    { kind: 'alternative', trigger: 'spontaneous C3 hydrolysis on pathogen surface; no antibody needed' },
  ];
  for (const p of pathways) {
    console.log(complementOutcome(p));
    console.log();
  }

  console.log('--- Ig class: crosses placenta? ---\n');
  for (const [cls, profile] of Object.entries(IG_PROFILES)) {
    console.log(`${cls}: crossesPlacenta = ${profile.crossesPlacenta}`);
  }
}

main();
