import type { CaseStudyDiagram } from './caseStudyDiagrams';

export interface CaseStudy {
  slug: string;
  title: string;
  summary: string;
  role: string;
  kind: 'cloud' | 'automation' | 'network' | 'scope' | 'check' | 'handoff';
  diagram?: CaseStudyDiagram | null;
  tags: string[];
  problem: string;
  approach: string;
  result: string;
  highlights: { label: string; value: string }[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'microsoft-365-acquisition-migration',
    title: 'Bringing 70 users into one Microsoft 365 tenant',
    summary: 'Led the migration of an acquired company into its parent company’s Microsoft tenant, with limited downtime.',
    role: 'Lead engineer',
    kind: 'cloud' as const,
    diagram: 'migration' as const,
    tags: ['Microsoft 365', 'Tenant migration', 'Acquisition'],
    problem: 'For each client, we needed to determine what should move into the new tenant and how it should appear there. A licensed individual mailbox might belong as a shared mailbox or distribution list instead. In another case, a service account’s OneDrive held more than 2 TB of primary file storage that needed to move to a SharePoint site.',
    approach: 'As lead engineer, I led the migration into the destination tenant. The work brought the acquired company into the parent company’s Microsoft environment.',
    result: 'The acquired company was successfully migrated into the parent company’s Microsoft tenant with limited downtime.',
    highlights: [{ label: 'Scope', value: 'Approximately 70 users' }, { label: 'My role', value: 'Lead engineer' }, { label: 'Outcome', value: 'Migrated with limited downtime' }],
  },
  {
    slug: 'azure-functions-msp-integrations',
    title: 'Connecting MSP tools with Azure Functions',
    summary: 'Built custom workflows and integrations across Autotask, Datto RMM, IT Glue, and PagerDuty using Azure Functions.',
    role: 'Primary engineer',
    kind: 'automation' as const,
    diagram: 'msp-integration' as const,
    tags: ['Azure Functions', 'Automation', 'MSP integrations'],
    problem: 'Identified use cases that needed custom workflows and integrations across MSP platforms.',
    approach: 'As primary engineer, I launched an Azure Functions app and restricted inbound network access to approved public IP addresses associated with the platforms involved, including Autotask, IT Glue, and Azure. Additional systems were incorporated as needed.',
    result: 'The implementation enabled custom solutions and integrations between Autotask, Datto RMM, and IT Glue, including custom Autotask workflows and PagerDuty notifications.',
    highlights: [{ label: 'Platform', value: 'Azure Functions' }, { label: 'My role', value: 'Primary engineer' }, { label: 'Outcome', value: 'Custom workflows across MSP tools' }],
  },
  {
    slug: 'identity-lifecycle-automation',
    title: 'Automating the Employee Identity Lifecycle',
    summary: 'Designed and implemented custom integrations that streamlined employee onboarding, account changes, and offboarding for both HR representatives and IT service delivery teams.',
    role: 'Primary engineer',
    kind: 'automation' as const,
    diagram: 'identity-lifecycle' as const,
    tags: ['Autotask', 'Datto RMM', 'IT Glue', 'Azure Functions'],
    problem: 'Employee account provisioning, modification, and deprovisioning were handled inconsistently. Incomplete requests and difficult-to-maintain documentation contributed to ticket backlogs, delayed account changes, and frustration for both the client and service delivery team.',
    approach: 'As primary engineer, I evaluated the existing identity lifecycle request process and designed a guided submission experience using Autotask User-Defined Fields (UDFs) and custom ticket types. Webhooks triggered Azure Functions workflows, enabling custom integrations across Autotask, Datto RMM, and IT Glue to process requests according to client-specific requirements.',
    result: 'The solution standardized employee lifecycle requests, reduced manual administrative effort, improved service delivery responsiveness, and enabled more timely provisioning and removal of user access.',
    highlights: [
      { label: 'Scope', value: 'Employee identity lifecycle' },
      { label: 'My role', value: 'Primary engineer' },
      { label: 'Outcome', value: 'Standardized, automated workflows' },
    ],
  },
  {
    slug: 'proxmox-offsite-backups',
    title: 'Testing recovery before replacing a Proxmox drive',
    summary: 'My home lab relied on one disk with over 95,000 hours of use. Before replacing it, I wanted to know which configurations I could recover if the host disappeared.',
    role: 'Infrastructure engineer',
    kind: 'automation',
    diagram: null,
    tags: ['Proxmox', 'Python', 'systemd', 'rclone', 'SharePoint', 'Azure Functions'],
    problem: 'The host, firewall, DNS service, and network controller each stored their settings differently. A disk failure could take the services and their local exports offline together. I needed a copy outside the lab and a way to catch stale exports even when the transfer succeeded.',
    approach: 'I wrote a Python collector and scheduled it with systemd. An hourly job checks a restricted SFTP inbox for OPNsense exports. A daily job archives Proxmox settings, generates a Pi-hole export, and collects UniFi backups. I used rclone to encrypt file contents and names before upload. I granted the backup app write access to one SharePoint library and confirmed that it could not list a neighboring library. I also built a PowerShell Azure Function that checks credential expiry through Microsoft Graph and sends reminders through ntfy. A weekly audit downloads and decrypts the files, then compares SHA-256 hashes against the local copies.',
    result: 'I restored 12 files into an empty directory, compared them byte for byte with the originals, and confirmed the Proxmox archive could be read. The first full audit verified all 16 files, including the firewall export. The freshness check also flagged a real gap. All five UniFi backups passed verification, but the newest was 24 days old. The test established file recovery for these configurations. A full guest rebuild remains untested.',
    highlights: [
      { label: 'Configuration sources', value: '4 systems' },
      { label: 'Restore test', value: '12 identical files' },
      { label: 'First full audit', value: '16 of 16 verified' },
    ],
  },
];
