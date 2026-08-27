import { Plugin } from 'obsidian';
import {
	DEFAULT_SETTINGS,
	HermesInterfaceSettings,
	HermesInterfaceSettingsTab,
} from './settings';

export default class HermesInterface extends Plugin {
	settings!: HermesInterfaceSettings;

	async onload() {
		await this.loadSettings();

		this.addSettingTab(new HermesInterfaceSettingsTab(this.app, this));
	}

	onunload() {}

	async loadSettings() {
		this.settings = Object.assign(
			{},
			DEFAULT_SETTINGS,
			(await this.loadData()) as Partial<HermesInterfaceSettings>,
		);
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}
