export const projectCategories = {
  professional: { title: 'Professional Projects', description: 'Work delivered or developed in business and client environments.' },
  lab: { title: 'Lab & Exploration', description: 'Personal infrastructure, testing, and hands-on learning.' },
} as const;
export type ProjectCategory = keyof typeof projectCategories;

export interface Project {
  category: ProjectCategory;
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
    description: 'Lead engineer for an approximately 70-user migration into a parent company’s Microsoft tenant, completed with limited downtime.',
    tags: ['Microsoft 365', 'Tenant migration'],
    status: 'Completed',
    href: '/projects/microsoft-365-acquisition-migration',
    featured: true,
  },
  {
    category: 'professional',
    title: 'Microsoft 365 Migration Toolkit',
    description: 'PowerShell-driven discovery, staging, validation, and remediation workflows for Microsoft 365 migration projects.',
    tags: ['PowerShell', 'Microsoft Graph', 'Exchange Online'],
    status: 'In progress',
    featured: false,
  },
  {
    category: 'professional',
    title: 'Identity and Access Management Improvements',
    summary: 'Microsoft Graph reporting to review group membership and standardize access with department owners.',
    description: 'By utilizing Graph, I am able to build a custom report to export current user and group membership. With this data, I work with department heads to confirm usage and standardize access provisions.',
    tags: ['Microsoft 365', 'Microsoft Graph', 'Entra ID'],
    status: 'In progress',
    featured: false,
  },
  {
    category: 'professional',
    title: 'Documentation Standardization',
    description: 'I am a part of an effort that would standardize documentation company-wide. This effort is in the early stages.',
    tags: ['Automation', 'Infrastructure', 'IT Glue'],
    status: 'In progress',
    featured: false,
  },
  {
    category: 'lab',
    title: 'Microsoft Entra Test Tenant',
    description: 'Leveraging the free E5 trial plan for testing custom solutions and implementing best practices while studying Microsoft services.',
    tags: ['Microsoft 365', 'Microsoft Administration', 'Entra ID'],
    status: 'Operating',
    featured: false,
  },
  {
    category: 'lab',
    title: 'Segmented Proxmox Homelab',
    description: 'Multi-node virtualization environment with OPNsense routing, isolated service networks, centralized DNS, and secure remote access.',
    tags: ['Proxmox', 'OPNsense', 'VLANs', 'NetBird'],
    status: 'Operating',
    featured: false,
  },
  {
    category: 'lab',
    title: 'Cloud Edge Services',
    description: 'Public-cloud ingress and identity layer that connects remote clients to private services without directly exposing the homelab.',
    tags: ['Traefik', 'Authentik', 'Docker', 'OCI'],
    status: 'Operating',
    featured: false,
  },
  {
    category: 'lab',
    title: 'Media Automation Platform',
    description: 'Containerized request, acquisition, organization, and playback pipeline with network isolation and shared storage.',
    tags: ['Docker Compose', 'Jellyfin', 'Linux'],
    status: 'Operating',
    featured: false,
  },
  {
    category: 'lab',
    title: 'Network Documentation Model',
    description: 'A lightweight source of truth for subnets, VLANs, endpoints, services, and dependencies.',
    tags: ['Documentation', 'IPAM', 'Architecture'],
    status: 'Operating',
    featured: false,
  },
  {
    category: 'professional',
    title: 'Azure Functions for MSP Integrations',
    description: 'Primary engineer for Azure Functions integrations across Autotask, Datto RMM, and IT Glue, including custom workflows and PagerDuty notifications.',
    tags: ['Automation', 'Infrastructure', 'Azure'],
    status: 'Operating',
    href: '/projects/azure-functions-msp-integrations',
    featured: true,
  },
  {
    category: 'professional',
    title: 'Implemented Secret Management via IT Glue Flexible Assets',
    description: 'Utilizing IT Glue Flexible Assets, I implemented a secret management solution that included leveraging its API to retrieve secrets in a secure manner.',
    tags: ['Automation', 'Infrastructure', 'IT Glue'],
    status: 'Operating',
    featured: false,
  },
];
