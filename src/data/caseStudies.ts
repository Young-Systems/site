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
    title: 'Proxmox backups and outage alerts',
    summary: 'I automated encrypted offsite backups and tested two ways to catch problems. I use ntfy for backup notifications and an independent email alert to tell me when the host stops reporting.',
    role: 'Infrastructure engineer',
    kind: 'automation',
    diagram: 'backup-recovery',
    tags: ['Proxmox', 'Python', 'systemd', 'rclone', 'SharePoint', 'Azure Functions'],
    problem: 'Every change to a firewall rule, DNS record, or network policy adds to the work of recreating a lab. Each service had its own way to save that work. I wanted to preserve dated copies in one place, keep them available independently of the host, and know when a service stopped producing fresh exports.',
    approach: 'I wrote a Python collector and used systemd timers to coordinate four sources. An hourly job picks up OPNsense exports from a restricted SFTP inbox. A daily job archives Proxmox settings, generates a Pi-hole export, and collects UniFi backups. I configured rclone to encrypt filenames and contents before upload and to leave older offsite copies in place when local files disappear. I scoped the backup app to one SharePoint library and tested that it could not read another. I routed backup notifications to ntfy, sent job events to Graylog and built a PowerShell Azure Function that checks credential expiration through Microsoft Graph and sends advance reminders through ntfy. I also added an external heartbeat check so I can receive an email even when the host cannot send its own alerts.',
    result: 'The first full audit verified all 16 files. It also showed why backup age matters. All five UniFi files matched their originals, yet the newest export was 24 days old. The freshness alert caught a gap that an integrity check alone would have missed. In a separate recovery test, I downloaded and decrypted 12 files into an empty directory, confirmed that each matched its original byte for byte, and opened the Proxmox archive to check its contents. I scheduled weekly SHA-256 comparisons to repeat the integrity check as the collection grows. I tested backup notifications through ntfy and confirmed both emails in a simulated outage. The first reported the missing heartbeat and the second confirmed that reporting had resumed.',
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
  {
    "slug": "credential-expiry",
    "title": "Catching a backup credential before it expires",
    "summary": "I built a PowerShell function that checks the expiry date in Microsoft Entra ID and sends reminders through ntfy.",
    "role": "Lab engineer",
    "kind": "cloud",
    "tags": [
      "Azure Functions",
      "Microsoft Graph",
      "PowerShell",
      "Key Vault"
    ],
    "problem": "An unattended backup depends on a credential that expires even when every transfer succeeds. A calendar reminder can go stale the first time someone rotates the credential.",
    "approach": "I gave a timer-triggered Azure Function a managed identity and used Microsoft Graph to read the backup application’s credential metadata. The function compares the expiry date with the current date. A Key Vault reference supplies the notification token. The monitor never needs the backup credential’s value.",
    "result": "I checked the date returned by Graph and received a test notification. I kept a fixed-date mode as a manual fallback. The delivery test confirms the notification path. A real rotation still needs a follow-up check that the monitor sees the new expiry and the backup job completes.",
    "highlights": [
      {
        "label": "Schedule",
        "value": "Timer trigger"
      },
      {
        "label": "Source",
        "value": "Microsoft Graph"
      },
      {
        "label": "Delivery",
        "value": "ntfy test received"
      }
    ],
    "diagram": "expiry"
  },
  {
    "slug": "container-storage",
    "title": "Moving application state out of containers",
    "summary": "I moved Jellyfin and Audiobookshelf settings onto the Proxmox host while keeping the paths each application expects.",
    "role": "Lab engineer",
    "kind": "network",
    "tags": [
      "Proxmox",
      "LXC",
      "SQLite"
    ],
    "problem": "The media library and the information about it have different recovery needs. Restoring an audiobook does little for a listener who has lost their place in it.",
    "approach": "I stopped each guest for the copy, preserved the mapped file owners and verified an encrypted round trip before switching mounts. A configuration check caught a change in generated metadata. I compared the storage entries before retrying. I kept the original media locations intact.",
    "result": "Both services came back with their original paths. I checked Jellyfin health and confirmed Audiobookshelf worked after the move. The host can now back up the application state directly. The media files still need their own offsite copy.",
    "highlights": [
      {
        "label": "Applications",
        "value": "2"
      },
      {
        "label": "Host bind mounts",
        "value": "3"
      },
      {
        "label": "Media paths",
        "value": "Unchanged"
      }
    ]
  },
  {
    "slug": "storage-reclamation",
    "title": "Finding unused space in a thin pool",
    "summary": "I measured how much capacity Proxmox recovered after removing unused resources and trimming container filesystems.",
    "role": "Lab engineer",
    "kind": "scope",
    "tags": [
      "Proxmox",
      "LVM",
      "Linux"
    ],
    "problem": "Free space inside a guest and available space in the host thin pool told different stories. Adding up the bytes reported by each trim would overstate what the host gained.",
    "approach": "I checked dependencies on template disks, removed unused resources and recorded allocation before and after running trim on the container root filesystems. I measured the host filesystem separately.",
    "result": "Across the full cleanup, pool usage fell from 67.93% to 52.93%. The trim pass accounted for about 34 GiB of the roughly 51 GiB recovered overall. The measurements came from the same 337.86 GiB pool.",
    "highlights": [
      {
        "label": "Before cleanup",
        "value": "67.93% used"
      },
      {
        "label": "Before trim",
        "value": "63.07% used"
      },
      {
        "label": "After trim",
        "value": "52.93% used"
      }
    ]
  },
  {
    "slug": "infrastructure-source",
    "title": "Putting lab automation under version control",
    "summary": "I compared production backup scripts with Git, then consolidated 13 Compose definitions into nine review templates.",
    "role": "Lab engineer",
    "kind": "automation",
    "tags": [
      "Git",
      "Docker Compose",
      "Ansible"
    ],
    "problem": "Several iterations of the backup scripts existed. The repository copy lacked a notification endpoint check that the live host already used.",
    "approach": "I reconstructed the update, compared SHA-256 checksums and tracked service units, timers and the network override. I checked five agent definitions for equality before consolidating them. The exporter keeps credentials local and generates empty environment examples.",
    "result": "All ten backup files matched the host inventory. The Compose drafts passed structural checks. Runtime validation and automatic deployment remain future work. I kept the unfinished SSH role separate from the standalone playbook.",
    "highlights": [
      {
        "label": "Verified files",
        "value": "10 of 10"
      },
      {
        "label": "Source definitions",
        "value": "13"
      },
      {
        "label": "Review templates",
        "value": "9"
      }
    ]
  },
  {
    "slug": "recovery-validation",
    "title": "Proving an offsite restore works",
    "summary": "I recovered 12 encrypted backup files into an isolated directory and compared each one with its local source.",
    "role": "Lab engineer",
    "kind": "check",
    "tags": [
      "rclone",
      "SharePoint",
      "Recovery"
    ],
    "problem": "A storage report showed zero objects even though I could list the backups by path. I needed to distinguish a reporting issue from data loss.",
    "approach": "I listed the explicit backup path, disabled recursive ListR calls and restored the files outside the live directories. I compared both directory trees byte for byte and checked that the compressed host configuration archive could be read.",
    "result": "All 12 restored files matched. A later audit verified 16 files after the inventory grew. Those tests establish file recovery. Rebuilding a host or importing settings into a replacement application requires a separate drill.",
    "highlights": [
      {
        "label": "Restored",
        "value": "12 files"
      },
      {
        "label": "Differences",
        "value": "0"
      },
      {
        "label": "Later audit",
        "value": "16 of 16"
      }
    ]
  },
  {
    "slug": "private-access",
    "title": "Routing remote access to selected services",
    "summary": "I used NetBird routing peers to reach private applications across segmented networks behind carrier-grade NAT.",
    "role": "Lab engineer",
    "kind": "network",
    "tags": [
      "NetBird",
      "OPNsense",
      "Network segmentation"
    ],
    "problem": "The internet connection sits behind carrier-grade NAT. Remote users needed a route to selected applications without publishing each service directly on the internet.",
    "approach": "I separated routing peers by network zone and used firewall rules to control paths between segments. I checked peer connectivity and collected audit events so I could investigate changes independently of application availability.",
    "result": "I verified the routing peers were connected and established an audit baseline. Peer connectivity alone cannot establish that every access policy works. The next check is to test both permitted and denied paths from representative clients.",
    "highlights": [
      {
        "label": "Transport",
        "value": "NetBird"
      },
      {
        "label": "Boundary",
        "value": "Segmented networks"
      },
      {
        "label": "Evidence",
        "value": "Peer and audit records"
      }
    ]
  },
];
