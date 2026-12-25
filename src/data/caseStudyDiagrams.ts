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
  expiry: {
    eyebrow: 'Credential monitoring',
    title: 'From expiry date to notification',
    description: 'The backup runs independently. Only the monitor needs to check the date.',
    steps: [
      { title: 'Azure timer', description: 'Start the PowerShell function.' },
      { title: 'Microsoft Graph', incoming: 'Managed identity', description: 'Read credential expiry metadata.' },
      { title: 'Reminder window', incoming: 'Compare dates', description: 'Decide whether a reminder is due.' },
      { title: 'ntfy', incoming: 'When due', description: 'Send the alert using a token referenced from Key Vault.' },
    ],
  },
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
  'backup-recovery': {
    eyebrow: 'Backup and recovery flow',
    title: 'From local exports to a verified offsite copy',
    description: 'The host collects configuration exports. The return path tests whether the encrypted copies can be recovered.',
    steps: [
      { title: 'Configuration sources', items: ['Pi-hole and UniFi containers', 'OPNsense virtual machine', 'Proxmox host'] },
      { title: 'Centralized storage on Proxmox', incoming: 'Scheduled collection', description: 'Python organizes dated exports by service and checks their age.' },
      { title: 'rclone', description: 'Encrypts file contents and names locally before upload.' },
      { title: 'SharePoint backup library', incoming: 'Encrypted copy', description: 'Stores offsite copies separately from the local archives.' },
      { title: 'Recovery check on Proxmox', incoming: 'Download and decrypt', description: 'The weekly audit compares SHA-256 hashes of recovered files with the local originals.' },
    ],
  },
  'graylog-events': {
    eyebrow: 'Event flow',
    title: 'From a log entry to a search result',
    description: 'Each source uses its own input. Both paths converge in Graylog.',
    steps: [
      { title: 'Event sources', items: ['OPNsense → Syslog', 'Python backup jobs → GELF'] },
      { title: 'Graylog inputs', description: 'Receive firewall logs and structured backup events.' },
      { title: 'Graylog Data Node', incoming: 'Index messages', description: 'OpenSearch indexes the messages for retrieval.' },
      { title: 'Graylog search', incoming: 'Query results', description: 'Find the test message and confirm it came from the expected host.' },
    ],
  },
} satisfies Record<string, WorkflowDiagram>;

export type CaseStudyDiagram = 'migration' | keyof typeof workflowDiagrams;
