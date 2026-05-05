// University of Minnesota Budget Data
// Sources:
//   - FY2024 Operating Budget (approved by Board of Regents, June 2023)
//   - University of Minnesota FY2023 Annual Financial Report
//   - https://finance.umn.edu/budget-planning
// All figures in millions of USD.

export interface BudgetItem {
	id: string;
	label: string;
	description: string;
	baseValue: number; // millions USD
	/** How adjustable this item is. 'free' = slider, 'note' = informational only */
	category: string;
	/** Percentage range for slider, e.g. 50 = -50% to +50% */
	adjustRange: number;
}

export interface BudgetMode {
	id: string;
	label: string;
	fiscalYear: string;
	revenues: BudgetItem[];
	expenses: BudgetItem[];
}

// ---------------------------------------------------------------------------
// UMN SYSTEM — FY2024 All-Funds Operating Budget
// ---------------------------------------------------------------------------
const systemRevenues: BudgetItem[] = [
	{
		id: 'sys_state_approps',
		label: 'State Appropriations',
		description:
			'Direct funding from the Minnesota Legislature, covering core academic operations across all campuses.',
		baseValue: 730,
		category: 'Government Funding',
		adjustRange: 30
	},
	{
		id: 'sys_tuition',
		label: 'Tuition & Fees (net)',
		description:
			'Student tuition and mandatory fees across all campuses, net of institutional scholarship allowances.',
		baseValue: 696,
		category: 'Student Revenue',
		adjustRange: 20
	},
	{
		id: 'sys_federal_grants',
		label: 'Federal Grants & Contracts',
		description:
			'Research grants from NIH, NSF, DOE, DOD, and other federal agencies, plus federal contracts.',
		baseValue: 765,
		category: 'Grants & Contracts',
		adjustRange: 20
	},
	{
		id: 'sys_nonfed_grants',
		label: 'Non-Federal Grants & Contracts',
		description:
			'State agency grants, industry-sponsored research contracts, and non-profit foundation awards.',
		baseValue: 365,
		category: 'Grants & Contracts',
		adjustRange: 25
	},
	{
		id: 'sys_gifts',
		label: 'Private Gifts',
		description: 'Charitable contributions from individuals, corporations, and foundations.',
		baseValue: 130,
		category: 'Private Support',
		adjustRange: 30
	},
	{
		id: 'sys_endowment',
		label: 'Endowment & Investment Income',
		description:
			'Annual spending from the endowment (approx. 4.5% payout rate) plus short-term investment returns.',
		baseValue: 185,
		category: 'Investment',
		adjustRange: 20
	},
	{
		id: 'sys_auxiliary',
		label: 'Auxiliary Enterprise Revenue',
		description:
			'Housing, dining, athletics, parking, bookstores, and other self-supporting operations.',
		baseValue: 378,
		category: 'Auxiliary',
		adjustRange: 25
	},
	{
		id: 'sys_medical',
		label: 'Medical & Clinical Revenue',
		description:
			'Patient care revenue from UMN Physicians and clinical practice plans affiliated with the Medical School.',
		baseValue: 524,
		category: 'Clinical',
		adjustRange: 20
	},
	{
		id: 'sys_other_rev',
		label: 'Other Revenue',
		description:
			'Technology licensing, continuing education fees, rental income, and miscellaneous sources.',
		baseValue: 227,
		category: 'Other',
		adjustRange: 30
	}
];

