import { describe, expect, it } from 'vitest'
import { HOST_HOTEL } from '$lib/general/constants'
import type { ReunionLocation } from '$lib/general/constants/ReunionLocation'
import { hostHotelTarget } from './hostHotelTarget'

const hotel = {
    kind: 'hotel',
    name: 'Example Hotel',
    websiteUrl: 'https://hotel.example',
    bookingUrl: 'https://hotel.example/block',
} as ReunionLocation

describe('hostHotelTarget', () => {
    it('sends to the room block booking page', () => {
        expect(hostHotelTarget(hotel)).toBe('https://hotel.example/block')
    })

    it('falls back to the hotel website when no block is listed', () => {
        expect(hostHotelTarget({ ...hotel, bookingUrl: undefined })).toBe('https://hotel.example')
    })

    it('has nowhere to send when no hotel is listed', () => {
        expect(hostHotelTarget(undefined)).toBeNull()
    })

    /* The paper form prints this address, so it must lead somewhere while a hotel is listed. */
    it('resolves for the hotel listed now', () => {
        expect(hostHotelTarget(HOST_HOTEL)).toBe(HOST_HOTEL?.bookingUrl ?? HOST_HOTEL?.websiteUrl)
    })
})
