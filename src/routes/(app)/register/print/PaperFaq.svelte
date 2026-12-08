<script module lang="ts">
import {
    APP_DOMAIN,
    CHECK_PAYEE,
    CONTACT_EMAIL,
    CONTACT_PHONE,
    DONATION_LEDE,
    HOST_HOTEL,
    MAILING_ADDRESS,
    REUNION_LOCATIONS,
    ZELLE_RECIPIENT,
    type ParkingOption,
} from '$lib/general/constants'
import { paymentMethods, paymentSafetyCopyValue } from '$lib/general/scamSafety'
import { HOST_HOTEL_ADDRESS } from './HOST_HOTEL_ADDRESS'
import { REGISTER_ADDRESS } from './REGISTER_ADDRESS'

const VENUE = REUNION_LOCATIONS.find((location) => location.kind === 'venue')
const PAYMENT_METHODS = paymentMethods(ZELLE_RECIPIENT)

/* A page of the site as printed: no scheme, because a reader types it. */
const siteAddress = (path: string) => `${APP_DOMAIN}${path}`

const parkingLine = (option: ParkingOption) =>
    [`${option.name}: ${option.price}`, option.address, option.walk, option.note]
        .filter(Boolean)
        .join(' · ')

const GROUP = 'mb-3'
const GROUP_TITLE =
    'mb-1.5 break-after-avoid border-b border-neutral-400 pb-0.5 text-[10px] font-bold uppercase tracking-widest text-neutral-600'
const ITEM = 'mb-2 break-inside-avoid'
const QUESTION = 'text-[10px] font-bold leading-snug'
const ANSWER = 'text-[9.5px] leading-snug'
const LIST = 'list-disc ps-4 text-[9.5px] leading-snug'
</script>

<script lang="ts">
import { formatReunionDateTime, formatUsd } from '$lib/utils'
import type { TierOption } from '../types'

/* Page 3: the answers on /faq, for a reader who has the paper form and not the site. The questions
   and their order follow src/routes/(app)/faq, reworded where the site answers with a link or a
   button — paper prints the address to type instead. Facts come from the same constants and the
   same open event, so prices, dates and payment rules cannot disagree with the web page. When an
   answer on /faq changes, change it here too. */
let {
    tiers,
    lockDate,
    dateRange,
}: { tiers: TierOption[]; lockDate: Date | null; dateRange: string } = $props()

let whenAndWhere = $derived(
    [dateRange, VENUE && `at ${[VENUE.name, VENUE.address].filter(Boolean).join(', ')}`]
        .filter(Boolean)
        .join(', '),
)
</script>

