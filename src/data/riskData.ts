export interface Risk {
  id: string;
  title: string;
  description: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  department: 'Product' | 'Ops' | 'HR' | 'Marketing';
  project: string;
  identifiedDate: string;
  mitigation?: string;
}

export const mockRisks: Risk[] = [
  {
    id: '1',
    title: 'Cloud Migration Blocked',
    description: 'Security audit required before proceeding with cloud infrastructure migration. External vendor delayed by 2 weeks.',
    severity: 'Critical',
    department: 'Ops',
    project: 'Infrastructure Upgrade',
    identifiedDate: 'Dec 1, 2025',
    mitigation: 'Escalated to CEO. Working with alternate vendor for expedited audit. Adjusted timeline with stakeholders.',
  },
  {
    id: '2',
    title: 'App Store Approval Risk',
    description: 'Recent policy changes may affect mobile app approval timeline. Could delay launch by 1-2 weeks.',
    severity: 'High',
    department: 'Product',
    project: 'Mobile App Launch',
    identifiedDate: 'Dec 3, 2025',
    mitigation: 'Legal team reviewing new policies. Prepared alternative submission strategy. Buffer added to launch timeline.',
  },
  {
    id: '3',
    title: 'Recruitment Target at Risk',
    description: 'Only 8 of 15 planned hires completed. Competitive market making it difficult to attract talent.',
    severity: 'High',
    department: 'HR',
    project: 'New Hire Onboarding',
    identifiedDate: 'Nov 28, 2025',
    mitigation: 'Increased recruitment budget. Partnering with additional agencies. Enhanced benefits package approved.',
  },
  {
    id: '4',
    title: 'Campaign Budget Overrun',
    description: 'Q4 marketing campaign trending 15% over budget due to increased ad costs.',
    severity: 'Medium',
    department: 'Marketing',
    project: 'Q4 Marketing Campaign',
    identifiedDate: 'Dec 5, 2025',
    mitigation: 'Reallocating spend from underperforming channels. Negotiating better rates with vendors.',
  },
  {
    id: '5',
    title: 'Key Team Member Leaving',
    description: 'Lead developer on mobile app project gave 2-week notice. Knowledge transfer critical.',
    severity: 'Critical',
    department: 'Product',
    project: 'Mobile App Launch',
    identifiedDate: 'Dec 4, 2025',
    mitigation: 'Documenting all work comprehensively. Fast-tracking replacement hire. Senior engineer providing temporary coverage.',
  },
  {
    id: '6',
    title: 'Integration Delays',
    description: 'Third-party API integration taking longer than expected. Dependencies affecting multiple features.',
    severity: 'Medium',
    department: 'Product',
    project: 'Customer Dashboard V2',
    identifiedDate: 'Nov 30, 2025',
    mitigation: 'Building fallback with cached data. Weekly syncs with vendor. Adjusted feature rollout plan.',
  },
];
