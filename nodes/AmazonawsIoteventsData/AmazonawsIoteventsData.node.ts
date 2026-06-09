import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { defaultDescription } from './resources/default';

export class AmazonawsIoteventsData implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Amazonaws Iotevents Data',
		name: 'N8nDevAmazonawsIoteventsData',
		icon: { light: 'file:./amazonaws-iotevents-data.png', dark: 'file:./amazonaws-iotevents-data.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'IoT Events monitors device fleets for failures or operational changes, triggering actions via Data API inputs.',
		defaults: { name: 'Amazonaws Iotevents Data' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevAmazonawsIoteventsDataApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...defaultDescription
		],
	};
}
