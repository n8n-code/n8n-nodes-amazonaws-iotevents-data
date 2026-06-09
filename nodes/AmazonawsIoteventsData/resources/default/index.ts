import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Batch Acknowledge Alarm",
					"value": "Batch Acknowledge Alarm",
					"action": "Batch Acknowledge Alarm",
					"description": "Acknowledges one or more alarms. The alarms change to the <code>ACKNOWLEDGED</code> state after you acknowledge them.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/alarms/acknowledge"
						}
					}
				},
				{
					"name": "Batch Delete Detector",
					"value": "Batch Delete Detector",
					"action": "Batch Delete Detector",
					"description": "Deletes one or more detectors that were created. When a detector is deleted, its state will be cleared and the detector will be removed from the list of detectors. The deleted detector will no longer appear if referenced in the <a href=\"https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_ListDetectors.html\">ListDetectors</a> API call.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/detectors/delete"
						}
					}
				},
				{
					"name": "Batch Disable Alarm",
					"value": "Batch Disable Alarm",
					"action": "Batch Disable Alarm",
					"description": "Disables one or more alarms. The alarms change to the <code>DISABLED</code> state after you disable them.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/alarms/disable"
						}
					}
				},
				{
					"name": "Batch Enable Alarm",
					"value": "Batch Enable Alarm",
					"action": "Batch Enable Alarm",
					"description": "Enables one or more alarms. The alarms change to the <code>NORMAL</code> state after you enable them.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/alarms/enable"
						}
					}
				},
				{
					"name": "Batch Put Message",
					"value": "Batch Put Message",
					"action": "Batch Put Message",
					"description": "Sends a set of messages to the IoT Events system. Each message payload is transformed into the input you specify (<code>\"inputName\"</code>) and ingested into any detectors that monitor that input. If multiple messages are sent, the order in which the messages are processed isn't guaranteed. To guarantee ordering, you must send messages one at a time and wait for a successful response.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/inputs/messages"
						}
					}
				},
				{
					"name": "Batch Reset Alarm",
					"value": "Batch Reset Alarm",
					"action": "Batch Reset Alarm",
					"description": "Resets one or more alarms. The alarms return to the <code>NORMAL</code> state after you reset them.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/alarms/reset"
						}
					}
				},
				{
					"name": "Batch Snooze Alarm",
					"value": "Batch Snooze Alarm",
					"action": "Batch Snooze Alarm",
					"description": "Changes one or more alarms to the snooze mode. The alarms change to the <code>SNOOZE_DISABLED</code> state after you set them to the snooze mode.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/alarms/snooze"
						}
					}
				},
				{
					"name": "Batch Update Detector",
					"value": "Batch Update Detector",
					"action": "Batch Update Detector",
					"description": "Updates the state, variable values, and timer settings of one or more detectors (instances) of a specified detector model.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/detectors"
						}
					}
				},
				{
					"name": "Describe Alarm",
					"value": "Describe Alarm",
					"action": "Describe Alarm",
					"description": "Retrieves information about an alarm.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/alarms/{{$parameter[\"alarmModelName\"]}}/keyValues/"
						}
					}
				},
				{
					"name": "Describe Detector",
					"value": "Describe Detector",
					"action": "Describe Detector",
					"description": "Returns information about the specified detector (instance).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/detectors/{{$parameter[\"detectorModelName\"]}}/keyValues/"
						}
					}
				},
				{
					"name": "List Alarms",
					"value": "List Alarms",
					"action": "List Alarms",
					"description": "Lists one or more alarms. The operation returns only the metadata associated with each alarm.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/alarms/{{$parameter[\"alarmModelName\"]}}"
						}
					}
				},
				{
					"name": "List Detectors",
					"value": "List Detectors",
					"action": "List Detectors",
					"description": "Lists detectors (the instances of a detector model).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/detectors/{{$parameter[\"detectorModelName\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /alarms/acknowledge",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Acknowledge Alarm"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Acknowledge Action Requests",
			"name": "acknowledgeActionRequests",
			"type": "json",
			"default": "[\n  {\n    \"alarmModelName\": {},\n    \"keyValue\": {},\n    \"note\": {}\n  }\n]",
			"description": "The list of acknowledge action requests. You can specify up to 10 requests per operation.",
			"routing": {
				"send": {
					"property": "acknowledgeActionRequests",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Acknowledge Alarm"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Acknowledge Alarm"
					]
				}
			}
		},
		{
			"displayName": "POST /detectors/delete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Detector"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Detectors",
			"name": "detectors",
			"type": "json",
			"default": "[\n  {\n    \"detectorModelName\": {},\n    \"keyValue\": {}\n  }\n]",
			"description": "The list of one or more detectors to be deleted.",
			"routing": {
				"send": {
					"property": "detectors",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Detector"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete Detector"
					]
				}
			}
		},
		{
			"displayName": "POST /alarms/disable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Disable Alarm"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Disable Action Requests",
			"name": "disableActionRequests",
			"type": "json",
			"default": "[\n  {\n    \"alarmModelName\": {},\n    \"keyValue\": {},\n    \"note\": {}\n  }\n]",
			"description": "The list of disable action requests. You can specify up to 10 requests per operation.",
			"routing": {
				"send": {
					"property": "disableActionRequests",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Disable Alarm"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Disable Alarm"
					]
				}
			}
		},
		{
			"displayName": "POST /alarms/enable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Enable Alarm"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Enable Action Requests",
			"name": "enableActionRequests",
			"type": "json",
			"default": "[\n  {\n    \"alarmModelName\": {},\n    \"keyValue\": {},\n    \"note\": {}\n  }\n]",
			"description": "The list of enable action requests. You can specify up to 10 requests per operation.",
			"routing": {
				"send": {
					"property": "enableActionRequests",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Enable Alarm"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Enable Alarm"
					]
				}
			}
		},
		{
			"displayName": "POST /inputs/messages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Put Message"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Messages",
			"name": "messages",
			"type": "json",
			"default": "[\n  {\n    \"inputName\": {},\n    \"payload\": {},\n    \"timestamp\": {}\n  }\n]",
			"description": "The list of messages to send. Each message has the following format: <code>'{ \"messageId\": \"string\", \"inputName\": \"string\", \"payload\": \"string\"}'</code> ",
			"routing": {
				"send": {
					"property": "messages",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Put Message"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Put Message"
					]
				}
			}
		},
		{
			"displayName": "POST /alarms/reset",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Reset Alarm"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Reset Action Requests",
			"name": "resetActionRequests",
			"type": "json",
			"default": "[\n  {\n    \"alarmModelName\": {},\n    \"keyValue\": {},\n    \"note\": {}\n  }\n]",
			"description": "The list of reset action requests. You can specify up to 10 requests per operation.",
			"routing": {
				"send": {
					"property": "resetActionRequests",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Reset Alarm"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Reset Alarm"
					]
				}
			}
		},
		{
			"displayName": "POST /alarms/snooze",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Snooze Alarm"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Snooze Action Requests",
			"name": "snoozeActionRequests",
			"type": "json",
			"default": "[\n  {\n    \"alarmModelName\": {},\n    \"keyValue\": {},\n    \"note\": {},\n    \"snoozeDuration\": {}\n  }\n]",
			"description": "The list of snooze action requests. You can specify up to 10 requests per operation.",
			"routing": {
				"send": {
					"property": "snoozeActionRequests",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Snooze Alarm"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Snooze Alarm"
					]
				}
			}
		},
		{
			"displayName": "POST /detectors",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Update Detector"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Detectors",
			"name": "detectors",
			"type": "json",
			"default": "[\n  {\n    \"detectorModelName\": {},\n    \"keyValue\": {},\n    \"state\": {}\n  }\n]",
			"description": "The list of detectors (instances) to update, along with the values to update.",
			"routing": {
				"send": {
					"property": "detectors",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Update Detector"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Update Detector"
					]
				}
			}
		},
		{
			"displayName": "GET /alarms/{alarmModelName}/keyValues/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Alarm"
					]
				}
			}
		},
		{
			"displayName": "Alarm Model Name",
			"name": "alarmModelName",
			"required": true,
			"description": "The name of the alarm model.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Alarm"
					]
				}
			}
		},
		{
			"displayName": "Key Value",
			"name": "keyValue",
			"description": "The value of the key used as a filter to select only the alarms associated with the <a href=\"https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key\">key</a>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "keyValue",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Alarm"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Alarm"
					]
				}
			}
		},
		{
			"displayName": "GET /detectors/{detectorModelName}/keyValues/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Detector"
					]
				}
			}
		},
		{
			"displayName": "Detector Model Name",
			"name": "detectorModelName",
			"required": true,
			"description": "The name of the detector model whose detectors (instances) you want information about.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Detector"
					]
				}
			}
		},
		{
			"displayName": "Key Value",
			"name": "keyValue",
			"description": "A filter used to limit results to detectors (instances) created because of the given key ID.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "keyValue",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Detector"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Detector"
					]
				}
			}
		},
		{
			"displayName": "GET /alarms/{alarmModelName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Alarms"
					]
				}
			}
		},
		{
			"displayName": "Alarm Model Name",
			"name": "alarmModelName",
			"required": true,
			"description": "The name of the alarm model.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Alarms"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token that you can use to return the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Alarms"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to be returned per request.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Alarms"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Alarms"
					]
				}
			}
		},
		{
			"displayName": "GET /detectors/{detectorModelName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Detectors"
					]
				}
			}
		},
		{
			"displayName": "Detector Model Name",
			"name": "detectorModelName",
			"required": true,
			"description": "The name of the detector model whose detectors (instances) are listed.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Detectors"
					]
				}
			}
		},
		{
			"displayName": "State Name",
			"name": "stateName",
			"description": "A filter that limits results to those detectors (instances) in the given state.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "stateName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Detectors"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token that you can use to return the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Detectors"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to be returned per request.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Detectors"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Detectors"
					]
				}
			}
		},
];
