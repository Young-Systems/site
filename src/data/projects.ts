export const projectCategories = {
  professional: { title: 'Professional Projects', description: 'Work delivered or developed in business and client environments.' },
  lab: { title: 'Lab & Exploration', description: 'Personal infrastructure, testing, and hands-on learning.' },
} as const;
export type ProjectCategory = keyof typeof projectCategories;

// Keys correspond to the service catalog, independently of professional/lab context.
export const projectServices = {
  migration: { title: 'Migration Engineering', serviceIndex: 0 },
  automation: { title: 'Automation Engineering', serviceIndex: 1 },
  infrastructure: { title: 'Cloud & Infrastructure Engineering', serviceIndex: 2 },
  identity: { title: 'Identity & Access Management', serviceIndex: 3 },
  endpoints: { title: 'Endpoint Management', serviceIndex: 4 },
  integrations: { title: 'Integration Engineering', serviceIndex: 5 },
  'msp-tools': { title: 'MSP Tooling', serviceIndex: 6 },
  planning: { title: 'Assessments & Project Planning', serviceIndex: 7 },
} as const;
export type ProjectService = keyof typeof projectServices;

export interface Project {
  category: ProjectCategory;
  services: [ProjectService, ...ProjectService[]];
  title: string;
  description: string;
  summary?: string;
  tags: string[];
  status: string;
  href?: string;
  featured?: boolean;
}

