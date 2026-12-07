import type { ReunionLocation } from '$lib/general/constants/ReunionLocation'

/* Where /host-hotel sends a visitor: the room block booking page, so the block rate applies. The
   hotel's own website when no block is listed, and null when no hotel is. */
export function hostHotelTarget(hotel: ReunionLocation | undefined): string | null {
    return hotel?.bookingUrl ?? hotel?.websiteUrl ?? null
}
