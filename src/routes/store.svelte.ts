type Item = {
	text: string;
	done: boolean;
};

class Store {
	items: Item[] = $state([
		{
			text: 'Do your dishes',
			done: false
		}
	]);
	value = $state('');

	isScreaming = $state(false);

	scream = (e: Event) => {
		this.isScreaming = true;
		setTimeout(() => {
			this.value = this.value.toUpperCase();
			this.isScreaming = false
		}, 1000);
	};
}

export const store = new Store();
