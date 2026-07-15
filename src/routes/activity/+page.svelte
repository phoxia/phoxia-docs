<script lang="ts">import ActivityIndex from "$lib/components/ActivityIndex.svelte"; let { data } = $props();</script>
<ActivityIndex locale="en" rfcs={data.rfcs} />
