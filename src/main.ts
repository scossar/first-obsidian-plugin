import { Plugin } from 'obsidian';

export default class HermesInterface extends Plugin {
	async onload() {
		console.log('loading plugin');
	}

	onunload() {
		console.log('unloading plugin');
	}
}
