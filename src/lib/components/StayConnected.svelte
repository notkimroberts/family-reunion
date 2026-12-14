<script lang="ts">
import { FacebookIcon, InstagramIcon } from '$lib/components'
import { Button } from '$lib/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card'
import { FACEBOOK_GROUP_URL, INSTAGRAM_URL } from '$lib/general/constants'
</script>

<Card>
    <CardHeader>
        <CardTitle>Follow the Family Online</CardTitle>
    </CardHeader>
    <CardContent class="flex flex-col gap-4">
        <p class="text-muted-foreground text-sm">
            The Patterson Family Page on Facebook: descendants of Will &amp; Roxie Patterson,
            married December 26, 1890. Connect for reunion updates, photos, and conversation
            year-round.
        </p>
        <p class="text-muted-foreground text-sm">
            Follow the reunion on Instagram for news and photos as July gets closer.
        </p>
        <div class="flex flex-col gap-3 sm:flex-row">
            <Button href={FACEBOOK_GROUP_URL} target="_blank" rel="noopener noreferrer">
                <FacebookIcon class="size-4" />
                Join the Facebook Group
            </Button>
            <Button
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline">
                <InstagramIcon class="size-4" />
                Follow on Instagram
            </Button>
        </div>
    </CardContent>
</Card>
