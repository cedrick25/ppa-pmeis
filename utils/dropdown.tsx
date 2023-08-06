interface DropdownOption {
    label: string,
    value: string
}

export const getValues = (options: DropdownOption[]) => options.map(option => option.value)

export const userTypes = [
    // all regions
    {
        'label': 'Administrator Account / National Director',
        'value': 'NATIONAL_DIRECTOR',
    },
    {
        'label': 'CSD',
        'value': 'CSD',
    },
    {
        'label': 'Planning',
        'value': 'PLANNING',
    },
    {
        'label': 'CMRD',
        'value': 'CMRD',
    },
    // all field offices
    {
        'label': 'CMRU',
        'value': 'CMRU',
    },
    {
        'label': 'Regional Director',
        'value': 'REGIONAL_DIRECTOR',
    },
    {
        'label': 'Assistant Regional Director',
        'value': 'ASSISTANT_REGIONAL_DIRECTOR',
    },
    {
        'label': 'Special Assistant',
        'value': 'SPECIAL_ASSISTANT',
    },
    // respective field office
    {
        'label': 'CPPO',
        'value': 'CPPO',
    },
    {
        'label': 'Field Officer',
        'value': 'FIELD_OFFICER',
    },
    {
        'label': 'Clerk',
        'value': 'CLERK',
    },
    // for verification
    {
        'label': 'CSU',
        'value': 'CSU',
    },
];

export const ALL_ROLES = getValues(userTypes)

export const groups = [
    {
        'label': 'Active Supervision',
        'value': 'ACTIVE_SUPERVISION',
    },
    {
        'label': 'Petitioners',
        'value': 'PETITIONER',
    },
];


export const genders = [
    {
        'label': 'Male',
        'value': 'M',
    },
    {
        'label': 'Female',
        'value': 'F',
    },
];

export const periods = [
    {
        'label': 'Morning (AM)',
        'value': 'AM',
    },
    {
        'label': 'Afternoon (PM)',
        'value': 'PM',
    },
];

export const sessionTypes = [
    {
        'label': 'Live-in',
        'value': 'LI',
    },
    {
        'label': 'Live-out',
        'value': 'LO',
    },
];

export const facilitatorTypes = [
    {
        'label': 'PPO (Parole Probation Officer)',
        'value': 'PPO',
    },
    {
        'label': 'VPA (Volunteer Probation Assistant)',
        'value': 'VPA',
    },
    {
        'label': 'ERP (External Resource Person)',
        'value': 'ERP',
    },
];

export const personsInvolvedTypes = [
    {
        'label': 'PPO (Parole Probation Officer)',
        'value': 'PPO',
    },
    {
        'label': 'VPA (Volunteer Probation Assistant)',
        'value': 'VPA',
    },
    {
        'label': 'Others',
        'value': 'others',
    },
];

export const offenseCategories = [
    {
        'label': 'Drug Offense (DO)',
        'value': 'DO',
    },
    {
        'label': 'Non-Drug Offense (NDO)',
        'value': 'NDO',
    },
];

export const personTypes = [
    {
        'label': 'Personnel',
        'value': 'Personnel',
    },
    {
        'label': 'Volunteer Probation Assistant',
        'value': 'VPA',
    },
];

