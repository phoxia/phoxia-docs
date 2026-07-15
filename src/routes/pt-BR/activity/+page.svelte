<script lang="ts">import ActivityIndex from "$lib/components/ActivityIndex.svelte"; let { data } = $props();</script>
<ActivityIndex locale="pt-BR" rfcs={data.rfcs} />
