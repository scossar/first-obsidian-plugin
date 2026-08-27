import { App, PluginSettingTab, Setting } from 'obsidian';
import HermesInterface from './main';

export interface HermesInterfaceSettings {
	mySetting: string;
}

export const DEFAULT_SETTINGS: HermesInterfaceSettings = {
	mySetting: 'default',
};

export class HermesInterfaceSettingsTab extends PluginSettingTab {
	plugin: HermesInterface;

	constructor(app: App, plugin: HermesInterface) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;

		containerEl.empty();

		new Setting(containerEl)
			.setName('Settings #1')
			.setDesc("It's a secret")
			.addText((text) =>
				text
					.setPlaceholder('Enter your secret')
					.setValue(this.plugin.settings.mySetting)
					.onChange(async (value) => {
						this.plugin.settings.mySetting = value;
						await this.plugin.saveSettings();
					}),
			);
	}
}
