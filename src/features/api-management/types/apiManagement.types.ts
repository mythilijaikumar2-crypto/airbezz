export type APIKeyStatus = 'Active' | 'Revoked';

export interface APIKey {
  id: string;
  name: string;
  key: string; // masked key (e.g. airb_live_••••••••4f2a)
  rawKey?: string; // only returned once on creation
  status: APIKeyStatus;
  createdDate: string; // YYYY-MM-DD
  lastUsed: string; // YYYY-MM-DD or relative
}

export type WebhookStatus = 'Active' | 'Failing';

export type WebhookEvent = 
  | 'shipment.created' 
  | 'shipment.delivered' 
  | 'ndr.raised' 
  | 'refund.processed';

export interface WebhookDeliveryLog {
  id: string;
  timestamp: string; // YYYY-MM-DD HH:MM:SS
  event: WebhookEvent;
  statusCode: number;
  duration: number; // response time in ms
  payload: string; // JSON string
  response: string; // Response string/JSON
}

export interface Webhook {
  id: string;
  url: string;
  events: WebhookEvent[];
  status: WebhookStatus;
  lastTriggered: string; // YYYY-MM-DD HH:MM
  secretKey?: string;
  logs: WebhookDeliveryLog[];
}

export interface UsageDataPoint {
  date: string; // e.g. "07-01"
  calls: number;
}

export interface EndpointBreakdown {
  endpoint: string; // e.g. "Create Shipment"
  calls: number;
}
