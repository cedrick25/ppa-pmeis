export const HAS_REGION_DROPDOWN = [
    'NATIONAL_DIRECTOR',
    'CSD',
    'PLANNING',
    'CMRD',
]
export const HAS_FIELD_OFFICE_DROPDOWN = [
    ...HAS_REGION_DROPDOWN,
    'CMRU',
    'REGIONAL_DIRECTOR',
    'ASSISTANT_REGIONAL_DIRECTOR',
    'SPECIAL_ASSISTANT',
    // sel start
    'CSU',
    // sel end
]

export const NO_DROPDOWNS = [
    'CPPO',
    'FIELD_OFFICER',
    'CLERK',
    // For Verification
    // sel start - removed CSU
    // 'CSU',
    // sel end
]

export const ALL_USER_TYPES = [
    ...HAS_FIELD_OFFICE_DROPDOWN,
    ...NO_DROPDOWNS
]

export const USER_ACCESS = {
    PERSONNEL: {
        VIEW: [...ALL_USER_TYPES],
        CREATE: [
            'NATIONAL_DIRECTOR',
            'CMRD',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        UPDATE: [
            'NATIONAL_DIRECTOR',
            'CMRD',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        DELETE: [
            'NATIONAL_DIRECTOR',
            'CMRD',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        DOWNLOAD: [
            'NATIONAL_DIRECTOR',
            'CMRD',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
    },
    AUDIT_TRAIL: {
        VIEW: ['NATIONAL_DIRECTOR'],
        DOWNLOAD: ['NATIONAL_DIRECTOR'],
    },
    CLIENTS: {
        VIEW: [
            'NATIONAL_DIRECTOR',
            'PLANNING',
            'CMRD',
            'CMRU',
            'REGIONAL_DIRECTOR',
            'ASSISTANT_REGIONAL_DIRECTOR',
            'SPECIAL_ASSISTANT',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        CREATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        UPDATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        DELETE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
    },
    SESSION_ACTIVITIES: {
        VIEW: [
            'NATIONAL_DIRECTOR',
            'PLANNING',
            'CMRD',
            'CMRU',
            'REGIONAL_DIRECTOR',
            'ASSISTANT_REGIONAL_DIRECTOR',
            'SPECIAL_ASSISTANT',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        CREATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        CLONE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        UPDATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        DELETE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
    },
    RJ_PROCESS_CONDUCTED: {
        VIEW: [
            'NATIONAL_DIRECTOR',
            'PLANNING',
            'CMRD',
            'CMRU',
            'REGIONAL_DIRECTOR',
            'ASSISTANT_REGIONAL_DIRECTOR',
            'SPECIAL_ASSISTANT',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        CREATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        UPDATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        DELETE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
    },
    RJ_ACTIVITIES: {
        VIEW: [
            'NATIONAL_DIRECTOR',
            'PLANNING',
            'CMRD',
            'CMRU',
            'REGIONAL_DIRECTOR',
            'ASSISTANT_REGIONAL_DIRECTOR',
            'SPECIAL_ASSISTANT',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        CREATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        UPDATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        DELETE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
    },
    RJ_RESTITUTIONS: {
        VIEW: [
            'NATIONAL_DIRECTOR',
            'PLANNING',
            'CMRD',
            'CMRU',
            'REGIONAL_DIRECTOR',
            'ASSISTANT_REGIONAL_DIRECTOR',
            'SPECIAL_ASSISTANT',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        CREATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        UPDATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        DELETE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
    },
    VOLUNTEERS: {
        VIEW: ALL_USER_TYPES,
        CREATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            //sell start
            'CSU',
            //sell end
        ],
        // APPLICANT
        MARK_AS_COMPLETE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            //sell start
            'CSU',
            //sell end
        ],
        UPDATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            //sell start
            'CSU',
            //sell end
        ],
        DELETE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            //sell start
            'CSU',
            //sell end
        ],
        // COMPLETED
        MARK_AS_INCOMPLETE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            //sell start
            'CSU',
            //sell end
        ],
        ENDORSE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            //sell start
            'CSU',
            //sell end
        ],
        // ENDORSED
        APPOINT: [
            'NATIONAL_DIRECTOR',
            'CSD',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            //sell start
            'CSU',
            //sell end
        ],
        // APPPOINTED
        DOWNLOAD_CERT: [
            'NATIONAL_DIRECTOR',
            'CSD',
            //sell start
            'CSU',
            //sell end
        ],
        DROP: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            //sell start
            'CSU',
            //sell end
        ],
        // EXPIRING
        EXPIRING: [
            'NATIONAL_DIRECTOR',
            'CSD',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            //sell start
            'CSU',
            //sell end
        ],
    },
    SUPERVISION_ACTIVITIES: {
        VIEW: ALL_USER_TYPES,
        CREATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        UPDATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        DELETE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
    },
    ASSOCIATION_ACTIVITIES: {
        VIEW: ALL_USER_TYPES,
        CREATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        UPDATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        DELETE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
    },
    SUPPORT_PROGRAMS: {
        VIEW: ALL_USER_TYPES,
        CREATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        UPDATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        DELETE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'SPECIAL_ASSISTANT'
        ],
    },
    CB_PERSONNEL: {
        VIEW: [
            'NATIONAL_DIRECTOR',
            'PLANNING',
            'CMRD',
            'CMRU',
            'REGIONAL_DIRECTOR',
            'ASSISTANT_REGIONAL_DIRECTOR',
            'SPECIAL_ASSISTANT',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        CREATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        UPDATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        DELETE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
    },
    CB_VPA: {
        VIEW: ALL_USER_TYPES,
        CREATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        UPDATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        DELETE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
    },
    INFORMATION_DISSEMINATION: {
        VIEW: [
            'NATIONAL_DIRECTOR',
            'PLANNING',
            'CMRD',
            'CMRU',
            'REGIONAL_DIRECTOR',
            'ASSISTANT_REGIONAL_DIRECTOR',
            'SPECIAL_ASSISTANT',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        CREATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        UPDATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        DELETE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
    },
    MEETINGS_PARTICIPATIONS: {
        VIEW: [
            'NATIONAL_DIRECTOR',
            'PLANNING',
            'CMRD',
            'CMRU',
            'REGIONAL_DIRECTOR',
            'ASSISTANT_REGIONAL_DIRECTOR',
            'SPECIAL_ASSISTANT',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        CREATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        UPDATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        DELETE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
    },
    TECHNICAL_ASSISTANCE: {
        VIEW: [
            'NATIONAL_DIRECTOR',
            'PLANNING',
            'CMRD',
            'CMRU',
            'REGIONAL_DIRECTOR',
            'ASSISTANT_REGIONAL_DIRECTOR',
            'SPECIAL_ASSISTANT',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        CREATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        UPDATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        DELETE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
    },
    RESOURCE_MOBILIZATION: {
        VIEW: ALL_USER_TYPES,
        CREATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        UPDATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        DELETE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
    },
    PROGRAMS_AND_MATERIALS: {
        VIEW: [
            'NATIONAL_DIRECTOR',
            'PLANNING',
            'CMRD',
            'CMRU',
            'REGIONAL_DIRECTOR',
            'ASSISTANT_REGIONAL_DIRECTOR',
            'SPECIAL_ASSISTANT',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        CREATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        UPDATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        DELETE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
    },
    JAIL_DECONGESTION_SERVICES: {
        VIEW: [
            'NATIONAL_DIRECTOR',
            'PLANNING',
            'CMRD',
            'CMRU',
            'REGIONAL_DIRECTOR',
            'ASSISTANT_REGIONAL_DIRECTOR',
            'SPECIAL_ASSISTANT',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        CREATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        UPDATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        DELETE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
    },
    SPECIAL_ASSIGNMENTS: {
        VIEW: [
            'NATIONAL_DIRECTOR',
            'PLANNING',
            'CMRD',
            'CMRU',
            'REGIONAL_DIRECTOR',
            'ASSISTANT_REGIONAL_DIRECTOR',
            'SPECIAL_ASSISTANT',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        CREATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        UPDATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        DELETE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
    },
    FINANCIAL_MATERIAL_SUPPORT: {
        VIEW: [
            'NATIONAL_DIRECTOR',
            'PLANNING',
            'CMRD',
            'CMRU',
            'REGIONAL_DIRECTOR',
            'ASSISTANT_REGIONAL_DIRECTOR',
            'SPECIAL_ASSISTANT',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        CREATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        UPDATE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
        DELETE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
            'CSU',
        ],
    },
    // REPORTS
    FIELD_OFFICE_IQPR: [
        'NATIONAL_DIRECTOR',
        'FIELD_OFFICER',
        'CLERK',
        'CSU',
        // sel start
        'CPPO',
        // sel end
    ],
    VPA_MONITORING: [
        'NATIONAL_DIRECTOR',
        'CSD',
        'FIELD_OFFICER',
        'CLERK',
        'CSU',
        // sel start
        'CPPO',
        // sel end
    ],
    VPA_SOCIO_DEMOGRAPHIC: [
        'NATIONAL_DIRECTOR',
        'CSD',
        'FIELD_OFFICER',
        'CLERK',
        'CSU',
        // sel start
        'CPPO',
        // sel end
    ],
    VPA_DATABASE: [
        'NATIONAL_DIRECTOR',
        'CSD',
        'FIELD_OFFICER',
        'CLERK',
        'CSU',
        // sel start
        'CPPO',
        // sel end
    ],
    VPA_ID: [
        'NATIONAL_DIRECTOR',
        'CSD',
        // sel start
        'CPPO',
        // sel end
    ],
    FIELD_OFFICE_IQPR_SUMMARY: [
        'NATIONAL_DIRECTOR',
        'FIELD_OFFICER',
        'CLERK',
        'CSU',
        // sel start
        'CPPO',
        // sel end
    ],
    REGIONAL_OFFICE_IQPR_CONSOLIDATION: [
        'NATIONAL_DIRECTOR',
        'CSU',
        'PLANNING',
    ],
    AGENCY_IQPR: [
        'NATIONAL_DIRECTOR',
        'PLANNING',
    ],
    // SYSTEM SETTINGS
    QUARTERS: [
        'NATIONAL_DIRECTOR',
        'PLANNING',
        'CMRU',
        'REGIONAL_DIRECTOR',
        'ASSISTANT_REGIONAL_DIRECTOR',
        'SPECIAL_ASSISTANT',
        'CPPO',
        'CSU',
    ],
    SESSION_ACTIVITY_TITLES: [
        'NATIONAL_DIRECTOR',
        'PLANNING',
        'CMRU',
        'REGIONAL_DIRECTOR',
        'ASSISTANT_REGIONAL_DIRECTOR',
        'SPECIAL_ASSISTANT',
        'CPPO',
        'CSU',
        // sel start
        'FIELD_OFFICER',
        'CLERK',
        // sel end
    ],
    VENUES: [
        'NATIONAL_DIRECTOR',
        'PLANNING',
        'CMRU',
        'REGIONAL_DIRECTOR',
        'ASSISTANT_REGIONAL_DIRECTOR',
        'SPECIAL_ASSISTANT',
        'CPPO',
        'CSU',
        // sel start
        'FIELD_OFFICER',
        'CLERK',
        // sel end
    ],
    POSITIONS: [
        'NATIONAL_DIRECTOR',
        'PLANNING',
        'CMRU',
        'REGIONAL_DIRECTOR',
        'ASSISTANT_REGIONAL_DIRECTOR',
        'SPECIAL_ASSISTANT',
        'CPPO',
        'CSU',
        // sel start
        'FIELD_OFFICER',
        'CLERK',
        // sel end
    ],
    OFFENSES: [
        'NATIONAL_DIRECTOR',
        'PLANNING',
        'CMRU',
        'REGIONAL_DIRECTOR',
        'ASSISTANT_REGIONAL_DIRECTOR',
        'SPECIAL_ASSISTANT',
        'CPPO',
        'CSU',
        // sel start
        'FIELD_OFFICER',
        'CLERK',
        // sel end
    ],
    REPORT_CODES: [
        'NATIONAL_DIRECTOR',
        'CSD',
    ],
}