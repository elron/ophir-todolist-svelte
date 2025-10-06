<script lang="ts">
	import { store } from './store.svelte';

	let input: HTMLInputElement;
</script>

<main class="container">
	<form
		class="form"
		onsubmit={() => {
			store.items.push({ text: store.value, done: false });
			store.value = '';
			requestIdleCallback(() => input?.focus());
		}}
	>
		<label class="form-group">
			<span>What'cha wanna do?</span>
			<input bind:this={input} type="text" bind:value={store.value} />
			{store.value}
		</label>
		<button type="button" onclick={store.scream}
			>{store.isScreaming ? 'AHHH!!!' : 'SCREAM'}</button
		>
		<button class="submit" type="submit" disabled={!store.value.trim().length}>Add</button>
	</form>
	{#if store.items.length}
		{#each store.items as { text, done }, i}
			<label class="item" class:done>
				{text}
				{done ? 'YES' : 'no'}
				<input type="checkbox" bind:checked={store.items[i].done} hidden />
			</label>
		{/each}
	{/if}
</main>

<style>
	.item {
		&.done {
			text-decoration: line-through;

			&:before {
				content: 'V';
				color: greenyellow;
			}
		}
	}
	.container {
		min-height: 100dvh;
		max-width: 600px;
		padding: 2em;
		margin: 0 auto;
	}

	.form {
		display: flex;
		flex-direction: column;
		gap: 1em;
		margin: 0 auto 2em;
	}

	.form-group {
		display: flex;
		align-items: center;
		gap: 0.5em;
		font-size: 1.5em;
	}

	.submit {
		align-self: flex-end;
		padding: 0.75em 1.25em;
		font-size: 1em;
		font-weight: bold;
		background-color: #0070f3;
		color: white;
		border: none;
		border-radius: 0.25em;
		cursor: pointer;

		&:hover {
			background-color: #005bb5;
		}
	}
</style>
