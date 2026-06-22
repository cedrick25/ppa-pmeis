export type CmisSourceKey = 'f5t7' | 'f5t11' | 'f21t8_parol' | 'f21t8_pardon';

export const CMIS_SOURCES: { value: CmisSourceKey; label: string; clientType: string }[] = [
    { value: 'f5t7', label: 'Form 5 Table 7 — Probationers', clientType: 'PS' },
    { value: 'f5t11', label: 'Form 5 Table 11 — Dispositions', clientType: 'PS' },
    { value: 'f21t8_parol', label: 'Form 21 Table 8 — Parolees', clientType: 'PR' },
    { value: 'f21t8_pardon', label: 'Form 21 Table 8 — Pardonees', clientType: 'PD' },
];

export function getCmisSourceLabel(source?: string | null): string {
    return CMIS_SOURCES.find(item => item.value === source)?.label || source || 'CMIS';
}

export function isF5T11Source(source?: string | null): boolean {
    return source === 'f5t11';
}