<section class="flex break-before-page flex-col gap-2">
    <div
        class="mb-2 flex flex-wrap items-baseline justify-between gap-x-4 border-b-2 border-black pb-1.5">
        <h2 class="text-[16px] leading-tight font-bold">Frequently asked questions</h2>
        <p class="text-[10px] text-neutral-600">
            Keep this page. Mail only pages 1 and 2. All answers: <span
                class="font-semibold text-black">{siteAddress('/faq')}</span>
        </p>
    </div>

    <!-- Two explicit columns, not CSS multi-column: WebKit lays out columns-2 as one column on
         paper, and the page ran onto a fourth sheet. -->
    <div class="grid grid-cols-2 items-start gap-x-6">
        <div>
            <div class={GROUP}>
                <h3 class={GROUP_TITLE}>Registration</h3>
                <div class={ITEM}>
                    <p class={QUESTION}>How much is registration?</p>
                    {#if tiers.length > 0}
                        <p class={ANSWER}>
                            The price is per person, by age:
                            {tiers
                                .map((tier) => `${tier.label} ${formatUsd(tier.priceCents)}`)
                                .join(' · ')}. Paying by card online adds a small processing fee.
                            Zelle and check pay the price above.
                        </p>
                    {:else}
                        <p class={ANSWER}>
                            We will post the prices on the site when registration opens.
                        </p>
                    {/if}
                </div>
                <div class={ITEM}>
                    <p class={QUESTION}>What is the registration deadline?</p>
                    <p class={ANSWER}>
                        {#if lockDate}
                            Register by <strong>{formatReunionDateTime(lockDate, 'day')}</strong>.
                        {:else}
                            We will post the deadline on the site soon.
                        {/if}
                    </p>
                </div>
                <div class={ITEM}>
                    <p class={QUESTION}>How do I register?</p>
                    <p class={ANSWER}>
                        Online at <strong>{REGISTER_ADDRESS}</strong>. You can register your whole
                        family at once, and you do not need an account. Or fill in this form.
                    </p>
                </div>
                <div class={ITEM}>
                    <p class={QUESTION}>Can I register by mail?</p>
                    <p class={ANSWER}>
                        Yes. Mail pages 1 and 2 of this form, along with your check, to
                        {CHECK_PAYEE}, {MAILING_ADDRESS}. For another copy of this form, print one
                        at
                        {siteAddress('/register/print')} or email the organizers at {CONTACT_EMAIL}.
                    </p>
                </div>
                <div class={ITEM}>
                    <p class={QUESTION}>
                        I lost my confirmation email. How do I see my registration?
                    </p>
                    <p class={ANSWER}>
                        Go to {siteAddress('/register/recover')} and type the email you registered with.
                        We will send you a new link.
                    </p>
                </div>
                <div class={ITEM}>
                    <p class={QUESTION}>How do I add someone or change my registration?</p>
                    <p class={ANSWER}>
                        Send us an email at {CONTACT_EMAIL}. Tell us the name on the registration
                        and what to change. You will receive a confirmation email.
                    </p>
                </div>
            </div>

            <div class={GROUP}>
                <h3 class={GROUP_TITLE}>Paying</h3>
                <div class={ITEM}>
                    <p class={QUESTION}>How can I pay?</p>
                    <p class={ANSWER}>There are only three ways to pay:</p>
                    <ul class={LIST}>
                        {#each PAYMENT_METHODS as method (method.kind)}
                            <li><strong>{method.label}</strong> {method.detail}</li>
                        {/each}
                    </ul>
                </div>
                <div class={ITEM}>
                    <p class={QUESTION}>
                        How do I know which communications about payment are really from the
                        Patterson Family Reunion?
                    </p>
                    <p class={ANSWER}>{paymentSafetyCopyValue.lede} We never ask for:</p>
                    <ul class={LIST}>
                        {#each paymentSafetyCopyValue.neverAskedFor as item (item)}
                            <li>{item}</li>
                        {/each}
                    </ul>
                    <p class={ANSWER}>{paymentSafetyCopyValue.verifyLine}</p>
                </div>
                <div class={ITEM}>
                    <p class={QUESTION}>Can I donate to the reunion if I don't attend?</p>
                    <p class={ANSWER}>
                        {DONATION_LEDE} Give any amount at {siteAddress('/donate')}. If you
                        register, you can also add a gift on this form.
                    </p>
                </div>
            </div>
        </div>
        <div>
            <div class={GROUP}>
                <h3 class={GROUP_TITLE}>The reunion weekend</h3>
                {#if whenAndWhere}
                    <div class={ITEM}>
                        <p class={QUESTION}>When and where is the reunion?</p>
                        <p class={ANSWER}>{whenAndWhere}.</p>
                    </div>
                {/if}
                <div class={ITEM}>
                    <p class={QUESTION}>
                        What is the schedule? What is the program for the weekend?
                    </p>
                    <p class={ANSWER}>
                        The organizers are still planning the program. We will post the schedule on
                        the site closer to the reunion.
                    </p>
                </div>
                <div class={ITEM}>
                    <p class={QUESTION}>What is the menu?</p>
                    <p class={ANSWER}>
                        The organizers are still deciding. We will post the menu on the site as soon
                        as it is finalized.
                    </p>
                </div>
                <div class={ITEM}>
                    <p class={QUESTION}>Is there a t-shirt or merch for the reunion?</p>
                    <p class={ANSWER}>
                        Yes! Merch is in the works and mock ups are available on the site. We will
                        post pricing once we know it.
                    </p>
                </div>
            </div>

            <div class={GROUP}>
                <h3 class={GROUP_TITLE}>Travel and stay</h3>
                {#if HOST_HOTEL}
                    <div class={ITEM}>
                        <p class={QUESTION}>Is there a host hotel? What does it cost?</p>
                        <p class={ANSWER}>
                            Yes. We hold a block of rooms at the <strong>{HOST_HOTEL.name}</strong
                            >{#if HOST_HOTEL.address}, {HOST_HOTEL.address}{/if}.
                            {#if HOST_HOTEL.details.length > 0}
                                {HOST_HOTEL.details
                                    .map((detail) => `${detail.label}: ${detail.value}`)
                                    .join(' · ')}.
                            {/if}
                            {#if HOST_HOTEL.bookingUrl}
                                Book at <strong>{HOST_HOTEL_ADDRESS}</strong> to get the reunion rate.
                            {/if}
                        </p>
                    </div>
                    {#if HOST_HOTEL.bookingDeadline}
                        <div class={ITEM}>
                            <p class={QUESTION}>What is the deadline for the hotel room block?</p>
                            <p class={ANSWER}>
                                Book by <strong>{HOST_HOTEL.bookingDeadline}</strong>. After that
                                date, the hotel does not hold the reunion rate.
                            </p>
                        </div>
                    {/if}
                    <div class={ITEM}>
                        <p class={QUESTION}>How far is the venue from the host hotel?</p>
                        <p class={ANSWER}>
                            Only one block. You can walk from the hotel to the reunion.
                        </p>
                    </div>
                    {#if HOST_HOTEL.parking?.length}
                        <div class={ITEM}>
                            <p class={QUESTION}>Is there parking?</p>
                            <p class={ANSWER}>
                                Yes, at the host hotel and in public garages nearby:
                            </p>
                            <ul class={LIST}>
                                {#each HOST_HOTEL.parking as option (option.name)}
                                    <li>{parkingLine(option)}</li>
                                {/each}
                            </ul>
                        </div>
                    {/if}
                {/if}
                <div class={ITEM}>
                    <p class={QUESTION}>Which airport should I fly to?</p>
                    <p class={ANSWER}>
                        <strong>OAK</strong> (Oakland) is the closest and easiest.
                        <strong>SFO</strong> (San Francisco) is the next best choice.
                    </p>
                </div>
                <div class={ITEM}>
                    <p class={QUESTION}>Should I book my flight now?</p>
                    <p class={ANSWER}>Yes! The earlier you book, the better.</p>
                </div>
            </div>

            <div class={GROUP}>
                <h3 class={GROUP_TITLE}>Photos and help</h3>
                <div class={ITEM}>
                    <p class={QUESTION}>Are the photos from the old website still available?</p>
                    <p class={ANSWER}>
                        Yes. They are all at {siteAddress('/photos')}, and you can download them by
                        year.
                    </p>
                </div>
                <div class={ITEM}>
                    <p class={QUESTION}>Can I add my own photos?</p>
                    <p class={ANSWER}>
                        Yes, please! Add them at {siteAddress('/photos/contribute')}. An organizer
                        looks at each photo before it shows on the site.
                    </p>
                </div>
                <div class={ITEM}>
                    <p class={QUESTION}>What is the help phone number?</p>
                    <p class={ANSWER}>
                        Text {CONTACT_PHONE}, or email us at {CONTACT_EMAIL}. The organizers prefer
                        email.
                    </p>
                </div>
            </div>
        </div>
    </div>
</section>
