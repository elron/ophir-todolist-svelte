<script lang="ts">
	import { store } from '../store.svelte';
</script>

<h1>You're done with:</h1>
<ul>
	{#each store.items.filter((i) => i.done) as item}
		<li>{item.text}</li>
	{/each}
</ul>
