type ClientNameFields = {
    first_name?: string | null;
    firstName?: string | null;
    middle_name?: string | null;
    middleName?: string | null;
    last_name?: string | null;
    lastName?: string | null;
    full_name?: string | null;
    fullName?: string | null;
    probationer?: string | null;
};

export function hasStructuredClientName(client: ClientNameFields): boolean {
    const firstName = (client.first_name ?? client.firstName ?? '').trim();
    const middleName = (client.middle_name ?? client.middleName ?? '').trim();
    const lastName = (client.last_name ?? client.lastName ?? '').trim();

    return !!(firstName || middleName || lastName);
}

export function formatClientName(client: ClientNameFields, fallback = 'None'): string {
    const fullName = (client.full_name ?? client.fullName ?? '').trim();
    if (fullName) {
        return fullName;
    }

    const firstName = (client.first_name ?? client.firstName ?? '').trim();
    const middleName = (client.middle_name ?? client.middleName ?? '').trim();
    const lastName = (client.last_name ?? client.lastName ?? '').trim();

    if (!firstName && !middleName && !lastName) {
        const probationer = (client.probationer ?? '').trim();
        return probationer || fallback;
    }

    const formatted = `${lastName}${lastName && firstName ? ', ' : ''}${firstName}${middleName ? ` ${middleName}` : ''}`.trim();

    return formatted || fallback;
}