export const reports = [
    {
        label: 'I. PROGRAM IMPLEMENTATION',
        options: [
            {
                label: 'Table I.A.1 - CLIENT\'S/FSG INVOLVEMENT BY PHASE/SESSION/ACTIVITY/TREATMENT CATEGORY',
                value: 'TCIA1',
            },
            {
                label: 'Table I.A.2 - PROBATIONERS',
                value: 'TCIA2',
            },
            {
                label: 'Table I.A.3 - PAROLEES',
                value: 'TCIA3',
            },
            {
                label: 'Table I.A.4 - PARDONEES',
                value: 'TCIA4',
            },
            {
                label: 'Table I.A.5 - JUVENILE IN CONFLICT WITH THE LAW (JICLs)',
                value: 'TCIA5',
            },
            {
                label: 'Table I.A.6 - FIRST TIME MINOR DRUG OFFENDERS (FTMDOs)/SUSPENDED SENTENCE (SS)',
                value: 'TCIA6',
            },
            {
                label: 'Table I.A.7 - COMPUTATION',
                value: 'TCIA7',
            },
            {
                label: 'Table I.A.8 - PETITIONERS AND TERMINATED CLIENTS WHO CONTINUE TO PARTICIPATE IN THE THERAPEUTIC COMMUNITY (TC) PROGRAM',
                value: 'TCIA8',
            },
            {
                label: 'Table I.B.1 RESTORATIVE JUSTICE (RJ) PROCESSES CONDUCTED/CLIENTS INVOLVED',
                value: 'RJIB1',
            },
            {
                label: 'Table I.B.2 RJ RELATED ACTIVITIES/INTERVENTIONS FOR VICTIMS',
                value: 'RJIB2',
            },
            {
                label: 'Table 1.B.3 RESTITUTION – CIVIL LIABILITY INDEMNIFICATION',
                value: 'RJIB3',
            },
            {
                label: 'Table I.C.1 RECRUITMENT',
                value: 'VPAIC1',
            },
            {
                label: 'Table I.C.2 APPOINTED/RENEWED/INACTIVE/DROPPED',
                value: 'VPAIC2',
            },
            {
                label: 'Table I.C.3 SUPERVISION ACTIVITIES',
                value: 'VPAIC3',
            },
            {
                label: 'Table I.C.4 VPA ASSOCIATION INITIATED ACTIVITIES AND OTHER SERVICES FOR CLIENTS',
                value: 'VPAIC4',
            },
            {
                label: 'Table I.D SUPPORT TO OTHER FIELD OFFICES ON TC, RJ, VPA, GAD, PWD, SC IMPLEMENTATION',
                value: 'SupportProgram',
            },
        ]
    },
    {
        label: 'II. CAPABILITY BUILDING',
        options: [
            {
                label: 'Table II.A.1 PERSONNEL',
                value: 'CBIIA1',
            },
            {
                label: 'Table II.A.2 VOLUNTEER PROBATION ASSISTANTS (VPAs)',
                value: 'CBIIA2',
            },
        ]
    },
    {
        label: 'III. SOCIAL MARKETING',
        options: [
            {
                label: 'Table III.A.1 INFORMATION DISSEMINATION',
                value: 'SMIIIA1',
            },
            {
                label: 'Table III.A.2 MEETINGS/PARTICIPATIONS IN PEACE AND ORDER COUNCIL (POC)/ANTI-DRUG ABUSE COUNCIL (CADAC)/MANAGEMENT SCREENING AND EVALUATION COMMITTEE (MSEC), DDB AUTHORIZED REPRESENTATIVE, ETC.',
                value: 'SMIIIA2',
            },
            {
                label: 'TECHNICAL ASSISTANCE/OUTREACH ACTIVITIES TO OTHER AGENCIES/OTHER RELATED COMMUNITY PARTICIPATION/PUBLIC ASSISTANCE',
                value: 'SMIIIA3',
            },
        ]
    },
    {
        label: 'IV. RESOURCE MOBILIZATION',
        options: [
            {
                label: 'Table IV RESOURCE MOBILIZATION',
                value: 'RMIV',
            },
        ]
    },
    {
        label: 'V. PROGRAM AND MATERIALS DEVELOPMENT',
        options: [
            {
                label: 'Table V MATERIALS/SESSION PLANS DEVELOPED AND USED FOR AGENCY PROGRAMS',
                value: 'PMDV',
            },
        ]
    },
    {
        label: 'VI. SUPPORT FUNCTION',
        options: [
            {
                label: 'Table VI.A.1 JAIL DECONGESTION SERVICES/ACTIVITIES',
                value: 'JDVIA1',
            },
            {
                label: 'Table VI.A.2 SPECIAL ASSIGNMENT / MISCELLANEOUS ACTIVITIES',
                value: 'JDVIA2',
            },
        ]
    },
    // {
    //     label: 'FINANCIAL/MATERIAL SUPPORT OF REGIONAL OFFICE TO FIELD OFFICES',
    //     options: [
    //         {
    //             label: 'TC ACTIVITIES',
    //             value: 'SORTFO-TC',
    //         },
    //         {
    //             label: 'RJ ACTIVITIES',
    //             value: 'SORTFO-RJ',
    //         },
    //         {
    //             label: 'VPA ACTIVITIES',
    //             value: 'SORTFO-VPA',
    //         },
    //         {
    //             label: 'GAD ACTIVITIES',
    //             value: 'SORTFO-GAD',
    //         },
    //         {
    //             label: 'PERSONS WITH DISABILITY (PWD) / SENIOR CITIZENS (SC)',
    //             value: 'SORTFO-PWDSC',
    //         },
    //         {
    //             label: 'OTHER ACTIVITIES (TRICON, REGIONAL/NATIONAL COMMITTEE MEETINGS, FIELD AUDIT, EXECON, ETC.',
    //             value: 'SORTFO-OTHERS',
    //         },
    //     ]
    // },
];

