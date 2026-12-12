<script lang="ts">
import { LoaderCircle } from '@lucide/svelte'
import { Button } from '$lib/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card'
import { NativeSelect } from '$lib/components/ui/native-select'
import { Separator } from '$lib/components/ui/separator'
import type { PartyQuote } from '$lib/general/pricing'
import { formatPrice, getTierPriceCents } from '$lib/utils'
import type { FormMember, TierOption } from './types'

type Status = 'paid' | 'pending' | 'waived'

/* Explicit labels rather than relying on Select.Value to resolve one. The items live inside
   Select.Content, which bits-ui renders lazily, so before the menu is first opened the trigger
   fell back to printing the raw value — "paid" in lowercase. */
const statusLabelsValue: Record<Status, string> = {
    paid: 'Paid',
    pending: 'Pending',
    waived: 'Waived',
}

let {
    contactName,
    selfTierId,
    members,
    tiers,
    quote,
    canSubmit,
    submitLabel,
    submitting = false,
    submittingLabel = 'Redirecting to checkout…',
    placeholderText = 'Enter your name, email, and birthday above to get started.',
    contactSuffix = 'you',
    status = $bindable<Status>('paid'),
    showStatus = false,
    submitFootnote,
    submitError,
    submitBlockedReason,
}: {
    contactName: string
    selfTierId: string | ''
    members: FormMember[]
    tiers: TierOption[]
    quote: PartyQuote
    canSubmit: boolean
    submitLabel: string
    submitting?: boolean
    submittingLabel?: string
    placeholderText?: string
    contactSuffix?: string
    status?: Status
    showStatus?: boolean
    submitFootnote?: string
    /* A submit that failed after validation passed. Shown under the button because on a phone that
       is where the reader is; the form's error summary is a screen above. */
    submitError?: string
    /* Why the submit button cannot be pressed yet, shown under it — /register's unticked scam notice.
       Disabled with a reason rather than refused after a press. Absent on admin paper entry. */
    submitBlockedReason?: string
} = $props()
</script>

<Card>
    <CardHeader class="pb-3">
        <CardTitle>{canSubmit ? 'Order Summary' : 'What it costs'}</CardTitle>
    </CardHeader>
    <CardContent class="space-y-4">
        {#if canSubmit}
            <div class="space-y-2">
                <div class="flex items-center justify-between text-sm">
                    <span>
                        {contactName || 'You'}
                        <span class="text-muted-foreground text-xs">({contactSuffix})</span>
                    </span>
                    <span class="tabular-nums">
                        {selfTierId ? '$' + formatPrice(getTierPriceCents(selfTierId, tiers)) : ''}
                    </span>
                </div>
                <!-- Keyed by position: a form member has no id, and name + tier is not unique — two
                     people with the same name and tier threw each_key_duplicate in production. -->
                {#each members as member, i (i)}
                    <div class="flex items-center justify-between text-sm">
                        <span class="mr-2 truncate">{member.name}</span>
                        <span class="shrink-0 tabular-nums"
                            >${formatPrice(getTierPriceCents(member.tierId, tiers))}</span>
                    </div>
                {/each}
            </div>
            <Separator />
            <div class="space-y-1 text-sm">
                <div class="text-muted-foreground flex items-center justify-between">
                    <span>Subtotal</span>
                    <span class="tabular-nums">${formatPrice(quote.subtotalCents)}</span>
                </div>
                {#if quote.feeCents > 0}
                    <div class="text-muted-foreground flex items-center justify-between">
                        <span>Processing fee</span>
                        <span class="tabular-nums">${formatPrice(quote.feeCents)}</span>
                    </div>
                {/if}
                <!-- A gift is listed with the money, not with the people: it buys no place, so it
                     belongs below the party rather than as another row in it. -->
                {#if quote.donationCents > 0}
                    <div class="text-muted-foreground flex items-center justify-between">
                        <span>Gift to the reunion</span>
                        <span class="tabular-nums">${formatPrice(quote.donationCents)}</span>
                    </div>
                {/if}
            </div>
            <Separator />
            <div class="flex items-center justify-between font-semibold">
                <span>Total</span>
                <span>${formatPrice(quote.totalCents)}</span>
            </div>
            {#if showStatus}
                <Separator />
                <div class="space-y-1.5">
                    <label for="orderStatus" class="text-sm font-medium">Payment status</label>
                    <NativeSelect id="orderStatus" name="status" bind:value={status}>
                        {#each Object.entries(statusLabelsValue) as [value, label] (value)}
                            <option {value}>{label}</option>
                        {/each}
                    </NativeSelect>
                </div>
            {/if}
            <Button type="submit" class="w-full" disabled={submitting || !!submitBlockedReason}>
                {#if submitting}
                    <LoaderCircle class="size-4 animate-spin" />
                    {submittingLabel}
                {:else}
                    {submitLabel}
                {/if}
            </Button>
            {#if submitBlockedReason}
                <p class="text-muted-foreground text-center text-sm">{submitBlockedReason}</p>
            {/if}
            {#if submitError}
                <p role="alert" class="text-destructive text-center text-sm">{submitError}</p>
            {/if}
            {#if submitFootnote}
                <p class="text-muted-foreground text-center text-xs">{submitFootnote}</p>
            {/if}
        {:else}
            <!-- The prices the tier dropdown no longer carries. Without this the first sight of a
                 figure is after the whole form is filled and saved, which is a poor moment to learn
                 what the reunion costs. Presented as a rate card, not as options to choose between:
                 which tier applies follows from age.

                 It is labeled, and the card is titled "What it costs" until there is an order,
                 because two price rows under an "Order Summary" heading read as a basket with
                 something already in it — one report of exactly that. Nothing here is chargeable
                 yet; nobody has been added. -->
            <p class="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                Price per person
            </p>
            <div class="flex flex-col gap-2">
                {#each tiers as tier (tier.id)}
                    <div class="flex items-center justify-between text-sm">
                        <span class="text-muted-foreground">{tier.label}</span>
                        <span class="tabular-nums">${formatPrice(tier.priceCents)}</span>
                    </div>
                {/each}
            </div>
            <Separator />
            <p class="text-muted-foreground text-center text-sm">{placeholderText}</p>
        {/if}
    </CardContent>
</Card>
