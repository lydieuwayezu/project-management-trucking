export const mockProjects = [
  {
    id: 1,
    name: 'Rural Road Construction',
    startDate: '2024-01-15',
    endDate: '2024-12-31',
    status: 'Active',
    funders: [
      { name: 'World Bank', address: '1818 H St NW, Washington, DC 20433, USA' },
      { name: 'USAID', address: '1300 Pennsylvania Ave NW, Washington, DC 20523, USA' },
    ],
    plannedBudget: 500000,
    balanceOnAccount: 320000,
    reportingPeriod: {
      label: 'Q1 2024',
      requiredBudget: 125000,
      usedBudget: 98000,
    },
  },
  {
    id: 2,
    name: 'Clean Water Initiative',
    startDate: '2024-03-01',
    endDate: '2025-02-28',
    status: 'Active',
    funders: [
      { name: 'UNICEF', address: '3 United Nations Plaza, New York, NY 10017, USA' },
    ],
    plannedBudget: 250000,
    balanceOnAccount: 180000,
    reportingPeriod: {
      label: 'Q1 2024',
      requiredBudget: 60000,
      usedBudget: 45000,
    },
  },
  {
    id: 3,
    name: 'School Rehabilitation Program',
    startDate: '2023-06-01',
    endDate: '2024-05-31',
    status: 'Completed',
    funders: [
      { name: 'European Union', address: 'Rue de la Loi 200, 1049 Brussels, Belgium' },
      { name: 'GIZ', address: 'Friedrich-Ebert-Allee 36, 53113 Bonn, Germany' },
    ],
    plannedBudget: 380000,
    balanceOnAccount: 12000,
    reportingPeriod: {
      label: 'Q4 2023',
      requiredBudget: 95000,
      usedBudget: 94200,
    },
  },
  {
    id: 4,
    name: 'Agricultural Support Project',
    startDate: '2024-07-01',
    endDate: '2026-06-30',
    status: 'Pending',
    funders: [
      { name: 'FAO', address: 'Viale delle Terme di Caracalla, 00153 Rome, Italy' },
    ],
    plannedBudget: 750000,
    balanceOnAccount: 750000,
    reportingPeriod: {
      label: 'N/A',
      requiredBudget: 0,
      usedBudget: 0,
    },
  },
]