export const summaryFormReports = [
    {
        label: 'Table I.A.1',
        value: 'TableIA1SummaryForm',
    },
    {
        label: 'Table I.A.2-6 & 8',
        value: 'TableIA268SummaryForm',
    },
    {
        label: 'Table I.A.7',
        value: 'TableIA7SummaryForm',
    },
    {
        label: 'Table I.B.1',
        value: 'TableIAB1SummaryForm',
    },
    {
        label: 'Table I.B.2 & 3',
        value: 'TableIB23SummaryForm',
    },
    {
        label: 'Table I.C',
        value: 'TableICSummaryForm',
    },
    {
        label: 'Table I.D',
        value: 'TableIDSummaryForm',
    },
    {
        label: 'Table II',
        value: 'TableIISummaryForm',
    },
    {
        label: 'Table III.A.1',
        value: 'TableIIIA1SummaryForm',
    },
    {
        label: 'Table III.A.2',
        value: 'TableIIIA2SummaryForm',
    },
    {
        label: 'Table III.A.3',
        value: 'TableIIIA3SummaryForm',
    },
    {
        label: 'Table IV',
        value: 'TableIVSummaryForm',
    },
    {
        label: 'Table V',
        value: 'TableVSummaryForm',
    },
    {
        label: 'Table VI.A.1',
        value: 'TableVIA1SummaryForm',
    },
    {
        label: 'Table VI.A.2',
        value: 'TableVIA2SummaryForm',
    },
];

export const regionalReports = [
    {
        label: 'Table I.A.1',
        value: 'TableIA1SummaryFormRegional',
    },
    {
        label: 'Table I.A.2-6 & 8',
        value: 'TableIA26SummaryFormRegional',
    },
    {
        label: 'Table I.A.7',
        value: 'TableIA7SummaryFormRegional',
    },
    {
        label: 'Table I.B.1 Active Supervision',
        value: 'TableIAB1ASummaryFormRegionalAS',
    },
    {
        label: 'Table I.B.1 Petitioners',
        value: 'TableIAB1ASummaryFormRegionalPT',
    },
    {
        label: 'Table I.B.1 & 2',
        value: 'TableIB12SummaryFormRegional',
    },
    {
        label: 'Table I.B.2 & 3',
        value: 'TableIB23SummaryFormRegional',
    },
    {
        label: 'Table I.C',
        value: 'TableICSummaryFormRegional',
    },
    {
        label: 'Table I.D',
        value: 'TableIDSummaryFormRegional',
    },
    {
        label: 'Table II',
        value: 'TableIIRegional',
    },
    {
        label: 'Table III.A.1',
        value: 'TableIIIA1Regional',
    },
    {
        label: 'Table III.A.2',
        value: 'TableIIIA2Regional',
    },
    {
        label: 'Table III.A.3',
        value: 'TableIIIA3Regional',
    },
    {
        label: 'Table IV - Therapeutic Community',
        value: 'TableIVRegional-TC',
    },
    {
        label: 'Table IV - Restorative Justice',
        value: 'TableIVRegional-RJ',
    },
    {
        label: 'Table IV - Volunteerism',
        value: 'TableIVRegional-VPA',
    },
    {
        label: 'Table IV - Gender and Development (GAD)',
        value: 'TableIVRegional-GAD',
    },
    // {
    //     label: 'Table IV - Persons With Disability (PWD) / Senior Citizens (SC)',
    //     value: 'TableIVRegional-PWDSC',
    // },
    {
        label: 'Table IV - Others',
        value: 'TableIVRegional-OTHERS',
    },
    {
        label: 'Table V',
        value: 'TableVRegional',
    },
    {
        label: 'Table VI.A.1',
        value: 'TableVIA1Regional',
    },
    {
        label: 'Table VI.A.2',
        value: 'TableVIA2Regional',
    },
    {
        label: 'FINANCIAL/MATERIAL SUPPORT OF REGIONAL OFFICE TO FIELD OFFICES',
        options: [
            {
                label: 'TC ACTIVITIES',
                value: 'SORTFO-TC',
            },
            {
                label: 'RJ ACTIVITIES',
                value: 'SORTFO-RJ',
            },
            {
                label: 'VPA ACTIVITIES',
                value: 'SORTFO-VPA',
            },
            {
                label: 'GAD ACTIVITIES',
                value: 'SORTFO-GAD',
            },
            {
                label: 'PERSONS WITH DISABILITY (PWD) / SENIOR CITIZENS (SC)',
                value: 'SORTFO-PWDSC',
            },
            {
                label: 'OTHER ACTIVITIES (TRICON, REGIONAL/NATIONAL COMMITTEE MEETINGS, FIELD AUDIT, EXECON, ETC.',
                value: 'SORTFO-OTHERS',
            },
        ]
    },
];

