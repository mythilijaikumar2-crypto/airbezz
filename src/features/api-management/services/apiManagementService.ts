import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { APIKey, Webhook, WebhookDeliveryLog, UsageDataPoint, EndpointBreakdown, WebhookEvent } from '../types/apiManagement.types';

// In-memory mock database
let mockKeys: APIKey[] = [
  {
    id: 'KEY-001',
    name: 'Production ERP Integration',
    key: 'airb_live_••••••••4f2a',
    status: 'Active',
    createdDate: '2026-06-01',
    lastUsed: '2026-07-05 13:12'
  },
  {
    id: 'KEY-002',
    name: 'Staging Sandbox Testing',
    key: 'airb_test_••••••••90ea',
    status: 'Revoked',
    createdDate: '2026-05-15',
    lastUsed: '2026-06-20 18:45'
  }
];

let mockWebhooks: Webhook[] = [
  {
    id: 'WH-001',
    url: 'https://api.merchantshop.com/webhooks/airbeez',
    events: ['shipment.created', 'shipment.delivered'],
    status: 'Active',
    lastTriggered: '2026-07-05 11:20',
    secretKey: 'whsec_sh821049ab',
    logs: [
      {
        id: 'LOG-WH-001',
        timestamp: '2026-07-05 11:20:10',
        event: 'shipment.delivered',
        statusCode: 200,
        duration: 142,
        payload: '{\n  "event": "shipment.delivered",\n  "shipment_id": "SHP-98124",\n  "tracking_number": "TRK89104192",\n  "timestamp": "2026-07-05T11:20:00Z"\n}',
        response: '{\n  "success": true,\n  "message": "Webhook processed successfully"\n}'
      },
      {
        id: 'LOG-WH-002',
        timestamp: '2026-07-05 09:15:30',
        event: 'shipment.created',
        statusCode: 200,
        duration: 150,
        payload: '{\n  "event": "shipment.created",\n  "shipment_id": "SHP-98124",\n  "courier": "Delhivery",\n  "timestamp": "2026-07-05T09:15:00Z"\n}',
        response: '{\n  "received": true\n}'
      }
    ]
  },
  {
    id: 'WH-002',
    url: 'https://sandbox.erpservice.net/incoming',
    events: ['ndr.raised'],
    status: 'Failing',
    lastTriggered: '2026-07-04 15:30',
    secretKey: 'whsec_erp90124xx',
    logs: [
      {
        id: 'LOG-WH-003',
        timestamp: '2026-07-04 15:30:15',
        event: 'ndr.raised',
        statusCode: 500,
        duration: 580,
        payload: '{\n  "event": "ndr.raised",\n  "shipment_id": "SHP-90124",\n  "reason": "Address incorrect",\n  "timestamp": "2026-07-04T15:30:00Z"\n}',
        response: '500 Internal Server Error\nError: Connection pool timeout. Could not reach merchant gateway.'
      }
    ]
  }
];

const mockUsagePoints: UsageDataPoint[] = [
  { date: '06-29', calls: 410 },
  { date: '06-30', calls: 490 },
  { date: '07-01', calls: 580 },
  { date: '07-02', calls: 390 },
  { date: '07-03', calls: 420 },
  { date: '07-04', calls: 570 },
  { date: '07-05', calls: 380 }
];

const mockBreakdown: EndpointBreakdown[] = [
  { endpoint: 'Create Shipment', calls: 1540 },
  { endpoint: 'Track Shipment', calls: 980 },
  { endpoint: 'Rate Calculator', calls: 720 }
];

// Query hooks
export const useGetAPIKeys = () => {
  return useQuery<APIKey[]>({
    queryKey: ['api-keys'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 200));
      return [...mockKeys];
    }
  });
};

export const useGetWebhooks = () => {
  return useQuery<Webhook[]>({
    queryKey: ['webhooks'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 200));
      return [...mockWebhooks];
    }
  });
};

export const useGetAPIUsage = () => {
  return useQuery<{
    points: UsageDataPoint[];
    breakdown: EndpointBreakdown[];
    callsCount: number;
    planLimit: number;
  }>({
    queryKey: ['api-usage'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 200));
      return {
        points: mockUsagePoints,
        breakdown: mockBreakdown,
        callsCount: 3240, // 3,240 calls used this month
        planLimit: 10000 // 10,000 call limit
      };
    }
  });
};

// Mutation: Generate API Key
export const useGenerateKeyMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (name: string) => {
      await new Promise(resolve => setTimeout(resolve, 900));

      const randomHex = Array.from({ length: 48 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      const fullKeyString = `airb_live_${randomHex}`;
      
      const newKey: APIKey = {
        id: `KEY-${Math.floor(100 + Math.random() * 900)}`,
        name,
        key: `airb_live_••••••••${fullKeyString.slice(-4)}`,
        rawKey: fullKeyString, // reveal once
        status: 'Active',
        createdDate: new Date().toISOString().split('T')[0],
        lastUsed: 'Never'
      };

      mockKeys.push(newKey);
      return newKey;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['api-keys'] });
    }
  });
};

// Mutation: Revoke API Key
export const useRevokeKeyMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (keyId: string) => {
      await new Promise(resolve => setTimeout(resolve, 600));

      const idx = mockKeys.findIndex(k => k.id === keyId);
      if (idx !== -1) {
        mockKeys[idx] = {
          ...mockKeys[idx],
          status: 'Revoked'
        };
      }
      return keyId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['api-keys'] });
    }
  });
};

// Mutation: Add Webhook
export const useAddWebhookMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (variables: {
      url: string;
      events: WebhookEvent[];
      secretKey?: string;
    }) => {
      await new Promise(resolve => setTimeout(resolve, 800));

      const newWebhook: Webhook = {
        id: `WH-${Math.floor(100 + Math.random() * 900)}`,
        url: variables.url,
        events: variables.events,
        status: 'Active',
        lastTriggered: 'Never',
        secretKey: variables.secretKey || `whsec_${Math.random().toString(36).substring(2, 12)}`,
        logs: []
      };

      mockWebhooks.push(newWebhook);
      return newWebhook;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['webhooks'] });
    }
  });
};

// Mutation: Test Webhook Connection
export const useTestWebhookMutation = () => {
  return useMutation({
    mutationFn: async (variables: {
      webhookId: string;
      url: string;
    }) => {
      // Simulate connection delivery latency (900ms)
      await new Promise(resolve => setTimeout(resolve, 900));

      // 50% change of failing if url contains staging, sandbox, or failing keyword
      const isSandboxFailingUrl = variables.url.toLowerCase().includes('sandbox') || 
                                  variables.url.toLowerCase().includes('failing');
      const isSuccess = isSandboxFailingUrl ? Math.random() > 0.5 : true;

      const randomLatency = Math.floor(100 + Math.random() * 150);
      const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);

      const mockLog: WebhookDeliveryLog = {
        id: `LOG-TEST-${Math.floor(1000 + Math.random() * 9000)}`,
        timestamp,
        event: 'shipment.created',
        statusCode: isSuccess ? 200 : 500,
        duration: randomLatency,
        payload: '{\n  "event": "shipment.created",\n  "test_ping": true,\n  "client": "AIRBEEZ API Auditor",\n  "timestamp": "' + timestamp + '"\n}',
        response: isSuccess 
          ? '{\n  "status": "success",\n  "message": "Ping received successfully",\n  "server_name": "MerchantDepotGateway/2.4"\n}' 
          : '500 Internal Server Error\nError: Response timeout from merchant server. Connection refused.'
      };

      return mockLog;
    }
  });
};
