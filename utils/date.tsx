export function generateYears(
    startYear: number = parseInt(process.env.NEXT_PUBLIC_START_YEAR!) || 2021, 
    endYear: number = parseInt(process.env.NEXT_PUBLIC_END_YEAR!) || new Date().getFullYear(), 
) {
    const diff  = (++endYear) - startYear;
    const years = Array
        .from({ length: diff }, (x, i) => startYear + i)
        .reverse();

    return years;
}
