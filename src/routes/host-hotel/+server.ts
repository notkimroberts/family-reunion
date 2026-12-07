import { error, redirect } from '@sveltejs/kit'
import { HOST_HOTEL } from '$lib/general/constants'
import type { RequestHandler } from './$types'
import { hostHotelTarget } from './hostHotelTarget'

/* A short address for the room block, printed on the paper form: the Hyatt group-booking URL is too
   long to type from paper. Outside the (app) group, so the sign-in gate in its layout does not apply,
   and nothing here reads a session.

   302, not 301: a browser caches a 301 for good, and the booking link changes when the block does. */
export const GET: RequestHandler = () => {
    const target = hostHotelTarget(HOST_HOTEL)
    if (!target) {
        error(404, 'No host hotel is listed.')
    }
    redirect(302, target)
}
