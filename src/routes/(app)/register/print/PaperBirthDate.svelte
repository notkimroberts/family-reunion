<script lang="ts">
import PaperField from './PaperField.svelte'

/* Month / day / year boxes. Optional, as on the online form. The order is printed faintly in the
   boxes, not in captions under them: a caption row cost height on every guest block. */
</script>

<PaperField
    label="Birth date (optional)"
    hint="MMDDYYYY"
    boxes={[2, 2, 4]}
    separator="/"
    class="shrink-0" />
