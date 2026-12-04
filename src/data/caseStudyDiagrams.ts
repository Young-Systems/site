export interface WorkflowStep {
  title: string;
  description?: string;
  items?: string[];
  /** Optional label on the arrow leading into this step. */
  incoming?: string;
}

export interface WorkflowDiagram {
  eyebrow: string;
  title: string;
  description: string;
  steps: WorkflowStep[];
}

// Each diagram describes only the architecture relevant to its case study.
// Use a dedicated component for diagrams that need a different layout.
export const workflowDiagrams = {
  'msp-integration': {
    eyebrow: 'Conceptual integration flow',
    title: 'Custom logic between the tools.',
    description: 'A simplified view of the platforms involved, rather than a production network diagram.',
    steps: [
      { title: 'Connected MSP platforms', items: ['Autotask', 'Datto RMM', 'IT Glue'] },
      { title: 'Azure Functions', description: 'Custom integration logic and workflows' },
      { title: 'Example outcomes', items: ['Custom Autotask workflows', 'PagerDuty notifications'] },
    ],
  },
  'identity-lifecycle': {
    eyebrow: 'Identity lifecycle workflow',
    title: 'From HR request to account management.',
    description: 'A conceptual overview of the employee identity lifecycle automation process.',
    steps: [
      { title: 'HR representative', description: 'Initiates an employee account request' },
      { title: 'Autotask request form', description: 'Guided submission using custom ticket types and user-defined fields' },
      { title: 'Standardized ticket', description: 'Captures the information needed to process the request' },
      { title: 'Azure Functions', description: 'Runs client-specific automation workflows', incoming: 'Webhook trigger' },
      { title: 'Integrated automation', description: 'Coordinates workflows across the connected MSP tools', items: ['Autotask', 'Datto RMM', 'IT Glue'] },
      { title: 'Identity lifecycle outcomes', items: ['Onboarding', 'Account changes', 'Offboarding'] },
    ],
  },
} satisfies Record<string, WorkflowDiagram>;

export type CaseStudyDiagram = 'migration' | keyof typeof workflowDiagrams;
