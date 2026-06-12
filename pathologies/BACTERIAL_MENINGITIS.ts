import { Pathology, printPathologyProfile } from './pathology';
import { Ceftriaxone } from '../medications/antibiotics/beta-lactams/CEFTRIAXONE';
import { Vancomycin } from '../medications/antibiotics/glycopeptides/VANCOMYCIN';

const patient = { weightKg: 70, renalFunction: 'normal' as const };

const bacterialMeningitis: Pathology = {
  name: 'Bacterial Meningitis',
  causativeOrganism: 'S. pneumoniae (adults, most common), N. meningitidis (college students), Listeria monocytogenes (elderly/immunocompromised), GBS + E. coli (neonates)',
  pathogenesis: 'Bacteremia → crossing blood-brain barrier (via transcytosis or Trojan horse in monocytes) → subarachnoid space invasion → TNF/IL-1/IL-6 storm → cerebral edema → ↑ICP → herniation; bacterial cell wall products (LPS, PGN, LTA) trigger cascade independent of live bacteria → dexamethasone blunts this',

  diagnosticCriteria: {
    clinical: [
      'Triad: fever + stiff neck (nuchal rigidity) + altered mental status (present in <50% simultaneously)',
      'Kernig\'s sign: resistance to knee extension with hip flexed',
      'Brudzinski\'s sign: passive neck flexion → hip/knee flexion',
      'Petechial/purpuric rash: N. meningitidis (do NOT wait for LP — give PCN G or ceftriaxone immediately)',
      'Photophobia, phonophobia',
    ],
    laboratory: [
      'LP: opening pressure >20 cm H2O; WBC >1000 (PMN predominant); glucose <40 mg/dL; protein >200 mg/dL',
      'CSF Gram stain + culture (positive in 70–80% before antibiotics)',
      'Blood cultures ×2 before antibiotics',
      'Cryptococcal antigen (if HIV+)',
      'PCR multiplex panel (BioFire): rapid pathogen ID',
    ],
    imaging: [
      'CT head before LP only if: papilledema, focal neuro deficit, immunocompromised, recent seizure',
      'MRI with contrast: meningeal enhancement, subdural empyema, cerebritis',
    ],
  },

  treatmentRegimens: [
    {
      medication: new Ceftriaxone(),
      patient,
      indication: 'Empiric coverage — S. pneumoniae, N. meningitidis, Listeria (add ampicillin if >50y or immunocompromised)',
      durationWeeks: 2,
      getDose() {
        const d = this.medication.calculate(this.patient);
        d.dose = '2 g IV q12h (meningitis dose)';
        return d;
      },
    },
    {
      medication: new Vancomycin(),
      patient,
      indication: 'Cover PCN-resistant S. pneumoniae until susceptibilities known',
      durationWeeks: 2,
      getDose() { return this.medication.calculate(this.patient); },
    },
  ],

  complications: [
    'Cerebral herniation (medical emergency — mannitol, hyperventilation, neurosurgery)',
    'Hearing loss (most common neurologic sequel — pneumococcal; dexamethasone reduces risk)',
    'Waterhouse-Friderichsen syndrome (N. meningitidis): bilateral adrenal hemorrhage → adrenal crisis',
    'SIADH → hyponatremia → seizures',
    'Subdural empyema, brain abscess, ventriculitis',
    'Cognitive impairment, seizure disorder (long-term sequelae)',
    'Disseminated meningococcemia: DIC, purpura fulminans, limb necrosis',
  ],

  printProfile() { printPathologyProfile(this); },
};

bacterialMeningitis.printProfile();
