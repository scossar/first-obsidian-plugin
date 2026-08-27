import { Notice, Plugin, requestUrl } from 'obsidian';

export default class SendSelectionPlugin extends Plugin {
	async onload() {
		this.addCommand({
			id: 'send-selection-to-vps',
			name: 'Send selection to VPS',
			editorCallback: async (editor) => {
				const selection = editor.getSelection();
				if (!selection) {
					new Notice('Nothing selected');
					return;
				}

				try {
					const res = await requestUrl({
						url: 'http://hermes.tail49ccce.ts.net:8080',
						method: 'POST',
						contentType: 'text/plain',
						body: selection,
						throw: false,
					});

					new Notice(
						res.status < 300
							? `Sent (${res.status})`
							: `Server said ${res.status}`,
					);
				} catch (e) {
					new Notice(`Request failed: ${e.message}`);
				}
			},
		});
	}
}
