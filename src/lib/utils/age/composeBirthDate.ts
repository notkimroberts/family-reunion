/* Oldest birth year accepted. Catches a typo like 1049 without refusing any living person. */
const MIN_BIRTH_YEAR = 1900
const YEAR_PATTERN = /^\d{4}$/
const MONTH_OR_DAY_PATTERN = /^\d{1,2}$/

/* Joins month, day and year as typed into YYYY-MM-DD. Returns undefined unless all three are given,
   the year has four digits, the date exists, and it is not after `today` — a missing year must give
   no date, never a guessed one. */
export function composeBirthDate(
    parts: { month: string; day: string; year: string },
    today: Date = new Date(),
): string | undefined {
    const { month, day, year } = parts
    if (
        !YEAR_PATTERN.test(year) ||
        !MONTH_OR_DAY_PATTERN.test(month) ||
        !MONTH_OR_DAY_PATTERN.test(day)
    ) {
        return undefined
    }
    const [yearNumber, monthNumber, dayNumber] = [year, month, day].map(Number)
    if (yearNumber < MIN_BIRTH_YEAR) {
        return undefined
    }
    // Date rolls Feb 30 over to Mar 2; a date that does not round-trip does not exist.
    const date = new Date(yearNumber, monthNumber - 1, dayNumber)
    if (
        date.getFullYear() !== yearNumber ||
        date.getMonth() !== monthNumber - 1 ||
        date.getDate() !== dayNumber
    ) {
        return undefined
    }
    const endOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1)
    if (date >= endOfToday) {
        return undefined
    }
    return `${year}-${String(monthNumber).padStart(2, '0')}-${String(dayNumber).padStart(2, '0')}`
}
