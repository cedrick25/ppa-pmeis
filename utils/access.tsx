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
]

export const NO_DROPDOWNS = [
    'CPPO',
    'FIELD_OFFICER',
    'CLERK',
    // For Verification
    'CSU',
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
        ],
        // APPLICANT
        MARK_AS_COMPLETE: [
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
        // COMPLETED
        MARK_AS_INCOMPLETE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        ENDORSE: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        // ENDORSED
        APPOINT: [
            'NATIONAL_DIRECTOR',
            'CSD',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        // APPPOINTED
        DOWNLOAD_CERT: [
            'NATIONAL_DIRECTOR',
            'CSD',
        ],
        DROP: [
            'NATIONAL_DIRECTOR',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
        // EXPIRING
        EXPIRING: [
            'NATIONAL_DIRECTOR',
            'CSD',
            'CPPO',
            'FIELD_OFFICER',
            'CLERK',
        ],
    },
}