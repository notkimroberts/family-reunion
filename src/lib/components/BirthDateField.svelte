<script lang="ts">
import { Input } from '$lib/components/ui/input'
import { NativeSelect } from '$lib/components/ui/native-select'
import { composeBirthDate, parseBirthDate } from '$lib/utils/age'

type Props = {
    /* YYYY-MM-DD, or undefined when the date is empty or not yet complete. */
    value?: string
    /* Goes on the month select, so the caller's <label for> names the field. */
    id?: string
}

type Parts = { month: string; day: string; year: string }

const EMPTY_PARTS: Parts = { month: '', day: '', year: '' }
const MONTH_NAMES = Array.from({ length: 12 }, (_, index) =>
    new Date(2000, index, 1).toLocaleString('en-US', { month: 'long' }),
)

// Splits a stored YYYY-MM-DD into the three fields; anything else gives empty fields.
function toParts(isoDate: string | undefined): Parts {
    const parsed = isoDate ? parseBirthDate(isoDate) : null
    if (!parsed) {
        return EMPTY_PARTS
    }
    return {
        month: String(parsed.birthMonth),
        day: String(parsed.birthDay),
        year: String(parsed.birthYear),
    }
}

let { value = $bindable(undefined), id }: Props = $props()

/* The fields as last typed. A plain variable, not state: parts reads it to keep a half-typed date
   when value goes undefined, since an incomplete date has no value of its own. */
let typedParts: Parts = EMPTY_PARTS

/* Three typed fields instead of a calendar. The calendar opened on the current year, so a registrant
   who chose only the month and the day saved this year as their birth year (two of the first seven
   birthdays were 2026). Here the year starts empty and must be typed.

   Re-split whenever the caller changes value (editing another member, resetting the form), unless
   value is what the typed fields already give — which is also the case right after this component
   wrote it, so a half-typed date is not wiped by its own undefined. Writable: typing overrides it. */
let parts = $derived.by((): Parts => {
    const incoming = value
    if (incoming !== composeBirthDate(typedParts)) {
        typedParts = toParts(incoming)
    }
    return typedParts
})

let isIncomplete = $derived(
    (parts.month !== '' || parts.day !== '' || parts.year !== '') && !composeBirthDate(parts),
)

// Writes value from the fields; undefined until the date is complete and real.
function handlePartChange(next: Partial<Parts>) {
    typedParts = { ...parts, ...next }
    parts = typedParts
    value = composeBirthDate(typedParts)
}
</script>

<div class="flex flex-col gap-1.5">
    <div class="flex gap-2">
        <div class="flex min-w-0 flex-2 flex-col gap-1">
            <label for={id} class="text-muted-foreground text-xs">Month</label>
            <NativeSelect
                {id}
                bind:value={() => parts.month, (next) => handlePartChange({ month: next })}>
                <option value="">—</option>
                {#each MONTH_NAMES as monthName, index (monthName)}
                    <option value={String(index + 1)}>{monthName}</option>
                {/each}
            </NativeSelect>
        </div>
        <div class="flex min-w-0 flex-1 flex-col gap-1">
            <label for="{id}-day" class="text-muted-foreground text-xs">Day</label>
            <Input
                id="{id}-day"
                inputmode="numeric"
                maxlength={2}
                bind:value={() => parts.day, (next) => handlePartChange({ day: next.trim() })} />
        </div>
        <div class="flex min-w-0 flex-[1.5] flex-col gap-1">
            <label for="{id}-year" class="text-muted-foreground text-xs">Year</label>
            <Input
                id="{id}-year"
                inputmode="numeric"
                maxlength={4}
                placeholder="YYYY"
                bind:value={() => parts.year, (next) => handlePartChange({ year: next.trim() })} />
        </div>
    </div>
    {#if isIncomplete}
        <p class="text-destructive text-xs">Enter a real date: month, day and 4-digit year.</p>
    {/if}
</div>