const systemExpenses: BudgetItem[] = [
	{
		id: 'sys_instruction',
		label: 'Instruction',
		description:
			'Faculty salaries and benefits, academic department operating costs, and course delivery expenses.',
		baseValue: 845,
		category: 'Academic Mission',
		adjustRange: 25
	},
	{
		id: 'sys_research',
		label: 'Research',
		description:
			'Research faculty, lab operations, equipment, and direct costs of sponsored and non-sponsored research.',
		baseValue: 1020,
		category: 'Academic Mission',
		adjustRange: 25
	},
	{
		id: 'sys_public_service',
		label: 'Public Service & Extension',
		description:
			'Extension Service programs, outreach education, and community engagement activities statewide.',
		baseValue: 178,
		category: 'Academic Mission',
		adjustRange: 30
	},
	{
		id: 'sys_academic_support',
		label: 'Academic Support',
		description:
			'Libraries, IT infrastructure, academic computing, curriculum development, and college administration.',
		baseValue: 445,
		category: 'Support',
		adjustRange: 20
	},
	{
		id: 'sys_student_services',
		label: 'Student Services',
		description:
			'Financial aid offices, advising, career services, disability resources, and student life programs.',
		baseValue: 168,
		category: 'Support',
		adjustRange: 20
	},
	{
		id: 'sys_admin',
		label: 'Institutional Support (Administration)',
		description:
			'Central administration, legal, HR, finance, communications, and board/president offices.',
		baseValue: 374,
		category: 'Administration',
		adjustRange: 30
	},
	{
		id: 'sys_facilities',
		label: 'Facilities & Operations',
		description:
			'Building maintenance, utilities, custodial services, grounds, and physical plant operations.',
		baseValue: 262,
		category: 'Facilities',
		adjustRange: 20
	},
	{
		id: 'sys_scholarships',
		label: 'Scholarships & Fellowships',
		description:
			'Grant-funded student aid and institutionally-funded scholarships (excluding tuition discounts counted above).',
		baseValue: 163,
		category: 'Student Aid',
		adjustRange: 30
	},
	{
		id: 'sys_auxiliary_exp',
		label: 'Auxiliary Enterprise Expenses',
		description:
			'Operating costs of housing, dining, athletics, parking, bookstores, and other auxiliaries.',
		baseValue: 378,
		category: 'Auxiliary',
		adjustRange: 20
	},
	{
		id: 'sys_medical_exp',
		label: 'Medical & Clinical Expenses',
		description: 'Operating costs of UMN Physicians clinical practice plans.',
		baseValue: 524,
		category: 'Clinical',
		adjustRange: 15
	},
	{
		id: 'sys_depreciation',
		label: 'Depreciation & Debt Service',
		description:
			'Depreciation of capital assets and principal/interest payments on revenue bonds for facilities.',
		baseValue: 343,
		category: 'Capital',
		adjustRange: 15
	}
];

// ---------------------------------------------------------------------------
// TWIN CITIES CAMPUS — FY2024 Operating Budget (approx. 63% of system)
// ---------------------------------------------------------------------------
const tcRevenues: BudgetItem[] = [
	{
		id: 'tc_state_approps',
		label: 'State Appropriations',
		description: "Minnesota Legislature funding allocated to the Twin Cities campus's core operations.",
		baseValue: 459,
		category: 'Government Funding',
		adjustRange: 30
	},
	{
		id: 'tc_tuition',
		label: 'Tuition & Fees (net)',
		description:
			'Tuition and mandatory fees from ~52,000 Twin Cities students, net of institutional aid.',
		baseValue: 580,
		category: 'Student Revenue',
		adjustRange: 20
	},
	{
		id: 'tc_federal_grants',
		label: 'Federal Grants & Contracts',
		description: 'Federal research grants and contracts primarily for the Twin Cities campus.',
		baseValue: 620,
		category: 'Grants & Contracts',
		adjustRange: 20
	},
	{
		id: 'tc_nonfed_grants',
		label: 'Non-Federal Grants & Contracts',
		description: 'State, industry, and foundation grants directed to Twin Cities researchers.',
		baseValue: 268,
		category: 'Grants & Contracts',
		adjustRange: 25
	},
	{
		id: 'tc_gifts',
		label: 'Private Gifts',
		description: 'Charitable contributions benefiting the Twin Cities campus.',
		baseValue: 110,
		category: 'Private Support',
		adjustRange: 30
	},
	{
		id: 'tc_endowment',
		label: 'Endowment & Investment Income',
		description: "Endowment distributions and investment returns credited to Twin Cities operations.",
		baseValue: 148,
		category: 'Investment',
		adjustRange: 20
	},
	{
		id: 'tc_auxiliary',
		label: 'Auxiliary Enterprise Revenue',
		description:
			'TCF Bank Stadium, Williams Arena, housing (Pioneer & Territorial), dining, and parking revenue.',
		baseValue: 318,
		category: 'Auxiliary',
		adjustRange: 25
	},
	{
		id: 'tc_medical',
		label: 'Medical & Clinical Revenue',
		description:
			'Patient care revenue from the UMN Medical School clinical practice (M Physicians).',
		baseValue: 495,
		category: 'Clinical',
		adjustRange: 20
	},
	{
		id: 'tc_other_rev',
		label: 'Other Revenue',
		description: 'Technology licensing (UMRF), continuing education, online programs, and miscellaneous.',
		baseValue: 192,
		category: 'Other',
		adjustRange: 30
	}
];

