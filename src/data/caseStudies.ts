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
    title: 'Preserving Proxmox lab configurations with verified offsite backups',
    summary: 'I added an encrypted offsite copy to my home lab’s backup routine. To make sure those copies would be useful months later, I built checks for how recently each system exported its settings and tested what I could recover from SharePoint.',
    role: 'Infrastructure engineer',
    kind: 'automation',
    diagram: 'backup-recovery',
    tags: ['Proxmox', 'Python', 'systemd', 'rclone', 'SharePoint', 'Azure Functions'],
    problem: 'Every change to a firewall rule, DNS record, or network policy adds to the work of recreating a lab. Each service had its own way to save that work. I wanted to preserve dated copies in one place, keep them available independently of the host, and know when a service stopped producing fresh exports.',
    approach: 'I wrote a Python collector and used systemd timers to coordinate four sources. An hourly job picks up OPNsense exports from a restricted SFTP inbox. A daily job archives Proxmox settings, generates a Pi-hole export, and collects UniFi backups. I configured rclone to encrypt filenames and contents before upload and to leave older offsite copies in place when local files disappear. I scoped the backup app to one SharePoint library and tested that it could not read another. To keep the process running unattended, I sent job events to Graylog and built a PowerShell Azure Function that checks credential expiration through Microsoft Graph and sends advance reminders through ntfy.',
    result: 'The first full audit verified all 16 files. It also showed why backup age matters. All five UniFi files matched their originals, yet the newest export was 24 days old. The freshness alert caught a gap that an integrity check alone would have missed. In a separate recovery test, I downloaded and decrypted 12 files into an empty directory, confirmed that each matched its original byte for byte, and opened the Proxmox archive to check its contents. I scheduled weekly SHA-256 comparisons to repeat the integrity check as the collection grows.',
    highlights: [
      { label: 'Configuration sources', value: '4 systems' },
      { label: 'Restore test', value: '12 identical files' },
      { label: 'First full audit', value: '16 of 16 verified' },
    ],
  },
  {
    slug: 'graylog-centralized-logging',
    title: 'Tracing a missing backup event through Graylog',
    summary: 'My backup job reported success, but its test message never appeared in search. That gave me a practical way to test the logging system I had built for my home lab.',
    role: 'Infrastructure engineer',
    kind: 'network',
    diagram: 'graylog-events',
    tags: ['Graylog', 'Docker Compose', 'OPNsense', 'Syslog', 'GELF', 'OpenSearch'],
    problem: 'Firewall events and backup results lived in separate logs. I wanted one place to investigate both, with enough context to identify the source and severity of each event. When a backup message went missing, I needed to tell whether the sender, the network, or the search service was responsible.',
    approach: 'I deployed Graylog, MongoDB, and a Graylog Data Node with Docker Compose. I configured OPNsense to forward syslog and added structured GELF events to the Python backup jobs. A test from the monitoring host appeared in search, while the same test from the backup host did not. I traced the difference to a Docker port published only on loopback and bound the UDP input to the intended internal interface.',
    result: 'Restarting Graylog exposed a second issue. The Data Node was still serving an expired TLS certificate. I checked the certificate presented by the running service, restarted the Data Node, and confirmed it presented the renewed certificate. Once Graylog reconnected, I ran the backup notification test from the original host and found the event in search. That same test now gives me a repeatable way to check the entire path after changes.',
    highlights: [
      { label: 'Event sources', value: 'Firewall and backup jobs' },
      { label: 'Input formats', value: 'Syslog and GELF' },
      { label: 'Validation', value: 'Remote event found in search' },
    ],
  },
];
