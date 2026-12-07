<script module lang="ts">
import { HOST_HOTEL } from '$lib/general/constants'
import { PAPER_ATTENDEE_ROWS } from './PAPER_ATTENDEE_ROWS'

/* Section numbers, derived rather than written in, because the hotel section renders only when a host
   hotel is listed — hard-coded numbers would leave a sheet reading 1, 2, 4, 5 in that state. */
const GIFT_SECTION = HOST_HOTEL ? 4 : 3
const ATTENDEE_SECTION = GIFT_SECTION + 1
const TOTAL_SECTION = ATTENDEE_SECTION + 1

const ATTENDEE_NUMBERS = Array.from({ length: PAPER_ATTENDEE_ROWS }, (_, index) => index + 1)
const SECTION = 'flex break-inside-avoid flex-col gap-1.5'
const SECTION_TITLE = 'text-[10px] font-bold uppercase tracking-widest text-neutral-600'
const NOTE = 'text-[9px] leading-snug text-neutral-600'
/* Letter boxes per field, sized to the 710px between the print margins (8.5in less 2 × 14mm) at 21px
   a box, with the 20px gaps between fields: 16 + 16 names, 33 for an email, 22 + 10 for the street
   line, 20 + 2 + 5 for city, state and ZIP. */
const ROW = 'flex items-start gap-x-5'
</script>

<script lang="ts">
import { APP_NAME, CONTACT_EMAIL, CONTACT_PHONE } from '$lib/general/constants'
import { isChildTierLabel } from '$lib/general/tiers'
import { formatReunionDateTime } from '$lib/utils'
import type { TierOption } from '../types'
import { HOST_HOTEL_ADDRESS } from './HOST_HOTEL_ADDRESS'
import PaperAttendeeAnswers from './PaperAttendeeAnswers.svelte'
import PaperAttendeeBlock from './PaperAttendeeBlock.svelte'
import PaperBirthDate from './PaperBirthDate.svelte'
import PaperCheckbox from './PaperCheckbox.svelte'
import PaperFaq from './PaperFaq.svelte'
import PaperField from './PaperField.svelte'
import PaperGiftAsk from './PaperGiftAsk.svelte'
import PaperHowToPay from './PaperHowToPay.svelte'
import PaperRegisterOnline from './PaperRegisterOnline.svelte'
import PaperTotal from './PaperTotal.svelte'
import { REGISTER_ADDRESS } from './REGISTER_ADDRESS'

/* The paper form itself: a fixed Letter-width sheet that renders identically on screen and on
   paper, so what an organizer sees before pressing Print is what comes out. It runs to three pages —
   every field is sized for handwriting, and sections carry break-inside-avoid so a page break lands
   between blocks rather than through one. Page 1 is the contact (with their own answers), the
   household and the gift ask; page 2 the other attendees, the total, how to pay and the
   signature; page 3 the FAQ, which the reader keeps. The gift ask sits on page 1 because page 2 has
   no room left for it. */
let {
    title,
    year,
    dateRange,
    venueName,
    lockDate,
    tiers,
}: {
    title: string
    year: number
    dateRange: string
    venueName?: string
    lockDate: Date | null
    tiers: TierOption[]
} = $props()

/* The contact cannot be booked on a child tier (assertContactTierIsAdult), so their boxes omit it. */
let contactTiers = $derived(tiers.filter((tier) => !isChildTierLabel(tier.label)))
let deadline = $derived(lockDate ? ` by ${formatReunionDateTime(lockDate, 'day')}` : '')
</script>

<!-- data-paper-sheet is the hook for the print rules in app.css, which turn these nested flex
     containers into block layout for paper. Chrome ignores break-inside-avoid on a FLEX item, so on
     screen the attendee blocks are flex children and their break rules do nothing — a row split down
     the middle across the page boundary. Block layout is what makes fragmentation obey. -->