export const nationalReports = [
    {
        label: 'Table I.A.1',
        value: 'TableIA1SummaryFormNational',
    },
    {
        label: 'Table I.A.2-6 & 8',
        value: 'TableIA26SummaryFormNational',
    },
    {
        label: 'Table I.A.7',
        value: 'TableIA7SummaryFormNational',
    },
    {
        label: 'Table I.B.1 Active Supervision',
        value: 'TableIAB1ASummaryFormNationalAS',
    },
    {
        label: 'Table I.B.1 Petitioners',
        value: 'TableIAB1ASummaryFormNationalPT',
    },
    {
        label: 'Table I.B.1 & 2',
        value: 'TableIB12SummaryFormNational',
    },
    {
        label: 'Table I.B.2 & 3',
        value: 'TableIB23SummaryFormNational',
    },
    {
        label: 'Table I.C',
        value: 'TableICSummaryFormNational',
    },
    {
        label: 'Table I.D',
        value: 'TableIDSummaryFormNational',
    },
    {
        label: 'Table II',
        value: 'TableIINational',
    },
    {
        label: 'Table III.A.1',
        value: 'TableIIIA1National',
    },
    {
        label: 'Table III.A.2',
        value: 'TableIIIA2National',
    },
    {
        label: 'Table III.A.3',
        value: 'TableIIIA3National',
    },
    {
        label: 'Table IV - Therapeutic Community',
        value: 'TableIVNational-TC',
    },
    {
        label: 'Table IV - Restorative Justice',
        value: 'TableIVNational-RJ',
    },
    {
        label: 'Table IV - Volunteerism',
        value: 'TableIVNational-VPA',
    },
    {
        label: 'Table IV - Gender and Development (GAD)',
        value: 'TableIVNational-GAD',
    },
    // {
    //     label: 'Table IV - Persons With Disability (PWD) / Senior Citizens (SC)',
    //     value: 'TableIVNational-PWDSC',
    // },
    {
        label: 'Table IV - Others',
        value: 'TableIVNational-OTHERS',
    },
    {
        label: 'Table V',
        value: 'TableVNational',
    },
    {
        label: 'Table VI.A.1',
        value: 'TableVIA1National',
    },
    {
        label: 'Table VI.A.2',
        value: 'TableVIA2National',
    },
];

export const reportTypes = [
    {
        'label': 'TC',
        'value': 'TC',
    },
    {
        'label': 'RJ',
        'value': 'RJ',
    },
    {
        'label': 'VPA',
        'value': 'VPA',
    },
    {
        'label': 'GAD',
        'value': 'GAD',
    },
    {
        'label': 'OTHERS',
        'value': 'OTHERS',
    },
];

export const sourceTypes = [
    {
        'label': 'GO',
        'value': 'GO',
    },
    {
        'label': 'NGO',
        'value': 'NGO',
    },
    {
        'label': 'IND',
        'value': 'IND',
    },
];

export const jailVenues = [
    {
        'label': 'Jail',
        'value': 'JAIL',
    },
    {
        'label': 'Office',
        'value': 'OFFICE',
    },
];

export const specialAssignmentTypes = [
    {
        'label': 'Special Assignment',
        'value': 'SPECIAL_ASSIGNMENT',
    },
    {
        'label': 'Miscellaneous Activities',
        'value': 'MISCELLANEOUS_ACTIVITIES',
    },
];

