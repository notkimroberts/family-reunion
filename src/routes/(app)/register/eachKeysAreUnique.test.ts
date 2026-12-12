import { readFileSync } from 'fs'
import { describe, expect, it } from 'vitest'

/* A keyed {#each} whose key is built from user-entered text throws each_key_duplicate the moment two
   rows match, and the error boundary replaces the page. The order summary keyed party members by
   name + tier, so two people with the same name and tier crashed /register in production. Form
   members have no id, and error messages can repeat, so these lists key by position.

   A source match rather than a render, because vitest here cannot compile components (see
   keyboardReachableFields.test.ts). */
const REGISTER_DIR = 'src/routes/(app)/register'

describe('register lists do not key on user-entered text', () => {
    it('OrderSummaryCard does not key members on name or tier', () => {
        const source = readFileSync(`${REGISTER_DIR}/OrderSummaryCard.svelte`, 'utf8')
        expect(source).not.toMatch(/\{#each members as member \([^)]*member\.(name|tierId)/)
    })

    it('FormErrorSummary does not key problems on their text', () => {
        const source = readFileSync(`${REGISTER_DIR}/FormErrorSummary.svelte`, 'utf8')
        expect(source).not.toMatch(/\{#each problems as problem \(problem\)\}/)
    })
})
