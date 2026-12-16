import { describe, expect, it } from 'vitest'
import { composeBirthDate } from './composeBirthDate'

const TODAY = new Date(2026, 11, 16)

describe('composeBirthDate', () => {
    it('joins a full date into YYYY-MM-DD', () => {
        expect(composeBirthDate({ month: '7', day: '10', year: '1949' }, TODAY)).toBe('1949-07-10')
    })

    it('accepts zero-padded parts', () => {
        expect(composeBirthDate({ month: '02', day: '05', year: '1980' }, TODAY)).toBe('1980-02-05')
    })

    /* The defect: the calendar's year dropdown started on the current year, so picking only a
       month and a day stored 2026. A missing year must give no date, never a guessed one. */
    it.each([
        { month: '7', day: '10', year: '' },
        { month: '', day: '10', year: '1949' },
        { month: '7', day: '', year: '1949' },
    ])('returns undefined when a part is missing: %o', (parts) => {
        expect(composeBirthDate(parts, TODAY)).toBeUndefined()
    })

    it.each(['49', '949', '19490', 'abcd'])('refuses year %s that is not four digits', (year) => {
        expect(composeBirthDate({ month: '7', day: '10', year }, TODAY)).toBeUndefined()
    })

    it('refuses a year before 1900', () => {
        expect(composeBirthDate({ month: '7', day: '10', year: '1899' }, TODAY)).toBeUndefined()
    })

    it('refuses a day the month does not have', () => {
        expect(composeBirthDate({ month: '2', day: '30', year: '1980' }, TODAY)).toBeUndefined()
        expect(composeBirthDate({ month: '2', day: '29', year: '1981' }, TODAY)).toBeUndefined()
        expect(composeBirthDate({ month: '2', day: '29', year: '1980' }, TODAY)).toBe('1980-02-29')
    })

    it('refuses a date after today, and accepts today', () => {
        expect(composeBirthDate({ month: '12', day: '17', year: '2026' }, TODAY)).toBeUndefined()
        expect(composeBirthDate({ month: '12', day: '16', year: '2026' }, TODAY)).toBe('2026-12-16')
    })
})
