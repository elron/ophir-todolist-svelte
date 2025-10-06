<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<ul>
	<li><a href="/">To Do List</a></li>
	<li><a href="/done">Done List</a></li>
</ul>

{@render children?.()}
