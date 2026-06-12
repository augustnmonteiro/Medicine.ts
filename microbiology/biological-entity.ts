// biological-entity.ts — The abstract root of all life (and viruses).
//
// Every entity in this codebase — bacterium, fungus, virus — must implement
// this contract. It's the interface that pathologies and immune cells program against.
//
// Viruses are acellular (not alive in the traditional sense), but they fit here
// because they cause disease and have treatments — the two things a clinician cares about.

export type Domain = 'Bacteria' | 'Archaea' | 'Eukarya' | 'Virus';

export abstract class BiologicalEntity {
  abstract readonly name: string;
  abstract readonly domain: Domain;

  // What diseases does this organism cause?
  abstract causeDiseases(): string[];

  // What drug treats it? Returns a clinical summary string.
  abstract treatWith(): string;

  describe(): string {
    return `[${this.domain}] ${this.name}`;
  }
}

// -------------------------------------------------------------------
// Demo
// -------------------------------------------------------------------
class DemoEntity extends BiologicalEntity {
  readonly name = 'Demo organism';
  readonly domain = 'Bacteria' as const;
  causeDiseases() { return ['demo disease']; }
  treatWith() { return 'demo treatment'; }
}

function main() {
  const e = new DemoEntity();
  console.log('BiologicalEntity contract:');
  console.log('describe()      →', e.describe());
  console.log('causeDiseases() →', e.causeDiseases());
  console.log('treatWith()     →', e.treatWith());
}

main();
