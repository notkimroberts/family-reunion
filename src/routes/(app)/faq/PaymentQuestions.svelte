<script lang="ts">
import { CreditCard, PenLine, ShieldCheck, Smartphone, Wallet } from '@lucide/svelte'
import { onMount } from 'svelte'
import { DONATION_LEDE, ZELLE_RECIPIENT } from '$lib/general/constants'
import {
    ZELLE_RECIPIENT_PLACEHOLDER,
    paymentMethods,
    paymentSafetyCopyValue,
    type PaymentMethod,
} from '$lib/general/scamSafety'
import { FAQ_LINK_CLASS } from './FAQ_LINK_CLASS'
import FaqItem from './FaqItem.svelte'
import FaqSection from './FaqSection.svelte'

const methodIconValue = {
    card: CreditCard,
    zelle: Smartphone,
    check: PenLine,
} satisfies Record<PaymentMethod['kind'], typeof CreditCard>

/* The ways to pay and the never-list come from scamSafety, like every other surface that asks for
   money. The Zelle address is filled in after mount, as PaymentSafetyNotice does. */
let zelleRecipient = $state(ZELLE_RECIPIENT_PLACEHOLDER)

onMount(() => {
    zelleRecipient = ZELLE_RECIPIENT
})

let methods = $derived(paymentMethods(zelleRecipient))
</script>

<FaqSection id="paying" title="Paying" icon={Wallet}>
    <FaqItem question="How can I pay?">
        <p>There are only three ways to pay:</p>
        <!-- A sentence per way, not label-and-value columns: the Zelle address cannot break, and a
             column too narrow for it split it mid-word. -->
        <ul class="bg-muted/50 flex flex-col divide-y rounded-xl border">
            {#each methods as method (method.kind)}
                {@const Icon = methodIconValue[method.kind]}
                <li class="flex items-start gap-3 px-4 py-3">
                    <Icon class="text-primary mt-1 size-4 shrink-0" />
                    <span class="wrap-anywhere">
                        <strong class="text-foreground">{method.label}</strong>
                        {method.detail}
                    </span>
                </li>
            {/each}
        </ul>
    </FaqItem>

    <FaqItem
        question="How do I know which communications about payment are really from the Patterson Family Reunion?">
        <p>{paymentSafetyCopyValue.lede} We never ask for:</p>
        <ul class="flex list-disc flex-col gap-1 ps-5">
            {#each paymentSafetyCopyValue.neverAskedFor as item (item)}
                <li>{item}</li>
            {/each}
        </ul>
        <p class="flex gap-2">
            <ShieldCheck class="text-primary mt-1 size-4 shrink-0" />
            <span>{paymentSafetyCopyValue.verifyLine}</span>
        </p>
    </FaqItem>
    <FaqItem question="Can I donate to the reunion if I don't attend?">
        <p>{DONATION_LEDE}</p>
        <p>
            Give any amount on the <a class={FAQ_LINK_CLASS} href="/donate">donate page</a>. If you
            register, you can also add a gift to your registration.
        </p>
    </FaqItem>
</FaqSection>
