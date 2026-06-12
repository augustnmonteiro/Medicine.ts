# Medicine as Code

> **For developers who want to understand biology — written in the language you already speak.**

This is a TypeScript codebase where biology is code. Not a textbook. Not flashcards. Not a YouTube playlist.

If you can read a class hierarchy, you can understand microbial taxonomy. If you can follow a decision tree, you can understand clinical diagnosis. If you can reason about generics and type constraints, you can understand how antibodies bind antigens.

This project exists for one reason: **developers learn systems by reading code, not prose**. So this is biology written as a system.

---

## The premise

A microorganism is an object. Its lab test results are boolean fields. Identification is type narrowing. Drug resistance is a subclass. Disease pathology is a function that takes a host and returns a clinical presentation.

```typescript
// Identifying Staphylococcus from first principles:
function identifyStaph(isolate: Staphylococcus): string {
  // All staph: gram-positive cocci in clusters, catalase-positive
  if (isolate.isCoagulase) {
    return 'S. aureus'; // the only coagulase-positive species in the genus
  }
  if (isolate.isNovobiocinSensitive === true)  return 'S. epidermidis';
  if (isolate.isNovobiocinSensitive === false) return 'S. saprophyticus';
  return 'identification incomplete';
}
```

The type system enforces what biology enforces. An `Antibody<SpikeEpitope>` cannot bind an `Antigen<HAStemEpitope>` — the generics are incompatible, just as the molecules are. Wrong pairing = compile error.

Every file is a runnable program. Set a breakpoint anywhere. Step through it. The object graph is the biology.

---

## Quickstart

```bash
npm install -g ts-node typescript
```

Run any module:

```bash
ts-node microbiology/staphylococcus.ts
ts-node microbiology/virology.ts
ts-node immunology/immunology.ts
ts-node pathologies/TUBERCULOSIS.ts
ts-node enzymes/virulence/COAGULASE.ts
```

Each file prints structured output. The object's fields are the organism's biology — inspect them as you would any runtime object.

---

## Module index

### `microbiology/` — Organisms as class hierarchies

| File | What it teaches | Class hierarchy |
|---|---|---|
| `core.ts` | The `Bacterium` abstract base — shared contract for all bacteria | `abstract Bacterium` |
| `gram.ts` | The Gram stain as a type discriminant; LPS and the outer membrane; why beta-lactams can't reach gram-negatives the same way | `GramPositiveBacterium`, `GramNegativeBacterium`, `AtypicalBacterium` |
| `staphylococcus.ts` | `isCoagulase` as the genus-splitting boolean; MRSA resistance mechanism; biofilm as a property | `Staphylococcus` → `StaphAureus`, `StaphEpidermidis`, `StaphSaprophyticus` |
| `streptococcus.ts` | Hemolysis types as an enum; Lancefield grouping; how rheumatic fever emerges from molecular mimicry | `Streptococcus` → `StreptPyogenes`, `StreptAgalactiae`, `StreptPneumoniae`, `ViridansStrep` |
| `mycobacterium.ts` | Why the Gram stain fails on TB; acid-fast staining; RIPE regimen logic; HIV/CD4 risk tiers as conditional logic | `Mycobacterium` → `MTuberculosis`, `MLeprae`, `MACComplex` |
| `mycology.ts` | Three fungal growth forms; ergosterol as the drug target; why endemic fungi are dimorphic | `Fungus` → `Yeast`, `Mold`, `DimorphicFungus` and subclasses |
| `virology.ts` | Baltimore classification as a replication strategy enum; HIV lifecycle as a drug-target list; HBV serology as boolean flags | `Virus` → `HSV1`, `CMV`, `Rotavirus`, `SARSCoV2`, `DengueVirus`, `InfluenzaA`, `HIV1`, `HBV` |

---

### `immunology/` — The immune system as a type system