// Add, remove, or reorder projects here. The Projects page uses the full list.
// Set featured to true to also display a project on the homepage.
export const projects: Project[] = [
  {
    category: 'professional',
    title: 'Microsoft 365 Acquisition Migration',
    services: ['migration', 'planning'],
    description: 'Lead engineer for an approximately 70-user migration into a parent company’s Microsoft tenant, completed with limited downtime.',
    tags: ['Microsoft 365', 'Tenant migration'],
    status: 'Completed',
    href: '/projects/microsoft-365-acquisition-migration',
    featured: true,
  },
  {
    category: 'professional',
    title: 'Microsoft 365 Migration Toolkit',
    services: ['migration', 'automation'],
    description: 'PowerShell-driven discovery, staging, validation, and remediation workflows for Microsoft 365 migration projects.',
    tags: ['PowerShell', 'Microsoft Graph', 'Exchange Online'],
    status: 'Completed',
    featured: false,
  },
  {
    category: 'professional',
    title: 'Identity and Access Management Improvements',
    services: ['identity', 'automation'],
    summary: 'Microsoft Graph reporting to review group membership and standardize access with department owners.',
    description: 'By utilizing Graph, I am able to build a custom report to export current user and group membership. With this data, I work with department heads to confirm usage and standardize access provisions.',
    tags: ['Microsoft 365', 'Microsoft Graph', 'Entra ID'],
    status: 'Operating',
    featured: false,
  },
  {
    category: 'lab',
    title: 'Microsoft Entra Test Tenant',
    services: ['identity', 'infrastructure'],
    description: 'Leveraging the free E5 trial plan for testing custom solutions and implementing best practices while studying Microsoft services.',
    tags: ['Microsoft 365', 'Microsoft Administration', 'Entra ID'],
    status: 'Operating',
    featured: false,
  },
  {
    category: 'lab',
    title: 'Segmented Proxmox Environment',
    services: ['infrastructure'],
    description: 'I segmented a Proxmox lab with OPNsense routing, isolated service networks, centralized DNS, and secure remote access.',
    tags: ['Proxmox', 'OPNsense', 'VLANs', 'NetBird'],
    status: 'Operating',
    featured: false,
  },
  {
    category: 'lab',
    title: 'Cloud Edge Services',
    services: ['infrastructure', 'identity'],
    description: 'Public-cloud ingress and identity layer that connects remote clients to private services without directly exposing the homelab.',
    tags: ['Traefik', 'Authentik', 'Docker', 'OCI'],
    status: 'Operating',
    featured: false,
  },
  {
    category: 'lab',
    title: 'Media Automation Platform',
    services: ['automation', 'infrastructure'],
    description: 'Containerized request, acquisition, organization, and playback pipeline with network isolation and shared storage.',
    tags: ['Docker Compose', 'Jellyfin', 'Linux'],
    status: 'Operating',
    featured: false,
  },
  {
    category: 'lab',
    title: 'Network Documentation Model',
    services: ['planning', 'infrastructure'],
    description: 'A lightweight source of truth for subnets, VLANs, endpoints, services, and dependencies.',
    tags: ['Documentation', 'IPAM', 'Architecture'],
    status: 'Operating',
    featured: false,
  },
  {
    category: 'professional',
    title: 'Azure Functions for MSP Integrations',
    services: ['integrations', 'automation', 'msp-tools'],
    description: 'Primary engineer for Azure Functions integrations across Autotask, Datto RMM, and IT Glue, including custom workflows and PagerDuty notifications.',
    tags: ['Automation', 'Infrastructure', 'Azure'],
    status: 'Operating',
    href: '/projects/azure-functions-msp-integrations',
    featured: true,
  },
  {
    category: 'professional',
    title: 'Implemented Secret Management via IT Glue Flexible Assets',
    services: ['msp-tools', 'integrations', 'automation'],
    description: 'Utilizing IT Glue Flexible Assets, I implemented a secret management solution that included leveraging its API to retrieve secrets in a secure manner.',
    tags: ['Automation', 'Infrastructure', 'IT Glue'],
    status: 'Operating',
    featured: false,
  },
  {
    category: 'professional',
    title: 'Identity Lifecycle Management Automation',
    services: ['integrations', 'identity', 'automation', 'msp-tools'],
    description: 'Designed and implemented an integrated identity lifecycle management solution that enabled HR representatives to submit standardized employee onboarding, account modification, and offboarding requests, triggering automated workflows across multiple MSP platforms.',
    tags: ['Autotask', 'Datto RMM', 'IT Glue', 'Azure Functions'],
    status: 'Operating',
    href: '/projects/identity-lifecycle-automation',
    featured: true,
  },
  {
    category: 'lab',
    title: 'Proxmox backups and outage alerts',
    services: ['infrastructure', 'automation', 'identity'],
    description: 'I verified 12 files restored from encrypted SharePoint backups, tested ntfy backup notifications, and confirmed outage and recovery emails during a heartbeat test.',
    tags: ['Proxmox', 'Python', 'rclone', 'SharePoint', 'ntfy'],
    status: 'Operating',
    href: '/projects/proxmox-offsite-backups',
    featured: false,
  },
  {
    category: 'lab',
    title: 'Centralized logging with Graylog',
    services: ['infrastructure', 'integrations', 'automation'],
    description: 'I brought firewall and backup events into Graylog and traced a missing test message from the sending host through Docker to the search index.',
    tags: ['Graylog', 'Docker', 'Syslog', 'GELF'],
    status: 'Operating',
    href: '/projects/graylog-centralized-logging',
    featured: false,
  },
  {
    category: 'professional',
    title: 'Microsoft 365 Security Posture Improvement',
    services: ['identity', 'planning'],
    description: 'I used Microsoft Secure Score to prioritize configuration changes and measured the improvement after applying them.',
    tags: ['Microsoft 365', 'Secure Score'],
    status: 'Completed',
    featured: false,
  },
  {
    category: 'professional',
    title: 'SharePoint Migration Remediation',
    services: ['migration', 'planning'],
    description: 'I investigated post-migration errors, documented a repeatable remediation process, and trained users on SharePoint Online.',
    tags: ['SharePoint Online', 'SPMT', 'Microsoft 365'],
    status: 'Completed',
    featured: false,
  },
  {
    category: 'professional',
    title: 'Autotask Custom Field Synchronization',
    services: ['msp-tools', 'automation', 'integrations'],
    description: 'I automated daily updates to Autotask user-defined fields so onboarding and offboarding workflows could use current settings.',
    tags: ['Autotask', 'UDFs', 'Workflow Automation'],
    status: 'Completed',
    featured: false,
  },
  {
    category: 'lab',
    title: 'Ansible Configuration Management for Proxmox Containers',
    services: ['automation', 'infrastructure'],
    description: 'I built a playbook to prepare Linux containers for Ansible management. I’m organizing shared tasks into reusable roles.',
    tags: ['Ansible', 'Proxmox', 'LXC', 'Debian'],
    status: 'In Progress',
    featured: false,
  },
  {
    category: 'lab',
    title: 'NetBird Audit Monitoring',
    services: ['integrations', 'infrastructure', 'automation'],
    description: 'I wrote a collector to retrieve audit events and check peer connectivity through the NetBird API.',
    tags: ['NetBird', 'API', 'Audit Logs'],
    status: 'In Progress',
    featured: false,
  },
  {
    category: 'lab',
    title: 'Self-Hosted Infrastructure Notifications',
    services: ['infrastructure', 'integrations'],
    description: 'I configured separate notification topics for different types of alerts and tested message delivery.',
    tags: ['ntfy', 'Notifications'],
    status: 'Operating',
    featured: false,
  },
  {
    category: 'lab',
    title: 'Proxmox Standalone Recovery',
    services: ['infrastructure', 'planning'],
    description: 'I converted a clustered virtualization host to standalone operation and am validating application availability after the change.',
    tags: ['Proxmox VE', 'Clustering', 'Disaster Recovery'],
    status: 'In Progress',
    featured: false,
  },
  {
    category: 'lab',
    title: 'Centralized Docker Management with DockMon',
    services: ['infrastructure', 'integrations'],
    description: 'I brought multiple Docker hosts into one dashboard and used connectivity tests to isolate a name resolution issue.',
    tags: ['Docker', 'DockMon', 'DNS'],
    status: 'Operating',
    featured: false,
  },
  {
    category: 'lab',
    title: 'Website Inquiry Automation with n8n',
    services: ['automation', 'integrations'],
    description: 'I paused work on a workflow designed to turn website inquiries into CRM contacts.',
    tags: ['n8n', 'CRM'],
    status: 'On Hold',
    featured: false,
  },
  {
    "category": "lab",
    "title": "Catching a backup credential before it expires",
    "services": [
      "automation",
      "identity",
      "infrastructure"
    ],
    "description": "I built a PowerShell function that checks the expiry date in Microsoft Entra ID and sends reminders through ntfy.",
    "tags": [
      "Azure Functions",
      "Microsoft Graph",
      "PowerShell",
      "Key Vault"
    ],
    "status": "Operating",
    "href": "/projects/credential-expiry",
    "featured": false
  },
  {
    "category": "lab",
    "title": "Moving application state out of containers",
    "services": [
      "infrastructure",
      "automation"
    ],
    "description": "I moved Jellyfin and Audiobookshelf settings onto the Proxmox host while keeping the paths each application expects.",
    "tags": [
      "Proxmox",
      "LXC",
      "SQLite"
    ],
    "status": "Completed",
    "href": "/projects/container-storage",
    "featured": false
  },
  {
    "category": "lab",
    "title": "Finding unused space in a thin pool",
    "services": [
      "infrastructure",
      "planning"
    ],
    "description": "I measured how much capacity Proxmox recovered after removing unused resources and trimming container filesystems.",
    "tags": [
      "Proxmox",
      "LVM",
      "Linux"
    ],
    "status": "Completed",
    "href": "/projects/storage-reclamation",
    "featured": false
  },
  {
    "category": "lab",
    "title": "Putting lab automation under version control",
    "services": [
      "automation",
      "infrastructure"
    ],
    "description": "I compared production backup scripts with Git, then consolidated 13 Compose definitions into nine review templates.",
    "tags": [
      "Git",
      "Docker Compose",
      "Ansible"
    ],
    "status": "In Progress",
    "href": "/projects/infrastructure-source",
    "featured": false
  },
  {
    "category": "lab",
    "title": "Proving an offsite restore works",
    "services": [
      "planning",
      "infrastructure",
      "automation"
    ],
    "description": "I recovered 12 encrypted backup files into an isolated directory and compared each one with its local source.",
    "tags": [
      "rclone",
      "SharePoint",
      "Recovery"
    ],
    "status": "Completed",
    "href": "/projects/recovery-validation",
    "featured": false
  },
  {
    "category": "lab",
    "title": "Routing remote access to selected services",
    "services": [
      "infrastructure",
      "identity"
    ],
    "description": "I used NetBird routing peers to reach private applications across segmented networks behind carrier-grade NAT.",
    "tags": [
      "NetBird",
      "OPNsense",
      "Network segmentation"
    ],
    "status": "Operating",
    "href": "/projects/private-access",
    "featured": false
  },
];
