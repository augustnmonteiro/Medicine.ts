export interface Patient {
  weightKg: number;
  renalFunction: 'normal' | 'mild' | 'moderate' | 'severe' | 'esrd';
  ageYears?: number;
}

export interface DoseResult {
  dose: string;
  frequency: string;
  route: string;
  notes: string[];
}

export interface Posology {
  standardDose: string;
  renalAdjustment: Partial<Record<Patient['renalFunction'], string>>;
  route: string;
  halfLifeHours: number;
}

export abstract class Medication {
  abstract readonly name: string;
  abstract readonly drugClass: string;
  abstract readonly mechanismOfAction: string;
  abstract readonly spectrum: string[];
  abstract readonly sideEffects: string[];
  abstract readonly posology: Posology;

  calculate(patient: Patient): DoseResult {
    const notes: string[] = [];
    let dose = this.posology.standardDose;
    const renalAdj = this.posology.renalAdjustment[patient.renalFunction];

    if (renalAdj) {
      dose = renalAdj;
      notes.push(`Renal adjustment (${patient.renalFunction} function): ${renalAdj}`);
    }

    const weightAdjusted = this.weightBasedDose(patient.weightKg);
    if (weightAdjusted) {
      dose = weightAdjusted;
      notes.push(`Weight-based: ${patient.weightKg} kg`);
    }

    return {
      dose,
      frequency: this.posology.standardDose,
      route: this.posology.route,
      notes,
    };
  }

  protected weightBasedDose(_weightKg: number): string | null {
    return null;
  }

  describe(): string {
    return `${this.name} [${this.drugClass}] — ${this.mechanismOfAction}`;
  }

  printProfile(): void {
    console.log(`\n=== ${this.name} ===`);
    console.log(`Class: ${this.drugClass}`);
    console.log(`MOA: ${this.mechanismOfAction}`);
    console.log(`Spectrum: ${this.spectrum.join(', ')}`);
    console.log(`Side effects: ${this.sideEffects.join(', ')}`);
    console.log(`Route: ${this.posology.route} | Half-life: ${this.posology.halfLifeHours}h`);
    console.log(`Standard dose: ${this.posology.standardDose}`);
  }
}