| File | What it teaches |
|---|---|
| `immunology.ts` | Generic `Antibody<E>` — the compiler verifies antigen-antibody pairing at compile time; Ig class profiles; cytokine-driven class switching; complement pathways as a discriminated union |

---

### `enzymes/` — Biological functions as callable objects

#### `enzymes/replication/` — How pathogens copy themselves (and how drugs stop them)

| File | What it models |
|---|---|
| `DNA_GYRASE.ts` | The bacterial topoisomerase targeted by fluoroquinolones |
| `RNA_POLYMERASE.ts` | Transcription machinery; rifamycin binding site |
| `REVERSE_TRANSCRIPTASE.ts` | HIV's RNA→DNA enzyme; NRTI/NNRTI drug targets |
| `INTEGRASE.ts` | HIV proviral integration; integrase inhibitor mechanism |
| `HIV_PROTEASE.ts` | Viral polyprotein cleavage; protease inhibitor binding |

#### `enzymes/virulence/` — How pathogens cause damage

| File | What it models |
|---|---|
| `CATALASE.ts` | Neutralizes host H₂O₂; key diagnostic boolean for Staph vs. Strep |
| `COAGULASE.ts` | Converts fibrinogen to fibrin; the defining Staph aureus virulence factor |
| `STREPTOKINASE.ts` | Dissolves clots to spread infection; thrombolytic analogy |
| `UREASE.ts` | H. pylori's pH shield; ammonia production in the stomach |
| `IGA_PROTEASE.ts` | Cleaves mucosal antibodies; immune evasion as a method call |
| `PHOSPHOLIPASE.ts` | Membrane disruption enzyme; Candida virulence |

#### `enzymes/resistance/` — How pathogens defeat drugs

| File | What it models |
|---|---|
| `BETA_LACTAMASE.ts` | Hydrolyzes the beta-lactam ring; the most common resistance mechanism; ESBL variants |

---

### `proteins/` — Structural and functional molecules

#### `proteins/surface-proteins/` — How pathogens interact with hosts

| File | What it models |
|---|---|
| `GP120.ts` | HIV surface glycoprotein; CD4/CCR5 binding; entry inhibitor target |
| `GP41.ts` | HIV fusion peptide; membrane merger; fusion inhibitor target |
| `HEMAGGLUTININ.ts` | Influenza receptor binding; antigenic drift/shift |
| `SPIKE.ts` | SARS-CoV-2 spike protein; ACE2 binding; vaccine antigen |
| `M_PROTEIN.ts` | S. pyogenes anti-phagocytic factor; molecular mimicry and rheumatic fever |
| `PROTEIN_A.ts` | S. aureus IgG-binding protein; immune evasion by Fc capture |

#### `proteins/toxins/` — Proteins that directly damage the host

| File | What it models |
|---|---|
| `TSST1.ts` | Toxic shock syndrome toxin; superantigen mechanism; massive T-cell activation |
| `PNEUMOLYSIN.ts` | S. pneumoniae pore-forming toxin; membrane disruption |
| `STREPTOLYSIN_O.ts` | Anti-streptolysin O (ASO) titer; oxygen-labile hemolysin |
| `STREPTOLYSIN_S.ts` | Oxygen-stable hemolysin; beta-hemolysis on blood agar |

#### `proteins/structural/` and `proteins/transport/`

| File | What it models |
|---|---|
| `FLAGELLIN.ts` | Bacterial motility protein; TLR5 ligand; innate immune trigger |
| `PORIN.ts` | Outer membrane channel; gram-negative drug entry route |
| `EFFLUX_PUMP.ts` | Active drug export; resistance mechanism across many antibiotic classes |

---

### `medications/` — Drugs as typed objects with mechanisms and targets

#### `medications/antibiotics/`
Classes for beta-lactams, fluoroquinolones, glycopeptides, rifamycins, hydrazides, pyrazinamides, and ethambutol — each with `mechanism`, `spectrum`, `target`, and resistance properties.