<div
    data-paper-sheet
    class="mx-auto flex w-full max-w-[8.5in] flex-col gap-4 bg-white p-[0.4in] text-black print:w-full print:max-w-none print:p-0">
    <!-- flex-wrap and min-w-0: the two header blocks are the widest row on the sheet, and the
         printable width is narrower than the 8.5in the screen renders at. Without these they
         overflowed instead of wrapping, and the print box clipped both top corners. -->
    <header
        class="flex break-inside-avoid flex-wrap items-end justify-between gap-x-4 gap-y-1 border-b-2 border-black pb-2">
        <div class="flex min-w-0 flex-col gap-0.5">
            <p class="text-[10px] font-semibold tracking-widest text-neutral-600 uppercase">
                {APP_NAME} · {year}
            </p>
            <p class="text-[19px] leading-tight font-bold">{title}</p>
            <p class="text-[10px] text-neutral-600">
                {dateRange}{venueName ? ` · ${venueName}` : ''}
            </p>
        </div>
        <div class="flex min-w-0 flex-col items-end gap-1.5">
            <p class="text-[12px] font-bold tracking-widest uppercase">Registration form</p>
            <div class="w-[2.6in] border border-dashed border-neutral-500 px-2 py-1">
                <p class="text-[9px] font-semibold tracking-widest text-neutral-500 uppercase">
                    Committee use only
                </p>
                <div class="grid grid-cols-2 gap-x-4">
                    <PaperField label="Received by" />
                    <PaperField label="Entered on" />
                </div>
            </div>
        </div>
    </header>

    <PaperRegisterOnline />

    <p class={NOTE}>
        Please print clearly in ink and mark one circle in each group. Questions: {CONTACT_EMAIL} or
        {CONTACT_PHONE}.
    </p>

    <section class={SECTION}>
        <h2 class={SECTION_TITLE}>
            1 · About you, the person we contact — list additional registrants in section {ATTENDEE_SECTION}
        </h2>
        <div class={ROW}>
            <PaperField label="First name" boxes={16} />
            <PaperField label="Last name" boxes={16} />
        </div>
        <PaperField label="Email address" boxes={33} />
        <div class={ROW}>
            <PaperField label="Phone number" boxes={[3, 3, 4]} separator="–" />
            <PaperBirthDate />
        </div>
        <PaperAttendeeAnswers tiers={contactTiers} />
    </section>

    <section class={SECTION}>
        <h2 class={SECTION_TITLE}>2 · Mailing address</h2>
        <div class={ROW}>
            <PaperField label="Street address" boxes={22} />
            <PaperField label="Apartment, suite (if any)" boxes={10} />
        </div>
        <div class={ROW}>
            <PaperField label="City" boxes={20} />
            <PaperField label="State" boxes={2} />
            <PaperField label="ZIP code" boxes={5} />
        </div>
        <p class={NOTE}>
            If anyone in your party lives at a different address, write their name and address on
            the back of this sheet.
        </p>
    </section>

    <!-- One question for the whole booking, not per attendee: a household books rooms together.
         Renders nothing when no host hotel is listed, like every other HOST_HOTEL reader. -->
    {#if HOST_HOTEL}
        <section class={SECTION}>
            <h2 class={SECTION_TITLE}>3 · Where your party will stay</h2>
            <div class="flex flex-wrap items-center gap-x-5 gap-y-1.5">
                <span class="text-[10px] font-semibold">
                    Will your party stay at {HOST_HOTEL.name}?
                </span>
                <PaperCheckbox label="Yes" />
                <PaperCheckbox label="No, somewhere else" />
                <PaperCheckbox label="Not sure yet" />
            </div>
            <p class={NOTE}>
                {HOST_HOTEL.name} is half a block from the reunion. Your answer tells us how much of the
                block to hold, so please mark one even if you are not certain.
                {#if HOST_HOTEL.bookingUrl}
                    <!-- Printed as text, not linked: a paper form is typed from, not clicked. The short
                         address, not the booking URL: /host-hotel redirects to it, and nobody types a
                         60-character Hyatt link from paper. -->
                    Book with our room block at
                    <span class="font-semibold text-black">{HOST_HOTEL_ADDRESS}</span
                    >{HOST_HOTEL.bookingDeadline
                        ? ` — the rate holds until ${HOST_HOTEL.bookingDeadline}`
                        : ''}.
                {/if}
            </p>
        </section>
    {/if}

    <section class={SECTION}>
        <h2 class={SECTION_TITLE}>{GIFT_SECTION} · A gift to the reunion</h2>
        <PaperGiftAsk totalSection={TOTAL_SECTION} />
    </section>

    <!-- A page of its own. The hand-writable blocks do not fit under the contact and address
         sections, so the section began mid-page and the block straddling the boundary was cut in
         half. Starting it on a fresh page keeps every row whole and puts them all together. -->
    <section class="flex break-before-page flex-col gap-2">
        <!-- Page 2 is handed around on its own, so it repeats the address. Text only: a second QR
             code costs the height that keeps the signature off a third page. -->
        <div
            class="flex flex-wrap items-baseline justify-center gap-x-3 border-2 border-black px-3 py-1">
            <span class="text-[10px] font-bold tracking-widest uppercase">
                Register online instead
            </span>
            <span class="text-[13px] font-bold">{REGISTER_ADDRESS}</span>
        </div>
        <h2 class={SECTION_TITLE}>
            {ATTENDEE_SECTION} · Everyone else in your party (up to {PAPER_ATTENDEE_ROWS} more people)
        </h2>
        {#each ATTENDEE_NUMBERS as attendeeNumber (attendeeNumber)}
            <PaperAttendeeBlock index={attendeeNumber} {tiers} />
        {/each}
        <p class={NOTE}>
            "Attended the 2025 reunion?" means the 2025 New Orleans reunion. More than
            {PAPER_ATTENDEE_ROWS} other people: use a second copy of this form.
        </p>
    </section>

    <!-- Last, after everything it adds up: the total, and how to pay it. Four guest blocks, not five,
         leave page 2 the room. -->
    <section class={SECTION}>
        <h2 class={SECTION_TITLE}>{TOTAL_SECTION} · Your total and how to pay</h2>
        <div class="grid grid-cols-[1fr_1fr] gap-x-5">
            <PaperTotal {tiers} />
            <PaperHowToPay {deadline} />
        </div>
    </section>

    <!-- A footer, not a section: app.css flattens the sheet's sections to block layout for print,
         which would stack these fields. The committee box lives in the header, because page 2 has
         no height to spare. -->
    <footer
        class="grid break-inside-avoid grid-cols-[2fr_1fr] items-end gap-x-5 border-t border-neutral-400 pt-2">
        <PaperField label="Signature" />
        <PaperField label="Date" boxes={[2, 2, 4]} separator="/" hint="MMDDYYYY" />
    </footer>

    <!-- Page 3, after the signature: the answers to keep, not part of what is mailed back. -->
    <PaperFaq {tiers} {lockDate} {dateRange} />
</div>