const tcExpenses: BudgetItem[] = [
	{
		id: 'tc_instruction',
		label: 'Instruction',
		description:
			'Faculty instruction costs across 19 colleges and schools on the Twin Cities campus.',
		baseValue: 682,
		category: 'Academic Mission',
		adjustRange: 25
	},
	{
		id: 'tc_research',
		label: 'Research',
		description:
			'Sponsored and non-sponsored research across the Twin Cities campus — the #5 public research university in the US by R&D expenditures.',
		baseValue: 860,
		category: 'Academic Mission',
		adjustRange: 25
	},
	{
		id: 'tc_public_service',
		label: 'Public Service',
		description:
			'Outreach centers, community partnerships, and public engagement programs on the Twin Cities campus.',
		baseValue: 96,
		category: 'Academic Mission',
		adjustRange: 30
	},
	{
		id: 'tc_academic_support',
		label: 'Academic Support',
		description:
			'University Libraries (one of the top 25 research libraries in North America), IT services, and academic administration.',
		baseValue: 345,
		category: 'Support',
		adjustRange: 20
	},
	{
		id: 'tc_student_services',
		label: 'Student Services',
		description:
			'Boynton Health, Minnesota Student Association support, advising, career development, and campus life.',
		baseValue: 132,
		category: 'Support',
		adjustRange: 20
	},
	{
		id: 'tc_admin',
		label: 'Institutional Support (Administration)',
		description:
			'Provost and college administration, finance, HR, general counsel, and campus communications.',
		baseValue: 296,
		category: 'Administration',
		adjustRange: 30
	},
	{
		id: 'tc_facilities',
		label: 'Facilities & Operations',
		description:
			'Maintenance of 900+ buildings, utilities, sustainability programs, and physical plant for the East and West Bank campuses.',
		baseValue: 214,
		category: 'Facilities',
		adjustRange: 20
	},
	{
		id: 'tc_scholarships',
		label: 'Scholarships & Fellowships',
		description:
			'Promise scholarship, merit awards, and grant-funded fellowships for Twin Cities students.',
		baseValue: 138,
		category: 'Student Aid',
		adjustRange: 30
	},
	{
		id: 'tc_auxiliary_exp',
		label: 'Auxiliary Enterprise Expenses',
		description:
			'Operating costs of athletics, housing, dining, parking, and other auxiliary operations.',
		baseValue: 318,
		category: 'Auxiliary',
		adjustRange: 20
	},
	{
		id: 'tc_medical_exp',
		label: 'Medical & Clinical Expenses',
		description:
			'Expenses of the M Physicians clinical practice plan affiliated with the Medical School.',
		baseValue: 495,
		category: 'Clinical',
		adjustRange: 15
	},
	{
		id: 'tc_depreciation',
		label: 'Depreciation & Debt Service',
		description:
			'Depreciation on Twin Cities campus facilities and debt service on revenue bonds.',
		baseValue: 214,
		category: 'Capital',
		adjustRange: 15
	}
];

export const budgetModes: BudgetMode[] = [
	{
		id: 'system',
		label: 'UMN System',
		fiscalYear: 'FY2024',
		revenues: systemRevenues,
		expenses: systemExpenses
	},
	{
		id: 'twincities',
		label: 'Twin Cities Campus',
		fiscalYear: 'FY2024',
		revenues: tcRevenues,
		expenses: tcExpenses
	}
];

export function formatMillions(value: number): string {
	if (Math.abs(value) >= 1000) {
		return `$${(value / 1000).toFixed(2)}B`;
	}
	return `$${Math.round(value)}M`;
}

export function formatDelta(delta: number): string {
	const prefix = delta >= 0 ? '+' : '';
	return `${prefix}${formatMillions(delta)}`;
}
