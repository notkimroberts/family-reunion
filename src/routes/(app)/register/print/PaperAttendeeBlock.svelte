<script module lang="ts">
/* As many letter boxes as fit beside the number and the birth date: 692px inside the block's
   border and padding, less 18 + 8 for the number and 8 + 196 for the date, is 462px of 21px boxes. */
const NAME_BOXES = 22
</script>

<script lang="ts">
import type { TierOption } from '../types'
import PaperAttendeeAnswers from './PaperAttendeeAnswers.svelte'
import PaperBirthDate from './PaperBirthDate.svelte'
import PaperField from './PaperField.svelte'

/* One guest, written into a block rather than a table row. The table this replaced fitted five
   people on one page by giving each name 150px and each answer an unlabeled 22px cell — legible
   to read, unwritable to fill in with a pen. A block gives the name a row of letter boxes and every
   answer a labeled circle, and the sheet is allowed to run to a second page. The contact's own
   answers are in section 1, so every block here is someone else. */
let { index, tiers }: { index: number; tiers: TierOption[] } = $props()
</script>

<!-- data-paper-attendee: the print rules in app.css re-assert break-inside-avoid against this
     attribute, because the Tailwind class alone was ignored while this div was a flex item. -->
<div
    data-paper-attendee
    class="flex break-inside-avoid flex-col gap-1.5 border border-neutral-500 px-2 py-1.5">
    <div class="flex items-end gap-2">
        <span
            class="flex h-[18px] w-[18px] shrink-0 items-center justify-center border border-neutral-700 text-[10px] font-bold">
            {index}
        </span>
        <PaperField label="Full name" boxes={NAME_BOXES} class="flex-1" />
        <PaperBirthDate />
    </div>
    <PaperAttendeeAnswers {tiers} />
</div>
