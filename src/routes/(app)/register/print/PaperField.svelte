<script module lang="ts">
/* One row of `count` empty boxes, as keys for an #each. */
const boxKeys = (count: number) => Array.from({ length: count }, (_, index) => index)
</script>

<script lang="ts">
import { cn } from '$lib/utils'

/* One labeled write-on field. The label sits above the field rather than beside it so the whole
   width of the field is writable.

   With `boxes`, the field is a row of letter boxes, one character per box: hand printing kept
   inside boxes is what an organizer can read back when they type the sheet in. A box is 21px
   (about 0.22in) wide and 28px tall — a hand-written capital is about 0.2in. An array splits the
   row into groups, with `separator` printed between them: [3, 3, 4] with "–" for a phone number,
   [2, 2, 4] with "/" for a date. `hint` prints faint letters inside the boxes, one per box, to say
   what goes where: "MMDDYYYY" for a date.

   Without `boxes`, a plain 0.35in rule: for a signature, which is not written letter by letter, and
   for the committee's own notes. */
let {
    label,
    boxes,
    separator = '',
    hint = '',
    class: className = '',
}: {
    label: string
    boxes?: number | number[]
    separator?: string
    hint?: string
    class?: string
} = $props()

let groups = $derived(boxes === undefined ? [] : typeof boxes === 'number' ? [boxes] : boxes)
/* Where each group starts in `hint`. */
let groupStarts = $derived(
    groups.map((_, index) => groups.slice(0, index).reduce((a, b) => a + b, 0)),
)
</script>

<div class={cn('flex flex-col gap-0.5', className)}>
    <span class="text-[9px] font-semibold tracking-widest text-neutral-500 uppercase">
        {label}
    </span>
    {#if groups.length > 0}
        <div class="flex items-end gap-1">
            {#each groups as count, groupIndex (groupIndex)}
                {#if groupIndex > 0 && separator}
                    <span class="pb-1 text-[11px] leading-none text-neutral-400">{separator}</span>
                {/if}
                <span class="flex">
                    {#each boxKeys(count) as boxIndex (boxIndex)}
                        <span
                            class="flex h-7 w-[21px] shrink-0 items-center justify-center border-y border-r border-neutral-500 text-[10px] text-neutral-300 first:border-l"
                            >{hint.charAt(groupStarts[groupIndex] + boxIndex)}</span>
                    {/each}
                </span>
            {/each}
        </div>
    {:else}
        <div class="h-8.5 border-b border-neutral-500"></div>
    {/if}
</div>