#### `medications/antifungals/`
Azoles (ergosterol synthesis inhibitors), echinocandins (glucan synthase inhibitors), and polyenes (ergosterol membrane disruptors) — modeled as typed objects with binding targets.

#### `medications/antivirals/`
Nucleoside analogues (chain terminators) and neuraminidase inhibitors — each tied to the specific viral enzyme they target.

---

### `pathologies/` — Disease as a function of organism + host

Each file is a clinical scenario: a pathogen, a host, and the resulting presentation. These are the system-level views — they pull from every other module.

| File | What it teaches |
|---|---|
| `TUBERCULOSIS.ts` | TB latency, reactivation triggers, RIPE regimen, drug resistance cascade |
| `HIV_AIDS.ts` | Viral lifecycle, CD4 decline curve, opportunistic infection risk tiers |
| `BACTERIAL_MENINGITIS.ts` | Age-stratified etiology, empirical therapy, dexamethasone rationale |
| `COMMUNITY_ACQUIRED_PNEUMONIA.ts` | Typical vs. atypical pathogens, CURB-65 severity scoring, antibiotic selection |
| `ENDOCARDITIS.ts` | HACEK group, Staph aureus vs. Viridans Strep, Duke criteria |
| `MRSA_BACTEREMIA.ts` | PBP2a resistance mechanism, vancomycin MIC creep, daptomycin alternative |
| `RHEUMATIC_FEVER.ts` | Strep pharyngitis → molecular mimicry → cardiac valve damage |
| `STREPTOCOCCAL_PHARYNGITIS.ts` | Centor criteria, rapid strep test logic, penicillin vs. amoxicillin |
| `STAPHYLOCOCCAL_SKIN_INFECTION.ts` | Folliculitis → furuncle → carbuncle → abscess progression |
| `CANDIDIASIS.ts` | Mucosal vs. invasive disease, fluconazole resistance in C. glabrata |
| `CRYPTOCOCCAL_MENINGITIS.ts` | India ink staining, cryptococcal antigen, amphotericin + flucytosine induction |
| `INVASIVE_ASPERGILLOSIS.ts` | Neutropenia risk, galactomannan assay, voriconazole therapy |
| `INFLUENZA.ts` | HA antigenic variation, oseltamivir window, pandemic strain emergence |

---

## Design principles

**You learn by reading code, not comments.** The class hierarchy is the taxonomy. The booleans are the lab results. The inheritance chain is the phylogeny. Comments only explain the non-obvious — why a Gram stain fails on mycobacteria, why coagulase matters more than any other single test.

**Boolean properties use `isXxx` naming.** `isCatalase`, `isCoagulase`, `isEnveloped`, `hasOuterMembrane` — lab test results are booleans, not strings.

**Every file runs standalone.** No test runner. No framework. `ts-node <file>` prints the full output. Set a breakpoint anywhere.

**Classes mirror taxonomy.** `StaphAureus extends Staphylococcus extends GramPositiveBacterium extends Bacterium` maps directly to the biological classification tree. The compiler enforces the hierarchy biology enforces.

**Clinical fidelity over simplification.** Treatment notes reflect real first-line choices. Not a substitute for current clinical guidelines — this is educational.

---

## What to build next

- Add a new pathogen by extending the right base class — the compiler tells you exactly which abstract members you're missing
- Write a `diagnose()` function that takes a `Map<string, boolean>` of lab results and returns the matching species
- Model antibiotic resistance as a type: `{ mechanism: 'beta-lactamase' | 'PBP-alteration' | 'efflux-pump'; gene?: string }`
- Add a `Patient` class with `cd4Count`, `isImmunocompromised`, and `age` fields — wire it to the risk thresholds in `mycobacterium.ts`, `virology.ts`, and the pathologies
- Implement `immuneEvasionStrategy()` on each `Virus` subclass and trace how each one maps to a drug target
- Model the complement cascade as a state machine: `{ pathway: 'classical' | 'lectin' | 'alternative'; currentStep: C1 | C3 | C5 | MAC }`