export const specialAssignmentSubTypes = [
    {
        'label': 'National',
        'value': 'national',
    },
    {
        'label': 'Regional',
        'value': 'regional',
    },
    {
        'label': 'Field Office',
        'value': 'field_office',
    },
];

export const technicalAssistanceRoles = [
    {
        'label': 'TECHNICAL ASSISTANCE',
        'value': 'TECHNICAL ASSISTANCE',
    },
    {
        'label': 'OUTREACH ACTIVITIES TO OTHER AGENCIES',
        'value': 'OUTREACH ACTIVITIES TO OTHER AGENCIES',
    },
    {
        'label': 'OTHER RELATED COMMUNITY PARTICIPATION',
        'value': 'OTHER RELATED COMMUNITY PARTICIPATION',
    },
    {
        'label': 'PUBLIC ASSISTANCE',
        'value': 'PUBLIC ASSISTANCE',
    },
];

export const supportTypes = [
    {
        'label': 'TC',
        'value': 'TC',
    },
    {
        'label': 'RJ',
        'value': 'RJ',
    },
    {
        'label': 'VPA',
        'value': 'VPA',
    },
    {
        'label': 'GAD',
        'value': 'GAD',
    },
    {
        'label': 'PWD / SC',
        'value': 'PWDSC',
    },
    {
        'label': 'OTHERS',
        'value': 'OTHERS',
    },
];

export const programs = [
    {
        'label': 'TC',
        'value': 'TC',
    },
    {
        'label': 'RJ',
        'value': 'RJ',
    },
    {
        'label': 'VPA',
        'value': 'VPA',
    },
    {
        'label': 'GAD',
        'value': 'GAD',
    },
    {
        'label': 'PWD',
        'value': 'PWD',
    },
    {
        'label': 'SC',
        'value': 'SC',
    },
];

export const utilizedFor = [
    {
        'label': 'Materials/Session Plans Developed',
        'value': 'Materials/Session Plans Developed',
    },
    {
        'label': 'Materials Reproduced/Distributed',
        'value': 'Materials Reproduced/Distributed',
    },
];

export const trainings = [
    {
        'type': null,
        'label': 'Training on Therapeutic Community',
        'value': 'Training on Therapeutic Community',
    },
    {
        'type': null,
        'label': 'Training on Restorative Justice',
        'value': 'Training on Restorative Justice',
    },
    {
        'type': null,
        'label': 'Training on Volunteerism',
        'value': 'Training on Volunteerism',
    },
    {
        'type': null,
        'label': 'Training on GAD',
        'value': 'Training on GAD',
    },
    {
        'type': null,
        'label': 'Other Training Courses or Seminars or Fora or Symposia',
        'value': 'Other Training Courses or Seminars or Fora or Symposia',
    },
    {
        'type': null,
        'label': 'Conferences or Conventions',
        'value': 'Conferences or Conventions',
    },
    {
        'type': 'Personnel',
        'label': 'Staff or Committee Meetings with Professional Dev\'t',
        'value': "Staff or Committee Meetings with Professional Dev't",
    },
    {
        'type': 'VPA',
        'label': 'VPA Meetings or Assemblies',
        'value': 'VPA Meetings or Assemblies',
    },
];

export const natureOfTrainings = [
    {
        'label': 'Managerial / Supervisory',
        'value': 'Managerial',
    },
    {
        'label': 'Technical',
        'value': 'Technical',
    },
    {
        'label': 'Foundation',
        'value': 'Foundation',
    },
];

export const locationOfTrainings = [
    {
        'label': 'In-House',
        'value': 'In-House',
    },
    {
        'label': 'Out-House',
        'value': 'Out-House',
    },
];

export const inHouseTypes = [
    {
        'label': 'RO',
        'value': 'RO',
    },
    {
        'label': 'CO',
        'value': 'CO',
    },
    {
        'label': 'FO',
        'value': 'FO',
    },
];

export const relatedActivities = [
    {
        'label': 'Community Service',
        'value': 'communityService',
    },
    {
        'label': 'Tree Planting',
        'value': 'treePlanting',
    },
    {
        'label': 'Co-operative Self-help',
        'value': 'cooperativeSelfHelp',
    },
    {
        'label': 'Co-operative Self-help Activities',
        'value': 'cooperativeSelfHelpActivities',
    },
]