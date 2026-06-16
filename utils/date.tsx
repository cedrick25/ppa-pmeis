export function generateYears(
    startYear: number = parseInt(process.env.NEXT_PUBLIC_START_YEAR!) || 2021,
    endYear: number = parseInt(process.env.NEXT_PUBLIC_END_YEAR!) || new Date().getFullYear(),
) {
    const diff = (++endYear) - startYear;
    const years = Array
        .from({ length: diff }, (x, i) => ({
            'label': startYear + i,
            'value': startYear + i,
        }))
        .reverse();

    return years;
};

export function getAge(dateString: string) {
    const today = new Date();
    const birthDate = new Date(dateString);
    const m = today.getMonth() - birthDate.getMonth();

    let age = today.getFullYear() - birthDate.getFullYear();

    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    return age;
};

export const quarterNames = [
    {
        'label': '1st Quarter',
        'value': 'FIRST',
    },
    {
        'label': '2nd Quarter',
        'value': 'SECOND',
    },
    {
        'label': '3rd Quarter',
        'value': 'THIRD',
    },
    {
        'label': '4th Quarter',
        'value': 'FOURTH',
    },
];
