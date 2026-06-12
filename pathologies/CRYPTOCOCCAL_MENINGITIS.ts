import { Pathology, printPathologyProfile } from './pathology';
import { AmphotericinB } from '../medications/antifungals/polyenes/AMPHOTERICIN_B';
import { Fluconazole } from '../medications/antifungals/azoles/FLUCONAZOLE';

const patient = { weightKg: 65, renalFunction: 'normal' as const };

const cryptococcalMeningitis: Pathology = {
  name: 'Cryptococcal Meningitis',
  causativeOrganism: 'Cryptococcus neoformans (var. grubii serotype A — most common in HIV); encapsulated yeast',
  pathogenesis: 'Inhalation of desiccated capsule-deficient spores from pigeon droppings → pulmonary infection → hematogenous spread to CNS; capsule blocks phagocytosis + complement; melanin (from phenoloxidase) scavenges free radicals; urease alkalinizes environment; India ink stain shows halo',

  diagnosticCriteria: {
    clinical: [
      'Headache (most common, often severe), altered mental status',
      'Subacute presentation (weeks) — less acute than bacterial meningitis',
      'Focal neurologic deficits less common',
      'Elevated ICP: papilledema, diplopia, hearing loss — ICP management critical',
      'Risk: HIV (CD4 <100), solid organ transplant, corticosteroids, anti-CD20 therapy',
    ],
    laboratory: [
      'LP: opening pressure elevated (>20 cm H2O, often >40 cm); India ink stain positive in 80%',
      'Cryptococcal antigen (CrAg): CSF and serum — sensitivity >95%; titer correlates with fungal burden',
      'Culture: CSF, blood, urine — positive in most HIV patients',
      'WBC: often low (few PMNs) in AIDS — muted inflammatory response',
    ],
    imaging: [
      'MRI: Virchow-Robin space dilation (cryptococcomas), gelatinous pseudocysts',
      'CT: may be normal; hydrocephalus with high ICP',
    ],
  },

  treatmentRegimens: [
    {
      medication: new AmphotericinB(),
      patient,
      indication: 'Induction phase (weeks 1–2): L-AmB + flucytosine (5-FC) — most fungicidal combination',
      durationWeeks: 2,
      getDose() {
        const d = this.medication.calculate(this.patient);
        d.notes.push('Add flucytosine 25 mg/kg PO q6h (renally adjusted) for induction combination');
        d.notes.push('5-FC: inhibits RNA synthesis via fluorouracil metabolite → synergistic with AmB');
        return d;
      },
    },
    {
      medication: new Fluconazole(),
      patient,
      indication: 'Consolidation (weeks 3–10): 400 mg/day; Maintenance (suppression): 200 mg/day indefinitely in HIV',
      durationWeeks: 52,
      getDose() { return this.medication.calculate(this.patient); },
    },
  ],

  complications: [
    'Elevated ICP (most common cause of death) — therapeutic LPs daily until pressure <20 cm; consider VP shunt',
    'IRIS after ART initiation in HIV — do NOT delay ART >4–5 weeks after antifungal start (COAT trial)',
    'Relapse if suppressive therapy stopped prematurely (ART must achieve CD4 >200 for ≥6 months)',
    'Blindness (optic nerve herniation from elevated ICP)',
    'Cryptococcoma (mass lesion) — may require surgery',
    'Hearing loss (VIII nerve involvement)',
  ],

  printProfile() { printPathologyProfile(this); },
};

cryptococcalMeningitis.printProfile();
