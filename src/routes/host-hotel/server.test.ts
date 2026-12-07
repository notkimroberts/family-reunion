import { isRedirect } from '@sveltejs/kit'
import { describe, expect, it } from 'vitest'
import { HOST_HOTEL } from '$lib/general/constants'
import { GET } from './+server'

describe('GET /host-hotel', () => {
    /* Temporary, so a browser does not cache it past a change of room block. */
    it('302s to the room block booking page', () => {
        try {
            GET({} as Parameters<typeof GET>[0])
            expect.unreachable('GET did not redirect')
        } catch (thrown) {
            expect(isRedirect(thrown)).toBe(true)
            if (isRedirect(thrown)) {
                expect(thrown.status).toBe(302)
                expect(thrown.location).toBe(HOST_HOTEL?.bookingUrl)
            }
        }
    })
})
